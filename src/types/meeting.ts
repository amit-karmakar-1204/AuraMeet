export type MeetingType = "online" | "offline";

export type OnlinePlatform = "zoom" | "google-meet" | "teams" | "discord" | "webex" | "other";

export type SoundtrackId = 
  | "zen-chime" 
  | "crystal-harp" 
  | "cyber-pulse" 
  | "radiant-bell" 
  | "executive-alert" 
  | "morning-breeze"
  | "custom";

export interface SoundtrackOption {
  id: SoundtrackId;
  name: string;
  category: "Calm" | "Modern" | "Harmonic" | "Energetic" | "Subtle" | "Custom";
  description: string;
  color: string;
  durationMs: number;
}

export type PriorityLevel = "low" | "medium" | "high" | "urgent";

export interface Attendee {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
}

export interface Meeting {
  id: string;
  title: string;
  type: MeetingType;
  dateTime: string; // ISO String
  durationMinutes: number;
  description: string;
  priority: PriorityLevel;
  soundtrackId: SoundtrackId;
  customAudioUrl?: string;
  customAudioName?: string;
  category: string;
  attendees: Attendee[];
  
  // Conditional for Online
  onlinePlatform?: OnlinePlatform;
  meetingLink?: string;
  passcode?: string;

  // Conditional for Offline
  locationName?: string;
  address?: string;
  roomNumber?: string;
  coordinates?: { lat: number; lng: number };

  // Status & Reminder
  createdAt: string;
  status: "scheduled" | "completed" | "cancelled";
  reminded: boolean;
  snoozedUntil?: string;
}

export interface NewMeetingFormData {
  title: string;
  type: MeetingType;
  date: string;
  time: string;
  durationMinutes: number;
  description: string;
  priority: PriorityLevel;
  soundtrackId: SoundtrackId;
  customAudioUrl?: string;
  customAudioName?: string;
  category: string;
  attendees: Attendee[];
  
  // Online
  onlinePlatform: OnlinePlatform;
  meetingLink: string;
  passcode: string;

  // Offline
  locationName: string;
  address: string;
  roomNumber: string;
  coordinates: { lat: number; lng: number };
}

export const SOUNDTRACKS: SoundtrackOption[] = [
  {
    id: "zen-chime",
    name: "Zen Harmony",
    category: "Calm",
    description: "Deep Tibetan singing bowl resonance with soft harmonic decay",
    color: "#0D9488",
    durationMs: 2500,
  },
  {
    id: "crystal-harp",
    name: "Crystal Harp",
    category: "Harmonic",
    description: "Bright celestial glass arpeggio with ethereal high tones",
    color: "#6366F1",
    durationMs: 2800,
  },
  {
    id: "cyber-pulse",
    name: "Cyber Pulse",
    category: "Modern",
    description: "Futuristic dual-phase synthesizer marimba beat",
    color: "#3B82F6",
    durationMs: 2200,
  },
  {
    id: "radiant-bell",
    name: "Radiant Bells",
    category: "Energetic",
    description: "Uplifting three-chord cathedral bell sequence",
    color: "#F59E0B",
    durationMs: 3000,
  },
  {
    id: "executive-alert",
    name: "Executive Ping",
    category: "Subtle",
    description: "Polished corporate triple-harmonic signature",
    color: "#8B5CF6",
    durationMs: 1800,
  },
  {
    id: "morning-breeze",
    name: "Morning Breeze",
    category: "Calm",
    description: "Gentle pentatonic bamboo woodwind flourish",
    color: "#10B981",
    durationMs: 2600,
  },
];

export const VENUE_PRESETS = [
  { name: "Executive Boardroom Alpha", address: "Tower 1, Level 42, Innovation Suite", room: "Room 4201", lat: 37.7749, lng: -122.4194 },
  { name: "Design Studio & Sandbox", address: "Creative Hub, 2nd Floor, Wing B", room: "Studio B-12", lat: 37.7785, lng: -122.4167 },
  { name: "Tech Lab & Collaboration Space", address: "Building 4, Ground Floor, North Entrance", room: "Lab 04", lat: 37.7712, lng: -122.4231 },
  { name: "Panoramic Garden Terrace Cafe", address: "Skyline Pavilion, 18th Floor", room: "Terrace 3", lat: 37.7801, lng: -122.4110 },
  { name: "Client Lounge & Meeting Suite", address: "Financial District Plaza, Suite 900", room: "Lounge 9A", lat: 37.7850, lng: -122.4005 },
];

export const PLATFORM_CONFIGS: Record<OnlinePlatform, { name: string; defaultUrlPrefix: string; color: string; bg: string }> = {
  "google-meet": { name: "Google Meet", defaultUrlPrefix: "https://meet.google.com/", color: "#00897B", bg: "#E6F4EA" },
  "zoom": { name: "Zoom Video", defaultUrlPrefix: "https://zoom.us/j/", color: "#2D8CFF", bg: "#E8F3FF" },
  "teams": { name: "Microsoft Teams", defaultUrlPrefix: "https://teams.microsoft.com/l/meetup-join/", color: "#6264A7", bg: "#ECECF6" },
  "discord": { name: "Discord Channel", defaultUrlPrefix: "https://discord.gg/", color: "#5865F2", bg: "#EEEEFA" },
  "webex": { name: "Cisco Webex", defaultUrlPrefix: "https://webex.com/meet/", color: "#00BCEB", bg: "#E6F8FD" },
  "other": { name: "Custom Link", defaultUrlPrefix: "https://", color: "#64748B", bg: "#F1F5F9" },
};
