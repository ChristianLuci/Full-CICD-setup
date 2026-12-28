# Full-CICD-setup

Repositorio central para desarrollar y documentar los proyectos técnicos y laboratorios de DevSecOps definidos en mi plan de especialización.

## Proyectos planificados

1. **Pipeline CI/CD con *quality gates* sin ruido**
   - Integración de OSV-Scanner, análisis estático (SAST), OWASP ZAP (baseline en staging) y detección de secretos (Gitleaks / TruffleHog).
   - Definición de umbrales (qué bloquea vs. qué avisa), tiempos de ejecución y gestión de falsos positivos.

2. **Gestión de SBOM y *triage* automatizado**
   - Generación de SBOM (CycloneDX / SPDX) en cada build.
   - Cruce con avisos de vulnerabilidades (OSV / OpenCVE) y flujo de priorización por severidad, explotabilidad y disponibilidad de *fix*.

3. **Landing zone mínima endurecida en Cloud (IaC)**
   - Infraestructura como código (Terraform / Bicep) con red segmentada, gestión de secretos (Key Vault / Secrets Manager), RBAC/IAM de mínimos privilegios y diagnósticos centralizados.
   - Validación automática de IaC con Checkov / Trivy en CI.

4. **Seguridad de contenedores y *Supply Chain***
   - Imágenes mínimas (*multi-stage* / *distroless*) con usuario no-root.
   - Escaneo de capas (Trivy), linting de Dockerfiles (Hadolint) y firma de imágenes (Cosign).

5. **Laboratorio con aplicación vulnerable**
   - Entorno aislado (OWASP Juice Shop / DVWA) para demostrar detección automática en pipeline y verificación de parches.

## Extras
- Plantillas reutilizables de GitHub Actions para DevSecOps.
- Scripts de automatización (Python/Bash) para resumir reportes JSON/SARIF en Pull Requests.
- Configuración de actualización automática de dependencias (Dependabot / Renovate).
