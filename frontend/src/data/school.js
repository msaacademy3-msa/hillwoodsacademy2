export const SCHOOL = {
  name: "Hillwoods Academy",
  branchName: "Saket Nagar (3rd Branch)",
  tagline: "Dedicated to Excellence",
  founded: 2010,
  city: "Deoria",
  state: "Uttar Pradesh",
  locality: "Saket Nagar",
  fullAddress: "Saket Nagar (3rd Branch), Deoria, Uttar Pradesh 274001",
  email: "info@hillwoodsacademy.in",
  mapEmbedQuery: "Hillwoods Academy, Saket Nagar, Deoria, Uttar Pradesh 274001",
  socials: {
    facebook: "https://www.facebook.com/hillwoodsdeoria/",
    instagram: "https://www.instagram.com/hillwoodsacademy/",
    whatsapp:
      "https://wa.me/917703017200?text=Hello%20Hillwoods%20Academy%20Saket%20Nagar%20(3rd%20Branch),%20I%20would%20like%20to%20inquire%20about%20admissions.",
  },
};

export const CURRENT_YEAR = new Date().getFullYear();
export const YEARS_OF_EXCELLENCE = CURRENT_YEAR - SCHOOL.founded;

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Notices", to: "/#notices" },
  { label: "Branches", to: "/#branches" },
  { label: "Academics", to: "/academics" },
  { label: "Admissions", to: "/admissions" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export const DEFAULT_NOTICES = [
  {
    id: "notice-1",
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
    id: "notice-2",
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
    id: "notice-3",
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
    id: "notice-4",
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

export const HERO_STATS = [
  { label: "Years of Excellence", value: YEARS_OF_EXCELLENCE, suffix: "+" },
  { label: "Campus Network", value: 3, suffix: "" },
  { label: "Classes Offered", value: "NUR - 8th", suffix: "" },
  { label: "Parent Satisfaction", value: 99, suffix: "%" },
];

export const MARQUEE_ITEMS = [
  "Hillwoods Academy · Saket Nagar (3rd Branch)",
  "Classes Nursery to Class VIII",
  "Montessori & Play-Way Wing",
  "Modern Computer Lab",
  "Daily Games Period",
  "Annual Sports Meet (Udaan)",
  "Festive Events & Celebrations",
  "Interactive Smart Classrooms",
  "C.C. Road (Uma Nagar) · M. S. Academy · Saket Nagar",
  "Dedicated to Excellence Since 2010",
];

export const JOURNEY_STAGES = [
  {
    title: "Early Years",
    range: "Nursery – KG / UKG",
    description:
      "Play-based learning building curiosity, foundational phonics, sensory exploration, and motor skills in a joyful atmosphere.",
    icon: "Sprout",
  },
  {
    title: "Lower Primary",
    range: "Grades I – III",
    description:
      "Strong foundations in reading, writing, numbers, environmental studies, and creative arts with attentive mentoring.",
    icon: "BookOpen",
  },
  {
    title: "Upper Primary",
    range: "Grades IV – V",
    description:
      "Conceptual understanding, math reasoning, introductory computer literacy, science discovery, and regular games periods.",
    icon: "FlaskConical",
  },
  {
    title: "Middle School",
    range: "Grades VI – VIII",
    description:
      "Specialized subject educators, full computer lab practicals, sports meet training, arts & festive participation, preparing for high school.",
    icon: "GraduationCap",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Every teacher at Hillwoods Saket Nagar knows my daughter by name — not just her grades. That kind of attention is rare to find.",
    name: "Parent, Grade IV",
    role: "Saket Nagar, Deoria",
  },
  {
    quote:
      "The computer lab and activity periods are the reason my son loves going to school every morning. We saw real confidence grow in just one term.",
    name: "Aarav S.",
    role: "Alumnus, Batch of 2024",
  },
  {
    quote:
      "From the annual sports day Udaan to creative art banners and festive celebrations, there is always something building confidence outside the textbook.",
    name: "Parent, Grade VI",
    role: "Deoria",
  },
];

export const MISSION_STATEMENT =
  "To nurture confident, capable learners at Hillwoods Academy Saket Nagar (3rd Branch) who lead with curiosity and character — equipped not just to clear an exam, but to meet the world that comes after it.";

export const VISION_STATEMENT =
  "To be the school families in Saket Nagar, Deoria and the wider Purvanchal region turn to first, known equally for academic rigour and for the kind of adults our students grow up to be.";

export const CORE_VALUES = [
  {
    title: "Excellence",
    description:
      "We hold every student, teacher, and process to a standard worth reaching for — never a ceiling.",
    icon: "Award",
  },
  {
    title: "Curiosity",
    description:
      'Questions matter more than answers. We build classrooms where asking "why" is the whole point.',
    icon: "Lightbulb",
  },
  {
    title: "Character",
    description:
      "Discipline, honesty, and respect are taught as deliberately as mathematics and language.",
    icon: "ShieldCheck",
  },
  {
    title: "Community",
    description:
      "A school is a shared responsibility between teachers, families, and students — we build it together.",
    icon: "Users",
  },
];

export const TIMELINE_MILESTONES = [
  {
    year: "2010",
    title: "Hillwoods Academy Founded",
    description:
      "Opens its doors on C.C. Road (Uma Nagar), Deoria, with a mission to deliver quality English-medium education.",
  },
  {
    year: "2014",
    title: "Computer Lab & Games Period",
    description:
      "State-of-the-art computer lab and structured daily games periods launched to build well-rounded learners.",
  },
  {
    year: "2018",
    title: "Annual Sports Meet (Udaan)",
    description:
      "Inauguration of our marquee sports meet at the Sports Stadium Deoria, fostering athletic excellence.",
  },
  {
    year: "2022",
    title: "M. S. Academy Expansion",
    description:
      "M. S. Academy joins the Hillwoods network in Musaila Khurd, extending CBSE-based English-medium education across Deoria.",
  },
  {
    year: "2024",
    title: "3rd Branch Opens in Saket Nagar",
    description:
      "Hillwoods Academy launches its dedicated Saket Nagar 3rd Branch campus with state-of-the-art smart classrooms and individualized student care.",
  },
  {
    year: String(CURRENT_YEAR),
    title: "3 Branches Serving Deoria",
    description: `${YEARS_OF_EXCELLENCE}+ years of excellence educating students from Nursery to Class VIII across Deoria, anchored by our Saket Nagar 3rd Branch.`,
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: "Anand Srivastava (Sonu)",
    role: "Managing Director",
    bio: "Guides the vision, growth, and institutional excellence of Hillwoods Academy across all branches in Deoria.",
  },
  {
    name: "Er. Anurag Shankar",
    role: "Administrator",
    bio: "Oversees campus administration, infrastructure, smart-class operations, and smooth day-to-day governance at Saket Nagar 3rd Branch.",
  },
  {
    name: "Dr. Meera Srivastava",
    role: "Principal",
    bio: "Twenty-two years in CBSE education, leading Hillwoods with a focus on teacher mentorship and student care.",
  },
];

export const ACADEMIC_STAGES = [
  {
    stage: "Foundational",
    grades: "Nursery – Grade II",
    focus:
      "Play-based discovery, phonics, number sense, motor skills, and creative self-expression in a joyful atmosphere.",
  },
  {
    stage: "Preparatory",
    grades: "Grades III – V",
    focus:
      "Structured language literacy, mathematical problem-solving, environmental science, arts, and regular games periods.",
  },
  {
    stage: "Middle School",
    grades: "Grades VI – VIII",
    focus:
      "Subject specialization, hands-on computer lab sessions, science projects, sports meet training, and leadership building.",
  },
];

export const CAMPUS_FACILITIES = [
  {
    title: "Modern Computer Lab",
    description:
      "Well-equipped computer lab with modern systems, guided digital literacy, practical coding, and interactive learning software.",
    icon: "Monitor",
  },
  {
    title: "Dedicated Games Period",
    description:
      "Daily scheduled games period fostering physical fitness, motor agility, team spirit, sportsmanship, and outdoor play.",
    icon: "Trophy",
  },
  {
    title: "Annual Sports Meet (Udaan)",
    description:
      "Grand annual sports meet organized at the Sports Stadium featuring track and field athletics, drills, relay races, and awards.",
    icon: "Award",
  },
  {
    title: "Festive Events & Celebrations",
    description:
      "Vibrant school celebrations including Independence Day, Republic Day, cultural festivals, exhibitions, and annual summer camps.",
    icon: "Palette",
  },
  {
    title: "Interactive Smart Classrooms",
    description:
      "Technology-enabled classrooms equipped with interactive audio-visual displays to make conceptual learning vivid and engaging.",
    icon: "Cpu",
  },
  {
    title: "Library & Reading Room",
    description:
      "A rich collection of children’s literature, reference encyclopedias, illustrated storybooks, and educational periodicals.",
    icon: "BookOpen",
  },
];

export const BRANCHES = [
  {
    id: "branch-3-saket-nagar",
    name: "Hillwoods Academy",
    badge: "Saket Nagar · 3rd Branch",
    branchNumber: "3rd Branch",
    locality: "Saket Nagar",
    address: "Saket Nagar, Deoria, Uttar Pradesh 274001",
    description:
      "Hillwoods Academy Saket Nagar (3rd Branch) is our dedicated modern campus in Saket Nagar, Deoria — extending the Hillwoods legacy with smart classrooms, Montessori & Play-Way learning, computer labs, and individualized student care.",
    grades: "Nursery to Class VIII",
    contactNumbers: [
      { label: "Contact 1", phone: "+91 77030 17200" },
      { label: "Contact 2", phone: "+91 8601007103" },
    ],
    email: "info@hillwoodsacademy.in",
    highlights: [
      "Saket Nagar 3rd Branch Campus",
      "Montessori & Play-Way Wing",
      "Smart Classrooms & Computer Lab",
      "Creative Arts & Daily Games Period",
      "Annual Sports Meet (Udaan)",
    ],
    mapEmbedQuery: "Hillwoods Academy, Saket Nagar, Deoria, Uttar Pradesh 274001",
    website: "https://hillwoodsacademy2.vercel.app/",
    isMain: true,
  },
  {
    id: "branch-1-cc-road",
    name: "Hillwoods Academy",
    badge: "Heritage Main Branch",
    branchNumber: "Branch 1",
    locality: "C.C. Road (Uma Nagar)",
    address: "C.C. Road, Uma Nagar, Deoria, Uttar Pradesh 274001",
    description:
      "Hillwoods Academy on C.C. Road (Uma Nagar) is the founding branch in Deoria, Uttar Pradesh, offering complete schooling from Nursery to Class VIII with modern computer labs, regular games periods, and vibrant sports meets.",
    grades: "Nursery to Class VIII",
    contactNumbers: [
      { label: "Helpline 1", phone: "+91 77030 17100" },
      { label: "Helpline 2", phone: "+91 77030 17200" },
      { label: "Helpline 3", phone: "+91 77030 17300" },
    ],
    email: "info@hillwoodsacademy.in",
    highlights: [
      "Classes Nursery to 8th",
      "Modern Computer Lab",
      "Daily Games Period",
      "Annual Sports Meet (Udaan)",
      "Festive & Cultural Events",
    ],
    mapEmbedQuery: "Hillwoods Academy, CC Road, Uma Nagar, Deoria, Uttar Pradesh 274001",
    website: "https://hillwoodacademy.vercel.app/",
    isMain: false,
  },
  {
    id: "branch-2-ms-academy",
    name: "M. S. Academy",
    badge: "CBSE English-Medium School",
    branchNumber: "Branch 2",
    locality: "Musaila Khurd",
    address: "Musaila Khurd, Deoria, Uttar Pradesh",
    description:
      "M. S. Academy is a CBSE-based English-medium school located in Deoria, Uttar Pradesh, providing quality education to students in rural and surrounding areas with dedicated educators and strong foundational academics.",
    grades: "CBSE-Based English Medium",
    contactNumbers: [{ label: "Contact", phone: "+91 94530 17200" }],
    email: "msacademy200@gmail.com",
    highlights: [
      "CBSE-Based English Medium",
      "Quality Education in Rural & Surrounding Areas",
      "Dedicated & Caring Faculty",
      "Comprehensive Academic & Moral Growth",
    ],
    mapEmbedQuery: "Musaila Khurd, Deoria, Uttar Pradesh",
    website: "https://msacademy-ms.vercel.app/",
    isMain: false,
  },
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Submit an Inquiry",
    description:
      "Share your child's details through our online form or in person at our Saket Nagar 3rd Branch office.",
  },
  {
    step: "02",
    title: "Campus Visit",
    description:
      "Tour the classrooms, computer lab, and activity areas in Saket Nagar, and meet our teachers by appointment.",
  },
  {
    step: "03",
    title: "Interaction & Assessment",
    description:
      "A warm, age-appropriate interaction for foundational and primary/middle school admissions.",
  },
  {
    step: "04",
    title: "Offer of Admission",
    description:
      "Families receive the enrollment confirmation along with fee schedule and documentation requirements.",
  },
  {
    step: "05",
    title: "Enrollment Complete",
    description:
      "Complete verification and welcome your child to the Hillwoods Academy Saket Nagar family.",
  },
];

export const KEY_DATES = [
  { label: "Inquiries Open", value: "Open for Session 2025-26" },
  { label: "Campus Visits", value: "Monday – Saturday" },
  { label: "Classes Offered", value: "Nursery to Class VIII" },
  { label: "Primary Campus", value: "Saket Nagar (3rd Branch), Deoria" },
];

export const REQUIRED_DOCUMENTS = [
  "Birth certificate (original + self-attested copy)",
  "Previous school's transfer certificate (for Class I to VIII, if applicable)",
  "Previous academic year's report card",
  "4 passport-size photographs of the student",
  "Aadhar card / Address proof and parent ID proof",
];

export const GALLERY_CATEGORIES = [
  "All",
  "Campus",
  "Sports Meet",
  "Festive Events",
  "Activities & Games",
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: "School Campus Building",
    caption:
      "Hillwoods Academy — Nursery to Class VIII (Admissions Open for Saket Nagar 3rd Branch)",
    category: "Campus",
    src: "/gallery/school-building-campus.jpg",
    h: "tall",
  },
  {
    id: 2,
    title: "Annual Sports Meet 2023 (Udaan)",
    caption:
      "Annual Sports Meet ceremony at Sports Stadium, Deoria with faculty and distinguished guests",
    category: "Sports Meet",
    src: "/gallery/annual-sports-meet.jpg",
    h: "short",
  },
  {
    id: 3,
    title: "Independence Day Celebration",
    caption:
      "Independence Day festive celebration and stage presentation by teachers and students",
    category: "Festive Events",
    src: "/gallery/independence-day-festive-event.jpg",
    h: "short",
  },
  {
    id: 4,
    title: "Creative Art & Games Period Activity",
    caption:
      "Students joyfully collaborating on a creative art banner during activity and games period",
    category: "Activities & Games",
    src: "/gallery/students-art-games-activity.jpg",
    h: "tall",
  },
  {
    id: 5,
    title: "Summer Camp Discovery",
    caption:
      "Summer Camp activities: Ice breaker games, art & craft, dance & movement, music and team building",
    category: "Festive Events",
    src: "/gallery/summer-camp-activities.jpg",
    h: "tall",
  },
];

export const CONTACT_NUMBERS = [
  {
    label: "Saket Nagar (3rd Branch)",
    value: "+91 77030 17200 / 8601007103",
  },
  {
    label: "C.C. Road (Uma Nagar)",
    value: "+91 77030 17100 / 17200 / 17300",
  },
  {
    label: "M. S. Academy (Musaila Khurd)",
    value: "+91 94530 17200",
  },
  {
    label: "M. S. Academy Email",
    value: "msacademy200@gmail.com",
  },
  {
    label: "General & Admissions Email",
    value: SCHOOL.email,
  },
];

export const OFFICE_HOURS_SUMMARY = [
  { day: "Monday – Saturday", hours: "7:00 AM – 3:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export const WEEKLY_TIMETABLE = [
  { day: "Monday", hours: "7:00 AM – 3:00 PM", isOpen: true },
  { day: "Tuesday", hours: "7:00 AM – 3:00 PM", isOpen: true },
  { day: "Wednesday", hours: "7:00 AM – 3:00 PM", isOpen: true },
  { day: "Thursday", hours: "7:00 AM – 3:00 PM", isOpen: true },
  { day: "Friday", hours: "7:00 AM – 3:00 PM", isOpen: true },
  { day: "Saturday", hours: "7:00 AM – 3:00 PM", isOpen: true },
  { day: "Sunday", hours: "Closed", isOpen: false },
];

export const SCHOOL_INFO = {
  rating: "4.6",
  overview:
    "Hillwoods Academy Saket Nagar (3rd Branch), Deoria is a prominent co-educational institution offering quality English-medium education from Nursery to Class VIII. Backed by Hillwoods Academy's legacy since 2010, our Saket Nagar campus features interactive smart classrooms, a modern computer lab, daily games periods, annual sports meets, and vibrant festive celebrations.",
  curriculum:
    "We offer a balanced CBSE-based curriculum combining foundational academics, computer science, creative arts, and physical education. Designed for students from Nursery through Class VIII, our program builds strong concepts and life skills.",
  levelsOfSchooling: [
    {
      title: "Primary Schooling",
      range: "Classes Nursery – V",
      description:
        "Catering to foundational early years and primary grades, building strong literacy, numeracy, environmental discovery, and inquisitive habits in an attentive, caring environment.",
    },
    {
      title: "Secondary / Middle Schooling",
      range: "Classes VI – VIII",
      description:
        "Structured academic framework with subject-matter specialists, dedicated computer laboratory, daily games period, annual sports meet, and vibrant co-curricular activities.",
    },
  ],
  governance:
    "Hillwoods Academy maintains transparent, effective governance across our Saket Nagar 3rd Branch and sister campuses (C.C. Road Uma Nagar and M. S. Academy Musaila Khurd), ensuring parents and students experience a disciplined, safe, and organized educational environment.",
  admissions: {
    description:
      "Admissions are open for Nursery through Class VIII at Hillwoods Academy Saket Nagar (3rd Branch) and sister campuses in Deoria. We welcome inquiries from families seeking quality English-medium education with personal teacher attention.",
    guidance:
      "For detailed admission guidance, fee details, and registration forms, visit our Saket Nagar (3rd Branch) campus or sister branches during office hours, or call our helplines at +91 77030 17200 / +91 8601007103.",
  },
};

export const FAQS = [
  {
    question: "Which classes are taught at Hillwoods Academy Saket Nagar (3rd Branch)?",
    answer:
      "Hillwoods Academy Saket Nagar (3rd Branch) educates students from Nursery up to Class VIII (8th), with Montessori & Play-Way early years, strong primary foundations, middle-school specialization, and complete co-curricular development.",
  },
  {
    question: "Where is Hillwoods Academy Saket Nagar 3rd Branch located?",
    answer:
      "Our 3rd Branch campus is located in Saket Nagar, Deoria, Uttar Pradesh 274001. It is part of the Hillwoods Academy network alongside C.C. Road (Uma Nagar) and M. S. Academy (Musaila Khurd).",
  },
  {
    question: "What facilities are provided to students at the Saket Nagar campus?",
    answer:
      "Students benefit from interactive smart classrooms, a modern computer lab, daily scheduled games periods, grand annual sports meets (Udaan), festive events & celebrations (such as Independence Day and Summer Camps), and a reading library.",
  },
  {
    question: "What are the school hours of operation?",
    answer:
      "The school and administrative offices operate Monday through Saturday from 7:00 AM to 3:00 PM. The campus is closed on Sundays.",
  },
  {
    question: "How can parents contact the Saket Nagar 3rd Branch for admission?",
    answer:
      "You can reach Hillwoods Academy Saket Nagar (3rd Branch) directly at +91 77030 17200 or +91 8601007103, email info@hillwoodsacademy.in, or submit an online admission inquiry right on our Admissions page.",
  },
];

export const GRADES_LIST = [
  "Nursery",
  "LKG",
  "UKG",
  "Grade I",
  "Grade II",
  "Grade III",
  "Grade IV",
  "Grade V",
  "Grade VI",
  "Grade VII",
  "Grade VIII",
];
