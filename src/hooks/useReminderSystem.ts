import { useEffect } from "react";
import { useMeetingContext } from "../context/MeetingContext";

export function useReminderSystem() {
  const { meetings, activeAlarmMeeting, triggerAlarmForMeeting } = useMeetingContext();

  useEffect(() => {
    // Check every 2 seconds
    const interval = setInterval(() => {
      // If an alarm is already ringing, don't trigger another one simultaneously
      if (activeAlarmMeeting) return;

      const now = Date.now();

      for (const meeting of meetings) {
        if (meeting.status !== "scheduled") continue;

        const targetTime = meeting.snoozedUntil 
          ? new Date(meeting.snoozedUntil).getTime()
          : new Date(meeting.dateTime).getTime();

        // Check if meeting time has arrived (within 2 minutes tolerance or just crossed)
        // and hasn't been permanently reminded
        const diffMs = now - targetTime;

        if (!meeting.reminded && diffMs >= 0 && diffMs < 15 * 60 * 1000) {
          triggerAlarmForMeeting(meeting);
          break;
        }
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [meetings, activeAlarmMeeting, triggerAlarmForMeeting]);
}
