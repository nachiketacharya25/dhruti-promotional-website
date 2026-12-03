/**
 * Every line of public-facing copy on the site lives in this file.
 *
 * It is centralised deliberately: three rules govern this site and all three are
 * auditable in a single read of this file.
 *
 *  1. POSITIONING — Dhruti is an algorithmic trading DEVELOPMENT service. Clients
 *     bring their own strategy; Dhruti writes the code; the client owns it.
 *     Under SEBI rules, selling ready-made algorithms requires approval, exchange
 *     licensing and quarterly statutory reporting. Dhruti stays outside that
 *     perimeter by acting purely as a contracted software developer. Nothing here
 *     may read as a strategy, signal or algorithm offered for sale, subscription
 *     or recommendation, and nothing may imply investment advice or research.
 *
 *  2. FEATURES ARE SOFTWARE, NOT STRATEGY — the feature library below is a
 *     catalogue of pre-built SOFTWARE MODULES. Every entry must be phrased as an
 *     engineering capability. The rules, levels, thresholds and parameters that
 *     drive them always come from the client. A feature name may never carry a
 *     value, condition or recommended setting.
 *
 *  3. CONFIDENTIALITY — nothing here may describe how any specific strategy
 *     works. No entry/exit rules, breakeven maths, re-entry conditions,
 *     parameters, strike or premium values, or execution sequencing.
 */

export const hero = {
  eyebrow: 'Algorithmic Trading Developers',
  /** The single <h1> on the site. */
  headline: 'We code your trading algorithm.',
  lede: 'You bring the strategy; we engineer it into a production-grade Python system, integrate your broker and keep it running. We don’t sell algorithms — we build yours.',
  primaryCta: { label: 'Build Your Strategy', href: '#contact' },
  secondaryCta: { label: 'Explore Capabilities', href: '#features' },
  /** Labels the three zones of the hero flow field. */
  axis: ['Market Data', 'Algorithm', 'Execution'],
} as const;

export const platform = {
  index: '01',
  eyebrow: 'What We Build',
  title: 'A complete system around your strategy.',
  lede: 'Not a product you subscribe to — a system we build for you, end to end.',
  stages: [
    {
      id: 'strategy',
      label: 'Strategy',
      body: 'Your trading logic, specified by you — your rules, your spec, or the sheet you already trade from.',
    },
    {
      id: 'algorithm',
      label: 'Algorithm',
      body: 'Your logic as structured, reviewable Python — deterministic, version-controlled, readable.',
    },
    {
      id: 'execution',
      label: 'Execution',
      body: 'Order placement and management handled programmatically, with defensive handling of partial and rejected states.',
    },
    {
      id: 'broker',
      label: 'Broker',
      body: 'Your broker account via its official API — authentication, sessions and instrument data handled for you.',
    },
    {
      id: 'monitoring',
      label: 'Monitoring',
      body: 'Health checks, state tracking, logging and alerting, so failures surface immediately.',
    },
  ],
} as const;

/**
 * GRAPH 02 — execution architecture, rendered in §01.
 *
 * This describes the SOFTWARE we deliver, not the strategy that runs on it.
 * Every node is a component; every edge is the direction data moves. No rule,
 * threshold, parameter, sequencing detail or timing appears here, and the
 * descriptions say plainly that the values belong to the client.
 *
 * `kind` separates the order path (the spine) from the support plane
 * (the services hanging off it) so the graph can draw them differently.
 */
