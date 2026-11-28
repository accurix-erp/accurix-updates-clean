Accurix website upload bundle

Files
- index.html: corporate homepage. It contains one Updates link and no direct HRMS/SPFM workspace links.
- assets/accurix/: logo and website illustrations.
- updates/index.html: the existing human-facing update portal moved under /updates/; HRMS/SPFM open buttons removed and release/download links kept rooted at the repository.

Upload order to accurix-erp/accurix-updates-clean
1. Add updates/index.html first.
2. Upload/replace the repository root index.html.
3. Upload the files under assets/accurix/.
4. Leave CNAME, hrms/, spfm/, downloads/, and releases/ unchanged. The signed updater manifests and binary paths must remain available.

Important routing note
This repository currently has CNAME = updates.accurix.in. Uploading these files publishes the homepage at that Pages domain. To show the same homepage at https://accurix.in/ while preserving /hrms and /spfm, the existing PublicGateway needs a root route to the GitHub Pages homepage. Do not point the apex DNS directly at GitHub Pages or change the CNAME until product routes and updater clients have been migrated.
