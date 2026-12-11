export const openingHours = [
  { days: [1, 2, 3, 4], label: "Mandag–torsdag", open: "11:00", close: "21:00" },
  { days: [5, 6], label: "Fredag–lørdag", open: "11:00", close: "23:00" },
  { days: [0], label: "Søndag", open: "12:00", close: "21:00" },
];

const weekdayIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const dayNames = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];

export function formatClock(time) {
  const [hour, minute] = time.split(":").map(Number);
  return minute === 0 ? String(hour) : `${hour}.${String(minute).padStart(2, "0")}`;
}

export function formatHoursLine(row) {
  return `${row.label}: ${formatClock(row.open)}–${formatClock(row.close)}`;
}

function toMinutes(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function copenhagenNow(date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Copenhagen",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value;
  const hour = Number(value("hour"));
  return {
    day: weekdayIndex[value("weekday")],
    minutes: (hour === 24 ? 0 : hour) * 60 + Number(value("minute")),
  };
}

export function getOpenStatus(date = new Date()) {
  const { day, minutes } = copenhagenNow(date);
  const today = openingHours.find((row) => row.days.includes(day));

  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return {
      open: true,
      label: "Åben nu",
      detail: `Lukker kl. ${formatClock(today.close)}`,
    };
  }

  for (let offset = 0; offset < 7; offset += 1) {
    const nextDay = (day + offset) % 7;
    const row = openingHours.find((item) => item.days.includes(nextDay));
    if (!row || (offset === 0 && minutes >= toMinutes(row.open))) continue;

    const detail = offset === 0
      ? `Åbner kl. ${formatClock(row.open)}`
      : offset === 1
        ? `Åbner i morgen kl. ${formatClock(row.open)}`
        : `Åbner ${dayNames[nextDay]} kl. ${formatClock(row.open)}`;

    return { open: false, label: "Lukket", detail };
  }

  return { open: false, label: "Lukket", detail: "" };
}
