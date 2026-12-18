// Portfolio data synced with Kalingga Syafa Nagita's CV.
// favorite: true  -> tampil di tab Favorites

// CARA ISI FOTO & LINK PROJECT WEB:
// 1) Buat folder images/web/ di samping index.html, taruh screenshot di sana.
// 2) Isi "image" dengan path-nya, contoh: "images/web/smanti.png" (rasio 16:9 paling pas).
// 3) Isi "github" / "demo" dengan link lengkap (https://...). Kosong = tombolnya tidak muncul.
// 4) Jangan tampilkan data pribadi di screenshot (nama, NIM, email). Blur dulu.
const TECH_PROJECTS = [
  {
    id: "define-website",
    title: "DEFINE Business Plan Website",
    subtitle: "DEFINE Business Plan Competition · UNDIP",
    category: "web",
    badge: "🏆 Competition",
    visual: "site",
    role: "Web Developer & Brand Designer",
    period: "Jun – Sep 2025",
    metric: "Semifinalist",
    stack: ["Responsive Web", "Branding", "Packaging"],
    summary:
      "Built a responsive website to present our sustainable business proposal and designed the product logo and packaging. The team reached the semifinal.",
    highlights: [
      "Created and developed a responsive website for the business presentation.",
      "Designed the product logo and packaging for the sustainable business proposal.",
      "Semifinalist, June – September 2025.",
    ],
    // FOTO: screenshot halaman utama website DEFINE (tampilan laptop, 1280x720). Simpan di images/web/define.png lalu tulis path-nya (kosong = ilustrasi otomatis).
    image: "",
    // LINK GitHub: repo website (hanya kalau boleh publik)
    github: "",
    // LINK Demo: URL website kalau masih online
    demo: "",
  },
  {
    id: "this-portfolio",
    title: "This Portfolio Website",
    subtitle: "Personal Project",
    category: "web",
    badge: "🌱 Personal",
    visual: "site",
    role: "Designer & Developer",
    period: "2025 – 2026",
    metric: "Best Portfolio Web Dev ’25",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    summary:
      "My own portfolio site, built with plain HTML, CSS and JavaScript. An earlier version won Best Portfolio Web Dev at PORSCHE KBMDSI FILKOM UB 2025.",
    highlights: [
      "Designed the look, the content and every interaction myself, including the order form that opens WhatsApp.",
      "All projects and experience live in one data file, so adding new work is quick.",
      "Light and dark theme, and works on phones.",
    ],
    // FOTO: screenshot bagian atas web ini (hero + judul). Simpan di images/web/portfolio.png lalu tulis path-nya (kosong = ilustrasi otomatis).
    image: "",
    // LINK GitHub: repo web ini (opsional)
    github: "",
    // LINK Demo: alamat web ini
    demo: "https://portfolio-kalingga.vercel.app",
  },
  {
    id: "smanti-connect",
    title: "SMANTI Connect (LMS)",
    subtitle: "SMA Negeri 3 Malang · Capstone Project",
    category: "web",
    badge: "🎓 Course project",
    visual: "api",
    role: "Backend Developer & Technical Coordinator",
    team: "Team B8 (5-person team)",
    period: "2026",
    metric: "3 Roles · <80% Alert Engine",
    stack: [
      "Node.js",
      "Express 5",
      "Supabase",
      "PostgreSQL",
      "React",
      "Vite",
      "React Router",
      "Git/GitHub",
    ],
    summary:
      "Built the full attendance and notification REST API for a 5-person team’s Parent Monitoring & Attendance module serving teacher, student, and parent roles.",
    highlights: [
      "Designed and implemented REST endpoints for per-session attendance with teacher-controlled open/close states and corrections.",
      "Built automatic daily, per-subject, and monthly attendance calculations with automated alerts when attendance drops below 80%.",
      "Wrote dozens of automated test scenarios for the attendance backend and coordinated shared GitHub branch & pull request workflows.",
    ],
    // FOTO: screenshot tampilan absensi atau hasil API di Postman (blur data siswa). Simpan di images/web/smanti.png lalu tulis path-nya (kosong = ilustrasi otomatis).
    image: "",
    // LINK GitHub: repo tim (hanya kalau public)
    github: "",
    // LINK Demo: kosongkan
    demo: "",
  },
  {
    id: "psik-filkom",
    title: "PSIK FILKOM Publication System",
    subtitle: "Software Management Development · Final Project",
    category: "web",
    badge: "🎓 Course project",
    visual: "workflow",
    role: "Software Requirements Engineer & Back-End Developer",
    team: "Course Project",
    period: "2026",
    metric: "Structured Editorial Pipeline",
    stack: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "JavaScript", "Vite", "Cypress", "Git"],
    summary:
      "Web-based publication workflow system built to manage FILKOM publication content, meant to replace fragmented personal-message coordination.",
    highlights: [
      "Gathered and documented formal software requirements for managing FILKOM publication content.",
      "Designed a structured workflow for submitting, validating, managing, and tracking publication status.",
      "Developed the system’s back-end with Laravel and MySQL alongside Tailwind CSS, Vite, and Cypress.",
    ],
    // FOTO: screenshot alur submit/validasi konten atau dashboard admin. Simpan di images/web/psik.png lalu tulis path-nya (kosong = ilustrasi otomatis).
    image: "",
    // LINK GitHub: repo (hanya kalau public)
    github: "",
    // LINK Demo: kosongkan
    demo: "",
  },
  {
    id: "kbmdsi-attendance",
    title: "KBMDSI Duty Attendance System",
    subtitle: "KBMDSI FILKOM UB · Self-Directed Project",
    category: "web",
    badge: "🎓 Student project",
    visual: "attendance",
    role: "Full-Stack Developer",
    team: "Individual",
    period: "2026",
    metric: "Photo Proof · Recaps · Schedules",
    stack: ["Laravel 12", "PHP 8.2", "MySQL", "Tailwind CSS", "JavaScript", "Vite", "Git"],
    summary:
      "Web-based digital duty attendance platform for KBMDSI FILKOM UB members, meant to replace manual WhatsApp tracking with a structured workflow.",
    highlights: [
      "Built end-to-end features for attendance photo upload, leave requests, automated attendance recaps, and duty schedule management.",
      "Designed to replace ad-hoc manual attendance tracking via WhatsApp with a centralized Laravel 12 + MySQL web workflow.",
    ],
    // FOTO: screenshot halaman absen atau rekap (blur nama orang). Simpan di images/web/kbmdsi.png lalu tulis path-nya (kosong = ilustrasi otomatis).
    image: "",
    // LINK GitHub: repo (hanya kalau public)
    github: "",
    // LINK Demo: kosongkan
    demo: "",
  },
  {
    id: "fashion-ecommerce",
    title: "Fashion E-Commerce Web App",
    subtitle: "Web Programming Course · Final Project",
    category: "web",
    badge: "🎓 Course project",
    visual: "commerce",
    role: "Back-End Developer",
    team: "Course Project",
    period: "2025",
    metric: "In-App Wallet & Virtual Account",
    stack: ["Laravel 12", "PHP", "Laravel Breeze", "MySQL", "Tailwind CSS", "Vite", "JavaScript"],
    summary:
      "Back-end architecture for a multi-store fashion e-commerce platform with authentication, wallet balances, and Virtual Account payment flows.",
    highlights: [
      "Implemented user authentication using Laravel Breeze alongside product and store management.",
      "Built transaction processing, an in-app wallet system, and Virtual Account payment workflows in Laravel 12 & MySQL.",
    ],
    // FOTO: screenshot halaman produk atau checkout. Simpan di images/web/fashion.png lalu tulis path-nya (kosong = ilustrasi otomatis).
    image: "",
    // LINK GitHub: repo (hanya kalau public)
    github: "",
    // LINK Demo: kosongkan
    demo: "",
  },
  {
    id: "netquest-game",
    title: "NetQuest: A Data Packet’s Journey",
    subtitle: "Multimedia, Game & Mobile Learning · Final Project",
    category: "game",
    badge: "🎓 Course project",
    visual: "game",
    role: "Game Designer & Developer",
    team: "Course Project",
    period: "2026",
    metric: "2D Platformer · TCP/IP Learning",
    stack: ["Construct 2", "2D Game Design", "TCP/IP Education"],
    summary:
      "A 2D educational platformer that teaches TCP/IP networking concepts through NPC dialogue, puzzles, and interactive quizzes.",
    highlights: [
      "Designed core gameplay loops, levels, NPC dialogues, and knowledge-check quizzes around TCP/IP concepts.",
      "Built and packaged as an interactive 2D platformer in Construct 2 for the Multimedia, Game, and Mobile-Based Learning Systems course.",
    ],
    // FOTO: screenshot gameplay satu level. Simpan di images/web/netquest.png lalu tulis path-nya (kosong = ilustrasi otomatis).
    image: "",
    // LINK GitHub: repo atau kosongkan
    github: "",
    // LINK Demo: link game kalau di-upload, misalnya itch.io
    demo: "",
  },
];

