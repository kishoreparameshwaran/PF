/**
 * ---------------------------------------------------------------------------
 * SITE CONTENT
 * ---------------------------------------------------------------------------
 * Every piece of copy on the site lives here. Change text without touching a
 * single component. Layout is driven by geometry (see `tokens.ts`), never by
 * the length of the content that happens to be sitting in it today.
 * ---------------------------------------------------------------------------
 */

export const site = {
  /** Shown letter-by-letter in the hero. Keep it short — it is the poster. */
  displayWord: 'PORTFOLIO',
  /** Index of the character in `displayWord` that the face illustration replaces, or `null` for plain letters. */
  faceLetterIndex: null as number | null, // set to 5 for P-O-R-T-F-[O]-L-I-O

  eyebrow: 'WEB DESIGNER / PROMPT ENGINEER',
  year: '2026',

  firstName: 'KISHORE',
  /**
   * The signature form the hero reveals as the visitor starts scrolling —
   * deliberately separate from `firstName`, which the introduction, the poster
   * and the contact note all use.
   */
  signatureName: 'KISHORE PARAMESHWARAN',
  /** Leave empty until a surname is supplied — the black strip adapts either way. */
  lastName: 'PARAMESHWARAN',

  /**
   * An invitation, not a job application. "Available to talk" rather than
   * "available for hire" is the whole difference between a personal site and
   * a job board, and it is carried by four words.
   */
  connect: {
    status: 'is available to talk',
    cta: "Let's connect",
    /** Points at the CONTACT section. Swap for a mailto: if you prefer. */
    href: '#contact',
  },

  intro: {
    heading: 'HELLO',
    lede: "Hi, I'm KISHORE.",
    paragraphs: [
      'I design clean, engaging web experiences and craft thoughtful AI prompts that turn ideas into working digital products.',
      'Combining a Computer Science background with visual design, I work across UI layouts, interactive web pages, video edits, and AI-assisted workflows.',
      "Right now I'm focused on building intuitive web interfaces and exploring practical ways prompt engineering and design work together.",
    ],
  },

  education: {
    heading: 'EDUCATION',
    items: [
      {
        degree: 'BE in Computer Science and Engineering',
        detail: 'KGISL Institute of Technology',
        address: 'KGiSL Campus, 365, Thudiyalur Road, Saravanampatti, Coimbatore – 641035, Tamil Nadu, India',
      },
    ],
  },

  skills: {
    heading: 'SKILLS',
    /**
     * Three columns, two rows, in file order as supplied.
     *
     * Each file carries its own background treatment and it is preserved
     * exactly: Claude and Procreate are rounded tiles, Figma is a square
     * black tile, Blender is a bare glyph, and tools without a local logo
     * file fall back to their typographic badge. Nothing is recoloured,
     * restyled or given an invented container.
     *
     * `scale` is an optical nudge, not a resize: a bare glyph and a filled
     * tile of identical height do not read as the same size.
     */
    items: [
      { label: 'Canva', short: 'Cv', src: '/assets/skills/canva.svg', scale: 1 },
      { label: 'CapCut', short: 'Cc', src: '/assets/skills/capcut.svg', scale: 1 },
      { label: 'Figma', short: 'Fg', src: '/assets/skills/figma.png', scale: 0.96 },
      { label: 'Claude', short: 'Cl', src: '/assets/skills/claude.png', scale: 1 },
      { label: 'Procreate', short: 'Pc', src: '/assets/skills/procreate.png', scale: 1 },
      { label: 'Blender', short: 'Bl', src: '/assets/skills/blender.png', scale: 1.06 },
    ] as { label: string; short: string; src: string | null; scale: number }[],
  },

  languages: {
    heading: 'LANGUAGES',
    items: ['HTML / CSS', 'Python', 'Java'],
  },

  topSkills: {
    heading: 'TOP SKILLS',
    items: [
      { title: 'Web & UI Design', detail: 'Figma, Canva · Responsive layouts & visual systems' },
      { title: 'Prompt Engineering', detail: 'Claude · Structured AI workflows & creative tooling' },
      { title: 'Memes & Responsive Web Design', detail: 'CapCut, Canva, Figma · Viral edits & adaptable web layouts' },
    ],
  },

  /**
   * THE STU — abbreviated on purpose. Do not expand it.
   *
   * Every angle, drop, shadow weight and slant of handwriting is a value here
   * rather than a random seed, because randomness reads as a bug and a
   * decision reads as a hand. Rotations follow the brief: -5 / +1.2 / +4.
   */
  studio: {
    heading: 'MY PROJECTS',
    items: [
      {
        quote:
          'Stylu : A retro-futuristic arcade courtroom for AI outfit critique, fashion verdicts, and a daily dress code randomizer.',
        author: '',
        rotation: -5,
        drop: 0,
        shade: 0.2,
        skew: -0.9,
        indent: 1,
        objectPosition: '50% 50%',
        href: null as string | null,
      },
      {
        quote: 'Upcoming projects',
        author: '',
        rotation: 1.2,
        drop: 11,
        shade: 0.6,
        skew: 0.7,
        indent: 0,
        objectPosition: '50% 50%',
        href: null as string | null,
      },
      {
        quote: 'Upcoming projects',
        author: '',
        rotation: 4,
        drop: 3,
        shade: 0.35,
        skew: -0.5,
        indent: 2,
        objectPosition: '50% 50%',
        href: null as string | null,
      },
    ],
  },

  experience: {
    heading: 'EXPERIENCE',
    items: [] as { period: string; role: string; company: string }[],
  },

  /**
   * The last page. The giant heading IS the button — there is no separate
   * rectangular CTA, the typography is the interface.
   *
   * `href: null` means the CTA acknowledges the click (the heading flips to
   * `acknowledged` for a beat) but goes nowhere yet. Set a mailto:, a Calendly
   * URL, or a contact route and it becomes a real link with the same
   * behaviour. Same rule for the social row: null renders as a muted label
   * holding the composition; a real URL turns it into a link. No invented
   * destinations.
   */
  footer: {
    heading: "Let's cook",
    acknowledged: 'See you there',
    sub: 'Have an idea, a project, or simply want to say hello?',
    /** Opens Gmail compose directly instead of the OS default mail client. */
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=12kishore47@gmail.com',
    marquee: ['KISHORE', 'DESIGNER', 'CREATIVE'],
    /**
     * URLs are the canonical profile paths — the `igsi`, `evlk`, and
     * `utm_source=share_via` parameters the share sheet appends are tracking
     * artefacts, not part of the address, and they resolve identically
     * without them.
     *
     * A `null` href renders as a muted label rather than a link, so add Behance
     * or a portfolio here the moment you have one and it lights up on its own.
     */
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kishore-parameshwaran-730ba63a8/' as string | null },
      { label: 'GitHub', href: 'https://github.com/kishoreparameshwaran' as string | null },
      { label: 'Instagram', href: 'https://www.instagram.com/imkishhhore' as string | null },
      {
        label: 'Email',
        href: 'https://mail.google.com/mail/?view=cm&fs=1&to=12kishore47@gmail.com' as string | null,
      },
    ],
  },
} as const

export type Site = typeof site