export const executionGraph = {
  label: 'Execution architecture',
  caption: 'Component architecture of a delivered system. Illustrative — every deployment is specified with the client.',
  /** Shown only where the diagram is too wide to fit and has to pan. */
  hint: 'Pan to follow the full path. Select a component for detail.',
  nodes: [
    { id: 'feed', label: 'Market Data', kind: 'path', body: 'Live and historical data taken from the broker feed, with reconnection and gap handling built in.' },
    { id: 'engine', label: 'Strategy Engine', kind: 'path', body: 'Your logic, as Python. The engine evaluates it on a defined schedule and decides whether there is anything to do.' },
    { id: 'risk', label: 'Risk Layer', kind: 'path', body: 'Pre-trade checks that every order passes before it leaves the system. You define the limits; we build the gate that enforces them.' },
    { id: 'router', label: 'Order Router', kind: 'path', body: 'Order construction and controlled dispatch, with defensive handling of partial fills, modifications and rejections.' },
    { id: 'broker', label: 'Broker API', kind: 'path', body: 'The official broker interface — authentication, session renewal, throttling and retries.' },
    { id: 'state', label: 'State Store', kind: 'support', body: 'A durable record of what the system has already done, so a restart resumes correctly instead of repeating work.' },
    { id: 'recon', label: 'Reconciliation', kind: 'support', body: 'What the router sent, checked against what the broker reports, so the system’s view and the account cannot silently diverge.' },
    { id: 'monitor', label: 'Monitoring', kind: 'support', body: 'Logs, health checks and alerting. An anomaly raises an alert rather than passing unnoticed.' },
  ],
  /** [from, to] — direction data travels, not an execution sequence. */
  edges: [
    ['feed', 'engine'], ['engine', 'risk'], ['risk', 'router'], ['router', 'broker'],
    ['engine', 'state'], ['risk', 'monitor'], ['router', 'recon'],
    ['broker', 'recon'], ['state', 'monitor'], ['recon', 'monitor'],
  ],
} as const;

/**
 * THE FEATURE LIBRARY — the commercial centrepiece of the site.
 *
 * These are pre-built software modules we assemble into a client's system. The
 * interaction lets a visitor select the modules they want; the selection is
 * carried into the contact form as a starting specification.
 *
 * Every entry is a SOFTWARE capability. None carries a value, threshold,
 * condition or recommended setting — those are always the client's to supply.
 */
export const features = {
  index: '02',
  eyebrow: 'Feature Library',
  title: 'Start from what’s already built.',
  lede: 'Modules we’ve written many times over. Pick what your strategy needs; we assemble and customise them around your rules.',
  /** Carries the positioning. Rendered directly under the lede — do not soften. */
  note: 'Every module is software, not a trading decision. The rules and levels that drive them are yours.',
  groups: [
    {
      id: 'orders',
      label: 'Order & Execution',
      body: 'Getting orders to the exchange correctly, and handling it when they don’t go through.',
      items: [
        'Single and multi-leg order placement',
        'Market, limit and stop order types',
        'Sequenced and basket dispatch',
        'Partial fill handling',
        'Rejection retry and recovery',
        'Emergency exit / kill switch',
      ],
    },
    {
      id: 'risk',
      label: 'Risk & Position Controls',
      body: 'The guards around your logic. You set every level; the module enforces it.',
      items: [
        'Stop-loss and target modules',
        'Trailing stop module',
        'Position sizing and lot calculation',
        'Daily loss and profit guards',
        'Maximum position and exposure limits',
        'Scheduled auto square-off',
      ],
    },
    {
      id: 'scheduling',
      label: 'Scheduling & Session',
      body: 'Acting at the right moment, on the right days, unattended.',
      items: [
        'Market-hours aware scheduling',
        'Expiry-aware scheduling',
        'Trading holiday calendar',
        'Re-entry handling to your rules',
        'Manual pause and resume',
      ],
    },
    {
      id: 'data',
      label: 'Market Data & Instruments',
      body: 'Resolving exactly which contract your logic means, and feeding it live.',
      items: [
        'Live streaming quotes',
        'Option chain handling',
        'Instrument and contract resolution',
        'Historical data retrieval',
      ],
    },
    {
      id: 'reliability',
      label: 'Reliability & Operations',
      body: 'What separates a script from a system — where most of the engineering goes.',
      items: [
        'Durable state persistence',
        'Crash recovery and resume',
        'Structured logging and audit trail',
        'Health checks and heartbeat',
        'Automated alerts by email or Telegram',
      ],
    },
    {
      id: 'reporting',
      label: 'Reporting & Control',
      body: 'Seeing what it did, and changing how it behaves without editing code.',
      items: [
        'Trade log export',
        'Daily position and summary reports',
        'Configuration by parameter file',
        'Status dashboard',
      ],
    },
  ],
  /** The picker tray. */
  tray: {
    empty: 'Select the modules your strategy needs.',
    heading: 'Your build',
    countLabel: 'selected',
    cta: 'Request This Build',
    clear: 'Clear',
  },
  /** Closing line under the catalogue — sets the expectation for custom work. */
  closing: 'Not on the list? That’s the normal case — most builds include at least one module written from scratch.',
} as const;

