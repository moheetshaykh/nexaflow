import type { Language } from "@/components/LanguageProvider";

export interface LocalizedText {
  en: string;
  ur: string;
}

export interface ServiceItem {
  id: string;
  group: "flagship" | "core" | "creator";
  title: LocalizedText;
  price: string;
  turnaround: LocalizedText;
  badge?: LocalizedText;
  badgeTone?: "emerald" | "cyan" | "indigo";
  summary?: LocalizedText;
  features: {
    en: string[];
    ur: string[];
  };
  whatsappUrl: LocalizedText;
  iconName:
    | "layoutDashboard"
    | "userCheck"
    | "fileSearch"
    | "workflow"
    | "terminal"
    | "sparkles"
    | "bot"
    | "wrench"
    | "camera"
    | "film"
    | "flame";
}

export interface ProofItem {
  id: string;
  title: string;
  category: LocalizedText;
  description: LocalizedText;
  tags: string[];
  url: string;
}

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
  iconName: "message" | "shieldCheck" | "rocket";
}

export const WHATSAPP_DIRECT_URL = "https://wa.me/923453531159";

export const WHATSAPP_NAV_URL: LocalizedText = {
  en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20inquire%20about%20your%20services.",
  ur: "https://wa.me/923453531159?text=Assalam%20o%20Alaikum%20NexaFlow%20AI%2C%20mujhe%20aapki%20services%20ke%20baare%20mein%20maloomat%20chahiye.",
};

export const WHATSAPP_HERO_URL: LocalizedText = {
  en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20a%20service.",
  ur: "https://wa.me/923453531159?text=Assalam%20o%20Alaikum%20NexaFlow%20AI%2C%20mujhe%20ek%20service%20order%20karni%20hai.",
};

function waPrefill(message: string): string {
  return `https://wa.me/923453531159?text=${encodeURIComponent(message)}`;
}

