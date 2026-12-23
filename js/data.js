/**
 * ============================================================
 * THE MOTHER'S INTERNATIONAL SCHOOL — CENTRAL DATABASE (data.js)
 * ============================================================
 * Saari website ka data yahan se manage / edit / update karein.
 * Kisi bhi HTML page ko alag se edit karne ki zaroorat nahi hai.
 */

window.SCHOOL_DATA = {
  // 1. BASIC SCHOOL IDENTITY & CONTACT
  school: {
    name: "The Mother's International School",
    shortName: "TMIS",
    tagline: "Building Bright Minds. Shaping Better Futures.",
    session: "2027-28",
    classes: "Nursery to Class VIII",
    curriculumNote: "CBSE Pattern", // Verified affiliation ke bina 'CBSE-affiliated' na likhein
    udise: "10364102782",
    registrationNumberPoster: "237152220251125133110",
    address: "Bokhra (Biju Bicha), Rasulpura Road, Nawada, Bihar - 805122",
    city: "Nawada, Bihar",
    pin: "805122",
    phonePrimary: "6287234007",
    phoneAlt: "9117857711",
    whatsappNumber: "916287234007", // Country code ke saath (bina + ke)
    email: "", // Official email confirm hone par yahan dalein
    officeTimings: "To be confirmed by the school office",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bokhra+Rasulpura+Road+Nawada+Bihar+805122",
    logoPath: "assets/images/logo.jpg", // Jab original logo mil jaye
    copyrightYear: "2026"
  },

  // 2. ANNOUNCEMENT BAR (Top Strip on all pages)
  announcement: {
    active: true,
    text: "Admissions Open for Academic Session 2027-28 (Nursery to Class VIII)",
    ctaText: "Enquire Now →",
    ctaLink: "admissions.html"
  },

  // 3. HERO SECTION (Homepage)
  hero: {
    badge: "Academic Session 2027-28 • Nawada, Bihar",
    headlineLine1: "Building Bright Minds.",
    headlineHighlight: "Shaping Better Futures.",
    description:
      "Welcome to The Mother's International School — providing value-based, structured education from Nursery to Class VIII in a disciplined, caring, and modern learning environment at Bokhra (Biju Bicha), Nawada.",
    image: "assets/images/campus-hero.jpg"
  },

  // 4. LEADERSHIP PROFILES (Director, Founder, Principal)
  leadership: [
    {
      role: "Director",
      initials: "UY",
      name: "Upendra Yadav",
      photo: "assets/images/director.jpg",
      message:
        "Official message from the Director will be published here once approved and provided by the school management.",
      bioNote:
        "Verified qualifications, experience, and vision statement to be inserted before final publication."
    },
    {
      role: "Founder",
      initials: "R3",
      name: "R3. Brothers",
      statusNote: "Official Spelling TBC",
      photo: "assets/images/founder.jpg",
      message:
        "Official message from the Founder will be published here once approved and provided by the school management.",
      bioNote:
        "Official spelling of the Founder's name, photograph, and founding biography should be confirmed with school management prior to launch."
    },
    {
      role: "Principal",
      initials: "RK",
      name: "Rahul Kumar",
      photo: "assets/images/principal.jpg",
      message:
        "Official message from the Principal will be published here once approved and provided by the school management.",
      bioNote:
        "Verified academic background, teaching philosophy, and principal's note to be added before final publication."
    }
  ],

  // 5. ACADEMICS (3 Wings)
  academics: [
    {
      step: "01",
      title: "Foundational / Nursery",
      subtitle: "Early Years",
      description:
        "A warm, activity-based beginning that nurtures curiosity, language readiness, early numeracy, motor skills, and positive classroom habits.",
      focus: [
        "Phonics & Early English / Hindi",
        "Number Concepts & Shapes",
        "Storytelling, Rhymes & Art",
        "Motor & Social Skill Building"
      ]
    },
    {
      step: "02",
      title: "Primary School",
      subtitle: "Classes I – V",
      description:
        "Building core literacy, mathematical reasoning, environmental awareness, and basic computer familiarity through guided practice.",
      focus: [
        "English & Hindi Language",
        "Mathematics",
        "EVS / General Science",
        "Computer Education & GK"
      ]
    },
    {
      step: "03",
      title: "Middle School",
      subtitle: "Classes VI – VIII",
      description:
        "Strengthening analytical thinking, scientific inquiry, structured writing, and subject depth to prepare students for higher classes.",
      focus: [
        "English, Hindi & Additional Language*",
        "Mathematics & Science",
        "Social Studies",
        "Computer Lab Practicals"
      ]
    }
  ],

  // 6. FACILITIES
  facilities: [
    {
      tag: "01 • Learning Spaces",
      title: "Well-Structured Classrooms",
      image: "assets/images/facility-classroom.jpg",
      description:
        "Clean, ventilated, and age-appropriate classrooms arranged to support clear visibility, focused teaching, and comfortable seating for young learners.",
      note: "Replace placeholder with actual classroom photography before final launch."
    },
    {
      tag: "02 • Technology",
      title: "Computer Laboratory",
      image: "assets/images/facility-computer-lab.jpg",
      description:
        "Dedicated computer education space helping primary and middle school students build practical familiarity with basic computing, typing, and digital literacy under teacher supervision.",
      note: "System count and exact lab specifications to be updated after school verification."
    },
    {
      tag: "03 • Safe Commute",
      title: "Transportation Facility",
      image: "assets/images/facility-transport.jpg",
      description:
        "Convenient school transport serving nearby areas around Bokhra (Biju Bicha), Rasulpura Road, and Nawada to support timely and safe arrival for students.",
      note: "Contact the school office for current pickup points, routes, and transport fee details."
    }
  ],

  // 7. STUDENT LIFE
  studentLife: [
    {
      tag: "01 • Culture",
      title: "Cultural Activities",
      image: "assets/images/student-cultural.jpg",
      description:
        "Celebrations of national days, festivals, music, dance, and stage performances that help students build confidence and respect traditions."
    },
    {
      tag: "02 • Fitness",
      title: "Sports & Physical Activity",
      image: "assets/images/student-sports.jpg",
      description:
        "Outdoor games, physical drills, and friendly sporting events that promote stamina, discipline, sportsmanship, and teamwork."
    },
    {
      tag: "03 • Growth",
      title: "Competitions & Quizzes",
      image: "assets/images/student-competitions.jpg",
      description:
        "Essay writing, drawing, quiz, recitation, and debate activities designed to sharpen thinking and public speaking skills."
    },
    {
      tag: "04 • Celebrations",
      title: "Annual Functions & School Events",
      image: "assets/images/student-annual-day.jpg",
      description:
        "Bringing together students, teachers, and parents to celebrate academic milestones, creative talent, and the vibrant spirit of The Mother's International School."
    },
    {
      tag: "05 • Creativity",
      title: "Art & Creativity",
      image: "assets/images/student-art.jpg",
      description:
        "Drawing, painting, craft projects, and classroom displays encouraging imagination and fine motor skills from early classes onwards."
    }
  ],

  // 8. ACHIEVEMENTS (Add only school-verified items)
  achievements: [
    {
      num: "01",
      title: "Academic Achievements",
      description:
        "Class-wise toppers, annual examination highlights, and consistent academic progress records verified by the school.",
      items: [] // Example: ["Class VIII Topper 2026 — Name (94%)"]
    },
    {
      num: "02",
      title: "Student Awards & Honours",
      description:
        "Certificates of merit, best attendance, discipline awards, and special recognition presented during school functions.",
      items: []
    },
    {
      num: "03",
      title: "Competition Results",
      description:
        "Winners and participants from quiz, drawing, essay, debate, cultural, and sports competitions held at school or inter-school level.",
      items: []
    },
    {
      num: "04",
      title: "Institutional Recognition",
      description:
        "Official appreciations, participation certificates, and community honours received by The Mother's International School.",
      items: []
    }
  ],

  // 9. GALLERY (Categories: campus, classrooms, events, activities, sports, celebrations)
  gallery: [
    {
      category: "campus",
      label: "Campus",
      title: "School Campus — Main View",
      image: "assets/images/gallery-campus-1.jpg"
    },
    {
      category: "classrooms",
      label: "Classrooms",
      title: "Interactive Classroom Session",
      image: "assets/images/gallery-classroom-1.jpg"
    },
    {
      category: "events",
      label: "Events",
      title: "Annual Function Stage",
      image: "assets/images/gallery-event-1.jpg"
    },
    {
      category: "activities",
      label: "Activities",
      title: "Art & Craft Workshop",
      image: "assets/images/gallery-activity-1.jpg"
    },
    {
      category: "sports",
      label: "Sports",
      title: "Annual Sports & Games",
      image: "assets/images/gallery-sports-1.jpg"
    },
    {
      category: "celebrations",
      label: "Celebrations",
      title: "National Day Celebration",
      image: "assets/images/gallery-celebration-1.jpg"
    }
  ],

  // 10. NOTICES & ANNOUNCEMENTS (Newest first)
  notices: [
    {
      id: "adm-2027",
      category: "Admission Update",
      date: "Session 2027-28",
      title: "Admissions Open for Academic Session 2027-28",
      summary:
        "Enquiries are now open for admission from Nursery to Class VIII for the upcoming academic session 2027-28. Parents may submit an online enquiry or visit the school office on Rasulpura Road, Bokhra (Biju Bicha), Nawada.",
      attachment: "", // e.g. "assets/docs/admission-2027.pdf"
      link: "admissions.html",
      linkText: "Go to Admissions →"
    },
    {
      id: "holiday-placeholder",
      category: "Holidays",
      date: "Date: To be updated",
      title: "School Holiday List & Vacation Notice",
      summary:
        "Placeholder — Publish the official holiday calendar and seasonal vacation circular PDF once approved by the school office.",
      attachment: "assets/docs/holiday-list.pdf",
      link: "",
      linkText: ""
    },
    {
      id: "exam-placeholder",
      category: "Examinations",
      date: "Date: To be updated",
      title: "Examination Schedule & Guidelines",
      summary:
        "Placeholder — Upload periodic test and term examination date sheets for Nursery to Class VIII here.",
      attachment: "assets/docs/exam-schedule.pdf",
      link: "",
      linkText: ""
    },
    {
      id: "ptm-placeholder",
      category: "Circular",
      date: "Date: To be updated",
      title: "Parent-Teacher Meeting (PTM) Circular",
      summary:
        "Placeholder — Official PTM dates, timings, and general circulars issued by the Principal will be posted in this section.",
      attachment: "",
      link: "",
      linkText: ""
    }
  ],

  // 11. MANDATORY DISCLOSURE DOCUMENTS
  disclosureDocs: [
    { name: "UDISE Certificate / Record", status: "Pending Upload", path: "assets/docs/udise.pdf" },
    { name: "School Registration Certificate", status: "Pending Upload", path: "assets/docs/registration.pdf" },
    { name: "Recognition / Approval Documents", status: "Pending Upload", path: "assets/docs/recognition.pdf" },
    { name: "Management Committee Details", status: "Pending Upload", path: "assets/docs/management.pdf" },
    { name: "Affiliation Documents (if applicable)", status: "To be confirmed by school management", path: "" }
  ],

  // 12. ADMISSIONS FAQs
  faqs: [
    {
      q: "Which classes are open for admission in 2027-28?",
      a: "Admissions are open from Nursery through Class VIII."
    },
    {
      q: "Does the school provide transport facility?",
      a: "Yes, school transport serves nearby areas around Bokhra (Biju Bicha) and Nawada. Contact the office for exact routes."
    },
    {
      q: "How can I know the fee structure?",
      a: "Please submit the enquiry form above or call 6287234007 / 9117857711 for the official class-wise fee structure."
    }
  ],

  // 13. PARENT TESTIMONIALS (Approved feedback only)
  testimonials: [
    {
      quote: "Verified parent feedback approved by the school will be placed here before final launch.",
      author: "Parent Name (Placeholder)"
    },
    {
      quote: "Verified parent feedback approved by the school will be placed here before final launch.",
      author: "Parent Name (Placeholder)"
    }
  ]
};
