# Security Policy

## Supported versions

| Version | Supported |
|---|---|
| 1.0.x | Yes |
| < 1.0 | No |

Security fixes are applied to the latest release line. Upgrade to the newest release to receive
them.

## Reporting a vulnerability

Please **do not** open a public issue for a security problem.

Use GitHub's private reporting flow on this repository: open the **Security** tab, choose
**Report a vulnerability**, and submit a private advisory. If that is unavailable, contact the
repository owner privately through GitHub.

Include as much of the following as you can:

- affected version or commit, and the component or file involved
- a minimal reproduction or proof of concept
- impact (for example XSS, injection, data exposure or denial of service)
- any suggested fix

You should receive an acknowledgement within a few business days. We will keep the report
confidential, work on a fix, and coordinate disclosure with you. Please allow time for a fix before
public discussion.

## Scope notes

The library ships fixed local SVG artwork and does not fetch remote code at runtime. Reports about
untrusted SVG or HTML being injected into component output are in scope; see the `needs: owner`
notes on issue #61 for repository-settings items that are outside code scope.
