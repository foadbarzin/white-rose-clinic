# White Rose Clinic — 2.4.5 version display correction

## Cause
The deployed Worker had `APP_VERSION="2.4.5"`, but the two visible labels in the UI HTML were hard-coded as Persian `نسخه ۲.۳.۰`. This made the login page and the in-app version chip show an old version even though the Worker API and backup metadata reported 2.4.5.

## Fix applied to Cloudflare
Both hard-coded labels were changed to `نسخه ۲.۴.۵` and the Worker upload completed successfully on 2026-12-16. No application data or D1 records were changed.

## Git synchronization
This note records the correction. The full deployed source snapshot still needs to be committed to this repository; this note alone is not a full source sync.