export const solutions = {
  index: '03',
  eyebrow: 'Custom Development',
  title: 'Your strategy. Our engineering.',
  lede: 'We are engineers, not advisors. You define what the system does; we build software that does exactly that.',
  stages: [
    {
      id: 'requirement',
      label: 'Requirement',
      body: 'However it exists today — notes, a spreadsheet, a routine you already trade by hand.',
    },
    {
      id: 'logic',
      label: 'Strategy Logic',
      body: 'Turned into an unambiguous spec and confirmed with you, so nothing is lost between intent and build.',
    },
    {
      id: 'system',
      label: 'Python System',
      body: 'A structured, maintainable Python codebase — clear modules, explicit state, real-session error handling.',
    },
    {
      id: 'integration',
      label: 'Broker Integration',
      body: 'Wired to your broker’s official API — authentication, order routing, instrument handling.',
    },
    {
      id: 'deployment',
      label: 'Deployment',
      body: 'Provisioned on a VPS, scheduled, monitored and handed over — under your control.',
    },
  ],
  /**
   * The engagement model. This block carries the regulatory positioning and
   * must not be softened: it is what keeps Dhruti outside the algo-vendor
   * perimeter.
   */
  model: {
    title: 'How the engagement works',
    points: [
      {
        label: 'You own the strategy',
        body: 'The trading logic is yours before we start and yours afterwards. We build to your specification and claim no rights over it.',
      },
      {
        label: 'You own the code',
        body: 'The system we write is delivered to you. It runs on your infrastructure, against your broker account, under your control.',
      },
      {
        label: 'We do not sell algorithms',
        body: 'Dhruti does not offer ready-made algorithms, signals, tips or subscriptions, and does not provide investment advice or research. We are contracted to write software, nothing more.',
      },
      {
        label: 'We stay with the system',
        body: 'Deployment is the start of the relationship, not the end. Ongoing maintenance keeps the system running as markets, APIs and dependencies change.',
      },
    ],
  },
} as const;

/**
 * CONFIDENTIALITY-CRITICAL SECTION.
 *
 * Hard rules, enforced in QA by grepping the built output:
 *   - No numerals anywhere in this section.
 *   - No mechanism, conditions, parameters or sequencing.
 *   - No implication that this is offered for sale or as a recommendation.
 * Its only job is to say: we can engineer sophisticated systems.
 */
export const example = {
  index: '06',
  eyebrow: 'Systems In Motion',
  title: 'A multi-leg options system, built to specification.',
  lede: 'One example of the class of system we engineer — a production-grade multi-leg options strategy with automated execution and position management.',
  body: 'Built to a client specification and running under that client’s control. Shown to illustrate engineering scope — coordination, state handling, operational discipline — and nothing about how any strategy works.',
  /** Rendered as the caption under the bare payoff silhouette. */
  caption: 'Illustrative structure only. Not a performance representation, an offer, or a recommendation.',
  legLabel: 'Multi-leg structure',
  disclaimer: 'Dhruti does not offer this or any other strategy for sale, subscription or licensing. The strategy belongs to the client who commissioned it.',
  /**
   * GRAPH 01 — the data surface, paired with the payoff silhouette so the
   * section reads "data in, structure out".
   *
   * CONFIDENTIALITY + CLAIMS. The series is SYNTHETIC and must stay visibly
   * oscillating: a rising curve here would read as an equity or P&L curve,
   * which is a performance representation and is forbidden. No axis, no scale,
   * no values, no dates, no numerals.
   */
  structure: {
    label: 'Market structure',
    caption: 'Synthetic series, drawn for illustration. Not market data, not a backtest, and not a representation of performance.',
    legend: ['Price series', 'Volatility envelope', 'Evaluation window'],
    body: 'A system of this class consumes a continuous data stream and maintains its own view of structure and state. What it does with that view is defined entirely by the client’s specification.',
  },
} as const;

