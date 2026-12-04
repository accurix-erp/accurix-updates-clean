# Accurix Update Channel

Public GitHub Pages update channel for Accurix HRMS and Smart Finance Manager (SPFM), designed for customer-owned Windows servers.

## Customer URLs

- Portal: `https://accurix.in/updates/`
- Existing hostname: `https://updates.accurix.in/`
- HRMS signed stable manifest: `https://accurix.in/hrms/stable.json`
- SPFM signed stable manifest: `https://accurix.in/spfm/stable.json`
- Update and agent setup packages are served from `/downloads/hrms/` and `/downloads/spfm/`.

## Offline server updates 2026.12.04

The portal's manual download buttons serve these offline existing-server installers:

- HRMS: `downloads/hrms/Accurix-HRMS-Update-2026.12.04.7.exe`
- SPFM: `downloads/spfm/Accurix-SPFM-Update-2026.12.04.1.exe`
- Release details: `releases/hrms-2026.12.04.7.json` and `releases/spfm-2026.12.04.1.json`

The HRMS offline package is build AHRMS-20261204-07. The SPFM package is application version 1.2.2 and applies the additive daily-TOTP database migration. These offline packages are distinct from the signed automatic-update channel. The signed stable manifests and automatic updater setup packages remain at 2026.11.25.1 until refreshed with the protected release signing key. The offline installers restart the relevant application service; back up data and plan for a brief interruption before installation.

Customer updater agents embed only the public RSA key. The signed manifest points to the update EXE and SHA-256. The update agent verifies both the detached RSA/SHA-256 signature and the package hash before starting an update. Private signing material is DPAPI-protected outside this repository and must never be uploaded.

## Release workflow

1. Build each product updater and automatic-agent setup EXE.
2. Put the new files under `downloads/hrms/` or `downloads/spfm/` and generate SHA-256 sidecars.
3. Publish a signed `stable.json` and `stable.json.sig` with `Release/Publish-StableManifest.ps1`, pointing to the Pages download URL.
4. Commit and push the download files and signed manifests to `main`.
5. Verify the public manifest, signature, EXE URL, and hash before announcing the update.

The scheduled update agent checks daily and retries on later scheduled runs when the server is offline. Installation runs on the product's self-hosted Windows server, not on employee browser/PWA devices.

This repository may contain only public update metadata, public updater installers, and public documentation. Never add customer databases, customer uploads, TLS private keys, license keys, GitHub tokens, or signing private keys.
