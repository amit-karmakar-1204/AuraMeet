import { Meeting } from "../types/meeting";

export function generateICS(meeting: Meeting): string {
  const startDate = new Date(meeting.dateTime);
  const endDate = new Date(startDate.getTime() + meeting.durationMinutes * 60000);

  const formatICSDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  };

  const location = meeting.type === "online" 
    ? (meeting.meetingLink || "Online Meeting") 
    : `${meeting.locationName || ""} ${meeting.roomNumber ? `(${meeting.roomNumber})` : ""} - ${meeting.address || ""}`;

  const description = [
    meeting.description,
    "",
    meeting.type === "online" ? `Meeting Link: ${meeting.meetingLink}` : `Venue: ${location}`,
    meeting.passcode ? `Passcode: ${meeting.passcode}` : "",
    `Category: ${meeting.category}`,
    `Priority: ${meeting.priority.toUpperCase()}`,
    `Created via AuraMeet Neumorphic Scheduler`,
  ].filter(Boolean).join("\n");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AuraMeet//Neumorphic Meeting Scheduler//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${meeting.id}@aurameet.local`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(startDate)}`,
    `DTEND:${formatICSDate(endDate)}`,
    `SUMMARY:${meeting.title}`,
    `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
    `LOCATION:${location}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    `DESCRIPTION:Reminder: ${meeting.title}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadICSFile(meeting: Meeting) {
  const icsData = generateICS(meeting);
  const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${meeting.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(meeting: Meeting): string {
  const startDate = new Date(meeting.dateTime);
  const endDate = new Date(startDate.getTime() + meeting.durationMinutes * 60000);

  const formatGDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  };

  const location = meeting.type === "online" 
    ? (meeting.meetingLink || "") 
    : `${meeting.locationName || ""} ${meeting.roomNumber || ""} ${meeting.address || ""}`;

  const details = `${meeting.description}\n\nType: ${meeting.type === "online" ? "Online (" + meeting.meetingLink + ")" : "In-Person"}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: meeting.title,
    dates: `${formatGDate(startDate)}/${formatGDate(endDate)}`,
    details: details,
    location: location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function generateInviteSummaryText(meeting: Meeting): string {
  const dateObj = new Date(meeting.dateTime);
  const dateStr = dateObj.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  const timeStr = dateObj.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

  const lines = [
    `?? Meeting: ${meeting.title}`,
    `? When: ${dateStr} at ${timeStr} (${meeting.durationMinutes} mins)`,
    `??? Category: ${meeting.category} | Priority: ${meeting.priority.toUpperCase()}`,
    meeting.type === "online" 
      ? `?? Platform: ${meeting.onlinePlatform?.toUpperCase()} | Link: ${meeting.meetingLink}` 
      : `?? Location: ${meeting.locationName} (${meeting.roomNumber || "Main Room"}), ${meeting.address}`,
    meeting.passcode ? `?? Passcode: ${meeting.passcode}` : "",
    meeting.description ? `?? Agenda:\n${meeting.description}` : "",
  ];

  return lines.filter(Boolean).join("\n");
}
