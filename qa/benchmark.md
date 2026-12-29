# Sora: repeatable offline comparison

Run from a trusted checkout on Windows with an **isolated** dependency directory outside the repository. No credentials, Gateway or desktop profile. `stage.html` supplies a local file origin for the synthetic React host. Network requests are blocked. Required versions used for the reference run: Node 26.7, `playwright-core` 1.55.0, `esbuild` 0.28.1, `react` + `react-dom` 19.2.7, Python with `psutil` 7.2.2. Set `SORA_CHROME` if Chrome is not at the standard 64-bit path. Supply fresh output names; test data are untracked.

```sh
node qa/benchmark.cjs <deps-dir> pilot 1 <pilot.ndjson>
node qa/benchmark.cjs <deps-dir> measure 3 <comparison.ndjson>
node qa/benchmark.cjs <deps-dir> idle 1 <idle.ndjson>
node qa/benchmark.cjs <deps-dir> endurance 24 <endurance.ndjson>
```

The comparison looks up the two local handoff tree IDs embedded in the script using `git show` and checks their **exact** JS hashes. They are not remote branches or ordinary release tags. If those trusted local objects are missing, the comparison cannot run. Do not substitute a different version. `endurance` only needs the candidate. `candidate` always reads the packaged `newmeta-sora/desktop/plugin.js`, not the source modules. Build first using `python -B src/pack.py` and check the SHA. Run without other browser loads.

## Measurement contract

- Fresh headless Chrome per case, 1440×900, DPR 1, a synthetic conversation over the Jeju print. Four-way split uses four equal-width columns with a single panorama. Stable weather inputs, seed and style; clear, snow intensity 1, level 6 dust, four-way snow. Focus is an additional four-way snow run with reading mode on. The fixture contains no real messages, user location, API tokens or account data.
- Compare three passes rotating build order in each main case. Warm up for 2 s, then use 32 browser input insertions (Korean text) at 75–91 ms spacing, plus a final sampling margin. `frameP95` is the p95 interval between probe RAF callbacks; `inputP95` is from the input event timestamp to the next RAF. Both are in milliseconds, **not** end-to-end keyboard/IME latency or display presentation time. `weatherHz` measures full weather plane clear events, not monitor refresh. `copyMPs` measures destination pixels submitted to the reading-layer draw, not RAM bandwidth.
- CPU is accumulated CPU time divided by wall time, with 100% equal to one logical CPU. `rendererCPU` covers renderer processes, `browserCPU` the whole isolated browser. `rendererRSS` is a point sample of the renderers’ summed Windows working sets (MiB, shared pages may be counted multiple times); `heap` is the renderer JS heap before forced GC. No process-wide numbers for the live Hermes app or physical GPU utilization are inferred.
- Idle uses a simulated clock to skip past 180 s and counts RAF, one-shot timeouts and weather repaints over the following five seconds. The 30-second host clock interval is **not** included in the one-shot count. `endurance` uses real time, with >180 s of inactivity, then wake-up, text input and one remount. GC checks sample retained DOM/listeners/JS heap, not total GPU allocations. Timings are diagnostic; only compare runs with the same Chrome, workload and hardware. Short tests cannot rule out all leaks. See `soak.md` for repeated lifecycle checks.
