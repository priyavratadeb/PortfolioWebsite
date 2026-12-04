// Required component 1: Profile / Welcome
export const profile = {
  name: "Priyavrata Deb",
  firstName: "Priyavrata",
  headline: "First-year Computer Engineering student at Georgia Tech",
  welcome:
    "Welcome to my ePortfolio! I am a first-year Computer Engineering student at Georgia Tech, passionate about software development and systems design. This site showcases my projects, experiences, and aspirations in the field of computer engineering.",
  headshot: "images/professional_headshot.jpeg", 
  headshotAlt: "Headshot of Priyavrata Deb", 
  email: "priyavratadeb123@gmail.com",
  linkedin: "https://www.linkedin.com/in/priyavrata-deb-8a3252354/", 
  github: "https://github.com/priyavratadeb", 
  location: "Lilburn, Georgia", 
  resumeFile: "Deb_Priyavrata_Resume.pdf", 
};

// Required component 2: Biography / About Me
export const about = {
  heading: "About Me",
  paragraphs: [
    "I was born in Atlanta, Georgia and grew up in Lilburn, Georgia. I have always been fascinated by technology, which led me to pursue a degree in Computer Engineering at Georgia Tech. By pursuing a degree in the field of ECE, I hope to be able to impact the world positively by creating innovative solutions to the world's problems.",
    "Currently, I'm working on building a strong foundation for myself by involving myself in clubs and organizations here at Georgia Tech. I'm currently exploring the various courses and research opportunities available at Georgia Tech to find my passion in the field. I am also actively seeking internships and co-op opportunities to learn and apply my knowledge in real-world scenarios.",
    "Outside of the field of ECE, I enjoy watching and playing soccer with my friends, spending time with my family and friends, and playing video games. I also enjoy learning about new cultures, foods, and languages, and I would love to explore the world and experience different cultures in the future. Fun fact: I'm proficient in 3 languages: English, Bengali, and Spanish.",
  ],
  highlights: [
    {
      icon: "cpu",
      title: "Technical Skills",
      points: [
        "Experienced in programming languages including Python, Java, and JavaScript",
        "Developing C/C++ skills through coursework and personal projects",
      ],
    },
    {
      icon: "users",
      title: "Leadership",
      points: [
        "Held leadership roles in Spanish Honor Society, Beta Club, Mu Alpha Theta, Key Club, and Computer Science Honor Society",
        "Participated in teams for the Technology Student Association at state and national levels",
      ],
    },
    {
      icon: "lightbulb",
      title: "Creativity",
      points: [
        "Organized community service and schoolwide social events",
        "Managed events with 100+ attendees through student organizations",
      ],
    },
  ],
};

// Required component 3: Resume
export const resume = {
  heading: "Resume",
  summary:
    "Here's a link and a downloadable version of my resume.",
  education: [
    {
      school: "Georgia Institute of Technology",
      degree: "B.S. in Computer Engineering",
      dates: "Aug 2026 - May 2030",
      details: "Courses: Linear Algebra, Multivariable Calculus, Intro to Object-Oriented Programming, Intro to Computing",
    },
  ],
  experience: [
    {
      role: "Office Aide",
      org: "Parkview High School",
      dates: "August - May 2026",
      bullets: [
        "Course where students can work on an on-campus office to gain valuable work experience.",
        "Tracked and managed $30,000+ of tech inventory",
        "Experience with Raspberry Pi systems and using terminal commands",
      ],
    },
  ],
};

// Required component 4: Career goals
export const goals = {
  heading: "Career Goals",
  intro:
    "I aspire to become a hardware engineer specifically dealing with VLSI design and embedded systems. My goal is to work on designing and developing innovative hardware solutions that can have a positive impact on society.",
  steps: [
    {
      label: "Now",
      title: "Build Foundations",
      text: "For my first year at Georgia Tech, I am focusing on taking core classes such as CS 1332 Data Structures and Algorithms and ECE 2020 Digital System Design. I am also exploring clubs such as Hytech Racing.",
    },
    {
      label: "Next",
      title: "Gain Experience",
      text: "With core classes completed, I will focus on gaining hands-on experience through internships and research opportunities. I will also continue making personal projects and taking relevant courses to further develop my skills.",
    },
    {
      label: "Then",
      title: "Specialize",
      text: "After gaining experience, I will focus on specializing in what interests me the most in the field of ECE. I will take advanced courses and work on projects that align with my interests, and I will seek out mentorship from professionals in the field.",
    },
    {
      label: "Long term",
      title: "Career Impact",
      text: "After graduation, I aspire to work in a leading technology company where I can contribute to the development of innovative hardware solutions. My long-term goal is to make a positive impact on society through my work in the field of ECE by building connections and gaining experience in the field.",
    },
  ],
};

export const skills = [
  { name: "Python", category: "Programming" },
  { name: "C / C++", category: "Programming" },
  { name: "Java", category: "Programming" },
  { name: "JavaScript", category: "Programming" },
  { name: "C#", category: "Programming" },
  { name: "Raspberry Pi", category: "Hardware & Lab" },
  { name: "ESP32", category: "Hardware & Lab" },
  { name: "Arduino Uno", category: "Hardware & Lab" },
  { name: "Git / GitHub", category: "Tools" },
  { name: "Unity", category: "Tools" },
  { name: "Arduino IDE/VS Code", category: "Tools" },
  { name: "Altium Designer", category: "Tools" },
  { name: "Microsoft Office", category: "Tools" },
  { name: "Teamwork", category: "Professional" },
  { name: "Communication", category: "Professional" },
  { name: "Leadership", category: "Professional" },
];

