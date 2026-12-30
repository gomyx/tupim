# dijes design notes

These design notes explain why dijes keeps its gamut lint report sorted, small and free of runtime dependencies.

Covers gamut lint for color values. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- HSL lightness is not perceptually uniform; OKLCH is closer, so this case is handled explicitly.
