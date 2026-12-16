# Appointment Request Panel — Changelog

## 1.0.6 — 2026-12-16
- Fixed horizontal page overflow on mobile Safari that allowed the public appointment page to pan sideways and pushed the form partly off-screen.
- Applied viewport-width and min-width constraints to the document, layout containers, form controls and media; clipped horizontal overflow at the document root.
- Preserved vertical scrolling and normal interaction with form controls and the Jalali date picker.
- No API, D1 schema, or stored data changes.

# Appointment Request Panel — Changelog

## 1.0.5 — 2026-12-16
- Corrected the oversized iOS Safari time input by explicitly constraining its width, min/max width, box sizing, height, padding and native WebKit time-control layout.
- Kept the time picker functional while matching its dimensions to the other form fields.
- No API, D1 schema, or stored data changes.

# Appointment Request Panel — Changelog

## 1.0.4 — 2026-12-16
- Fixed a JavaScript initialization error caused by the notes counter targeting a missing element ID; this error previously stopped the calendar and service/doctor option loader from running.
- Added the missing notes element ID so the Jalali calendar, service list, doctor list, and character counter initialize normally.
- Improved mobile and desktop layout sizing, card width, form spacing, touch target sizes, calendar sizing, and field readability.
- Kept the existing public options/request APIs, clinic logo, D1 schema, and all stored records unchanged.

# Appointment Request Panel — Changelog

## 1.0.3 — 2026-12-16
- Fixed the mobile layout so the public request page and form use the full available viewport width instead of a narrow right-side column.
- Forced the page wrapper and form card to remain block-level, full-width and shrink-safe across mobile browsers.
- Kept the form single-column on phones and hardened the Jalali date and time fields against horizontal overflow.
- Preserved the clinic logo, form fields, request API, database schema, and all existing records.


## 1.0.2 — 2026-12-16
- Added a visible copyright footer: © 2026 White Rose Clinic.
- Added “توسعه‌یافته توسط FoBa” with a link to the official FoBa Telegram profile.
- Kept the footer inside the page content, below the request form, with visible spacing and contrast.
- Updated the independent panel version to 1.0.2.

## 1.0.1 — 2026-12-16
- Moved the independent panel version badge into the visible page header.
- Reorganized the form into three clearly numbered sections: visitor details, requested service and time, and additional notes.
- Improved desktop layout with a wider centered content area and balanced two-column fields.
- Kept a single-column mobile layout with clearer spacing and section hierarchy.
- Removed the low-visibility footer-only version label.
- Preserved the original clinic logo, Persian calendar, request API, and existing database schema.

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
