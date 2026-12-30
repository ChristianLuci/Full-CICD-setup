# Full-CICD-setup

Central repository to build and document the technical projects and DevSecOps labs defined in my specialization plan.

## Current content

- [`backend/`](backend/README.md): Todo List API (FastAPI, SQLite, JWT).
- [`frontend/`](frontend/README.md): Todo List web app (Angular 19).

The app is a deliberately simple target for the security tooling below. It has **known authentication weaknesses**, listed in the [backend README](backend/README.md#known-security-weaknesses). Do not deploy it outside a lab.

## Planned projects

1. **CI/CD pipeline with noise-free quality gates**
   - OSV-Scanner, static analysis (SAST), OWASP ZAP (baseline on staging) and secret detection (Gitleaks / TruffleHog).
   - Thresholds (what blocks vs. what warns), run times and false-positive handling.

2. **SBOM management and automated triage**
   - SBOM generation (CycloneDX / SPDX) on every build.
   - Matching against vulnerability advisories (OSV / OpenCVE) and prioritization by severity, exploitability and fix availability.

3. **Minimal hardened cloud landing zone (IaC)**
   - Infrastructure as code (Terraform / Bicep) with segmented networking, secret management (Key Vault / Secrets Manager), least-privilege RBAC/IAM and centralized diagnostics.
   - Automatic IaC validation with Checkov / Trivy in CI.

4. **Container and supply chain security**
   - Minimal images (multi-stage / distroless) running as non-root.
   - Layer scanning (Trivy), Dockerfile linting (Hadolint) and image signing (Cosign).

5. **Vulnerable application lab**
   - Isolated environment (OWASP Juice Shop / DVWA) to show automatic detection in the pipeline and patch verification.

## Extras
- Reusable GitHub Actions templates for DevSecOps.
- Automation scripts (Python/Bash) to summarize JSON/SARIF reports in pull requests.
- Automatic dependency updates (Dependabot / Renovate).
