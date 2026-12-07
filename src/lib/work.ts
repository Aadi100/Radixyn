import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";

export type Work = {
  img: string;
  client: string;
  title: string;
  category: string;
  problem: string;
  built: string;
  result: string;
  tech: string[];
  quote?: { text: string; who: string; role: string };
  href?: string;
};

// DUMMY DATA. Replace with real client projects. Use "Confidential client" if you can't name them.
export const work: Work[] = [
  {
    img: p1, client: "Northline Freight", title: "Dispatch board", category: "Web app",
    problem: "Dispatchers tracked loads across four spreadsheets.",
    built: "A live board that shows every load, driver and delay in one view.",
    result: "Missed pickups dropped by 38% in the first quarter.",
    tech: ["React", "Node.js", "Postgres"],
    quote: { text: "We stopped losing loads in spreadsheets. The team adopted it in a day.", who: "Maria Kovacs", role: "Operations lead, Northline Freight" },
  },
  {
    img: p2, client: "Fernhill Clinic", title: "Appointment app", category: "Mobile app",
    problem: "Patients phoned the front desk to book and reschedule.",
    built: "An iOS and Android app with booking, reminders and reschedule in two taps.",
    result: "Phone bookings fell by 55% within two months.",
    tech: ["React Native", "Firebase"],
    quote: { text: "The front desk finally has time to talk to the people in the room.", who: "Dr. Ayo Bello", role: "Founder, Fernhill Clinic" },
  },
  {
    img: p3, client: "Confidential client", title: "Cold-room monitoring", category: "Hardware + cloud",
    problem: "Temperature logs were written by hand twice a day.",
    built: "ESP32 sensors with a cloud dashboard and alerts to staff phones.",
    result: "Zero spoiled stock events since install, across 3 sites.",
    tech: ["ESP32", "MQTT", "TimescaleDB"],
  },
];
