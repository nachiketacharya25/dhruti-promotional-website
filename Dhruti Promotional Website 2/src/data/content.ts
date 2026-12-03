export const NAV_SECTIONS = [
  { id: "capabilities", label: "Capabilities" },
  { id: "process", label: "Process" },
  { id: "technology", label: "Technology" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
] as const;

export const SECTION_IDS = NAV_SECTIONS.map((s) => s.id);

export const buildList = [
  { title: "Custom strategy development", note: "Your rules, specified and engineered into code." },
  { title: "Python trading systems", note: "Typed, testable services built for unattended runs." },
  { title: "Broker & API integrations", note: "Zerodha / Kite Connect wired into the engine." },
  { title: "Automated execution", note: "Order placement and state handled by the system." },
  { title: "Monitoring & alerts", note: "Health checks and notifications when something moves." },
  { title: "VPS deployment", note: "Provisioned, hardened and scheduled to your market hours." },
  { title: "Maintenance & upgrades", note: "Dependencies, fixes and changes over the long run." },
] as const;

export type CapabilityId =
  | "strategy"
  | "execution"
  | "broker"
  | "data"
  | "monitoring"
  | "infrastructure"
  | "maintenance"
  | "dashboards"
  | "alerts";

export const capabilities: {
  id: CapabilityId;
  label: string;
  description: string;
  bullets: string[];
}[] = [
  {
    id: "strategy",
    label: "Strategy",
    description:
      "We translate a trading idea you already understand into an unambiguous software specification. The logic stays yours; the engineering is ours.",
    bullets: [
      "Requirement capture and rule clarification",
      "Deterministic strategy specification",
      "Configurable parameters, kept private to you",
      "Structured review before a line is written",
    ],
  },
  {
    id: "execution",
    label: "Execution",
    description:
      "An execution layer that turns strategy decisions into broker orders and keeps track of what actually happened. Every order has a known state.",
    bullets: [
      "Order lifecycle handling end to end",
      "Retry and reconciliation on failures",
      "Idempotent placement guards",
      "Full execution audit trail",
    ],
  },
  {
    id: "broker",
    label: "Broker Integration",
    description:
      "Integration with Zerodha / Kite Connect, built as an isolated adapter so broker behaviour never leaks into your strategy code.",
    bullets: [
      "Kite Connect REST and streaming integration",
      "Session handling built into the service",
      "Rate-limit aware request layer",
      "Adapter boundary for future brokers",
    ],
  },
  {
    id: "data",
    label: "Data",
    description:
      "Market data collection, normalisation and storage so the engine reads one consistent shape regardless of source.",
    bullets: [
      "Live and historical data ingestion",
      "Normalisation and validation",
      "Time-series persistence",
      "Gap detection and backfill",
    ],
  },
  {
    id: "monitoring",
    label: "Monitoring",
    description:
      "Continuous visibility into whether the system is alive and behaving. Silence is never assumed to mean success.",
    bullets: [
      "Process and heartbeat checks",
      "Structured logging",
      "Anomaly and stall detection",
      "Daily run summaries",
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    description:
      "A VPS provisioned, hardened and scheduled around your market hours, with the system supervised rather than manually started.",
    bullets: [
      "VPS provisioning and hardening",
      "Process supervision and auto-restart",
      "Scheduled start/stop around sessions",
      "Backups and recovery procedure",
    ],
  },
  {
    id: "maintenance",
    label: "Maintenance",
    description:
      "An annual engagement that keeps a running system running: dependency drift, broker API changes and your own change requests.",
    bullets: [
      "Dependency and runtime updates",
      "Bug fixes and regression checks",
      "Broker API change handling",
      "Strategy modifications on request",
    ],
  },
  {
    id: "dashboards",
    label: "Dashboards",
    description:
      "A private view of your own system state — positions, run status and logs — built only when it genuinely helps you operate.",
    bullets: [
      "System state and run history",
      "Position and order views",
      "Log and error inspection",
      "Access restricted to you",
    ],
  },
  {
    id: "alerts",
    label: "Alerts",
    description:
      "Notifications that reach you where you already are, tuned so that an alert always means something needs attention.",
    bullets: [
      "Telegram / email delivery",
      "Failure and disconnect alerts",
      "Threshold and guardrail notices",
      "Severity levels to avoid noise",
    ],
  },
];

export const pipeline = [
  { step: "01", title: "Your Requirement", line: "We start from the strategy you already trade or have designed." },
  { step: "02", title: "Strategy Design", line: "Rules are written down until nothing is left to interpretation." },
  { step: "03", title: "Python System", line: "A typed, tested Python service implements the specification." },
  { step: "04", title: "Broker Integration", line: "Zerodha / Kite Connect is wired in behind a clean adapter." },
  { step: "05", title: "Deployment", line: "The system is deployed to a VPS and supervised on a schedule." },
  { step: "06", title: "Ongoing Maintenance", line: "Fixes, upgrades and changes continue for as long as it runs." },
] as const;

export const ironFlyFlow = [
  { title: "Market Data", line: "Inputs arrive on a fixed cadence." },
  { title: "Strategy Setup", line: "The structure is assembled by rule." },
  { title: "Position Management", line: "State is tracked continuously." },
  { title: "Monitoring", line: "Health and exposure stay observed." },
  { title: "Controlled Adjustments", line: "Changes happen only within bounds." },
  { title: "Exit", line: "The position is closed systematically." },
] as const;

export const maintenanceInclusions = [
  "VPS management",
  "Code maintenance",
  "Version upgrades",
  "Dependency updates",
  "Bug fixes",
  "Monitoring",
  "Performance improvements",
  "Ongoing support",
  "Strategy modifications on request",
] as const;

export const lifecycle = ["BUILD", "DEPLOY", "MONITOR", "MAINTAIN", "UPGRADE"] as const;