export const UI_COPY = {
  nav: {
    services: { en: "Services", ur: "Services" },
    proof: { en: "Proof", ur: "Live Kaam" },
    process: { en: "Process", ur: "Tareeqa" },
    cta: { en: "Order on WhatsApp", ur: "WhatsApp Order" },
    mobileCta: { en: "WhatsApp", ur: "WhatsApp" },
  },
  hero: {
    badge: {
      en: "24–72 Hour Delivery • Pakistan",
      ur: "24–72 Ghanton Mein Delivery • Pakistan",
    },
    headlineStart: {
      en: "AI Automation & Digital Services ",
      ur: "Tez Tareen AI Automation aur ",
    },
    headlineAccent: {
      en: "Built for Speed.",
      ur: "Digital Services.",
    },
    subheadline: {
      en: "Skip slow agencies. Get AI chatbots, automation, Python data scripts, studio-grade AI visuals, and website fixes delivered fast with transparent fixed pricing.",
      ur: "Sust agencies ko chhoren. AI chatbots, automation, Python data scripts, studio-grade AI visuals aur website fixes fixed PKR pricing ke sath tez hasil karen.",
    },
    primaryCta: {
      en: "Order on WhatsApp",
      ur: "WhatsApp Par Order Karen",
    },
    secondaryCta: {
      en: "View Services",
      ur: "Services Dekhen",
    },
    trustStrip: {
      en: "50% Advance • 50% on Delivery • EasyPaisa / JazzCash / Bank Transfer",
      ur: "50% Advance • 50% Delivery Par • EasyPaisa / JazzCash / Bank Transfer",
    },
  },
  services: {
    eyebrow: {
      en: "Fixed-Price Services",
      ur: "Fixed-Price Services",
    },
    heading: {
      en: "Productized AI & Web Solutions",
      ur: "Pakistani Businesses Ke Liye Tayyar AI Solutions",
    },
    subheading: {
      en: "Clear scope, upfront PKR pricing, and rapid turnaround—built for Pakistani businesses, online stores, and founders.",
      ur: "Saaf scope, pehle se tay PKR rates aur tez delivery—local businesses, online stores aur founders ke liye.",
    },
    flagshipLabel: {
      en: "Flagship Systems • Strictly Under PKR 50,000",
      ur: "Flagship Systems • PKR 50,000 Se Kam",
    },
    flagshipSub: {
      en: "High-impact private AI systems built for growing teams and founders.",
      ur: "Barhte hue businesses aur founders ke liye complete private AI systems.",
    },
    coreLabel: {
      en: "Fast / Core Services • 24–72 Hour Turnaround",
      ur: "Fast / Core Services • 24–72 Ghanton Mein Tayyar",
    },
    coreSub: {
      en: "Quick, high-ROI tasks you can launch this week.",
      ur: "Tez aur high-ROI kaam jo aap isi hafte shuru kar sakte hain.",
    },
    creatorLabel: {
      en: "Gen-Z & Creator Lab",
      ur: "Gen-Z Aur Creator Lab",
    },
    creatorSub: {
      en: "Aesthetic upgrades, custom AI reels, and ready-to-post viral starter kits.",
      ur: "Aesthetic glow-up, custom AI reels, aur viral hone ke ready starter kits.",
    },
    orderBtn: {
      en: "Order This Service",
      ur: "Yeh Service Order Karen",
    },
    inquireBtn: {
      en: "Inquire on WhatsApp",
      ur: "WhatsApp Par Baat Karen",
    },
  },
  proof: {
    eyebrow: {
      en: "Live Proof & Portfolio",
      ur: "Live Proof aur Portfolio",
    },
    heading: {
      en: "Real Products Shipped & Live",
      ur: "Asli Live Projects Jo Chal Rahe Hain",
    },
    subheading: {
      en: "Inspect our deployed AI applications and codebases before you order.",
      ur: "Order karne se pehle hamari live AI apps aur code khud check karen.",
    },
    viewLive: {
      en: "View Live",
      ur: "Live Dekhen",
    },
  },
  process: {
    eyebrow: {
      en: "How It Works",
      ur: "Kaam Kaise Hota Hai",
    },
    heading: {
      en: "From WhatsApp Message to Live Delivery",
      ur: "WhatsApp Message Se Live Delivery Tak",
    },
    subheading: {
      en: "No long discovery calls or agency bottlenecks. Three simple steps to get your project shipped.",
      ur: "Lambi meetings ya agency chakkar bilkul nahi. Sirf 3 aasan steps mein kaam mukammal.",
    },
    ctaTitle: {
      en: "Ready to automate or ship this week?",
      ur: "Is hafte apna kaam automate karwana chahte hain?",
    },
    ctaSubtitle: {
      en: "Send your requirements on WhatsApp and get a scope confirmation in minutes.",
      ur: "WhatsApp par apni requirement bhejen aur chand minutes mein scope aur rate confirm karen.",
    },
    ctaButton: {
      en: "Start on WhatsApp",
      ur: "WhatsApp Par Shuru Karen",
    },
  },
  footer: {
    copyright: {
      en: "© 2026 NexaFlow AI. All rights reserved.",
      ur: "© 2026 NexaFlow AI. Tamam huqooq mehfooz hain.",
    },
    paymentNote: "EasyPaisa • JazzCash • Bank Transfer",
    whatsappLabel: "0345-3531159",
    githubLabel: "GitHub",
  },
} as const;

