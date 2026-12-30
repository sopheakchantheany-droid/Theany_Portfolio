// Portfolio data extracted & organized from Sopheak Chantheany's PDF portfolio.
// Headings and minor typos have been polished for clear category-to-category browsing.

window.PORTFOLIO_DATA = {
  profile: {
    name: "Sopheak Chantheany",
    role: "Media & Communication Student",
    university: "Royal University of Phnom Penh (RUPP)",
    location: "Phnom Penh, Cambodia",
    year: "2026",
    specialties: ["Social Media", "Communication", "Photography", "Visual Storytelling"],
    bio: "I am passionate about filmmaking, photography, documentary production, and visual storytelling. I am also interested in communication, exploring different perspectives, and creating meaningful content that connects with audiences. My goal is to grow as a creative storyteller in the media industry.",
    closingBio: "I continue developing my skills in filmmaking, documentary production, photography, video editing, and communication while gaining practical experience in the media industry. I am open to opportunities, creative collaborations, and internships in film production, visual storytelling, photography, videography, and communication.",
    linkedin: "Sopheak Chantheany",
    heroImage: "assets/hero-camera.webp",
    aboutImage: "assets/about-portrait.webp",
    casualImage: "assets/profile-casual.webp",
    stats: [
      { value: "2", label: "Internships" },
      { value: "8", label: "Featured Projects" },
      { value: "5", label: "Creative Categories" },
      { value: "4th", label: "Year at RUPP / DMC" }
    ]
  },

  categories: [
    { id: "all", label: "All Work", icon: "grid" },
    { id: "social-media", label: "Social Media & Content", icon: "share" },
    { id: "photography", label: "Photography", icon: "camera" },
    { id: "video", label: "Video & Documentary", icon: "film" },
    { id: "podcast", label: "Podcast & Research", icon: "mic" },
    { id: "design", label: "Graphic & Campaign Design", icon: "palette" }
  ],

  experiences: [
    {
      id: "nac",
      role: "Social Media Intern",
      organization: "National Archives of Cambodia",
      shortOrg: "National Archives",
      period: "August 2026 – November 2026",
      badge: "Media & Heritage",
      summary: "I developed practical skills in photography, videography, video editing, and social media content creation—producing short-form Reels, capturing event photos, and creating informative media materials about Cambodian history and cultural heritage.",
      highlights: [
        "Captured event photography, including the 100th Anniversary of the National Archives of Cambodia",
        "Recorded video footage and produced educational & promotional short-form Reels",
        "Edited visual content and planned informative storytelling about Cambodian history",
        "Coordinated media tasks and day-to-day social content workflows"
      ],
      image: "assets/exp-nac-portrait.webp",
      imageCaption: "At the National Archives of Cambodia — 100th Anniversary (1926–2026)",
      relatedProjectIds: ["nac-reels", "nac-event-photos"]
    },
    {
      id: "wedu",
      role: "Communication Intern",
      organization: "WEduabroad (WEduShare)",
      shortOrg: "WEduabroad",
      period: "October 2025 – January 2026",
      badge: "Certificate Earned",
      summary: "I gained practical experience in client communication, customer support, and administration tasks. I supported students throughout the study-abroad application process, responded to inquiries, handled concerns, updated client records, and built positive relationships with clients.",
      highlights: [
        "Guided clients smoothly through the study-abroad application process",
        "Responded to inquiries promptly and handled client concerns professionally",
        "Maintained and updated client records and administrative documentation",
        "Awarded Certificate of Achievement for dedicated service in the WEduShare Internship Program"
      ],
      image: "assets/exp-wedu-cert.webp",
      imageCaption: "Certificate of Achievement — WEduShare Internship Program (Oct 2025 – Jan 2026)",
      relatedProjectIds: []
    }
  ],

  projects: [
    {
      id: "echoes-of-legacy",
      title: "The Echoes of Legacy",
      khmerTitle: "អ្នកបន្តវេន",
      category: "video",
      categoryLabel: "Video & Documentary",
      origin: "University Project · RUPP / DMC",
      type: "Short Documentary",
      role: "Producer & Camera Operator",
      year: "2025–2026",
      cover: "assets/doc-poster.webp",
      coverFit: "cover",
      coverPos: "center top",
      tagline: "A mini-documentary celebrating the preservation of Cambodian cultural legacy across generations.",
      description: "My team and I produced a mini-documentary highlighting the importance of preserving cultural legacy and passing meaningful experiences from one generation to another. Through documentary storytelling, the project captures authentic stories and shares them with a wider audience.",
      roleDetails: "Coordinated the production process from planning to shooting and operated the camera to capture visual materials, helping bring the documentary's story and message to life.",
      credits: "Team: Vath Sokheng · Sopheak Chantheany · Seng Lyka · Oeng Yekbuoy · Heang Sokunmollika · Ang SeavE",
      tags: ["Documentary", "Camera Operation", "Production", "Cultural Heritage"],
      images: [
        { src: "assets/doc-poster.webp", caption: "Official Documentary Poster — The Echoes of Legacy (អ្នកបន្តវេន)" },
        { src: "assets/doc-bts.webp", caption: "Behind the Scenes — Interview camera & boom mic setup" },
        { src: "assets/doc-team.webp", caption: "Production team with our cultural mentor & interviewee" }
      ],
      links: []
    },
    {
      id: "off-anger",
      title: "Off Anger",
      khmerTitle: "ពន្លត់ភ្លើងក្នុងចិត្ត",
      category: "photography",
      categoryLabel: "Photography",
      origin: "University Project · RUPP / DMC",
      type: "Photojournalism",
      role: "Photographer & Project Team Member",
      year: "2025",
      cover: "assets/anger-cover.webp",
      coverFit: "cover",
      coverPos: "center",
      tagline: "A photojournalism series exploring healthier ways to recognize, manage, and release anger.",
      description: "My team and I developed a photojournalism project exploring how people can recognize, manage, and release their anger in healthier ways. The project encourages understanding emotions and transforming negative feelings into positive motivation—promoting peaceful solutions rather than responding through anger or harm.",
      roleDetails: "Contributed to the project's visual storytelling through photography and supported the team in developing and communicating its central message.",
      credits: "Lecturer: Phan Phearith (Miller) · Group Members: Sopheak Chantheany, Heang Sokunmollika · Batch 23",
      tags: ["Photojournalism", "Visual Storytelling", "Mental Wellness", "Editorial"],
      images: [
        { src: "assets/anger-cover.webp", caption: "Title Visual — Off Anger (ពន្លត់ភ្លើងក្នុងចិត្ត)" },
        { src: "assets/anger-2.webp", caption: "Shadow silhouettes portraying conflict and emotional stress" },
        { src: "assets/anger-3.webp", caption: "Breaking free from anger & conflict through symbolism" },
        { src: "assets/anger-4.webp", caption: "Finding calm, mindfulness, and peaceful self-regulation" }
      ],
      links: [
        { label: "View Full Presentation on Canva", url: "https://www.canva.com/design/DAGs0iZ3R14/_h8GQ9dF8cC-nAuzW7ebNA/edit", platform: "canva" }
      ]
    },
    {
      id: "krahamm-podcast",
      title: "Krahamm Podcast — Ep. 12: \"Regular Marriage\"",
      khmerTitle: "",
      category: "podcast",
      categoryLabel: "Podcast & Research",
      origin: "University Project · RUPP / DMC",
      type: "Podcast Production",
      role: "Researcher",
      year: "2025",
      cover: "assets/podcast-poster.webp",
      coverFit: "cover",
      coverPos: "center top",
      tagline: "Historical research and storytelling examining personal experiences during the Khmer Rouge regime.",
      description: "My team and I produced the twelfth episode of Krahamm Podcast, titled \"Regular Marriage.\" The episode explores the experiences and challenges faced by victims during the Khmer Rouge regime, bringing attention to their personal stories and the historical realities they lived through.",
      roleDetails: "Conducted background research to support podcast topics and discussions; gathered, verified, and organized information from credible sources; collaborated with team members to ensure accuracy and production quality.",
      credits: "Krahamm Podcast — Episode 12 (Regulation of Marriages)",
      tags: ["Podcast", "Historical Research", "Fact-Checking", "Storytelling"],
      images: [
        { src: "assets/podcast-poster.webp", caption: "Episode 12 Cover Artwork — Regulation of Marriages" },
        { src: "assets/podcast-team.webp", caption: "Podcast team presenting the episode poster at the exhibition" }
      ],
      links: [
        { label: "Watch / Listen on YouTube", url: "https://www.youtube.com/watch?v=0azGH-5PRr0", platform: "youtube" }
      ]
    },
    {
      id: "nac-reels",
      title: "National Archives — Social Media Reels",
      khmerTitle: "បណ្ណសារដ្ឋានជាតិនៃកម្ពុជា",
      category: "social-media",
      categoryLabel: "Social Media & Content",
      origin: "Internship · National Archives of Cambodia",
      type: "Short-Form Video Series",
      role: "Social Media Intern & Content Creator",
      year: "2026",
      cover: "assets/nac-reel-edu.webp",
      coverFit: "cover",
      coverPos: "center top",
      tagline: "Educational & promotional Facebook Reels sharing Cambodian history and heritage with the public.",
      description: "Created informative short-form video content during my internship at the National Archives of Cambodia. Produced both educational Reels explaining archival heritage and promotional Reels spotlighting events and partnerships—reaching over 2.1K likes on featured educational content.",
      roleDetails: "Planned content ideas, recorded footage on location, hosted/appeared on camera, edited short-form Reels, and supported publishing for the National Archives' official Facebook page.",
      credits: "National Archives of Cambodia (NAC)",
      tags: ["Facebook Reels", "Educational Content", "Video Editing", "Heritage"],
      images: [
        { src: "assets/nac-reel-edu.webp", caption: "Educational Content Reel — 2.1K+ reactions, 176 shares" },
        { src: "assets/nac-reel-promo.webp", caption: "Promotional Content Reel — Event & partner highlights" }
      ],
      links: [
        { label: "Watch Educational Reel", url: "https://www.facebook.com/share/r/1D3JrLzQwE/?mibextid=wwXIfr", platform: "facebook" },
        { label: "Watch Promotional Reel", url: "https://www.facebook.com/share/r/1DkmBtDjL4/?mibextid=wwXIfr", platform: "facebook" }
      ]
    },
    {
      id: "nac-event-photos",
      title: "NAC 100th Anniversary — Event Photography",
      khmerTitle: "",
      category: "photography",
      categoryLabel: "Photography",
      origin: "Internship · National Archives of Cambodia",
      type: "Event Coverage",
      role: "Event Photographer",
      year: "2026",
      cover: "assets/nac-photo-1.webp",
      coverFit: "cover",
      coverPos: "center",
      tagline: "Documenting the centennial celebration, talks, and conservation workshops at the National Archives.",
      description: "Captured documentary event photography during the 100th Anniversary of the National Archives of Cambodia. Coverage included panel discussions, archival conservation and bookbinding demonstrations, and visitors interacting with Cambodia's historic documents.",
      roleDetails: "Photographed keynote moments, interactive exhibition booths, and candid visitor engagement for official social media recap posts.",
      credits: "National Archives of Cambodia — 100th Anniversary (1926–2026)",
      tags: ["Event Photography", "Documentary", "Cultural Heritage", "Social Recap"],
      images: [
        { src: "assets/nac-photo-1.webp", caption: "Panel discussion & centennial assembly inside the National Archives hall" },
        { src: "assets/nac-photo-2.webp", caption: "Conservation & bookbinding booth engaging young visitors" },
        { src: "assets/nac-photo-3.webp", caption: "Hands-on archival document preservation demonstration" }
      ],
      links: [
        { label: "Event Album Post 1 (Facebook)", url: "https://www.facebook.com/share/p/1EnZLvryEr/?mibextid=wwXIfr", platform: "facebook" },
        { label: "Event Album Post 2 (Facebook)", url: "https://www.facebook.com/share/p/1AXhyqt1bE/?mibextid=wwXIfr", platform: "facebook" }
      ]
    },
    {
      id: "fast-waste",
      title: "Fast Waste",
      khmerTitle: "",
      category: "social-media",
      categoryLabel: "Social Media & Content",
      origin: "University Project · RUPP / DMC",
      type: "Digital Storytelling",
      role: "Camera Operator & Scriptwriter",
      year: "2025",
      cover: "assets/fastwaste-1.webp",
      coverFit: "cover",
      coverPos: "center top",
      tagline: "A Gen Z digital storytelling project unpacking fast fashion trends and their environmental impact.",
      description: "My team and I developed a content project examining fast fashion, the trends that influence our clothing choices, and their environmental consequences. Through a relatable Gen Z perspective, the project highlights the hidden impact behind the clothes we wear and encourages more conscious fashion habits.",
      roleDetails: "Contributed to script development and operated the camera during production to communicate the project's message clearly through short-form visual storytelling.",
      credits: "Fast Waste — Digital Storytelling & Environmental Awareness",
      tags: ["Short-Form Video", "Scriptwriting", "Camera Operation", "Sustainability"],
      images: [
        { src: "assets/fastwaste-1.webp", caption: "Opening reel frame introducing everyday fashion choices" },
        { src: "assets/fastwaste-2.webp", caption: "Story scene — online shopping & impulse trends" },
        { src: "assets/fastwaste-3.webp", caption: "Highlight clip — humorous Gen Z hook on clothing hauls" },
        { src: "assets/fastwaste-4.webp", caption: "Wardrobe scene reflecting on fast fashion consumption" },
        { src: "assets/fastwaste-5.webp", caption: "Sustainable fashion tips reel published on Facebook" }
      ],
      links: [
        { label: "Watch Reel on Facebook", url: "https://www.facebook.com/share/r/1KS5zvp4Uh/?mibextid=wwXIfr", platform: "facebook" }
      ]
    },
    {
      id: "pink-reminder",
      title: "Pink Reminder",
      khmerTitle: "ទៅពិនិត្យបានដឹង",
      category: "design",
      categoryLabel: "Graphic & Campaign Design",
      origin: "University Project · RUPP / DMC",
      type: "Health Awareness Campaign",
      role: "Visual Designer",
      year: "2025",
      cover: "assets/pink-poster-4.webp",
      coverFit: "cover",
      coverPos: "center",
      tagline: "A breast health awareness campaign empowering women with clear, accessible visual education.",
      description: "My team and I developed an awareness campaign focused on breast health—encouraging women to understand their bodies, recognize unusual warning signs, and seek timely medical checkups. Built for Digital Communication and Development, the campaign delivers approachable, empowering visuals and practical screening information including hospital locations in Cambodia.",
      roleDetails: "Designed campaign posters and educational carousel graphics with a focus on clear visual hierarchy, accessible Khmer typography, and empathetic, engaging aesthetics.",
      credits: "Digital Communication & Development — Pink Reminder (ទៅពិនិត្យបានដឹង)",
      tags: ["Campaign Design", "Social Graphics", "Health Awareness", "Khmer Typography"],
      images: [
        { src: "assets/pink-poster-4.webp", caption: "Empowerment Poster — Supporting women around you to prioritize breast health" },
        { src: "assets/pink-poster-1.webp", caption: "Educational Infographic — Key warning signs to notice and check" },
        { src: "assets/pink-poster-2.webp", caption: "Screening Guide — Recommended checkups by age group (18–45, 45–54, 55+)" },
        { src: "assets/pink-poster-3.webp", caption: "Support Directory — Nearby hospitals & care centers in Phnom Penh" },
        { src: "assets/pink-poster-5.webp", caption: "Awareness Carousel — Understanding causes of breast cancer" },
        { src: "assets/pink-ep5.webp", caption: "Campaign Episode 5 Video Cover — Self-check reminder" }
      ],
      links: [
        { label: "Watch Campaign Video on Facebook", url: "https://www.facebook.com/share/v/19LZ8d1Kxo/?mibextid=wwXIfr", platform: "facebook" }
      ]
    },
    {
      id: "p-line",
      title: "P-Line: Use Plastic Wisely",
      khmerTitle: "ប្រើប្រាស់ប្លាស្ទិកឱ្យបានឆ្លាត",
      category: "design",
      categoryLabel: "Graphic & Campaign Design",
      origin: "University Project · RUPP / DMC",
      type: "Visual Identity & Campaign System",
      role: "Campaign Designer & Team Member",
      year: "2024–2025",
      cover: "assets/pline-board.webp",
      coverFit: "cover",
      coverPos: "center top",
      tagline: "An integrated visual system encouraging students to rethink daily single-use plastic habits.",
      description: "My team and I developed an environmental awareness project encouraging university students at RUPP to rethink their daily plastic consumption and adopt more responsible habits. Inspired by the popular Korean drama \"S Line,\" we introduced a creative concept called \"P-Line\"—visualizing the everyday connection between people and plastic use—rolled out across posters, merchandise, booths, social posts, and campus banners.",
      roleDetails: "Collaborated on the campaign concept and integrated visual identity system for Graphic Design and Layout class.",
      credits: "Year 2024–2025, Batch 23 Semester 2 · Lecturer: Punlurk Long · Team: Suos Tepy, Long Phanith, Ang Seav E, Sopheak Chantheany, Seng Lyka, Heang Sokunmollika, Eay Satya",
      tags: ["Visual Identity", "Layout Design", "Merchandise", "Eco Campaign"],
      images: [
        { src: "assets/pline-board.webp", caption: "Integrated Visual System Board — Posters, merch, tote, bottle, banners & social assets" }
      ],
      links: []
    }
  ],

  education: [
    {
      period: "2023 – Present",
      title: "Bachelor's Degree in Media and Communication",
      institution: "Royal University of Phnom Penh (RUPP)",
      description: "Currently pursuing a degree in Media and Communication as a fourth-year student, developing knowledge and practical skills in media production, communication, journalism, and visual storytelling.",
      status: "4th Year"
    },
    {
      period: "Currently",
      title: "Web Design Studies",
      institution: "National Polytechnic Institute of Cambodia (NPIC)",
      description: "Currently studying web design to build practical skills in website creation, digital design, and online visual communication.",
      status: "Ongoing"
    },
    {
      period: "September 2025",
      title: "Digital Journalism Training",
      institution: "Cambodia Center for Independent Media (CCIM)",
      description: "Participated in a three-day intensive training programme focused on digital journalism and modern media practices.",
      status: "Completed"
    },
    {
      period: "January – March 2025",
      title: "Digital Marketing — Weekend Academy, Season 2",
      institution: "IYF Cambodia",
      description: "Completed a weekend learning programme in digital marketing, gaining foundational knowledge of digital communication and marketing practices.",
      status: "Completed"
    }
  ],

  tools: [
    { name: "CapCut", group: "Video Editing", color: "#111827", short: "CC" },
    { name: "DaVinci Resolve", group: "Video & Color", color: "#2563EB", short: "DR" },
    { name: "Adobe Photoshop", group: "Photo & Design", color: "#001E36", accent: "#31A8FF", short: "Ps" },
    { name: "Canva", group: "Visual Design", color: "#00C4CC", short: "Cv" },
    { name: "Google Docs", group: "Writing & Scripts", color: "#4285F4", short: "Dc" },
    { name: "Google Slides", group: "Presentations", color: "#F4B400", short: "Sl" },
    { name: "Google Sheets", group: "Planning & Data", color: "#0F9D58", short: "Sh" },
    { name: "PowerPoint", group: "Slide Decks", color: "#D24726", short: "Pp" },
    { name: "Google Drive", group: "Asset Management", color: "#1A73E8", short: "Dr" },
    { name: "Google Forms", group: "Surveys & Research", color: "#673AB7", short: "Fm" },
    { name: "Google Meet", group: "Remote Collab", color: "#00897B", short: "Mt" },
    { name: "Google Calendar", group: "Scheduling", color: "#1A73E8", short: "31" },
    { name: "Gmail", group: "Communication", color: "#EA4335", short: "Gm" },
    { name: "Web Design", group: "Digital Creation", color: "#0284C7", short: "</>" }
  ],

  softSkills: [
    "Creativity",
    "Teamwork & Collaboration",
    "Interpersonal Communication",
    "Attention to Detail",
    "Adaptability",
    "Problem Solving",
    "Time Management",
    "Willingness to Learn"
  ]
};
