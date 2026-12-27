// All editable content lives in this file.
export const profile = {
  name: "Vorn Chyvorn",
  email: "vornchyvorn7@gmail.com",
  github: "https://github.com/vornchyvorn",
  linkedin: "https://linkedin.com/in/vornchyvorn",
  telegram: "https://t.me/Vorn_Chyvorn",
  photo: "/profile.jpg", // put your photo in /public/profile.jpg
  cv: "/VORN_CHYVORN_CV.pdf", // put your CV in /public/cv.pdf
};

// Skill items are language-neutral; group names are translated below.
export const skillGroups = [
  { key: "languages", items: ["Python", "JavaScript", "C++", "SQL"] },
  { key: "frontend", items: ["React", "Tailwind CSS", "HTML/CSS", "Vite"] },
  { key: "backend", items: ["Node.js", "Express", "Laravel", "REST APIs"] },
  { key: "databases", items: ["MySQL", "MongoDB"] },
  { key: "tools", items: ["Git", "GitHub"] },
  {
    key: "cs",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "Networking",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Online Shirt Store E-commerce Website",
    cat: "web",
    tags: ["Python", "Flask", "MongoDB", "Tailwind CSS"],
    // github: "#",
    // demo: "#",
    img: "/project1.png",
    desc: {
      en: "An online e-commerce website for men and women shirts Customers can browse, search, add items to a cart, and place orders.",
      km: "គេហទំព័រលក់អាវបុរស និងស្ត្រីតាមអ៊ីនធឺណិត។ អតិថិជនអាចរកមើល ស្វែងរក ដាក់ក្នុងកន្ត្រក និងបញ្ជាទិញ។",
    },
  },
  {
    id: 2,
    title: "Frontend e-commerce website",
    cat: "web",
    tags: ["React", "Tailwind CSS"],
    // github: "#",
    // demo: "#",
    img: "/project2.png",
    desc: {
      en: "A frontend-only landing page for a products online store with a hero banner, navigation bar and shopping icons.",
      km: "ទំព័រដើម Frontend តែប៉ុណ្ណោះ សម្រាប់ហាងលក់ផលិតផលអនឡាញ ដែលមាន hero banner របារ navigation និងរូបតំណាងទិញទំនិញ។",
    },
  },
  {
    id: 3,
    title: "Student Management System",
    cat: "web",
    tags: ["Python", "Flask", "Tailwind CSS"],
    // github: "#",
    // demo: "#",
    img: "/project3.png",
    desc: {
      en: "A web app to manage student records with add, search, edit and delete functions, built with Flask and MongoDB.",
      km: "កម្មវិធីគេហទំព័រសម្រាប់គ្រប់គ្រងព័ត៌មាននិស្សិត មានមុខងារបន្ថែម ស្វែងរក កែប្រែ និងលុប ដែលបង្កើតដោយ Flask និង MongoDB។",
    },
  },

  {
    id: 4,
    title: "Mobile App UI Design",
    cat: "design",
    tags: ["Figma", "UI/UX"],
    github: "#",
    demo: "https://www.figma.com/proto/5fqpPN9rNk9n0pGbRwIAPY/Minni_Project?node-id=1-1277&p=f&t=MMuhOcdknsNYNXCw-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
    img: "/project4.png",
    desc: {
      en: "A UI/UX design for a mobile app, with a clickable prototype made in Figma.",
      km: "ការរចនា UI/UX សម្រាប់កម្មវិធីទូរស័ព្ទ ជាមួយ prototype ដែលអាចចុចសាកល្បងបាន ធ្វើក្នុង Figma។",
    },
  },
];

