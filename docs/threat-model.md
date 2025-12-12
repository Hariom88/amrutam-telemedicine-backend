# Security Checklist & Threat Model

## Threat Model (STRIDE)

| Threat Category | Threat | Mitigation |
| :--- | :--- | :--- |
| **Spoofing** | Attacker impersonating a doctor or patient. | Strong Auth (JWT), MFA for login, Email verification. |
| **Tampering** | Modifying prescription data or consultation notes. | Immutable audit logs, DB constraints, TLS Encryption. |
| **Repudiation** | Doctor denying they wrote a prescription. | Detailed Audit Logging (Who, When, What) stored in append-only storage. |
| **Information Disclosure** | Leaking patient health records (PHI). | Encryption at rest (AES-256), TLS 1.3 in transit, Strict RBAC. |
| **Denial of Service** | Flooding the booking API. | Rate Limiting (Redis), Input Validation size limits, WAF. |
| **Elevation of Privilege** | Patient accessing Admin APIs. | Role-Based Access Control (RBAC) middleware on every route. |

## Security Best Practices
1.  **Authentication**:
    *   Use HTTP-Only, Secure Cookies for Refresh Tokens.
    *   Short-lived Access Tokens (15 mins).
    *   MFA enforced for Doctor and Admin accounts.
2.  **Data Protection**:
    *   All PII/PHI encrypted in the database.
    *   Secrets management using Environment Variables (Vault/K8s Secrets).
3.  **Network**:
    *   Services sit behind a private subnet.
    *   Only API Gateway is public.
    *   CORS configured restricts allowed origins.
4.  **Dependencies**:
    *   Regular `npm audit` scans.
    *   Docker image scanning (Trivy).