// Required component 5a: Discovery Project Feature
export const discovery = {
  title: "Alarm Clock Project",
  subtitle: "An ESP32 alarm clock that only turns off when it detects you standing in front of it.",
  inProgress: false,
  problem: [
    "Most alarm clocks can be snoozed without leaving the bed, so it is easy to hit snooze and fall back asleep.",
    "For my ECE 1100 project, I wanted an alarm that keeps ringing until it detects a person actually standing in front of it, and that cannot be turned off by something simple like a book or a pillow.",
  ],
  process: [
    "I built the alarm on an ESP32 using the Arduino IDE and C++. An HC-SR04 ultrasonic sensor measures distance, a PIR sensor detects body movement, a buzzer and LED signal the alarm, and an LCD screen shows the time and status.",
    "I built and tested one piece at a time: LED, buzzer, ultrasonic distance, PIR, and then the clock. The clock gets the current time from an internet time server over WiFi.",
    "The biggest design problem was detecting a person who stands still. My sensor log showed that the PIR stayed off while I was standing in front of it, because a PIR detects movement, not presence. I redesigned the logic so the ultrasonic sensor must see something in range continuously, while the PIR only needs to have detected motion within the last few seconds. A short grace period also ignores brief sensor dropouts. An object left in range never triggers the PIR, so it cannot turn the alarm off.",
    "I organized the program as a state machine with three states: idle, ringing, and verifying. In the verifying state, a hold timer built on millis() requires continuous presence, and it resets if I step away. I avoided delay() so the sensors keep being checked. A flag stops the alarm from ringing again during the same minute after it is dismissed.",
    "For the display, the default LCD pins conflicted with my buzzer pin, so I moved the LCD to different pins in code. The screen only redraws when the time or the alarm state changes, which prevents flicker, and it shows an 'Alarm dismissed' message after a successful hold.",
  ],
  outcome: [
    "The alarm rings at the set time and stops only after I stand in front of it for the full hold time. Stepping away resets the timer, and an object placed in range did not turn it off in my tests.",
    "Some limits remain. The alarm time is set in the code instead of with buttons, it needs a WiFi connection to know the time, and the PIR needs a little movement, so standing perfectly still can drop out of detection.",
    "Next I would like to add buttons for setting the alarm time, a speaker for custom sounds, and camera-based face detection, which would need a pin rework. Along the way I learned about timing with millis(), state machines, and debugging with Serial output.",
  ],

  images: [
    { src: "images/alarm_display.jpeg", alt: "Image shows the display of the alarm", caption: "Display" },
    { src: "images/breadboard_sideview.jpeg", alt: "Image shows the side view of the breadboard for the alarm", caption: "Breadboard (Side View)" },
    { src: "images/breadboard_topview.jpeg", alt: "Image shows the top view of the breadboard for the alarm", caption: "Breadboard (Top View)" },
  ],

  video: null,
  links: [],
}

// Required component 5b: More projects
export const projects = [
  {
    id: 1,
    title: "Weather Dashboard",
    description: "Built a responsive weather dashboard using HTML, CSS, and JavaScript that fetches real-time weather data from Open-Meteo Geocoding and Forecast APIs to deliver 5-day weather forecasts for user-specified locations.",
    image: "images/project-1.png",
    imageAlt: "Image of the landing page of the Weather Dashboard",
    tags: ["Git/GitHub", "JavaScript", "VS Code"],
    details: [
      { label: "Data sources", text: "Open-Meteo Geocoding and Forecast APIs." },
      { label: "Forecast", text: "Five-day forecasts for user-specified locations." },
    ],
    demoUrl: "https://priyavratadeb.github.io/Weather-Dashboard/",
    githubUrl: "https://github.com/priyavratadeb/Weather-Dashboard",
  },
  {
    id: 2,
    title: "ScholarLink",
    description: "Built a responsive web application for students to discover and connect with research opportunities, using React and Node.js for a Technology Student Association state competition. Placed top 10 in the state.",
    image: "images/project-2.png",
    imageAlt: "Image of the landing page of the ScholarLink application",
    tags: ["Git/GitHub", "JavaScript", "Teamwork"],
    details: [
      { label: "Built with", text: "React and Node.js." },
      { label: "Recognition", text: "Placed in the top 10 at the state TSA competition." },
    ],
    demoUrl: "https://thescholarlink.netlify.app/",
    githubUrl: "https://github.com/girmmy/scholarlink",
  },
  {
    id: 3,
    title: "Herbivore Haven",
    description: "Created a website for a vegan restaurant for the Technology Student Association State Leadership Conference, where it ended up placing 3rd in the state. I developed the reservation page using the Tally API.",
    image: "images/project-3.png",
    imageAlt: "Image of the landing page of the Herbivore Haven website",
    tags: ["Git/GitHub", "JavaScript", "Teamwork"],
    details: [
      { label: "Contribution", text: "Developed the reservation page using the Tally API." },
      { label: "Recognition", text: "Placed 3rd at the TSA State Leadership Conference." },
    ],
    demoUrl: "https://herbivorehaven.netlify.app/",
    githubUrl: "https://github.com/girmmy/herbivore-haven",
  },
];

// Contact
export const contact = {
  heading: "Get in Touch",
  text: "Reach out if you want to collaborate, have questions, or just want to say hi! I am always open to connecting with fellow students, professionals, and anyone interested in ECE.",
};
