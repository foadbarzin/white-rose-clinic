# Appointment Request Panel — Changelog

## 1.0.0 — 2026-12-16
- Refined the public appointment request page with clearer submission guidance and an explicit notice that requests are not confirmed bookings.
- Improved mobile spacing and kept the primary submit action accessible while scrolling.
- Added visible keyboard-focus styling and consistent select-field styling.
- Improved phone-field direction, input mode and autocomplete for mobile users.
- Added a live character counter for the optional notes field.
- Added an independent panel version label and a build-time version check.
- Corrected malformed style-tag markup in the request page.

## Compatibility
- Uses the existing public appointment options and request APIs.
- Does not change request table schema, existing records, customer records, appointments, or financial data.
- Main application version remains 2.4.5; this module is versioned independently.
