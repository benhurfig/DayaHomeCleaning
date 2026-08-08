# Daya Home Cleaning — GA4 Setup

## Current state

- Measurement ID: `G-XXXXXXXXXX`
- Analytics is intentionally disabled while the placeholder is present.
- No Google Tag Manager script is downloaded and no analytics data is sent.

## Activate after publication

1. Create the GA4 property and web data stream for `https://dayahomecleaning.com/`.
2. Open `assets/js/analytics.js`.
3. Replace `G-XXXXXXXXXX` with the real Measurement ID.
4. Publish the change.
5. Open GA4 Realtime and DebugView to verify the events below.

## Events prepared

- `page_view` — automatic after activation.
- `estimate_click`
- `booking_click`
- `sms_click`
- `phone_click`
- `email_click`
- `google_business_click`
- `social_click` with `platform`.
- `service_page_click` with `destination`.
- `local_page_click` with `destination`.

## Mark as key events in GA4

Recommended after real traffic begins:

- `estimate_click`
- `booking_click`
- `sms_click`
- `phone_click`

## Estimate and Booking completion

The website can measure clicks that leave for Smart Estimate and Smart Booking. Measuring a completed estimate or completed booking requires one of these:

- a return/thank-you URL on `dayahomecleaning.com`;
- GA4 installed within the Smartimate flow using the same property;
- or a supported server-side/webhook event from Smartimate.

Do not create fake `estimate_complete` or `booking_complete` events from outbound clicks. A click is intent, not completion.
