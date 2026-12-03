# Council 13021 — Pen-faithful page

Single page matching `KofC13021.pen` frame **“KofC 13021 — lourdesdenver.org”** (1200px, plus 390px mobile frame): Lourdes slate header, cream content, Council Header → Intro/Board PDF → Upcoming Events + Current Projects → Get Involved → Into the Breach → Contact → Lourdes footer. The disabled “old ideas” multi-page frames and the prior branch’s month-grid `/events/calendar` are **not** used.

## Calendar frame (as designed)
The Pen calendar is an **agenda list**, not a month grid: white box, `#DADCE0` border, chrome with “K of C Council 13021”, ‹ › + month label, Month/Week/**Agenda (selected)** tabs, rows with a 56×56 `#E8F0FE` date chip + event name + “time / location”, and a `#F8F9FA` footer. `src/components/GoogleCalendarAgenda.jsx` recreates that chrome and fills rows from Google Calendar API v3 (`singleEvents`, `orderBy=startTime`, `timeZone=America/Denver`). No month grid, no Google embed iframe. ‹ › moves the agenda window; Month/Week stay visible as in the Pen but Agenda is the designed view.

## Still needed from the council’s Google account — please provide
Not found in this project, so samples (marked **Sample**) show until connected:
1. Calendar made public, **“See all event details,”** with no personal events on it.
2. **Calendar ID** (Settings → Integrate calendar).
3. **Google Calendar API key** restricted to the Calendar API and this site’s domains, plus `http://localhost:5173/*`.

Calendar `kofc13021@gmail.com` was made public Nov 18, 2026 ("See all event details"; embed verified 200). The site embeds it in Agenda mode with Google chrome hidden, inside the Pen calendar space — no API key needed. A restricted `VITE_GOOGLE_CALENDAR_API_KEY` is only needed if the council later wants native API-rendered rows instead of the embed.

## Confirmed facts
Father Damen McCaddon Council 13021, Our Lady of Lourdes, 2200 S. Logan St., Denver, CO 80210 · 303.722.6861 · Grand Knight Nicholas Massie · kofc13021@gmail.com. The full 2026–2027 officer and program list is a names-only PDF on the council's Google Drive (https://drive.google.com/file/d/1ceW0DtzPpUzs-w1iS3FWDLNZZwyBVylB/view, shared "Anyone with the link"), linked as the board PDF — to update it, replace the file in Drive (Manage versions) so the link stays the same, and never share the version with addresses/phones; the page text under it shows only the Grand Knight and email. Charity YTD and the interest-form link remain Pen placeholders until supplied.

## Run
```bash
npm install
npm run dev   # http://localhost:5173
npm run build
```

## GitHub Pages
Live at https://kameraface.github.io/kofc13021/ — Pages source is the built `gh-pages` branch (not raw source; serving source loads uncompiled JSX and renders blank). After changes: `npm run build`, then publish `dist/` to `gh-pages`. Relative `base: ./` in vite.config.js is required for the `/kofc13021/` subpath.