const SKILL_GROUPS = [
  {
    id: "creative",
    label: "UI/UX, Design & Game",
    icon: "🎨",
    accent: "pink",
    items: [
      "Figma",
      "Canva",
      "CapCut",
      "Construct 2",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "ibis Paint",
    ],
  },
  {
    id: "backend",
    label: "Web & Back-End",
    icon: "⚙️",
    accent: "blue",
    items: [
      "PHP",
      "Laravel 12",
      "Laravel Breeze",
      "Node.js",
      "Express 5",
      "React",
      "React Router",
      "JavaScript",
      "Java",
      "Tailwind CSS",
      "Vite",
    ],
  },
  {
    id: "data",
    label: "Database, Testing & Ops",
    icon: "🗄️",
    accent: "mint",
    items: [
      "MySQL",
      "PostgreSQL",
      "Supabase (Auth & DB)",
      "Cypress",
      "Git",
      "GitHub",
      "DBeaver",
      "Vercel",
      "Laragon",
      "XAMPP",
      "VS Code",
    ],
  },
  {
    id: "network",
    label: "Networking Basics (Course)",
    icon: "🌐",
    accent: "sun",
    items: [
      "Cisco Packet Tracer",
      "Wireshark",
      "VLAN & 802.1Q",
      "NAT / PAT",
      "SSH",
      "VLSM Subnetting",
    ],
  },
];

