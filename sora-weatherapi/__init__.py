"""Optional local default-profile station. No tools, background jobs or public server."""
from __future__ import annotations

import threading
import time

from .provider import fetch_current, location_setting


NAME = 'sora-weatherapi'
REQUEST = {'profile':'default', 'expected_profile':'default', 'version':1}


def _reply(status, **fields):
    return dict(source=NAME, version=1, owner='default', status=status, **fields)


def _grant(ctx, bound):
    from agent.secret_scope import current_secret_scope_home
    from hermes_cli.config import read_raw_config_readonly
    from hermes_constants import get_hermes_home, get_default_hermes_root, hermes_home_key
    current = current_secret_scope_home()
    if (ctx.plugin_id != NAME or ctx.profile_name != 'default' or not bound or
            hermes_home_key(get_hermes_home()) != bound or hermes_home_key(get_default_hermes_root()) != bound or
            (current is not None and hermes_home_key(current) != bound)):
        return None
    # An effective fallback or an interpolated string is not an explicit grant.
    raw = read_raw_config_readonly().get('plugins', {})
    settings = raw.get('entries', {}).get(NAME, {}).get('settings', {})
    if (type(settings) is not dict or settings.get('allow_weather') is not True or
            ctx.get_config('allow_weather', False) is not True or NAME in (raw.get('disabled') or [])):
        return None
    loc = settings.get('location', 'auto:ip')
    if type(loc) is not str or loc != ctx.get_config('location', 'auto:ip'):
        return None
    return location_setting(loc) or ''


def register(ctx):
    from hermes_constants import get_hermes_home, hermes_home_key
    if ctx.plugin_id != NAME or ctx.profile_name != 'default':
        return
    bound = hermes_home_key(get_hermes_home())
    lock = threading.Lock()
    cached = None
    last_query = None
    next_at = 0.0

    def current(params, *, session_id=None, **_):
        nonlocal cached, last_query, next_at
        if (session_id is not None or type(params) is not dict or params != REQUEST or
                type(params.get('version')) is not int):
            return _reply('disabled')
        if not lock.acquire(timeout=1):
            return _reply('unavailable')
        try:
            location = _grant(ctx, bound)
            if not location:
                cached = None
                return _reply('disabled' if location is None else 'location')
            from agent.secret_scope import get_secret
            secret = get_secret('SORA_WEATHERAPI_KEY')
            if not secret:
                cached = None
                return _reply('missing')
            if time.monotonic() < next_at:
                return cached.copy() if cached and last_query == location else _reply('unavailable')
            if _grant(ctx, bound) != location:
                return _reply('disabled')
            last_query, cached, next_at = location, None, time.monotonic() + 60
            result = fetch_current(secret, location, time.time)
            del secret
            if _grant(ctx, bound) != location:
                return _reply('disabled')
            if result.get('status') == 'ok':
                next_at = time.monotonic() + 840
            cached = _reply(**result)
            return cached.copy()
        except Exception:
            return _reply('unavailable')
        finally:
            lock.release()

    ctx.register_rpc('current', current)
