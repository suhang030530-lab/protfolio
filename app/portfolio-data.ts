/*
 * EDIT YOUR PORTFOLIO HERE
 * Most text, links, metrics, and project details live in this file so you can
 * update the website without touching its layout or styling.
 */

export const profile = {
  name: "Hang Su",
  role: "Social Media & Content Marketer",
  location: "Coventry, United Kingdom",
  email: "suhang0530@gmail.com",
  phoneDisplay: "+44 7778 960067",
  phoneLink: "+447778960067",
  headline: "Let’s talk marketing over coffee.",
  intro:
    "I turn audience insight into platform-native content, campaigns, and measurable growth — across social commerce, education, and lifestyle brands in China and the UK.",
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Analytics", href: "#analytics" },
  { label: "Contact", href: "#contact" },
];

export const highlights = [
  { value: "RMB 500K+", label: "monthly product-team sales" },
  { value: "10+", label: "organic viral campaign posts" },
  { value: "5,000+", label: "engagements on a standout post" },
  { value: "100+", label: "students reached face-to-face" },
];

export const about = {
  kicker: "A quick introduction",
  title: "Creative instincts, grounded in audience behaviour.",
  paragraphs: [
    "I’m a postgraduate student in Digital Media and Culture at the University of Warwick, with hands-on social media and content marketing experience in both China and the UK.",
    "My work starts with audience needs. I turn trend research and user insight into platform-specific ideas, copy, publishing plans, campaign execution, and performance analysis. I’ve worked across beauty, wellness, education services, e-commerce, and livestreaming.",
    "I also use Python and SQL for marketing analysis. That lets me connect creative decisions to customer acquisition, conversion, and long-term growth.",
  ],
  education: [
    {
      school: "University of Warwick",
      degree: "MA Digital Media and Culture",
      period: "2025–2026",
    },
    {
      school: "Shandong Normal University",
      degree: "BA Chinese Language and Literature · GPA 3.76/4.00",
      period: "2021–2025",
    },
  ],
  skills: [
    "Content strategy",
    "Copywriting",
    "RED / Xiaohongshu",
    "Douyin",
    "Campaign planning",
    "Community growth",
    "Python",
    "SQL",
    "A/B testing",
    "Premiere Pro",
  ],
};

export const projectOverview = [
  {
    number: "01",
    title: "Wuyu Forest",
    subtitle: "Beauty & wellness social commerce",
    description:
      "Platform-native content, KOC/KOL collaboration, and campaign optimisation across RED and Douyin.",
    href: "#wuyu-forest",
    tone: "rose",
  },
  {
    number: "02",
    title: "UKEC",
    subtitle: "UK student marketing",
    description:
      "Online content and in-person campus activation shaped by real student questions and needs.",
    href: "#ukec",
    tone: "sage",
  },
  {
    number: "03",
    title: "Other Growth Projects",
    subtitle: "Video, livestream & community",
    description:
      "Short-form video production, livestream formats, and fashion-community growth.",
    href: "#growth-projects",
    tone: "sand",
  },
];

export const contentWorkflow = [
  {
    step: "01",
    title: "Identify trends",
    text: "Monitor platform conversations, seasonal moments, competitors, and audience questions.",
  },
  {
    step: "02",
    title: "Define the angle",
    text: "Start with a recognisable problem, everyday situation, or emotional need — not the product.",
  },
  {
    step: "03",
    title: "Create the content",
    text: "Develop the headline, cover, structure, and a voice that feels native to the platform.",
  },
  {
    step: "04",
    title: "Publish & monitor",
    text: "Read likes, saves, comments, shares, and attributed sales as signals across the funnel.",
  },
  {
    step: "05",
    title: "Review & retest",
    text: "Turn winning topics, pain points, product placements, and CTAs into repeatable formats.",
  },
];

export const wuyuGallery = [
  {
    src: "/portfolio/pharmacy-concept.jpg",
    alt: "A pharmacy purchase scenario with a product concept sketched in a phone notes app",
    label: "618 campaign · Pharmacy scenario",
    note: "An original phone-notes cover concept made the product feel playful and memorable.",
  },
  {
    src: "/portfolio/festival-flatlay.jpg",
    alt: "Shopping festival flat lay featuring beauty purchases",
    label: "618 campaign · Shopping haul",
    note: "A high-energy flat lay used the visual language of a real shopping-festival haul.",
  },
  {
    src: "/portfolio/gaokao-insight.jpg",
    alt: "Gaokao campaign prop with handwritten copy and an exam results sheet",
    label: "Gaokao campaign · Audience insight",
    note: "The idea connected post-exam emotion with a highly recognisable student moment.",
  },
  {
    src: "/portfolio/gaokao-post.png",
    alt: "Published RED post from the Gaokao campaign showing strong engagement",
    label: "Gaokao campaign · Organic result",
    note: "The platform-native execution earned 7,959 likes and 825 saves on the shown post.",
  },
];

export const wuyuResults = [
  { value: "RMB 500K+", label: "monthly product-team sales" },
  { value: "RMB 100K+", label: "sales from a high-performing post" },
  { value: "3", label: "campaign posts above 10K likes" },
  { value: "2+", label: "500-like breakout posts per week" },
];

export const ageSegments = [
  { label: "0–18", control: 24.4, personalised: 54.0, uplift: 29.6 },
  { label: "19–24", control: 27.5, personalised: 56.7, uplift: 29.2 },
  { label: "24–30", control: 22.0, personalised: 58.1, uplift: 36.2 },
  { label: "30–36", control: 33.3, personalised: 0.0, uplift: -33.3 },
  { label: "36–45", control: 28.2, personalised: 4.2, uplift: -24.0 },
  { label: "45–55", control: 28.2, personalised: 8.3, uplift: -19.9 },
  { label: "55+", control: 33.3, personalised: 0.0, uplift: -33.3 },
];

export const rolloutScenarios = [
  { label: "Control message", conversion: "27.9%", impact: "Baseline" },
  { label: "Full personalisation", conversion: "27.3%", impact: "−5 / 1,000" },
  {
    label: "Personalise ages 0–30",
    conversion: "42.2%",
    impact: "+144 / 1,000",
    recommended: true,
  },
];

export const analyticsMetrics = [
  { value: "39.2%", label: "Personalisation CVR" },
  { value: "27.9%", label: "Control CVR" },
  { value: "+11.3pp", label: "Raw uplift" },
  { value: "p = 0.0048", label: "Overall significance" },
];
