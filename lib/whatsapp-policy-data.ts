export type RiskLevel = "high" | "medium" | "low";

export type PolicyPoint = {
  id: string;
  title: string;
  emoji: string;
  riskLevel: RiskLevel;
  // Level 1 — one sentence, emotional
  summary: string;
  // Level 2 — what it means for you
  meaning: string;
  // Level 3 — actual legal text
  legal: string;
  // which moment in the app triggers this
  trigger: "signup" | "messaging" | "payments" | "channels" | "support";
};

export const policyData: PolicyPoint[] = [
  // ───────────── HIGH RISK ─────────────
  {
    id: "meta-sharing",
    title: "Your Data Is Shared With Meta",
    emoji: "⚠️",
    riskLevel: "high",
    summary:
      "WhatsApp shares your information with Facebook, Instagram, and the entire Meta family.",
    meaning:
      "This means your phone number, usage habits, and interactions on WhatsApp can influence what you see on Facebook or Instagram — even if you never linked the accounts yourself.",
    legal:
      "We are one of the Meta Companies. We share information across the Meta family of companies to provide, improve, and support our Services, ensure safety and security, and show relevant ads on Meta platforms.",
    trigger: "signup",
  },
  {
    id: "business-third-party",
    title: "Businesses Can Share Your Chats With Third Parties",
    emoji: "🏢",
    riskLevel: "high",
    summary:
      "When you message a business, that conversation can be read and stored by Meta or other companies.",
    meaning:
      "If you message a brand or company on WhatsApp, they may use Meta or other third-party tools to manage those chats — meaning people outside of WhatsApp can access what you said.",
    legal:
      "Some businesses might be working with third-party service providers (which may include Meta) to help manage their communications with their customers. A business may give such third-party service providers access to its communications to send, store, read, manage, or otherwise process them for the business.",
    trigger: "messaging",
  },
  {
    id: "third-party-data",
    title: "Outside Apps Can Send Your Data to WhatsApp",
    emoji: "🔗",
    riskLevel: "high",
    summary:
      "Using share buttons or linked apps on other websites sends your data back to WhatsApp.",
    meaning:
      "If you tap 'Share on WhatsApp' on a news site or any external app, that platform sends information about you and your activity to WhatsApp — even though you're not inside the app.",
    legal:
      "We allow you to use our Services in connection with third-party services and Meta Company Products. If you use our Services with such third-party services, we may receive information about you from them.",
    trigger: "messaging",
  },
  {
    id: "payment-data",
    title: "Full Payment Details Are Collected",
    emoji: "💳",
    riskLevel: "high",
    summary:
      "If you use WhatsApp Pay, your complete payment and transaction data is stored and processed.",
    meaning:
      "This includes your payment method, transaction amounts, and shipping details. This financial data is processed by WhatsApp and subject to their privacy practices.",
    legal:
      "If you use our payments services, or use our Services meant for purchases or other financial transactions, we process additional information about you, including payment account and transaction information needed to complete the transaction.",
    trigger: "payments",
  },

  // ───────────── MEDIUM RISK ─────────────
  {
    id: "usage-tracking",
    title: "Your App Activity Is Constantly Tracked",
    emoji: "📊",
    riskLevel: "medium",
    summary:
      "WhatsApp records how you use the app — which features you tap, how often, and for how long.",
    meaning:
      "This isn't just about messages. Every feature you interact with — stickers, calls, status — is logged as usage and performance data to build a profile of your behavior.",
    legal:
      "We collect information about your activity on our Services, such as service-related, diagnostic, and performance information. This includes information about how you interact with others using our Services.",
    trigger: "signup",
  },
  {
    id: "support-data",
    title: "Customer Support Conversations Are Stored",
    emoji: "🎧",
    riskLevel: "medium",
    summary:
      "Anything you tell WhatsApp support — including message copies — is kept on record.",
    meaning:
      "When you report a problem or contact support, you may share message screenshots or details. WhatsApp stores all of this along with your contact information.",
    legal:
      "When you contact us for customer support or otherwise communicate with us, you may provide us with information related to your use of our Services, including copies of your messages, any other information you deem helpful, and how to contact you.",
    trigger: "support",
  },
  {
    id: "channels-public",
    title: "Channels & Status Are Fully Public",
    emoji: "📢",
    riskLevel: "medium",
    summary:
      "Content you post on Channels is visible to everyone — it is not encrypted.",
    meaning:
      "Unlike your personal chats, anything posted to a WhatsApp Channel has no encryption and can be seen by any user globally, including WhatsApp itself.",
    legal:
      "Channels are public, meaning that anyone can discover, follow, and view your Channel. Channel Content will be visible to any user and by WhatsApp.",
    trigger: "channels",
  },
  {
    id: "ads-updates-tab",
    title: "Ads Are Coming to Status & Channels",
    emoji: "📣",
    riskLevel: "medium",
    summary:
      "WhatsApp is introducing paid advertisements into your Status and Channels feed.",
    meaning:
      "Businesses can now pay to promote their channels and show ads inside your Status tab. Your activity in these areas will be used to serve relevant ads.",
    legal:
      "We are introducing ads to the Updates Tab, home of Channels and Status. Channel Admins will be able to pay to promote their channels, including in the Channels Directory. Additionally, businesses will be able to pay to show ads in Status.",
    trigger: "channels",
  },
  {
    id: "legitimate-interest",
    title: "WhatsApp Doesn't Always Need Your Consent",
    emoji: "⚖️",
    riskLevel: "medium",
    summary:
      "WhatsApp can process your data based on 'legitimate interest' — without asking you first.",
    meaning:
      "This legal basis means WhatsApp can use your data to improve the app or protect users without needing explicit consent from you every time.",
    legal:
      "Under the GDPR, we rely on legitimate interests as our legal basis to use your information: to improve WhatsApp, such as to understand how users interact with features and to develop new features; and to protect our users.",
    trigger: "signup",
  },

  // ───────────── LOW RISK ─────────────
  {
    id: "e2e-encryption",
    title: "Personal Messages Are End-to-End Encrypted",
    emoji: "🔒",
    riskLevel: "low",
    summary:
      "Your private chats and calls are fully encrypted — not even WhatsApp can read them.",
    meaning:
      "This is the strongest privacy protection WhatsApp offers. Only you and the person you're talking to can see personal messages and hear calls.",
    legal:
      "We build our Services so delivered messages aren't stored by us. Personal messages, calls, photos and videos are secured with end-to-end encryption — only the recipient and you have the special key needed to unlock and read them.",
    trigger: "messaging",
  },
  {
    id: "account-info",
    title: "Basic Account Info Is Required",
    emoji: "👤",
    riskLevel: "low",
    summary:
      "WhatsApp needs your name and phone number to create your account — nothing more.",
    meaning:
      "This is standard for any messaging app. Your phone number is your identity on WhatsApp and is required to provide the service.",
    legal:
      "We require certain of Your Account Information in accordance with our Terms to deliver our Services and without this we will not be able to provide our Services to you.",
    trigger: "signup",
  },
  {
    id: "disappearing-messages",
    title: "You Control How Long Messages Stay",
    emoji: "⏱️",
    riskLevel: "low",
    summary:
      "You can set messages to automatically disappear after a chosen time period.",
    meaning:
      "This feature gives you control over your conversation history. Once set, messages delete themselves automatically on both sides.",
    legal:
      "With disappearing messages, you can control which messages stick around and for how long, by setting them up to disappear after you've sent them.",
    trigger: "messaging",
  },
  {
    id: "privacy-settings",
    title: "You Can Control Who Sees You Online",
    emoji: "👁️",
    riskLevel: "low",
    summary:
      "WhatsApp lets you choose who can see your online status, last seen, and profile photo.",
    meaning:
      "These settings give you control over your visibility on the platform. You can limit this to contacts only or nobody at all.",
    legal:
      "You can customize your privacy settings to choose who can see when you're online, and when you last used WhatsApp.",
    trigger: "signup",
  },
  {
    id: "locked-chats",
    title: "You Can Password-Protect Sensitive Chats",
    emoji: "🔐",
    riskLevel: "low",
    summary:
      "WhatsApp lets you lock specific chats so they are hidden from your main chat list.",
    meaning:
      "Locked chats require a password or biometric to open and are hidden from the main screen — useful if others use your phone.",
    legal:
      "Password protect your most personal chats so you can help keep them private and secure. Locked chats will be hidden from your chats list in the Locked Chats folder.",
    trigger: "messaging",
  },
];

// ── Helpers ──────────────────────────────────────────

export const highRisk = policyData.filter((p) => p.riskLevel === "high");
export const mediumRisk = policyData.filter((p) => p.riskLevel === "medium");
export const lowRisk = policyData.filter((p) => p.riskLevel === "low");

export const byTrigger = (trigger: PolicyPoint["trigger"]) =>
  policyData.filter((p) => p.trigger === trigger);

export const riskConfig = {
  high: {
    label: "High Risk",
    color: "#FF4C4C",
    bg: "rgba(255,76,76,0.08)",
    border: "rgba(255,76,76,0.3)",
    glow: "rgba(255,76,76,0.15)",
    className: "risk-high",
  },
  medium: {
    label: "Medium Risk",
    color: "#FFD700",
    bg: "rgba(255,215,0,0.08)",
    border: "rgba(255,215,0,0.3)",
    glow: "rgba(255,215,0,0.15)",
    className: "risk-medium",
  },
  low: {
    label: "Low Risk",
    color: "#25D366",
    bg: "rgba(37,211,102,0.08)",
    border: "rgba(37,211,102,0.3)",
    glow: "rgba(37,211,102,0.15)",
    className: "risk-low",
  },
};