const COMPETITIONS = [
  {
    title: "Best Portfolio Web Dev — PORSCHE KBMDSI FILKOM UB 2025",
    badge: "🏆 Best Portfolio",
    period: "October 2025",
    detail: "Recognized for Best Portfolio Web Development at PORSCHE KBMDSI FILKOM UB 2025.",
  },
  {
    title: "LKTIN FILM (Festival Ilmiah Mahasiswa) UNS 2025",
    badge: "🥉 Top 10 National Finalist",
    period: "Dec 2024 – Apr 2025",
    detail:
      "Created UI/UX design and interactive mobile application prototype (Ecom-C); selected among Top 10 national submissions.",
  },
  {
    title: "DEFINE Business Plan Competition UNDIP",
    badge: "✨ Semifinalist",
    period: "Jun – Sep 2025",
    detail:
      "Designed product logo and packaging for sustainable business proposal (Drakes) and built a responsive website for business presentation.",
  },
  {
    title: "AKSEN 2025 Poster Competition UNS",
    badge: "🎨 National Participant",
    period: "July 2025",
    detail:
      "Independently designed a thematic digital illustration poster focusing on visual storytelling for national competition.",
  },
  {
    title: "LKTI BIOLEXION ITB 2025",
    badge: "💡 Participant",
    period: "Dec 2024 – Feb 2025",
    detail:
      "Developed application prototype and UI/UX design (WildLens) for health-related innovation and scientific proposal presentation.",
  },
];

const EDUCATION = [
  {
    school: "Universitas Brawijaya",
    location: "Malang, East Java",
    degree: "Bachelor of Information Technology Education (FILKOM)",
    period: "Aug 2024 – Present",
    note: "5th-semester student focusing on back-end web development (Laravel, Node.js, MySQL/PostgreSQL), software requirements, multimedia, and design.",
  },
  {
    school: "SMAN 1 Tawangsari",
    location: "Sukoharjo, Central Java",
    degree: "Science Major",
    period: "2021 – 2024",
    note: "OSIS Leadership & Political Organization Section Chair, Paskibra Documentation & Editing, and Chief Executive of Galaxia SMANTA Expo.",
  },
];