export const SERVICES: ServiceItem[] = [
  // Group 1 — Flagship / Premium (Strictly Under PKR 50,000)
  {
    id: "custom-ai-business-os",
    group: "flagship",
    title: {
      en: "Custom AI Business OS & CRM Lite",
      ur: "Custom AI Business OS aur CRM Lite",
    },
    price: "PKR 25,000 – 48,000",
    turnaround: { en: "5–7 Days", ur: "5–7 Din" },
    badge: { en: "Flagship", ur: "Flagship" },
    badgeTone: "cyan",
    summary: {
      en: "Leads, invoices, tasks & daily AI summary dashboard.",
      ur: "Leads, bills, tasks aur rozana AI summary wala private dashboard.",
    },
    features: {
      en: [
        "Unified leads, invoices & task pipeline",
        "Automated daily AI executive summary",
        "Clean private web dashboard for your team",
        "Deployed & ready with zero agency bloat",
      ],
      ur: [
        "Leads, bills aur tasks ka ek private system",
        "Rozana subah AI business summary report",
        "Aapki team ke liye saaf aur tez web dashboard",
        "Baghair kisi heavy agency cost ke complete setup",
      ],
    },
    whatsappUrl: {
      en: waPrefill(
        "Hi NexaFlow AI, I want to inquire about Custom AI Business OS & CRM Lite (PKR 25,000–48,000)"
      ),
      ur: waPrefill(
        "Assalam o Alaikum NexaFlow AI, mujhe Custom AI Business OS & CRM Lite (PKR 25,000–48,000) ke baare mein maloomat chahiye."
      ),
    },
    iconName: "layoutDashboard",
  },
  {
    id: "ai-sales-followup-agent",
    group: "flagship",
    title: {
      en: "AI Sales & Follow-Up Agent",
      ur: "AI Sales aur Follow-Up Agent",
    },
    price: "PKR 18,000 – 38,000",
    turnaround: { en: "3–5 Days", ur: "3–5 Din" },
    badge: { en: "Under 50k", ur: "50k Se Kam" },
    badgeTone: "emerald",
    summary: {
      en: "Qualifies leads, sends follow-ups & books appointments (EN + Roman Urdu).",
      ur: "Leads qualify kare, follow-up bheje aur booking kare (EN + Roman Urdu).",
    },
    features: {
      en: [
        "Instant lead qualification in EN & Roman Urdu",
        "Smart automated follow-up sequences",
        "Direct appointment & call booking flow",
        "Syncs hot leads straight to your WhatsApp",
      ],
      ur: [
        "English aur Roman Urdu mein fori lead qualification",
        "Khudkar follow-up messages taake koi customer na chhoote",
        "Direct appointment aur call booking system",
        "Confirmed leads seedha aapke WhatsApp par",
      ],
    },
    whatsappUrl: {
      en: waPrefill(
        "Hi NexaFlow AI, I want to inquire about AI Sales & Follow-Up Agent (PKR 18,000–38,000)"
      ),
      ur: waPrefill(
        "Assalam o Alaikum NexaFlow AI, mujhe AI Sales & Follow-Up Agent (PKR 18,000–38,000) ke baare mein maloomat chahiye."
      ),
    },
    iconName: "userCheck",
  },
  {
    id: "private-doc-policy-assistant",
    group: "flagship",
    title: {
      en: "Private Doc & Policy AI Assistant",
      ur: "Private Doc aur Policy AI Assistant",
    },
    price: "PKR 22,000 – 45,000",
    turnaround: { en: "4–6 Days", ur: "4–6 Din" },
    badge: { en: "Flagship", ur: "Flagship" },
    badgeTone: "indigo",
    summary: {
      en: "Searchable Q&A and summaries over SOPs, PDFs & sheets.",
      ur: "PDFs, SOPs aur sheets se foran jawab aur summary nikalne wala AI.",
    },
    features: {
      en: [
        "Instant Q&A over company SOPs, PDFs & sheets",
        "Accurate source-grounded answers & summaries",
        "Private access for staff & operations",
        "Cuts manual document searching by 80%",
      ],
      ur: [
        "Company SOPs, PDFs aur sheets se fori sawal-jawab",
        "Bilkul sahi aur hawale ke sath jawab aur summaries",
        "Aapke staff ke liye private aur mehfooz access",
        "Files dhoondne ka 80% waqt bachaye",
      ],
    },
    whatsappUrl: {
      en: waPrefill(
        "Hi NexaFlow AI, I want to inquire about Private Doc & Policy AI Assistant (PKR 22,000–45,000)"
      ),
      ur: waPrefill(
        "Assalam o Alaikum NexaFlow AI, mujhe Private Doc & Policy AI Assistant (PKR 22,000–45,000) ke baare mein maloomat chahiye."
      ),
    },
    iconName: "fileSearch",
  },

  // Group 2 — Fast / Core Services (Existing 5)
  {
    id: "ai-automation-landing-pages",
    group: "core",
    title: {
      en: "AI Automation & Landing Pages",
      ur: "AI Automation aur Landing Pages",
    },
    price: "PKR 5,000 – 15,000",
    turnaround: { en: "48 Hours", ur: "48 Ghante" },
    features: {
      en: [
        "Clean responsive business landing page",
        "Lead capture / order form integration",
        "Basic WhatsApp/Instagram auto-reply setup",
        "Fast deployment on Vercel",
      ],
      ur: [
        "Mobile-friendly aur modern business landing page",
        "Lead capture aur order form integration",
        "Basic WhatsApp / Instagram auto-reply setup",
        "Vercel par tez live deployment",
      ],
    },
    whatsappUrl: {
      en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20AI%20Automation%20%2F%20Landing%20Page%20(PKR%205%2C000%E2%80%9315%2C000)",
      ur: waPrefill(
        "Assalam o Alaikum NexaFlow AI, mujhe AI Automation / Landing Page (PKR 5,000–15,000) order karna hai."
      ),
    },
    iconName: "workflow",
  },
  {
    id: "python-data-scraping",
    group: "core",
    title: {
      en: "Python, Data & Scraping Tasks",
      ur: "Python, Data aur Scraping Tasks",
    },
    price: "PKR 3,000 – 10,000",
    turnaround: { en: "24 Hours", ur: "24 Ghante" },
    badge: { en: "Most Requested", ur: "Sab Se Zyada Demand" },
    badgeTone: "emerald",
    features: {
      en: [
        "Custom web scraping & lead lists",
        "Excel / CSV cleaning & formatting",
        "Small Python automation scripts",
        "Free sample verification before full work",
      ],
      ur: [
        "Custom web scraping aur verified lead lists",
        "Excel / CSV data cleaning aur formatting",
        "Chhote Python automation scripts",
        "Mukammal kaam se pehle free sample check",
      ],
    },
    whatsappUrl: {
      en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20a%20Python%20%2F%20Data%20%2F%20Scraping%20Task%20(PKR%203%2C000%E2%80%9310%2C000)",
      ur: waPrefill(
        "Assalam o Alaikum NexaFlow AI, mujhe Python / Data / Scraping Task (PKR 3,000–10,000) order karna hai."
      ),
    },
    iconName: "terminal",
  },
  {
    id: "ai-product-photos-reels",
    group: "core",
    title: {
      en: "AI Product Photos & Promo Reels",
      ur: "AI Product Photos aur Promo Reels",
    },
    price: "PKR 2,500 – 5,000",
    turnaround: { en: "24 Hours", ur: "24 Ghante" },
    features: {
      en: [
        "5 studio-quality AI product images",
        "OR 2 short 9:16 promo reels",
        "Custom backgrounds & cinematic lighting",
        "Ready for Instagram, Facebook & Daraz",
      ],
      ur: [
        "5 studio-quality AI product images",
        "YA 2 short 9:16 promo reels",
        "Custom backgrounds aur cinematic lighting",
        "Instagram, Facebook aur Daraz ke liye tayyar",
      ],
    },
    whatsappUrl: {
      en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20AI%20Product%20Photos%20%2F%20Promo%20Reels%20(PKR%202%2C500%E2%80%935%2C000)",
      ur: waPrefill(
        "Assalam o Alaikum NexaFlow AI, mujhe AI Product Photos / Promo Reels (PKR 2,500–5,000) order karni hain."
      ),
    },
    iconName: "sparkles",
  },
  {
    id: "custom-ai-chatbot",
    group: "core",
    title: {
      en: "Custom AI Chatbot & Support Bot",
      ur: "Custom AI Chatbot aur Support Bot",
    },
    price: "PKR 8,000 – 20,000",
    turnaround: { en: "48–72 Hours", ur: "48–72 Ghante" },
    badge: { en: "High ROI", ur: "Zyada Munafa" },
    badgeTone: "cyan",
    features: {
      en: [
        "24/7 AI bot trained on your business FAQs",
        "Bilingual support (Roman Urdu + English)",
        "Website or WhatsApp integration",
        "Captures leads automatically while you sleep",
      ],
      ur: [
        "Aapke business FAQs par trained 24/7 AI bot",
        "Roman Urdu + English dono zabanon mein support",
        "Website ya WhatsApp integration",
        "Raat ko bhi khudkar leads capture kare",
      ],
    },
    whatsappUrl: {
      en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20a%20Custom%20AI%20Chatbot%20(PKR%208%2C000%E2%80%9320%2C000)",
      ur: waPrefill(
        "Assalam o Alaikum NexaFlow AI, mujhe Custom AI Chatbot (PKR 8,000–20,000) order karna hai."
      ),
    },
    iconName: "bot",
  },
  {
    id: "bug-fixes-redesign",
    group: "core",
    title: {
      en: "Bug Fixes, Speed & Website Redesign",
      ur: "Bug Fixes, Speed aur Website Redesign",
    },
    price: "PKR 3,500 – 12,000",
    turnaround: { en: "24–48 Hours", ur: "24–48 Ghante" },
    features: {
      en: [
        "Fix broken layouts & mobile responsiveness",
        "Speed optimization & deployment fixes",
        "Form/API/email integration troubleshooting",
        "Quick modern UI refresh for existing sites",
      ],
      ur: [
        "Toote hue layouts aur mobile view theek karen",
        "Website speed aur deployment issues solve karen",
        "Form, API ya email errors ki durusti",
        "Purani website ka tez aur modern UI refresh",
      ],
    },
    whatsappUrl: {
      en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20Website%20Bug%20Fixes%20%2F%20Redesign%20(PKR%203%2C500%E2%80%9312%2C000)",
      ur: waPrefill(
        "Assalam o Alaikum NexaFlow AI, mujhe Website Bug Fixes / Redesign (PKR 3,500–12,000) order karna hai."
      ),
    },
    iconName: "wrench",
  },

  // Group 3 — Gen-Z & Creator Lab
  {
    id: "ai-aesthetic-glowup",
    group: "creator",
    title: {
      en: "AI Aesthetic Glow-Up & Studio Portrait Pack",
      ur: "AI Aesthetic Glow-Up & Studio Portrait Pack",
    },
    price: "PKR 1,000 – 2,500",
    turnaround: { en: "12–24 Hours", ur: "12–24 Ghante" },
    badge: { en: "Trending", ur: "Viral Pick" },
    badgeTone: "cyan",
    summary: {
      en: "Turn normal phone selfies into 5–8 ultra-realistic studio, cinematic, 90s retro, or anime-style portraits for Instagram & DP.",
      ur: "Normal selfie ko 5–8 studio, cinematic, 90s retro, ya anime-style portraits mein badlo Instagram aur DP ke liye.",
    },
    features: { en: [], ur: [] },
    whatsappUrl: {
      en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20AI%20Aesthetic%20Glow-Up%20%26%20Studio%20Portrait%20Pack%20(PKR%201%2C000%E2%80%932%2C500)",
      ur: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20AI%20Aesthetic%20Glow-Up%20%26%20Studio%20Portrait%20Pack%20(PKR%201%2C000%E2%80%932%2C500)",
    },
    iconName: "camera",
  },
  {
    id: "custom-ai-birthday-reel",
    group: "creator",
    title: {
      en: "Custom AI Birthday / Mini-Reel Tribute",
      ur: "Custom AI Birthday / Mini-Reel Tribute",
    },
    price: "PKR 1,500 – 3,500",
    turnaround: { en: "24 Hours", ur: "24 Ghante" },
    badge: { en: "Gift Special", ur: "Gift Special" },
    badgeTone: "indigo",
    summary: {
      en: "Personalized cinematic or anime-style short video for birthdays, anniversaries & special moments with custom scenes and beat-sync edits.",
      ur: "Birthday, anniversary ya special moment ke liye custom cinematic ya anime-style short video with voiceover aur beat-sync editing.",
    },
    features: { en: [], ur: [] },
    whatsappUrl: {
      en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20Custom%20AI%20Birthday%20%2F%20Mini-Reel%20Tribute%20(PKR%201%2C500%E2%80%933%2C500)",
      ur: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20Custom%20AI%20Birthday%20%2F%20Mini-Reel%20Tribute%20(PKR%201%2C500%E2%80%933%2C500)",
    },
    iconName: "film",
  },
  {
    id: "viral-faceless-channel-kit",
    group: "creator",
    title: {
      en: "Viral Theme Page / Faceless Channel Starter Kit",
      ur: "Viral Theme Page / Faceless Channel Starter Kit",
    },
    price: "PKR 3,000 – 6,000",
    turnaround: { en: "48 Hours", ur: "48 Ghante" },
    badge: { en: "Creator Pack", ur: "Best Seller" },
    badgeTone: "emerald",
    summary: {
      en: "Ready-to-post starter pack with 1 aesthetic logo/banner, 10 viral hooks/scripts, and 3 finished 9:16 faceless reels (cars, mystery, storytelling).",
      ur: "Ready-to-post starter pack: 1 aesthetic logo/banner, 10 viral scripts, aur 3 ready 9:16 faceless reels (cars, mystery, storytelling).",
    },
    features: { en: [], ur: [] },
    whatsappUrl: {
      en: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20Viral%20Faceless%20Channel%20Starter%20Kit%20(PKR%203%2C000%E2%80%936%2C000)",
      ur: "https://wa.me/923453531159?text=Hi%20NexaFlow%20AI%2C%20I%20want%20to%20order%20Viral%20Faceless%20Channel%20Starter%20Kit%20(PKR%203%2C000%E2%80%936%2C000)",
    },
    iconName: "flame",
  },
];

