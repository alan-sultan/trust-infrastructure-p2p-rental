# Rental booking manual test results

| Test details | Value |
| --- | --- |
| Date | December 6, 2026 |
| Branch | `feature/rental-prototype` |
| Tested commit | [`f888198`](https://github.com/alan-sultan/trust-infrastructure-p2p-rental/commit/f888198582b7a5c5136a38e30860d116886af762) |
| Browser | Chromium 155.0.8059.84, driven in headless mode by Playwright |
| Local demo | `http://127.0.0.1:8000/` |
| Server command | `python3 -m http.server 8000 --bind 127.0.0.1 --directory src` |

## Demo sign-in

1. Open the local demo.
2. Enter `Demo Tester` in **Display name** and click **Sign in**.

**Expected result** — The equipment list shows exactly three items, each with a daily price in ETB and a **Request rental** button.

**Actual result** — The page displayed “Welcome, Demo Tester.” and showed Cordless drill at 250 ETB/day, Portable projector at 700 ETB/day, and Bluetooth speaker at 350 ETB/day. All three items had **Request rental** buttons.

**Result** — Pass.

## Valid booking

1. Open the local demo and sign in as `Demo Tester`.
2. Click **Request rental** on the Portable projector card. Check the item name in the booking form.
3. Set **Start date** to `2026-12-10` and **End date** to `2026-12-12`.
4. Click **Send booking request**.

**Expected result** — The form identifies Portable projector and displays a confirmation for that item and date range after submission.

**Actual result** — The form identified Portable projector and displayed “Booking request sent for Portable projector from 2026-12-10 to 2026-12-12.”

**Result** — Pass.

## Invalid dates

1. Open the local demo and sign in as `Demo Tester`.
2. Click **Request rental** on the Cordless drill card.
3. Set **Start date** to `2026-12-12` and **End date** to `2026-12-10`.
4. Click **Send booking request**.

**Expected result** — The form rejects the reversed dates and explains the date-order requirement.

**Actual result** — The form displayed “The end date cannot be before the start date.” as an error.

**Result** — Pass.
