# Security Policy

## Reporting a Vulnerability

Do not open a public GitHub issue for security vulnerabilities.

Instead, report suspected issues privately through GitHub Security Advisories on this repository (`Security` tab -> `Report a vulnerability`).

Please include:
- A description of the vulnerability and affected package or file paths.
- Steps to reproduce or a minimal proof of concept.
- Potential impact.
- Any suggested remediation (optional).

We will acknowledge your report once reviewed and coordinate fixes before public disclosure.

## Security Best Practices

- **Never commit secrets** to the repository. Use environment variables and `.env.example` as a template.
- **Review dependencies** before adding new ones and run `pnpm audit` regularly.
- **Keep dependencies updated** with grouped Dependabot updates and lockfile verification.
- **Follow secure coding practices**: input validation, output encoding, and least privilege.

## Supported Versions

| Version | Supported |
| --- | --- |
| Latest release of `@gumdrop-ui/react` and `main` | Yes |
| Older releases, commits and builds | No |

## Disclosure Policy

We follow responsible disclosure. Please allow time to investigate and release a fix before public disclosure.
