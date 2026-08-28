import { Meeting } from "../types/meeting";

export const INITIAL_MEETINGS: Meeting[] = [
  {
    id: "meet-1",
    title: "Q4 Product Strategy & Roadmap Review",
    type: "online",
    dateTime: new Date(Date.now() + 45 * 60 * 1000).toISOString(), // 45 mins from now
    durationMinutes: 60,
    description: "Align on quarterly milestones, user feedback synthesis, and engineering resource allocation for next quarter.",
    priority: "high",
    soundtrackId: "crystal-harp",
    category: "Strategic Planning",
    attendees: [
      { id: "att-1", name: "Sarah Lin", email: "sarah.lin@example.com", avatarColor: "#6366F1" },
      { id: "att-2", name: "Marcus Vance", email: "marcus.v@example.com", avatarColor: "#0D9488" },
      { id: "att-3", name: "Elena Rostova", email: "elena.r@example.com", avatarColor: "#EC4899" },
    ],
    onlinePlatform: "google-meet",
    meetingLink: "https://meet.google.com/xyz-aura-meet",
    passcode: "AURA-2026",
    createdAt: new Date().toISOString(),
    status: "scheduled",
    reminded: false,
  },
  {
    id: "meet-2",
    title: "Design System & Neumorphism Workshop",
    type: "offline",
    dateTime: new Date(Date.now() + 3 * 3600 * 1000).toISOString(), // 3 hours from now
    durationMinutes: 90,
    description: "Hands-on tactile UI auditing, accessible contrast review, and soft drop shadow token synchronization across platforms.",
    priority: "medium",
    soundtrackId: "zen-chime",
    category: "Design Sync",
    attendees: [
      { id: "att-4", name: "Alex Mercer", email: "alex.m@example.com", avatarColor: "#F59E0B" },
      { id: "att-5", name: "Devon Reed", email: "devon.r@example.com", avatarColor: "#8B5CF6" },
    ],
    locationName: "Executive Boardroom Alpha",
    address: "Tower 1, Level 42, Innovation Suite",
    roomNumber: "Room 4201",
    coordinates: { lat: 37.7749, lng: -122.4194 },
    createdAt: new Date().toISOString(),
    status: "scheduled",
    reminded: false,
  },
  {
    id: "meet-3",
    title: "Client Pitch: Global Enterprise Architecture",
    type: "online",
    dateTime: new Date(Date.now() + 24 * 3600 * 1000).toISOString(), // Tomorrow
    durationMinutes: 45,
    description: "Keynote presentation with Apex Global executives covering cloud reliability, zero-latency caching, and security SLAs.",
    priority: "urgent",
    soundtrackId: "executive-alert",
    category: "Client Meeting",
    attendees: [
      { id: "att-6", name: "Jonathan Ward", email: "jward@apexcorp.com", avatarColor: "#EF4444" },
      { id: "att-1", name: "Sarah Lin", email: "sarah.lin@example.com", avatarColor: "#6366F1" },
    ],
    onlinePlatform: "zoom",
    meetingLink: "https://zoom.us/j/89123456789",
    passcode: "APEX-SECURE",
    createdAt: new Date().toISOString(),
    status: "scheduled",
    reminded: false,
  },
];
