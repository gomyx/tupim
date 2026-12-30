# gejuf design notes

These design notes explain why gejuf keeps its pem trace report sorted, small and free of runtime dependencies.

Covers pem trace for TLS certificates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Intermediate certificates must be sent by the server; clients rarely fetch them, so this case is handled explicitly.
