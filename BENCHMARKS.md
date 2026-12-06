# Benchmarks

One same-process comparison using the fictional two-position restaurant shortage in release999.test.cjs. Timings measure the active solve() function in Node with VM loading excluded.

| Version | Time | Draft coverage | Overtime result |
| --- | ---: | ---: | --- |
| v0.9.9.8 | 23 ms | 120 minutes | No individual holdover found |
| v0.9.9.9 | 11 ms | 120 minutes | Two one-hour holdovers, checked together through 1000 |

Single-fixture timing is descriptive. It does not establish a general speedup or large-facility capacity. See the earlier v0.9.9.8 audit for the larger-load baseline. No new large-facility performance claims are made.
