import mongoose from "mongoose";
import Notice from "../models/Notice.js";

const SEED_NOTICES = [
  {
    title: "Admissions Open for Academic Session 2025-26 — Saket Nagar 3rd Branch",
    date: "2025-01-15",
    category: "Admissions",
    badge: "Important",
    content:
      "Registration and admission inquiries are now actively open for Classes Nursery to Class VIII at Hillwoods Academy, Saket Nagar (3rd Branch), as well as our sister campuses at C.C. Road (Uma Nagar) and M. S. Academy (Musaila Khurd). Parents can submit an online inquiry or visit campus during office hours (Mon–Sat 7:00 AM – 3:00 PM).",
    link: "/admissions",
    linkText: "Apply for Admission",
    isUrgent: true,
  },
  {
    title: "Annual Sports Meet (Udaan) Schedule Announced",
    date: "2024-12-10",
    category: "Sports",
    badge: "Events",
    content:
      'The Annual Sports Meet "Udaan" is organized at the Sports Stadium, Deoria. Students from Saket Nagar 3rd Branch and all Hillwoods campuses will participate in athletic events, track & field races, march past, and award distribution ceremonies.',
    link: "/gallery",
    linkText: "View Sports Gallery",
    isUrgent: false,
  },
  {
    title: "Interactive Smart Classrooms & Modern Computer Lab Sessions",
    date: "2024-11-20",
    category: "Academics",
    badge: "Facility",
    content:
      "Practical computer classes and smart audio-visual sessions are running regularly at our Saket Nagar campus. Hands-on coding and digital literacy programs are being conducted for primary and middle school students.",
    link: "/academics",
    linkText: "Explore Academics",
    isUrgent: false,
  },
  {
    title: "Upcoming Cultural Celebrations & Summer Camp Registration",
    date: "2024-10-05",
    category: "Events",
    badge: "Celebrations",
    content:
      "Registrations for upcoming school cultural events and our creative Summer Camp (ice breakers, arts & crafts, dance, music, and team games) are now being accepted at the Saket Nagar 3rd Branch office.",
    link: "/#branches",
    linkText: "Branch Details",
    isUrgent: false,
  },
];

export async function connectDatabase() {
  const uri =
    process.env.MONGODB_URI ||
    "mongodb://127.0.0.1:27017/hillwoods_saket_nagar";

  mongoose.set("strictQuery", true);

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log(`Connected to MongoDB: ${mongoose.connection.name}`);

  const count = await Notice.countDocuments();
  if (count === 0) {
    await Notice.insertMany(SEED_NOTICES);
    console.log("Seeded default Saket Nagar 3rd Branch notices into MongoDB.");
  }
}
