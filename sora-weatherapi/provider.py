"""WeatherAPI.com transport and a bounded, location-free Desktop projection."""
from __future__ import annotations

import http.client
import json
import math
import re
import ssl
from datetime import datetime, timezone
from urllib.parse import urlencode
from zoneinfo import ZoneInfo


def location_setting(value):
    if value == 'auto:ip':
        return value
    if type(value) is not str or len(value) > 44 or not re.fullmatch(r'\s*[+-]?[0-9]{1,3}(?:\.[0-9]{1,7})?\s*,\s*[+-]?[0-9]{1,3}(?:\.[0-9]{1,7})?\s*', value):
        return None
    lat, lon = map(float, value.split(','))
    if abs(lat) > 90 or abs(lon) > 180:
        return None
    return f'{lat:.2f},{lon:.2f}'


def number(v, lo, hi):
    if type(v) not in (int, float) or not lo <= v <= hi:
        raise ValueError('invalid field')
    return v


def condition(code, mm):
    if code in (1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1255, 1258, 1279, 1282) or code == 1066 and mm > 0:
        return 'snow', 'snow'
    if code in (1204, 1207, 1237, 1249, 1252, 1261, 1264) or code == 1069 and mm > 0:
        return 'mixed', 'mixed'
    if code in (1273, 1276) or code == 1087 and mm > 0:
        return 'rain', 'storm'
    if code in (1150, 1153, 1168, 1171):
        return 'rain', 'drizzle'
    if code in (1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246) or mm > 0:
        return 'rain', 'rain'
    if code in (1030, 1135, 1147):
        return 'none', 'mist'
    if 1012 <= code <= 1048:
        return 'none', 'haze'
    return 'none', {1000:'clear', 1003:'partly', 1006:'cloud', 1009:'cloud'}.get(code,'other')


def solar_events(now, lat, lon):
    # Solar declination and equation of time approximated from the Sun's
    # orbital longitude. Only event times, never coordinates, reach Desktop.
    rad = math.radians
    def above(t):
        d = t/86400 - 10957.5
        m = rad(357.529 + .98560028*d)
        lam = rad(280.459 + .98564736*d + 1.915*math.sin(m) + .020*math.sin(2*m))
        tilt = rad(23.439 - .00000036*d)
        theta = rad(280.46061837 + 360.98564736629*d + lon)
        return (math.sin(rad(lat))*math.sin(tilt)*math.sin(lam) + math.cos(rad(lat))*(math.cos(theta)*math.cos(lam)+math.sin(theta)*math.cos(tilt)*math.sin(lam))) >= math.sin(rad(-.833))
    events = []
    start = int(now)-36*3600
    previous = above(start)
    for t in range(start+600, start+72*3600+1, 600):
        if above(t) != previous:
            lo, hi = t-600, t
            while hi-lo>1:
                middle = (lo+hi)//2
                if above(middle) == previous:
                    lo = middle
                else:
                    hi = middle
            previous = not previous
            events.append({'t':hi,'rise':previous})
    return events


def project(data, now):
    w, loc = data['current'], data['location']
    t = w['last_updated_epoch']
    if type(t) is not int or not -300 <= now-t < 5400:
        return {'status':'stale'}
    lat, lon = number(loc['lat'],-90,90), number(loc['lon'],-180,180)
    zone = loc.get('tz_id')
    if type(zone) is not str or not re.fullmatch(r'[A-Za-z0-9_+-]+(?:/[A-Za-z0-9_+-]+){0,3}',zone):
        raise ValueError('zone')
    dt = datetime.fromtimestamp(t, timezone.utc).astimezone(ZoneInfo(zone))
    speed = number(w['wind_kph'],0,500)
    wind = -1.35*speed*math.sin(math.radians(number(w['wind_degree'],0,360)))
    amount = number(w['precip_mm'],0,2000)
    kind, label = condition(number(w['condition']['code'],1000,9999), amount)
    air = w.get('air_quality')
    def pm(field):
        v = air.get(field) if isinstance(air,dict) else None
        return math.floor(v+.5) if type(v) in (float,int) and 0<=v<=10000 else None
    return {'status':'ok','time':t,'temp':number(w['temp_c'],-110,70), 'humidity':number(w['humidity'],0,100),
            'pm10':pm('pm10'),'pm25':pm('pm2_5'),'wind':max(-40,min(40,wind)), 'cloud':number(w['cloud'],0,100),
            'intensity':min(1,.45+.32*math.sqrt(amount)),'kind':kind,'condition':label,'day':number(w['is_day'],0,1)==1,
            'offset':int(dt.utcoffset().total_seconds()),'events':solar_events(now,lat,lon)}


def fetch_current(key, location, now):
    # Fixed endpoint only. Never follow a redirect, use HTTP proxy environment,
    # return a URL/raw body, or pass an exception to a logger or the caller.
    con = None
    try:
        if not key or type(key) is not str or not re.fullmatch('[a-zA-Z0-9_-]{8,128}',key):
            return {'status':'missing'}
        con = http.client.HTTPSConnection('api.weatherapi.com',timeout=8,context=ssl.create_default_context())
        con.set_debuglevel(0)
        query = urlencode({'key':key,'q':location,'aqi':'yes'})
        con.request('GET','/v1/current.json?'+query,headers={'Accept':'application/json','User-Agent':'Sora-Desktop/1.2'})
        response = con.getresponse()
        if response.status in (401,403):
            return {'status':'denied'}
        if response.status == 429:
            return {'status':'quota'}
        if response.status != 200:
            return {'status':'unavailable'}
        raw=response.read(65537)
        if len(raw)>65536:
            return {'status':'unavailable'}
        return project(json.loads(raw),now())
    except Exception:
        return {'status':'unavailable'}
    finally:
        if con is not None:
            try:
                con.close()
            except Exception:
                pass
