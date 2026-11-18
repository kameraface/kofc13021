import { embedUrl } from "../lib/googleCalendar";

// Council calendar, embedded in the Pen "Upcoming Events" space.
// Agenda mode + Google chrome hidden, so the space stays the designed
// list (not Google's month grid). Calendar is public ("See all event details").
const agendaEmbedUrl =
  `${embedUrl}&mode=AGENDA&showTitle=0&showNav=0&showDate=0&showPrint=0&showTabs=0&showCalendars=0&showTz=0&wkst=1&bgcolor=%23ffffff`;

export default function GoogleCalendarAgenda() {
  return (
    <div className="gcal" aria-label="K of C Council 13021 Google Calendar, agenda view">
      <div className="gcal-chrome">
        <div className="gcal-title-row"><span className="gcal-title">K of C Council 13021</span><span className="gcal-tag">Google Calendar</span></div>
        <div className="gcal-nav">
          <span className="gcal-month">Upcoming events</span>
          <div className="gcal-tabs" role="tablist" aria-label="Calendar view">
            <span className="gcal-tab active" role="tab" aria-selected="true">Agenda</span>
          </div>
        </div>
      </div>
      <iframe
        className="gcal-embed"
        src={agendaEmbedUrl}
        title="K of C Council 13021 — Google Calendar (Agenda)"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="gcal-footer"><span>Synced from Google Calendar · America/Denver</span><a className="gcal-footer-right" href={embedUrl} target="_blank" rel="noreferrer">Open in Google Calendar ↗</a></div>
    </div>
  );
}