export const technology = {
  index: '04',
  eyebrow: 'Technology',
  title: 'The stack we build on.',
  lede: 'A deliberately small set of proven tools. Trading systems fail in interesting ways; the stack should not add to them.',
  centre: 'Trading System',
  /** `short` labels the constellation node; `label` is the full name used
      everywhere else. Full names collide with each other on the ring. */
  satellites: [
    { id: 'python', label: 'Python', short: 'Python', body: 'The primary language for every system we build. Mature ecosystem, readable code, and libraries that hold up in production.' },
    { id: 'kite', label: 'Zerodha / Kite', short: 'Kite', body: 'Integration with the Zerodha Kite ecosystem through its official API for order placement and account connectivity.' },
    { id: 'api', label: 'API Integration', short: 'APIs', body: 'REST and streaming interfaces for market data and order flow, with session handling and reconnection built in.' },
    { id: 'vps', label: 'VPS Infrastructure', short: 'VPS', body: 'Provisioned, configured and hardened servers so the system runs on schedule without depending on a desktop machine.' },
    { id: 'automation', label: 'Automated Execution', short: 'Execution', body: 'Programmatic order management — placement, modification and cancellation handled by the system rather than by hand.' },
    { id: 'monitoring', label: 'Monitoring', short: 'Monitoring', body: 'Health checks, logging and alerting that make the system’s behaviour observable while it runs.' },
    { id: 'state', label: 'State Persistence', short: 'State', body: 'Durable state so the system knows what it has already done and can resume correctly after an interruption.' },
  ],
} as const;

export const infrastructure = {
  index: '05',
  eyebrow: 'Execution & Infrastructure',
  title: 'Built to survive a live session.',
  lede: 'Writing the logic is the straightforward part. The engineering is what happens when the connection drops, an order is rejected, or the process restarts mid-session.',
  /**
   * State words only — never counters or metrics. A ticking number would be a
   * fabricated statistic; state words convey a running system and fabricate nothing.
   */
  states: ['IDLE', 'ARMED', 'SENT', 'ACK', 'OK'],
  stages: [
    { id: 'signal', label: 'Signal', body: 'Market data ingested and evaluated against your logic on a defined schedule.' },
    { id: 'engine', label: 'Engine', body: 'The decision layer that holds current state and determines what action, if any, the system should take.' },
    { id: 'execution', label: 'Execution', body: 'Order construction and controlled dispatch, with sequencing that accounts for partial fills and rejections.' },
    { id: 'broker', label: 'Broker', body: 'Requests routed to the broker API, with authentication, throttling and retry handling.' },
    { id: 'monitoring', label: 'Monitoring', short: 'Monitoring', body: 'Every step logged and checked, so an anomaly raises an alert rather than passing silently.' },
  ],
  /**
   * GRAPH 03 — how a deployed instance is laid out on its server.
   *
   * `weight` drives ring geometry ONLY and is never rendered as text. These are
   * proportions of an architecture diagram, not measurements: printing them as
   * figures would turn an illustration into a fabricated statistic.
   */
  allocation: {
    label: 'Runtime allocation',
    caption: 'Indicative shape of a deployed instance. Sized per system at provisioning.',
    segments: [
      { id: 'engine', label: 'Strategy Engine', weight: 30, body: 'The decision loop itself — evaluating your logic against current state on its schedule.' },
      { id: 'data', label: 'Market Data I/O', weight: 22, body: 'Feed handling, reconnection and the in-memory view the engine reads from.' },
      { id: 'orders', label: 'Order & State', weight: 16, body: 'Dispatch, acknowledgement handling and the durable record written on every transition.' },
      { id: 'observe', label: 'Logging & Alerts', weight: 12, body: 'Structured logs, health checks and the alert path out to you.' },
      { id: 'headroom', label: 'Reserved Headroom', weight: 20, body: 'Deliberately unused. A server running at its limit has nowhere to go when a session turns busy.' },
    ],
  },
} as const;

