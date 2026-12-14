const day = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

/** "2026-12-14T05:02:44.020Z" → "14 Dec 2026" */
export const formatDate = (iso: string) => day.format(new Date(iso));