export const content = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      roles: [
        "Computer Science Student",
        "Full Stack Developer",
        "AI Enthusiast",
      ],
      tagline:
        "I build clean, fast and useful software, and I love turning ideas into real products.",
      cta: "View My Work",
      cv: "Download CV",
    },
    about: {
      title: "About Me",
      bio: "I am a Computer Science student in kampong speu institute of technology, Cambodia. I enjoy building web apps, exploring AI, and learning how systems work under the hood. My goal is to become a web developer who ships products people love.",
      education: "B.Sc. Computer Science KIST 2024–2026",
      stats: [
        { value: "4+", label: "Years of study" },
        { value: "12", label: "Projects built" },
        { value: "20+", label: "Technologies learned" },
      ],
    },
    skills: {
      title: "Skills",
      groups: {
        languages: "Languages",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Databases",
        tools: "Tools",
        cs: "CS Fundamentals",
      },
    },
    projects: {
      title: "Projects",
      filters: { all: "All", web: "Web", ai: "AI", tools: "Tools" },
      code: "Code",
      demo: "Live demo",
    },
    experience: {
      title: "Experience & Education",
      items: [
        {
          date: "2026",
          title: "Computer Technology Intern (Classroom)",
          place: "Svay Rieng High School",
          desc: "Mentored vocational-track students in Computer Technology and guided a one-month practical tech project.",
        },
        {
          date: "2026",
          title: "Modern Full Stack Web Developer",
          place: "MasterIT",
          desc: "Frontend Mini Projects (React, Tailwind CSS, MongoDB).",
        },
        {
          date: "2025",
          title: "Mini E-Commerce Project",
          place: "KSIT",
          desc: "Built a full-stack e-commerce mini project with a team of four, covering product listings, cart management, and checkout.",
        },
        {
          date: "2025",
          title: "Web Developer Intern",
          place: "CheckinMe",
          desc: "Built internal tools with Laravel and Tailwind CSS.",
        },
      ],
    },
    contact: {
      title: "Contact",
      intro:
        "Have an idea or an opportunity? Send me a message and I'll reply soon.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      sent: "Thank you! Your message was sent.",
      error: "Something went wrong. Please try again or email me directly.",
    },
    footer: "All rights reserved.",
  },
  km: {
    nav: {
      about: "អំពីខ្ញុំ",
      skills: "ជំនាញ",
      projects: "ស្នាដៃ",
      experience: "បទពិសោធន៍",
      contact: "ទំនាក់ទំនង",
    },
    hero: {
      greeting: "សួស្តី ខ្ញុំគឺ",
      roles:
        "និស្សិតវិទ្យាសាស្ត្រកុំព្យូទ័រ អ្នកអភិវឌ្ឍន៍ Full Stack អ្នកស្រលាញ់ AI",
      tagline:
        "ខ្ញុំបង្កើតកម្មវិធីដែលស្អាត លឿន និងមានប្រយោជន៍ ហើយស្រលាញ់ការបម្លែងគំនិតទៅជាផលិតផលពិតប្រាកដ។",
      cta: "មើលស្នាដៃ",
      cv: "ទាញយក CV",
    },
    about: {
      title: "អំពីខ្ញុំ",
      bio: "ខ្ញុំជានិស្សិតជំនាញបច្ចេកវិទ្យាកុំព្យូទ័រនៅ វិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ស្ពឺ។ ខ្ញុំចូលចិត្តបង្កើតកម្មវិធីគេហទំព័រ ស្វែងយល់អំពី AI និងសិក្សាពីរបៀបដែលប្រព័ន្ធដំណើរការ។ គោលដៅរបស់ខ្ញុំគឺក្លាយជាវិស្វករកម្មវិធីដែលបង្កើតផលិតផលដែលមនុស្សស្រលាញ់។",
      education:
        "បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ kampong speu institute of technology ២០២៤–២០២៧",
      stats: [
        { value: "4+", label: "ឆ្នាំសិក្សា" },
        { value: "12", label: "គម្រោងបានបង្កើត" },
        { value: "20+", label: "បច្ចេកវិទ្យាបានរៀន" },
      ],
    },
    skills: {
      title: "ជំនាញ",
      groups: {
        languages: "ភាសាកូដ",
        frontend: "Frontend",
        backend: "Backend",
        databases: "មូលដ្ឋានទិន្នន័យ",
        tools: "ឧបករណ៍",
        cs: "មូលដ្ឋានវិទ្យាសាស្ត្រកុំព្យូទ័រ",
      },
    },
    projects: {
      title: "ស្នាដៃ",
      filters: { all: "ទាំងអស់", web: "គេហទំព័រ", ai: "AI", tools: "ឧបករណ៍" },
      code: "កូដ",
      demo: "មើលផ្ទាល់",
    },
    experience: {
      title: "បទពិសោធន៍ និងការសិក្សា",
      items: [
        {
          date: "2026",
          title: "ហាត់ការបច្ចេកវិទ្យាកុំព្យូទ័រ",
          place: "[វិទ្យាល័យស្វាយរៀង]",
          desc: "បានជួយណែនាំសិស្សផ្នែកបណ្តុះបណ្តាលវិជ្ជាជីវៈលើមុខវិជ្ជាបច្ចេកវិទ្យាកុំព្យូទ័រ និងបានដឹកនាំគម្រោងបច្ចេកវិទ្យាអនុវត្តជាក់ស្តែងរយៈពេលមួយខែ។",
        },
        {
          date: "2026",
          title: "អ្នកអភិវឌ្ឍន៍គេហទំព័រ Full Stack ទំនើប",
          place: "[MasterIT]",
          desc: "គម្រោងខ្នាតតូចផ្នែក Frontend (React, Tailwind CSS, MongoDB)។",
        },
        {
          date: "2025",
          title: "គម្រោង E-Commerce ខ្នាតតូច",
          place: "[KSIT]",
          desc: "បានបង្កើតគម្រោង E-Commerce (Full-stack) ខ្នាតតូចជាមួយក្រុមដែលមានសមាជិក ៤ នាក់ ដោយគ្របដណ្តប់លើការបង្ហាញបញ្ជីផលិតផល ការគ្រប់គ្រងកន្ត្រកទំនិញ និងការទូទាត់ប្រាក់។",
        },
        {
          date: "2025",
          title: "ហាត់ការអភិវឌ្ឍន៍គេហទំព័រ",
          place: "[CheckinMe]",
          desc: "បានបង្កើតវេបសាយដោយប្រើប្រាស់ Laravel និង Tailwind CSS។",
        },
      ],
    },
    contact: {
      title: "ទំនាក់ទំនង",
      intro: "មានគំនិត ឬឱកាសការងារ? សូមផ្ញើសារមកខ្ញុំ ហើយខ្ញុំនឹងឆ្លើយតបឆាប់ៗ។",
      name: "ឈ្មោះ",
      email: "អ៊ីមែល",
      message: "សារ",
      send: "ផ្ញើសារ",
      sending: "កំពុងផ្ញើ…",
      sent: "អរគុណ! សាររបស់អ្នកត្រូវបានផ្ញើហើយ។",
      error: "មានបញ្ហាកើតឡើង។ សូមព្យាយាមម្តងទៀត ឬផ្ញើអ៊ីមែលមកខ្ញុំដោយផ្ទាល់។",
    },
    footer: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
  },
};
