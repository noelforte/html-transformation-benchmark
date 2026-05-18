Quick benchmark comparing `deno-dom` and `posthtml`, run against a sample HTML page as well as the Lume homepage.

Sample results:

```console
deno bench -A main.ts
    CPU | Apple M1 Max
Runtime | Deno 2.7.14 (aarch64-apple-darwin)

file:///***/html-transformation-benchmark/main.ts

| benchmark                                | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| posthtml basic transform                 |         15.9 µs |        62,750 | ( 13.1 µs …   2.6 ms) |  14.1 µs |  24.6 µs |  32.5 µs |
| deno-dom basic transform                 |        100.0 µs |        10,000 | ( 84.2 µs …   3.8 ms) |  90.1 µs | 191.7 µs | 335.5 µs |
| posthtml title update on Lume Homepage   |        889.4 µs |         1,124 | (790.7 µs …   4.4 ms) | 831.9 µs |   2.5 ms |   3.1 ms |
| deno-dom title update on Lume Homepage   |          3.5 ms |         285.4 | (  3.1 ms …   5.9 ms) |   3.4 ms |   5.6 ms |   5.9 ms |
```
