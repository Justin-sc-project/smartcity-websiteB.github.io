// config.js (Students edit only this file)
window.SITE_CONFIG = {
  pageTitle: "Academic Digital Twin Case Study | Student Showcase",
  homeUrl: "https://roadwayvr.com",

  hero: {
    profileImage: "assets/img/image1.jpg",

    // NEW: course code tag shown above the course project pill
    courseTag: "SMRTTECH 4SC3",

    // updated tagline text (big pill)
    tagline: "Course Project: Smart Cities and Communities",

    studentName: "Justin Tang， Yihang Qin, Haider Ladha",
    program: "BTech Automation Engineering Technology",
    university: "McMaster University, Canada",
    email: "your.email@example.com"
  },

  disclaimer: {
    short:
      "Academic project for a university course. Educational purposes only. Not an official city analysis, consultation, or endorsement.",
    long:
      "This website presents a student academic project created for coursework. Any analyses, results, and potential improvements are simulation-based and provided for educational purposes only. They do not represent official work, endorsement, or consultation for any city or agency.",
    videoOverlaySuggestion:
      "Academic Project · Educational Use Only · Not Official City Work"
  },

 theme: {
  heroBg: "#0B2545",
  heroText: "#FFFFFF",
  pageBg: "#F8FAFC",
  accent: "#0D9488"
},

dividers: {
  dividerBg: "#163B59",
  dividerText: "#FFFFFF"
},

footer: {
  footerBg: "#0B2545",
  footerText: "#CBD5E1",
  footerBorder: "#0D9488",
	
	  homeLinkText: "RoadwayVR",
	
	  templateCredit:
	    "This academic showcase template was developed by RoadwayVR.",
	
	  templateCreditLinkText:
	    "Learn more at RoadwayVR.com",
	
	  templateCreditUrl:
	    "https://roadwayvr.com"
  },

  intro: {
    projectTitleLabel: "Project Title",
    projectTitle: "Oshawa GO Railway Environment and 360° Visualization",
    heroVideo: "assets/video/video.mp4",
    heroVideoPoster: "",
    heroVideoAlt: "Autoplay preview video (academic project)",
    videoCaption:
      "Autoplay preview (≈20 seconds): final scene with train"
  },

  caseStudy: {
    title: "Introduction",

    backgroundTitle: "Background",
    backgroundBullets: [
  	"Study area: Oshawa GO Station, 915 Bloor Street West, Oshawa.",
  	"Development of 13 contemporary railway and environmental assets.",
  	"Integration of 3D models with supplied terrain and railway tracks.",
  	"Use of Unity for train animation and immersive 360° visualization."
],

    problemTitle: "Problem Statement",
	problemBullets: [
  	"Ensuring geometry, materials, and textures transfer correctly into Unity.",
  	"Maintaining realistic asset placement and railway alignment.",
  	"Achieving compatible movement between the leading vehicle and matching coach.",
  	"Balancing rendering complexity with visual quality."
	],

    objectivesTitle: "Project Objectives",
    objectivesBullets: [
  "Prepare 13 reusable contemporary railway and environmental assets.",
  "Assemble the railway environment and demonstrate train and coach movement.",
  "Evaluate rendering performance and produce a 360° visualization.",
  "Communicate the project methodology and findings through a web showcase."
]
  },

  overview: {
    title: "Methodology",
    steps: [
      {
        title: "Study Area",
				text: "Defined the Oshawa GO Station study boundary and planned the placement of 13 railway and environmental assets.",
        image: "assets/img/image2.jpg"
      },
      {
				title: "Methodology 1 – Asset Preparation",
				text: "Developed, textured, and remeshed the leading passenger vehicle (A01) for Unity integration.",
        image: "assets/img/image3.jpg"
      },
      {
				title: "Methodology 2 – Unity Assembly",
				text: "Assembled the railway environment in Unity. Train movement was implemented using 43 waypoints.",
        image: "assets/img/image4.jpg"
      },
      {
				title: "Methodology 3 – Performance and 360° Output",
				text: "Compared shadow configurations and configured Unity Recorder to capture a stereoscopic 360° video",
        image: "assets/img/image5.jpg"
      }
    ]
  },

  implementation: {
    title: "Methodology Steps (Demo Modules)",
    modules: [
      {
        title: "Step 1 – Study Area and Layout Planning",
        bullets: [
				  { text: "Select the Oshawa GO Station corridor as the study area." },
          { text: "Define the study boundary using the supplied terrain and railway tracks." },
          { text: "Plan the placement of 13 railway and environmental assets." }
        ],
        image: "assets/img/image2.jpg"
      },
      {
        title: "Step 2 – 3D Asset Preparation",
        bullets: [
          { text: "Develop reusable 3D assets using AI-assisted modelling tools and Blender." },
          { text: "Apply textures and materials to achieve a realistic appearance." },
          { text: "Optimize mesh geometry and prepare the assets for Unity integration." }
        ],
        image: "assets/img/image3.jpg"
      },
      {
        title: "Step 3 – Unity Assembly and Animation)",
        bullets: [
				  { text: "Import and position the prepared assets within the Unity railway environment." },
          { text: "Correct material assignments and verify asset alignment." },
          { text: "Animate the passenger train and matching coach along a predefined route of 43 waypoints." }
        ],
        image: "assets/img/image4.jpg"
      },
      {
        title: "Step 4 – Performance Evaluation and 360° Visualization",
       bullets: [
  { text: "Compare FPS, frame time, and triangle counts with soft shadows enabled and disabled." },
  { text: "Evaluate the trade-off between rendering performance and visual realism." },
  { text: "Produce a 360° video using Unity Recorder at 4096 × 2048 resolution and 30 FPS." }
],
        image: "assets/img/image5.jpg"
      }
    ]
  },

	results: {
  title: "Results & Potential Improvements",
  subtitle:
    "Comparison of Unity rendering performance with soft shadows enabled and disabled to evaluate the trade-off between frame rate and visual quality.",

  charts: {
    left: {
      title: "Before Optimization - Soft Shadows",
      src: "assets/img/image6.jpg",
      alt: "Unity rendering statistics with soft shadows enabled, showing 298.2 FPS, 3.4 ms frame time, and 8.9 million triangles."
    },
    right: {
      title: "After Optimization - Shadows Disabled",
      src: "assets/img/image7.jpg",
      alt: "Unity rendering statistics with shadows disabled, showing 340.8 FPS, 2.9 ms frame time, and 8.9 million triangles."
    }
  },

  discussionTitle: "Discussion",
  discussionBullets: [
    "Disabling shadows increased the observed frame rate from 298.2 FPS to 340.8 FPS, an improvement of 14.29%.",
    "Frame time decreased from 3.4 ms to 2.9 ms, representing a reduction of approximately 14.71%.",
    "The triangle count remained unchanged at 8.9 million, indicating that the performance improvement occurred without reducing the scene geometry.",
    "Disabling shadows reduced visual realism by removing shading cues from the railway environment.",
    "Soft shadows were retained in the final configuration because the original frame rate was already high and visual quality was prioritized.",
    "Rendering performance is hardware-dependent, and scripted train movement does not represent validated railway operations.",
    "Future improvements could include Level of Detail (LOD) models and Unity Profiler analysis to further optimize rendering performance."
  ]
},

  team: {
    title: "Team & Acknowledgments",
    subtitle:
      "This section clarifies academic context, roles, tools, and sources. Clear attribution improves credibility and shows ethical data handling.",

members: [
  {
    name: "Justin Tang",
    role: "3D Asset Development, Railway Asset Integration, Train Animation, and 360° Video Production"
  },
  {
    name: "Yihang Qin",
    role: "3D Asset Development, Station and Building Integration, Unity Environment Assembly, and Technical Documentation"
  },
  {
    name: "Haider Ladha",
    role: "Environmental Asset Development, Material and Texture Correction, Scene Assembly, and Technical Documentation"
  }
],

    acknowledgments: [
      "Workshop: Railway Engineering",
      "Institution: RoadwayVR University",
      "Instructor: Ahmad Mohammadi",
      "Tools: SUMO, Blender, Unity, Python"
    ],

    repoLabel: "Project Repository",
    repoUrl: "https://justin-sc-project.github.io/smartcity-websiteB.github.io/"
  }
};
