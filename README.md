# Zambian Loads

Truck back-load management marketplace for Zambia — post a load, find a truck, and book carriers that are already heading your way empty (cheaper for shippers, extra earnings for drivers).

**Live site:** https://habari1996.github.io/zambiaload/

## What's here

| Path | What it is |
|------|------------|
| `index.html` | The complete app, fully self-contained (fonts + runtime inlined). This is what GitHub Pages serves. |
| `src/Zambian Loads.dc.html` | Editable source design. |
| `src/support.js` | Runtime used by the source design. |

To make changes, edit the files in `src/`, then re-bundle into a new `index.html`.

## Features

- **Dashboard** — active shipments, monthly spend, back-load savings, verified carriers
- **Post a load** — cargo & route entry with live quote estimate
- **Find trucks** — matched carriers with ratings, verification, and back-load discounts (shown first)
- **Live tracking** — real-time map + delivery timeline
- **Bookings** — shipment & payment history
- **Booking & payment** — Airtel Money / MTN MoMo / card, funds held in escrow until delivery

## Deploy (already configured once it's pushed)

1. Push this folder to the repo (see commands below).
2. **Settings → Pages → Deploy from a branch → `master` / `root` → Save.**
3. Live at https://habari1996.github.io/zambiaload/ within ~1 minute.

## Push from your machine

```bash
git init
git add .
git commit -m "Add Zambian Loads app"
git branch -M master
git remote add origin https://github.com/habari1996/zambiaload.git
git push -u origin master
```

When prompted: username `habari1996`, password = your **Personal Access Token**.