export const PROOF_ITEMS: ProofItem[] = [
  {
    id: "scamshield",
    title: "ScamShield",
    category: { en: "AI Security App", ur: "AI Security App" },
    description: {
      en: "AI-powered scam & domain detection web app powered by Groq API, with bilingual Roman Urdu/English output.",
      ur: "Groq API par chalne wali AI scam aur domain detection web app, Roman Urdu aur English dono mein jawab.",
    },
    tags: ["Next.js", "Groq API", "Bilingual AI"],
    url: "https://scamshield-seven-blue.vercel.app/",
  },
  {
    id: "full-portfolio",
    title: "Full Portfolio",
    category: { en: "Live Showcase", ur: "Live Showcase" },
    description: {
      en: "Curated collection of live AI projects, automation workflows, and production demo websites.",
      ur: "Live AI projects, automation workflows aur production demo websites ka mukammal portfolio.",
    },
    tags: ["AI Projects", "Web Apps", "Live Demos"],
    url: "https://moheet-ghani-82d7f9.netlify.app",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: {
      en: "Message on WhatsApp",
      ur: "WhatsApp Par Message Karen",
    },
    description: {
      en: "Pick a service and send your requirements.",
      ur: "Apni pasand ki service chunen aur apni requirement bhejen.",
    },
    iconName: "message",
  },
  {
    step: "02",
    title: {
      en: "Free Sample / Confirmation",
      ur: "Free Sample / Tasdeeq",
    },
    description: {
      en: "Verify a quick sample or scope, pay 50% advance.",
      ur: "Chhota sample ya scope check karen aur 50% advance ada karen.",
    },
    iconName: "shieldCheck",
  },
  {
    step: "03",
    title: {
      en: "Fast Delivery",
      ur: "Tez Delivery",
    },
    description: {
      en: "Receive your final files/setup in 24–72 hours and pay the rest.",
      ur: "24–72 ghanton (ya flagship ke liye 3–7 din) mein final setup hasil karen aur baqi payment karen.",
    },
    iconName: "rocket",
  },
];

export function t(text: LocalizedText, lang: Language): string {
  return text[lang];
}
