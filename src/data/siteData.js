import {
  Baby,
  BookOpen,
  Brush,
  CalendarCheck,
  CheckCircle2,
  Heart,
  Home,
  Music,
  Palette,
  ShieldCheck,
  SmilePlus,
  Sparkles,
  Sun,
  Trees
} from "lucide-react";

export const stats = [
  { label: "Happy Parents", value: "1,200+", icon: SmilePlus },
  { label: "Learning Programs", value: "5", icon: BookOpen },
  { label: "Safe Classrooms", value: "12", icon: ShieldCheck }
];

export const whyChooseUs = [
  {
    title: "Caring Educators",
    description: "Experienced teachers who know every child by name and nurture confident first steps.",
    icon: Heart
  },
  {
    title: "Safe Daily Rhythm",
    description: "Thoughtful routines, supervised spaces, and parent-friendly communication.",
    icon: ShieldCheck
  },
  {
    title: "Playful Learning",
    description: "Stories, music, art, discovery corners, and hands-on activities for curious minds.",
    icon: Sparkles
  }
];

export const programs = [
  {
    title: "Playgroup",
    age: "1.8 - 2.5 yrs",
    description: "Gentle social play, sensory exploration, songs, and early independence.",
    icon: Baby,
    accent: "bg-peach/25 text-coral"
  },
  {
    title: "Nursery",
    age: "2.5 - 3.5 yrs",
    description: "Language, motor skills, storytelling, and joyful classroom routines.",
    icon: Music,
    accent: "bg-mint/45 text-emerald-700"
  },
  {
    title: "LKG",
    age: "3.5 - 4.5 yrs",
    description: "Pre-reading, numbers, patterns, sharing, and creative confidence.",
    icon: Palette,
    accent: "bg-butter/55 text-amber-700"
  },
  {
    title: "UKG",
    age: "4.5 - 5.5 yrs",
    description: "School readiness with phonics, numeracy, projects, and presentations.",
    icon: Brush,
    accent: "bg-sky/50 text-sky-800"
  },
  {
    title: "Daycare",
    age: "Flexible hours",
    description: "Warm meals, nap time, supervised play, homework support, and care.",
    icon: Home,
    accent: "bg-rose-100 text-rose-700"
  }
];

export const galleryItems = [
  { title: "Classroom Activities", category: "Learning corners", icon: BookOpen, color: "from-sky/80 to-mint/80" },
  { title: "Art & Craft", category: "Creative expression", icon: Palette, color: "from-peach/80 to-butter/80" },
  { title: "Outdoor Play", category: "Movement and nature", icon: Trees, color: "from-mint/90 to-emerald-100" },
  { title: "Festival Celebrations", category: "Community moments", icon: Sun, color: "from-butter/90 to-orange-100" }
];

export const testimonials = [
  {
    name: "Ananya Sharma",
    child: "Parent of Nursery student",
    quote: "The centre feels bright, safe, and genuinely caring. Our daughter settled in faster than we imagined."
  },
  {
    name: "Rohan Mehta",
    child: "Parent of Daycare student",
    quote: "The daycare updates give us peace of mind, and the teachers are wonderfully patient."
  },
  {
    name: "Priya Nair",
    child: "Parent of UKG student",
    quote: "TinySteps balances learning and play beautifully. The school readiness activities are thoughtful."
  }
];

export const sampleBookings = [
  {
    id: "TS-1048",
    parent: "Meera Kapoor",
    child: "Aarav",
    age: "3",
    date: "2026-05-29",
    time: "10:00 AM",
    phone: "+91 98765 43012",
    status: "Confirmed"
  },
  {
    id: "TS-1049",
    parent: "Nikhil Rao",
    child: "Ira",
    age: "4",
    date: "2026-05-30",
    time: "11:30 AM",
    phone: "+91 98450 11223",
    status: "Pending"
  },
  {
    id: "TS-1050",
    parent: "Farah Khan",
    child: "Zoya",
    age: "2.5",
    date: "2026-05-28",
    time: "3:00 PM",
    phone: "+91 98110 88442",
    status: "Completed"
  },
  {
    id: "TS-1051",
    parent: "Arjun Iyer",
    child: "Vihaan",
    age: "5",
    date: "2026-05-31",
    time: "4:30 PM",
    phone: "+91 90082 77211",
    status: "Confirmed"
  }
];

export const timeSlots = ["10:00 AM", "11:30 AM", "3:00 PM", "4:30 PM"];

export const tourHighlights = [
  "Meet the centre coordinator",
  "Explore classrooms and daycare spaces",
  "Understand programs, fees, and routines",
  "Get answers about safety and settling-in"
];

export const dashboardCards = [
  { label: "Total Bookings", value: "48", icon: CalendarCheck, tone: "bg-sky/45 text-sky-900" },
  { label: "Today's Visits", value: "6", icon: CheckCircle2, tone: "bg-mint/55 text-emerald-800" },
  { label: "Pending Follow-ups", value: "9", icon: Heart, tone: "bg-peach/30 text-coral" }
];
