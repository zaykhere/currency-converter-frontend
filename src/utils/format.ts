export function formatDate(
  date: string
) {
  return new Intl.DateTimeFormat(
    undefined,
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(new Date(date));
}

export function todayISO() {
  return new Date()
    .toISOString()
    .split("T")[0];
}