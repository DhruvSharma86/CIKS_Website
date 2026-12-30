import schedule from "./upcoming-events.json";
const india = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
export function upcoming(entries = schedule, now = new Date()) {
  const today = india.format(now);
  return entries
    .filter(({ end }) => end >= today)
    .sort((a, b) => a.start.localeCompare(b.start));
}