const PROJECTS = [
  {
    title: "Open Registration Instastory Design",
    category: "igs",
    image: "IGS/Instagram story oprec fl.png",
    link: "https://drive.google.com/file/d/1gJ5heyBdpvQt8uAGnwzSckcDPQYYCTWG/view?usp=drive_link",
    description:
      "Design an Instagram story announcing the open registration period for futsal and basketball teams participating in the FILKOM League 2025 event.",
  },
  {
    title: "Launching Magazine",
    category: "poster",
    image: "Pamflet/Magajin Poster (2).png",
    link: "https://drive.google.com/file/d/17Du9vGRgYUVtGabjm9J5SqJsr5KU41Jb/view?usp=drive_link",
    description:
      "This is a poster designed to announce the launch of the first volume of the KBMDSI (Keluarga Besar Mahasiswa Departemen Sistem Informasi) magazine, created by the Navakara cabinet.",
  },
  {
    title: "Frame Instastory Design",
    category: "igs",
    image: "IGS/IGS QnA.png",
    link: "https://drive.google.com/file/d/1JUw1HFzBGz35b5cPv4xqhglt5LtEzE5I/view?usp=drive_link",
    description:
      "This is an Instagram story frame design for the Q&A section at the Hology 8.0 event organized by SGE FILKOM UB.",
  },
  {
    title: "Open Registration Poster",
    category: "poster",
    image: "Pamflet/Poster FIX.png",
    link: "https://drive.google.com/file/d/1RZSKN635XCN-r3c309XHXY9xA1faWLPK/view?usp=drive_link",
    description:
      "This is a poster design for the open registration of participants in the ASCEND 2.0 competition, which is being held by the PIT and PSDM departments of KBMDSI UB.",
  },
  {
    title: "NutriLife Website",
    category: "uiux",
    image: "ui ux/Untitled design (43).png",
    link: "https://www.figma.com/design/f7DvkKrdyav2vcGBnpEex2/Project-PAP?node-id=0-1&t=arm4kj0OfTHo33oZ-1",
    description:
      "This is the design for the NutriLife website, which provides education on balanced nutrition. It was created to fulfill the final assignment for the User Interface Design course.",
  },
  {
    title: "Drakes Website",
    category: "uiux",
    image: "ui ux/Untitled design (38).png",
    link: "https://drive.google.com/drive/folders/10OzOHgZwc2_mNT6-OFb9WNavMrXEChEe?usp=drive_link",
    description:
      "This is the design for the Drakes website, which provides information about processed dragon fruit and soursop leaf products. It was created for the DEFINE Business Plan Competition held by Diponegoro University.",
  },
  {
    title: "Feed Instagram PILKETOS",
    category: "feed",
    image: "Feed MockUp/5.png",
    link: "https://drive.google.com/file/d/1Bdc2QAimiEzHMcqtGPaAegP6VNz91zTi/view?usp=drive_link",
    description:
      "These are mockups and Instagram feed designs for the SMA Negeri 1 Tawangsari student council president election held during the 2022/2023 academic year.",
  },
  {
    title: "Feed Instagram FILKOM League",
    category: "feed",
    image: "Feed MockUp/4.png",
    link: "https://www.instagram.com/filkom.league?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    description:
      "Design an Instagram feed to announce the match results and Most Valuable Player (MVP) players at the FILKOM 2025 league event.",
    favorite: true,
  },
  {
    title: "Pre-Order Instastory Design",
    category: "igs",
    image: "IGS/PO JERSEY BASKET PTI.png",
    link: "https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MzQzMTE3ODk0MDg4MzUy?story_media_id=3641027149488303977_57622778886&igsh=a2ZrcGNkajRkcWRy",
    description:
      "Design an Instagram story for the pre-order of jerseys for each non-player study program at the FILKOM 2025 league event.",
  },
  {
    title: "Banner",
    category: "banner",
    image: "banner/BriLink Banner (1).png",
    link: "https://drive.google.com/file/d/1vxf-J1lWt_fa5vzeQEcYd00hOK0Q3aHH/view?usp=drive_link",
    description:
      "Professional banner design for BRILink showcasing modern financial services with clean typography and corporate branding elements.",
  },
  {
    title: "Event Banner Dies Natalis SMAN 1 Tawangsari",
    category: "banner",
    image: "banner/ArkanantA (1).png",
    link: "https://drive.google.com/file/d/1RYPy6YThPVlc-aiBgQE-itUz64uG_yN4/view?usp=drive_link",
    description:
      'Design a banner for the stage backdrop at SMA Negeri 1 Tawangsari\'s 40th anniversary event with the theme "ARKANANTA."',
  },
  {
    title: "World Million Trees Day Banner",
    category: "banner",
    image: "banner/Hari Sejuta Pohon Sedunia.png",
    link: "https://drive.google.com/file/d/1a8YbfrwypYl4CmxjITdACSU5RXiA3GwB/view?usp=drive_link",
    description:
      "Design a banner for the backdrop of the competition and tree-planting event held to commemorate World Tree Day 2023 at SMA Negeri 1 Tawangsari."
  },
  {
    title: "SMANTA GOWES Banner",
    category: "banner",
    image: "banner/SMANTA (1).png",
    link: "https://drive.google.com/file/d/1P35XtAILmWkCilBPFKCue_Sau9XGvn0r/view?usp=drive_link",
    description:
      "This is a banner design for the SMANTA GOWES event, which is part of SMA Negeri 1 Tawangsari's 40th anniversary celebrations.",
  },
  {
    title: "Ramadhan Banner",
    category: "banner",
    image: "banner/Buka Bersama.png",
    link: "https://drive.google.com/file/d/1fk_kOW71OzuED6VS2rNgQ7BARu_cpCWF/view?usp=drive_link",
    description:
      "Design a banner for the backdrop of the 2023 Iftar event for alumni, retirees, and administrators of the Mandala Yudha organization at SMA Negeri 1 Tawangsari.",
  },
  {
    title: "Banner SKUTER Malang Goes to School",
    category: "banner",
    image: "banner/Skuter Malang (1).png",
    link: "https://drive.google.com/file/d/1sOdV-FaW7aWv7ro5cZ0mly6zuhAJrkgJ/view?usp=drive_link",
    description:
      'The design of the banner stand for the "SKUTER Goes to School" event, which will be held at several high schools in Sukoharjo Regency.',
  },
  {
    title: 'Banner "Sang Gedhang"',
    category: "banner",
    image: "banner/1.png",
    link: "https://drive.google.com/file/d/17_C8gWvpRqXxPfdqhgMFYYXk6QlYOZJN/view?usp=drive_link",
    description:
      'This banner stand was designed for the business "Sang Gedhang," which offers modern, banana-based products. The playful, bright, and energetic visual approach was created to attract the attention of young consumers and Gen Z.',
  },
  {
    title: "Pre-Order T-Shirt",
    category: "poster",
    image: "Pamflet/Add a heading.png",
    link: "https://drive.google.com/file/d/1WDXRtOBsHmnwiyofuKpfOdCKyEpdaFzr/view?usp=drive_link",
    description:
      "Design a poster for pre-order T-shirts commemorating the 40th anniversary of SMA Negeri 1 Tawangsari.",
  },
  {
    title: "Feeds Instagram WAJAR 3.0",
    category: "feed",
    image: "Feed MockUp/3.png",
    link: "https://www.instagram.com/wajar.kbmdsi?igsh=MWN4bmdmMGs3bmIwMA==",
    description:
      "This is the Instagram feed design for the WAJAR (Mahasiswa Mengajar) 3.0 event, which was organized by the KP KBMDSI department of the Navakara cabinet FILKOM UB.",
  },
  {
    title: "Indonesia's 78th Independence Day",
    category: "poster",
    image: "Pamflet/17 an.png",
    link: "https://drive.google.com/file/d/1CpksHgQeNZkvtq5wRClQp91izNGj7gB7/view?usp=drive_link",
    description:
      "This poster was designed to celebrate Indonesia's 78th Independence Day. It is intended to provide information about a series of children's competitions and a Tirakatan (traditional ceremony), held in the community.",
  },
  {
    title: "Open Recruitment Poster",
    category: "poster",
    image: "Pamflet/OPEN.png",
    link: "https://drive.google.com/file/d/1Y0nCVGChH_FSj3sVLyCyIzFcMygniksY/view?usp=drive_link",
    description:
      "This poster was created to share information about recruiting staff for the SOS (Synergy of Symphony) committee. SOS is an orientation activity for the Information Systems Department at FILKOM UB.",
  },
  {
    title: "Frame Instastory FIGTIS",
    category: "igs",
    image: "IGS/Instagram story - 1.png",
    link: "https://drive.google.com/file/d/1H-bio3AqvLzgP4iiwGBd63Jx6nw1M4BK/view?usp=drive_link",
    description:
      "This design was created as an Instagram Story template to celebrate the departure of the KBMDSI (Keluarga Besar Mahasiswa Departemen Sistem Informasi) SwaraShakti Cabinet administrators. This design is used to create a frame for live reports of the event.",
  },
  {
    title: "Instastory PILKETUM",
    category: "igs",
    image: "IGS/1.png",
    link: "https://drive.google.com/file/d/16zQx40uO4ePZ9AFSmB7nNXaFMnfv2-d0/view?usp=drive_link",
    description:
      "This Instagram story was designed to inform viewers about the election of the Mandala Yudha organization's chairperson at Tawangsari State Senior High School 1.",
  },
  {
    title: "Feed Open Registration",
    category: "feed",
    image: "Feed MockUp/1.png",
    link: "https://www.instagram.com/skillcultivation.ub?igsh=bnE2ZzF1Yjd2eTF5",
    description:
      "The Instagram feed is designed to inform participants about open registration for the ASCEND 2.0 competition, which is organized by the PIT and PSDM departments of KBMDSI FILKOM UB.",
  },
  {
    title: "Feed Mandala Yudha",
    category: "feed",
    image: "Feed MockUp/10.png",
    link: "https://www.instagram.com/mandalayudha_id?igsh=MTllMDhreWJkYTB6ag==",
    description:
      "From 2022 to 2023, I created a design for the Instagram feed of the Mandala Yudha organization at SMA Negeri 1 Tawangsari. The design includes several organizational activities and the organizational structure.",
  },
  {
    title: "Wildlens Apps",
    category: "uiux",
    image: "ui ux/wildlens.png",
    link: "https://www.figma.com/design/c0B0fyl2oaz95AlmbQwIA7/Biolex?node-id=30-2&t=dKZQr8EYmOFysQN9-1",
    description:
      "This is the UI design for the WildLens mobile app, which is an animal detection application. The design was used in the BIOLEXION LKTI competition, which was held by the Bandung Institute of Technology.",
  },
  {
    title: "Ecom-C Apps",
    category: "uiux",
    image: "ui ux/poster ecom-c (15).png",
    link: "https://www.figma.com/design/B6Uu5L97acMxP1Ojyzr3SM/Ecom-C?node-id=465-646&t=GOA6QlndukgPcpBO-1",
    description:
      "This is the UI design for the Ecom-C mobile app, which is used for recording, buying, and selling maggots. This design was submitted to the LKTIN FILM 2025 competition, which was held by Sebelas Maret University.",
  },
  {
    title: "Indonesia's 77th Independence Day",
    category: "poster",
    image: "Pamflet/Semarak Kemerdekaan.png",
    link: "https://drive.google.com/file/d/18xu7jwHzkpM8qW4mFCt1C7KgVdjJIytX/view?usp=drive_link",
    description:
      "This poster was designed in celebration of Indonesia's 77th Independence Day. It provides information about competitions for children and mothers, as well as the traditional Tirakatan community ceremony.",
  },
  {
    title: "Activity Information Poster",
    category: "poster",
    image: "Pamflet/pamflet1.png",
    link: "https://drive.google.com/drive/folders/1WmvjJcXYUpgToSNm5-SRLMkGlE4S4zvB?usp=drive_link",
    description:
      "This poster was designed to inform people about the activities that will be carried out in commemoration of World Tree Day 2023 at SMA Negeri 1 Tawangsari.",
  },
  {
    title: "Instastory Announcement",
    category: "igs",
    image: "IGS/Debat.png",
    link: "https://drive.google.com/file/d/1PSMnKzXfR2RqxZprejnFcESB9J8OS92f/view?usp=drive_link",
    description:
      "This Instagram story was designed to announce the winners of the SMA Negeri 1 Tawangsari student council chairperson and vice chairperson election for the 2023/2024 term.",
  },
  {
    title: "Ramadhan Gathering Invitation",
    category: "igs",
    image: "IGS/Tambahkan judul.png",
    link: "https://drive.google.com/file/d/1dWLjxRRmjB770xkGGiE1055ARaUKiy4q/view?usp=drive_link",
    description:
      "The Instagram story was designed to share information about the Buka Puasa Bersama invitation, which is part of Mandala Yudha SMA Negeri 1 Tawangsari's annual agenda.",
  },
  {
    title: "Feed MPLS 2023",
    category: "feed",
    image: "Feed MockUp/7.png",
    link: "https://drive.google.com/file/d/1p9ykRreWlh1mZHOVaDC5fn81h5CE3NEU/view?usp=drive_link",
    description:
      "The Instagram feed is designed to provide information about the school environment orientation period at SMA Negeri 1 Tawangsari for the 2023/2024 academic year.",
  },
  {
    title: "Open Recruitment OSMANTA",
    category: "feed",
    image: "Feed MockUp/6.png",
    link: "https://drive.google.com/file/d/1OO0sdnK_cRCLLzhqaFNk3P_jZpw6zUPh/view?usp=drive_link",
    description:
      "The Instagram feed is designed to provide information about the open recruitment of student council members at SMA Negeri 1 Tawangsari for the 2023/2024 term.",
  },
  {
    title: "Classmeet Poster's",
    category: "poster",
    image: "Pamflet/pamflet7.png",
    link: "https://drive.google.com/drive/folders/1Pr38KNx8jS1I_2qJy3PoZeDL4DleBbaF?usp=drive_link",
    description:
      "This poster was designed to provide information about the series of activities organized by the Student Council of State Senior High School 1 Tawangsari for Class Meeting and Marketing Day in 2023.",
  },
  {
    title: "SABI Apps",
    category: "uiux",
    image: "ui ux/Screenshot 2025-07-24 182819.png",
    link: "https://drive.google.com/drive/folders/1y3eaNojdMo53pXqSABBQBYqMpJXVbBF9?usp=drive_link",
    description:
      "This is the UI design for the SABI application, a waste exchange and recording program. This design was created for an internal assignment with the RAION Community FILKOM UB SME.",
  },
  {
    title: "Re-Design SiApel",
    category: "uiux",
    image: "ui ux/Redesign.png",
    link: "https://drive.google.com/drive/folders/112emPZ-6HuXck6Ti3NqeN8miPK1rEvJm?usp=drive_link",
    description:
      "This is a redesign of the mobile version of the SiApel Malang City website, which is an administrative service website for the city of Malang. This design was created to fulfill the final assignment for the User Interface Design course.",
      favorite: true,
  },
  {
    title: "Student Council Campaign Poster",
    category: "poster",
    image: "Pamflet/pamflet9.png",
    link: "https://drive.google.com/drive/folders/1HuOL8CsKm_FTevDnZmi5R92y3BuEG-YM?usp=drive_link",
    description:
      "This poster was designed as part of a visual campaign for the candidates running for Chair and Vice Chair of the Student Council for the 2023/2024 term. It aims to attract students' attention.",
  },
  {
    title: "Instastory Frame SKUTER",
    category: "igs",
    image: "IGS/Filter Skuter.png",
    link: "https://drive.google.com/file/d/1ILGm8m-bRO_9LZwAjV4hxzamqF9uuEaA/view?usp=drive_link",
    description:
      'Design an Instagram Story template for live reports on the "SKUTER Goes to School" event, which will be held at several schools in Sukoharjo Regency.',
  },
  {
    title: "Template Instastory SongFess",
    category: "igs",
    image: "IGS/SONGFESS.png",
    link: "https://drive.google.com/file/d/1J3P7092FgcGXwFmsenBmkprUi6hvygjp/view?usp=drive_link",
    description:
      "Design an Instagram Story template for the ETERSCIO Instagram account (the account for the 12th grade science class at Tawangsari 1 Public High School) to create SongFess (Song Menfess), which was trending at the time.",
  },
  {
    title: "Classmeet Documentation Feeds",
    category: "feed",
    image: "Feed MockUp/8.png",
    link: "https://drive.google.com/file/d/1qTwfOFTjXWXx79KFmnqXzvQfcpGck_Jd/view?usp=drive_link",
    description:
      "The Instagram feed is designed to share documentation of the excitement of class meetings and marketing days at SMA Negeri 1 Tawangsari in 2023.",
  },
  {
    title: "Announcement Instastory",
    category: "igs",
    image: "IGS/SKUTER (5).png",
    link: "https://drive.google.com/file/d/1bdLNEoIPcDfVcVRyuFrEXP0oCye7GZq6/view?usp=drive_link",
    description:
      "The Instagram story was designed to announce that SKUTER will have a booth at the BERKEMAS #11 event, which will be held at SMA Negeri 1 Sukoharjo.",
  },
  {
    title: "Birthday Instastory",
    category: "igs",
    image: "IGS/Add a heading.png",
    link: "https://drive.google.com/file/d/1iGag50MX7MDf_MPm7zizU-0Y4e6iPySR/view?usp=drive_link",
    description:
      "This Instagram story was designed to commemorate Reva Fidela's (now ex member JKT48) 17th birthday in 2023.",
  },
  {
    title: "Birthday Instastory",
    category: "igs",
    image: "IGS/L18rarianOfFreydom.png",
    link: "https://drive.google.com/file/d/1aZClYNjXdE7O8_tdjHexYdK76IDlTsO0/view?usp=drive_link",
    description:
      "This Instagram story was designed to commemorate JKT48 member Freyanashifa's 18th birthday in 2024.",
  },
  {
    title: "Kartini's Day Instastory",
    category: "igs",
    image: "IGS/charlie & katie are.png",
    link: "https://drive.google.com/file/d/1UpvBHeCO6oD_zGceU435bhFH3lZC7eiw/view?usp=drive_link",
    description:
      "This is an Instagram story design created to commemorate Kartini Day in 2023 for the Mandala Yudha Instagram account.",
  },
  {
    title: "Announcement Instastory",
    category: "igs",
    image: "IGS/pemenang.png",
    link: "https://drive.google.com/file/d/1c1pHAyZZmjZmyURdMVji8Ev1zkVNZzQo/view?usp=drive_link",
    description:
      "This Instagram story was designed to announce the winners of the creative video competition held in commemoration of World Tree Day 2023 at SMA Negeri 1 Tawangsari.",
  },
  {
    title: "Template Birthday Instastory",
    category: "igs",
    image: "IGS/HAPPY BIRTHDAY.png",
    link: "https://drive.google.com/file/d/1KZRHG5s7p-QIjD87B9TPgImsp0wptWZY/view?usp=drive_link",
    description:
      "This is an Instagram story template design to wish all 12th grade Mathematics and Science 1 students at Tawangsari 1 State High School a happy birthday.",
  },
  {
    title: "Indonesia Independence Day",
    category: "igs",
    image: "IGS/Dirgahayu.png",
    link: "https://drive.google.com/file/d/1ug8PRtLXqvXHeOB8pZNcJKxa0nUTbrsn/view?usp=drive_link",
    description:
      "Instagram Story design commemorating Indonesia's 78th Independence Day for the Mandala Yudha Instagram account.",
  },
  {
    title: "Islamic New Year Instastory",
    category: "igs",
    image: "IGS/Tahun Baru Islam.png",
    link: "https://drive.google.com/file/d/1ynesJo3vd1C8LrGpT9Uqy4rmtJwkJbVn/view?usp=drive_link",
    description:
      "This is an Instagram story designed to commemorate the Islamic New Year 1445H for the Mandala Yudha Instagram account.",
  },
  {
    title: "Instastory Coming Soon",
    category: "igs",
    image: "IGS/IGS CS SOS.png",
    link: "https://drive.google.com/file/d/1v11BH2P6CMjPoh1wgHTkupB2lroLmDTf/view?usp=drive_link",
    description:
      "This is an Instagram story designed to announce the upcoming Synergy of Symphony and Shaping the Future 2025 events. These are orientation programs for the Information Systems Department at FILKOM UB.",
  },
  {
    title: "Template Instastory Announcement",
    category: "igs",
    image: "IGS/IGS Announcement.png",
    link: "https://drive.google.com/file/d/1k_TRV84nB2u5d1f3DGEdPPemsEHCuqyP/view?usp=drive_link",
    description:
      "Design an Instagram Story template to share information about the Hology 8.0 event organized by SGE FILKOM UB.",
  },
  {
    title: "Template Birthday Instastory 2",
    category: "igs",
    image: "IGS/Bday template.png",
    link: "https://drive.google.com/file/d/1iNFoXzQrxKgYttFjlX4YKcC4ogRbsgRa/view?usp=drive_link",
    description:
      "Design an Instagram Story template to wish all members of SKUTER Malang a happy birthday. SKUTER Malang is a regional student forum organization from Sukoharjo Regency.",
  },
  {
    title: "ECOM-C's Poster",
    category: "poster",
    image: "Pamflet/poster ecom-c (16).png",
    link: "https://drive.google.com/file/d/1aXkmGBHFMZp5I3GerHcEI7Gdc9Duqz5k/view?usp=drive_link",
    description:
      'This is a poster design for the ECOM-C application, which is used for Expo activities at the 2025 UNS "Festival Ilmiah Mahasiswa" (FILM) competition.',
      favorite: true,
  },
  {
    title: "SABI's Poster",
    category: "poster",
    image:
      "Pamflet/SABI – Sampah Bisa Jadi Berarti SABI adalah aplikasi inovatif yang membantu kamu mengelola sampah dengan lebih mudah dan bermanfaat. Dengan fitur seperti tukar poin jadi uang, donasi, marketplace .png",
    link: "https://drive.google.com/file/d/1PXgwHNm6tfVq9h_CAcHYoT6vucuA296r/view?usp=drive_link",
    description:
      "This is the poster design for the SABI application, which was used for a presentation at the RAION Community FILKOM UB SME internship.",
  },
  {
    title: "Infographic Poster",
    category: "poster",
    image: "Pamflet/Automasi Update dan Instalasi Software Menggunakan Scripting OS di Windows.png",
    link: "https://drive.google.com/file/d/1yiRIQggbpnLBDBoHCJLTi2NacfNO71D1/view?usp=drive_link",
    description:
      "This infographic poster was designed to explain the importance of scripting and OS automation in technology and fulfill the requirements of the Platform Technology course.",
      favorite: true,
  },
  {
    title: "Infographic Poster 2",
    category: "poster",
    image: "Pamflet/Infografis Project Akhir Agama Kel 4  (1).png",
    link: "https://drive.google.com/file/d/1hBIjQKAFFexWn75v3ShQCVodhkJKHWAF/view?usp=drive_link",
    description:
      "This infographic poster was designed to explain the results of a student survey for a final assignment in an Islamic Studies course.",
  },
  {
    title: "Hidden Treasure Feed",
    category: "feed",
    image: "Feed MockUp/Feed MockUp.png",
    link: "https://drive.google.com/file/d/171TLmVtz1EmBaZxetDIWuvut1nAMSsMB/view?usp=drive_link",
    description:
      'The Instagram feed was designed to fulfill the faculty orientation assignment, which had the theme "Hidden Treasures of My Faculty."',
  },
  {
    title: "Recording What Is Almost Lost",
    category: "poster",
    image: "Pamflet/Identification (4).png",
    link: "https://drive.google.com/file/d/18fFYceJRWUp4N63hQBKSaegr_mBfCXWg/view?usp=sharing",
    description:
      "Design a poster with the theme “Digitalization of Conservation: Technology for a Lasting Legacy” for the AKSEN Poster Competition 2025, organized by HMJBD FEB Sebelas Maret University.",
    favorite: true,
  },
];

