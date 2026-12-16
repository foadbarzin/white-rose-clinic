# White Rose Clinic — Changelog

## 2.4.7 — 2026-12-16
- Added selected-record deletion and delete-all for the selected data category, with foreign-key dependency checks to protect appointments and financial history.
- Clarified the former “Data Management” area as administrative tools and explained its deactivation/deletion actions.
- Fixed background ambience playback by resuming Web Audio after the user's gesture, improving iOS/browser compatibility and volume control.

## 2.4.6 — 2026-12-16
- Added a live upcoming-appointments section to the first dashboard page, including upcoming and today's counts, next appointment time, and the next eight reservations with customer, service, doctor, Jalali date, time and status.
- Added direct navigation to the full appointments panel and a dedicated refresh action.
- Uses existing appointment records and API; no database schema or records were changed.

## 2.4.5 — 2026-12-16
- Added JSON backup selection and read-only compatibility validation before any restore.
- Added preview of table/column compatibility and record counts; validation does not modify database data.
- Corrected login and in-app visible version labels to 2.4.5.
- Updated the version history modal with entries for 2.4.5, 2.4.4 and 2.4.3.

## 2.4.4
- Backup download and JSON validation refinements (as recorded in deployed release history).

## 2.4.3
- Appointment request workflow improvements (as recorded in deployed release history).

## 2.3.0
- Daily and weekly Telegram reporting configuration.

## 2.2.0
- Dashboard export and financial workflow improvements.

Older release notes should be expanded from their original commits where available.