export const services = {
  index: '07',
  eyebrow: 'VPS & Annual Maintenance',
  title: 'We don’t just build it. We maintain it.',
  lede: 'Brokers change APIs, dependencies age, servers need patching. Annual maintenance keeps the system working.',
  cycle: [
    { id: 'build', label: 'Build', body: 'The system is engineered to your specification and reviewed with you before it goes anywhere near a live account.' },
    { id: 'deploy', label: 'Deploy', body: 'Provisioning, configuration and scheduling on a VPS, so the system runs unattended and on time.' },
    { id: 'monitor', label: 'Monitor', body: 'Health checks, logging and alerting, with problems surfaced rather than discovered later.' },
    { id: 'maintain', label: 'Maintain', body: 'Bug fixes, broker API changes, server maintenance and technical support as part of the ongoing engagement.' },
    { id: 'upgrade', label: 'Upgrade', body: 'Dependency updates, performance improvements and changes to the system when your requirements change.' },
  ],
  included: [
    'VPS management and server maintenance',
    'Code maintenance and bug fixes',
    'Dependency and security updates',
    'System monitoring',
    'Performance improvements',
    'Strategy modifications',
    'Technical support',
  ],
} as const;

export const finalCta = {
  index: '08',
  eyebrow: 'Contact',
  title: 'Have a trading strategy in mind?',
  lede: 'Tell us what you want it to do, and we’ll tell you what it takes to build.',
  note: 'We build to your specification. We do not provide strategies, signals or investment advice.',
  form: {
    interests: [
      'Custom strategy development',
      'Broker integration',
      'Deployment & VPS setup',
      'Annual maintenance',
      'Something else',
    ],
    briefLabel: 'What should the system do?',
    briefHint: 'A short description is enough to start. Please don’t share anything confidential in this form.',
    submit: 'Discuss Your Strategy',
    success: 'Thank you — your enquiry has been received. We’ll reply by email.',
    error: 'Something went wrong sending your enquiry. Please email us directly instead.',
  },
} as const;

export const footer = {
  descriptor: 'An algorithmic trading development team. You bring the strategy — we write, deploy and maintain the code.',
  columns: [
    { title: 'Platform', links: [
      { label: 'What We Build', href: '#platform' },
      { label: 'Feature Library', href: '#features' },
      { label: 'Custom Development', href: '#solutions' },
      { label: 'Technology', href: '#technology' },
    ]},
    { title: 'Services', links: [
      { label: 'Strategy Development', href: '#solutions' },
      { label: 'Broker Integration', href: '#technology' },
      { label: 'VPS & Deployment', href: '#services' },
      { label: 'Annual Maintenance', href: '#services' },
    ]},
  ],
  /**
   * Makes no regulatory, compliance, performance or advisory claim. States only
   * what Dhruti is (a software development service) and what it is not.
   */
  disclaimer: 'Dhruti provides software development, deployment and maintenance services. We are not an investment adviser, research analyst or portfolio manager, and we do not provide investment advice, recommendations, trading signals or assured outcomes. We do not sell, licence or distribute ready-made trading algorithms — every system is built to a client’s own specification and operates under that client’s control and responsibility. Trading and investing in financial markets carries substantial risk, including loss of capital. Automated systems carry additional operational and technical risk. Clients are responsible for their own trading decisions and for compliance with all applicable regulations, exchange rules and broker terms.',
} as const;