const EXPERIENCES = [
  {
    name: "Bincang – Bincang Skripsi",
    role: "Head of the documentation, design, and multimedia division",
    period: "May 2026",
    track: "creative",
    description:
      "Led the documentation, design, and multimedia division for the Bincang-Bincang Skripsi academic sharing event, overseeing visual deliverables and event documentation.",
  },
  {
    name: "Navisvara Expo",
    role: "Steering Committee",
    period: "October 2025 – January 2026",
    track: "leadership",
    description:
      "Served on the Steering Committee guiding planning, cross-division coordination, and execution quality across the Navisvara Expo timeline.",
  },
  {
    name: "KBMDSI Kabinet Navakara",
    role: "Expert staff of the information and communication media department",
    period: "February – December 2025",
    description:
      "As an expert staff member in the Media, Information, and Communication Department at KBMDSI FILKOM UB, I lead flagship programs such as the TikTok and Twitter initiatives. I am also responsible for designing the KBMDSI Magazine.",
  },
  {
    name: "Hology 8.0",
    role: "Creative Staff",
    period: "June - October 2025",
    description:
      "As a member of the Creative Division, I am responsible for creating the designs required for the Hology 8.0 event. These designs include Instagram feed and story designs, among others, and are created in accordance with requests from other divisions.",
  },
  {
    name: "SOS & STF 2025",
    role: "Deputy head of the documentation, design, and multimedia division",
    period: "June - October 2025",
    description:
      "As Deputy Chair of the Design and Documentation Division, I am responsible for dividing the division's tasks with the Division Chair, connecting staff with other divisions, resolving any issues that arise, and assisting other staff members with their duties.",
  },
  {
    name: "PKKMB & SA FILKOM 2025",
    role: "Student discipline (DISMA) staff",
    period: "June - October 2025",
    description:
      "As a member of the Student Discipline Division, I am responsible for maintaining order during PKKMB activities. Additionally, I am responsible for mobilizing and evacuating new students.",
  },
  {
    name: "FILKOM League 2025",
    role: "Documentation, design, and multimedia staff",
    period: "April - June 2025",
    description:
      "As a member of the Design and Documentation Division, I design and document activities during events. I also perform live editing to provide information about scores and MVPs during ongoing matches.",
  },
  {
    name: "Mahasiswa Mengajar (WAJAR) 3.0",
    role: "Deputy head of the documentation, design, and multimedia division",
    period: "April - May 2025",
    description:
      "As Deputy Chair of the Design and Documentation Division, I am responsible for dividing the division's tasks with the Division Chair, connecting staff with other divisions, resolving any issues that arise, and assisting other staff members with their duties.",
  },
  {
    name: "ASCEND 2.0",
    role: "Documentation, design, and multimedia staff",
    period: "April - May 2025",
    description:
      "As a member of the Design and Documentation Division, I am responsible for designing social media content and documenting event activities.",
  },
  {
    name: "Makrab PTI 24",
    role: "Steering Committee",
    period: "December 2024 - February 2025",
    description:
      "As the steering committee chair, I am responsible for monitoring the committee's overall performance, discussing issues with each coordinator, and providing feedback to improve and ensure the sustainability of the event.",
  },
  {
    name: "Demisioner SwaraShakti",
    role: "Documentation, design, and multimedia staff",
    period: "December 2024",
    description:
      "As a member of the Design and Documentation Division, I design social media content and document event activities. Additionally, I create designs for the Shakti Voice resignation book.",
  },
  {
    name: "Galaxia SMANTA Expo",
    role: "Chief executive officer",
    period: "July 2024 - January 2025",
    description:
      "As chief executive, I led and coordinated the SMA Negeri 1 Tawangsari Campus Expo, managing a committee of 42 people. I was responsible for strategic planning, coordinating across divisions, and ensuring that the event ran smoothly from preparation to evaluation. I successfully organized an expo that allowed students to learn about different colleges and their programs.",
  },
  {
    name: "PTI 24",
    role: "Vice Chair of the Class of 2024",
    period: "2024 - Present",
    description:
      "I assist the class president in coordinating activities for the 2024 Information Technology Education Study Program, which has about 90 members. I help resolve various internal and external issues and provide the latest information related to lectures, student activities, and competitions.",
  },
  {
    name: "KBMDSI Kabinet SwaraShakti",
    role: "Young staff of the information and communication media department",
    period: "October - December 2024",
    description:
      "As a young staff member, I participated in mentoring activities twice a week. I was also responsible for creating ID cards and lanyards for all young staff members. Additionally, I collaborated with the SwaraShakti Youth Cabinet staff team on creative initiatives that supported the organization's vision and mission.",
  },
  {
    name: "SKUTER Malang",
    role: "Publication, Design, and Documentation Division",
    period: "2024 - Present",
    description:
      "As a member of the Publication and Documentation Team at SKUTER MALANG, I document every activity carried out by the organization, create content for various social media platforms, and manage the organization's Instagram account. This role hones my visual storytelling, digital content management, and creative video production skills to increase the organization's engagement and awareness.",
  },
  {
    name: "Pamit Parti",
    role: "Event coordinator",
    period: "January - May 2024",
    description:
      "As an event coordinator, I am responsible for organizing the event from start to finish. This includes acting as the master of ceremonies' liaison officer, coordinating with the event division and other departments, communicating with vendors, and ensuring that the event runs smoothly.",
  },
  {
    name: "Arkananta",
    role: "Event coordinator",
    period: "March - December 2023",
    description:
      "As an event coordinator, I am responsible for organizing the event from start to finish. This includes acting as the master of ceremonies' liaison officer, coordinating with the event division and other divisions, communicating with vendors, and ensuring the event runs smoothly.",
  },
  {
    name: "Mandala Yudha 2022/2023",
    role: "Documentation and editing section",
    period: "2022 - 2023",
    description:
      "As part of the Publication, Design, and Documentation Division, I manage Mandala Yudha's Instagram and TikTok accounts. I also regularly create designs for special occasions and Instagram feeds for Mandala Yudha's activities. I am also responsible for documenting all of Mandala Yudha's activities.",
  },
  {
    name: "OSIS SMAN 1 Tawangsari 2022/2023",
    role: "Chairman of the section on political organization and leadership education",
    period: "2022 - 2023",
    description:
      "In this position, I supervise five members, who are divided into five work supervisors spread across five extracurricular activities at the school. I evaluate and supervise my members' performance and help resolve any issues that arise.",
  },
  {
    name: "OSIS SMAN 1 Tawangsari 2021/2022",
    role: "In charge of training and leadership work",
    period: "2021 - 2022",
    description:
      "In this position, I oversee the extracurricular activities of the Paskib Mandala Yudha club at the school. My duties include supervising these activities, evaluating work plans, and resolving issues as needed. I report on all of this at the OSIS general meeting and the school's extracurricular activities meeting.",
  },
  {
    name: "Karang Taruna Sarana Bangun Praja",
    role: "Treasurer of Savings and Loans",
    period: "2020 - 2024",
    description:
      "I manage residents' savings and loan records manually and digitally with a high degree of accuracy. I compile transparent monthly and annual financial reports for administrators and members and ensure that all cash inflows and outflows are accurately recorded. I also prepare and monitor the payment schedule for members' installments and coordinate with the Karang Taruna Chairman and other members to plan activities involving the organization's savings and loan funds.",
  },
];