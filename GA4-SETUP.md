# Daya Home Cleaning — GA4 Setup

## Current state

- Measurement ID: `G-M3LH95LLW8`
- Analytics is enabled with the production Measurement ID.
- The Google tag is loaded centrally by `assets/js/analytics.js` after publication.

## Activate after publication

1. Publish the committed analytics configuration.
2. Open `https://dayahomecleaning.com/` in a new browser session.
3. Open GA4 Realtime to verify `page_view`.
4. Test the tracked calls to action and confirm their events.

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
