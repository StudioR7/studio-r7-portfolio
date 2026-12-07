import type { Project } from "./types";

export const studioR7: Project = {
  slug: "studio-r7",
  name: "Studio R7",
  kind: "Agency website, free apps and client platform",
  tagline: "A website. And everything it needs to grow.",
  summary:
    "The studio's own site, built as a product: a bilingual website with a build-once offer, a one-page flagship told in motion, a library of reusable parts and motions that every client site is built from, a guided project brief, two free business apps and a client back end.",
  status: "Live",
  period: "October to December 2026",
  url: { label: "studior7.com", href: "https://studior7.com/en" },
  cover: "studio-r7/live-home",
  coverFrame: "browser",
  band: "bg-band-blue",
  disciplines: ["Website", "Motion", "Design system", "Web apps", "Flows", "Branding", "Research"],
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind 4",
    "Supabase",
    "Vercel AI SDK",
    "pdf-lib",
    "Zod",
    "Vitest",
    "Playwright",
    "shadcn registry",
    "axe",
    "Lighthouse CI",
  ],
  facts: [
    { value: "1,348", label: "commits in the repo" },
    { value: "78", label: "public pages in the sitemap (39 in English, 39 in Thai)" },
    { value: "578", label: "test files" },
    { value: "128", label: "library records: 44 parts, 34 motions, 18 page modules, 22 principles and more" },
  ],
  honest:
    "Studio R7 publishes no client case studies yet, and the site says so. Everything on this page is the studio's own product; the one client site shown, Upright Thailand, is a site the studio built and runs, and is shown the same way on studior7.com. The labs and the Library are internal: the screens here use sample content, marked as such. The client back end is open only to signed-in clients, the Thai copy is waiting for a native review, and much of the growth engine is planned, not shipped.",
  chapters: [
    {
      id: "idea",
      title: "The idea",
      intro:
        "A small business in Bangkok rarely needs more software. It needs the tools it already pays for to work together, and someone to say honestly when nothing new should be built.",
      blocks: [
        {
          type: "shot",
          image: "studio-r7/live-home",
          frame: "browser",
          live: "https://studior7.com/en",
          title: "A home page that grows one step at a time",
          body: [
            "The first screen says what the studio sells in one line: a website, and everything it needs to grow. Beside it are real screenshots of sites the studio built, not mock-ups.",
            "Below come the promise in three lines (the price first, nothing charged until you approve, everything in your name) and four steps a business can take one at a time: Website, Connect, Automate, Scale. Each step says plainly whether it works today, works in part, or is planned.",
          ],
          points: ["English and Thai from the first commit", "Phone and desktop are designed separately", "No stock photos of people shaking hands"],
        },
        {
          type: "shot",
          image: "studio-r7/live-pricing",
          frame: "browser",
          live: "https://studior7.com/en/pricing",
          title: "Every price, shown before you decide",
          body: [
            "Pick a step or a bundle and see its three packages, each with VAT included and the price without VAT beside it. A website is paid once; a care plan is optional and comes later, only if the client wants it.",
            "Every price comes from one price book that the studio approves in its own admin, so the page, the brief and the quote can never disagree.",
          ],
        },
        {
          type: "shot",
          image: "studio-r7/live-personal-brand",
          frame: "browser",
          live: "https://studior7.com/en/personal-brand",
          title: "One offer, packaged: Personal Brand",
          body: [
            "For founders and consultants who sell on their own name: a brand, a website with its own private admin, the chat channels and a simple sales process, built once.",
            "Three tiers of the same system, so a client starts small and upgrades without rebuilding. The accounts and the domain stay in the client's name.",
          ],
        },
        {
          type: "shot",
          image: "studio-r7/industry-spa-en",
          frame: "browser",
          live: "https://studior7.com/en/industries/spa-wellness",
          title: "Pages per industry",
          body: [
            "Spa and wellness, professional firms, and home improvement and energy each have their own page: the problems that trade knows, what the customer sees, and packages named for that trade.",
            "Each page ends the way every page on the site now ends: with a person to talk to, on LINE or WhatsApp.",
          ],
        },
        {
          type: "shot",
          image: "studio-r7/site-upright",
          frame: "browser",
          live: "https://uprightthailand.com/",
          title: "A client site the studio built and runs",
          body: [
            "Upright Thailand helps foreign founders set up a company in Thailand, and leads with what it refuses to do: no nominee shareholders. A short set of questions shows a founder's route on screen before anyone asks for their details.",
            "The studio built the site and runs it; studior7.com shows it among the live sites.",
          ],
        },
        {
          type: "gallery",
          title: "The same pages on a phone",
          intro: "Most visitors arrive from LINE on a phone, so the phone layout is its own design, not a squeezed desktop.",
          frame: "phone",
          columns: 4,
          items: [
            { image: "studio-r7/live-home-phone", caption: "Home, English", live: "https://studior7.com/en" },
            { image: "studio-r7/live-home-th-phone", caption: "Home, Thai", live: "https://studior7.com/th" },
            { image: "studio-r7/live-pricing-phone", caption: "Pricing" },
            { image: "studio-r7/live-demos-phone", caption: "Live chat demos", live: "https://studior7.com/en/demos" },
          ],
        },
      ],
    },
    {
      id: "flagship",
      title: "One page, the whole offer",
      intro:
        "If Studio R7 had only one page, this would be it. The flagship page tells the whole offer in chapters, and each chapter is carried by a different motion from the studio's own library.",
      blocks: [
        {
          type: "video",
          video: "studio-r7/flow-scroll-en",
          poster: "studio-r7/flow-scroll-en-poster",
          frame: "browser",
          live: "https://studior7.com/en/flow",
          title: "Scrolled once, top to bottom",
          body: [
            "A real screen recording of studior7.com/en/flow with motion on. The heading arrives, chapters split and slide as they reach the screen, the channels run as a sideways river, the module library shuffles and turns its cards.",
            "Every chapter links to the page that goes deeper, so the flagship works as a hub: one page to share, many pages to land on from search.",
          ],
          points: [
            "Thai and English; the Thai page is the main search page, because Thai searches outnumber English ones about ten to one",
            "Lighthouse 100 for performance, accessibility and best practice on the English preview",
            "Each package button opens a short brief that already knows which package was chosen",
          ],
        },
        {
          type: "shot",
          image: "studio-r7/flow-desktop-en",
          frame: "browser",
          live: "https://studior7.com/en/flow",
          title: "The same page, at rest",
          body: [
            "With the site's Animations switch off, or the device set to reduce motion, every motion settles into its resting state and the page reads as a calm, complete document. Nothing is hidden behind an animation.",
            "Chapters, in order: websites that move, a site in your customer's hand, personal branding, automation, your chat channels, the free tools, the module library, sites the studio built and runs, one-page packages, how it works, the promise, and questions people ask before they write.",
          ],
        },
        {
          type: "gallery",
          title: "On a phone, in both languages",
          intro: "The Thai page shows Thai screen captures inside its device chapter, not the English ones.",
          frame: "phone",
          columns: 3,
          items: [
            { image: "studio-r7/flow-phone-en", caption: "English", live: "https://studior7.com/en/flow" },
            { image: "studio-r7/flow-phone-th", caption: "Thai", live: "https://studior7.com/th/flow" },
            { image: "studio-r7/flow-hero-phone-th", caption: "The Thai heading, first screen", live: "https://studior7.com/th/flow" },
          ],
        },
        {
          type: "video",
          video: "studio-r7/flow-scroll-phone-th",
          poster: "studio-r7/flow-scroll-phone-th-poster",
          frame: "phone",
          live: "https://studior7.com/th/flow",
          title: "The Thai page, scrolled on a phone",
          body: [
            "A phone is not a squeezed desktop: chapters stack into one column, the device chapter shows the Thai site on a laptop and two phones, and the main action stays within thumb reach at the bottom.",
            "The moving heading splits Thai by word boundaries, not by spaces (Thai has none between words), so a line never breaks in the middle of a word. The yellow bar says the Thai text is a draft waiting for a native reader.",
          ],
        },
        {
          type: "list",
          title: "One-page websites, at a fixed price",
          intro: "The flagship also sells the studio's smallest product. The prices are on the page, with VAT included.",
          items: [
            { title: "One-page Essential, ฿9,900", body: "A first screen, a footer and 4 sections of the client's choice, up to 4 products or services with prices. Ready in 3 working days once the material is complete." },
            { title: "One-page Growth, ฿19,900", body: "6 sections, up to 8 products or services, and a LINE and WhatsApp chat button. Ready in 5 working days." },
            { title: "One-page Connected, ฿29,900", body: "10 sections and up to 16 products or services: a full shop window on one page. Ready in 7 working days." },
            { title: "In every package", body: "Thai and English, two rounds of changes, the Google basics, 12 months of hosting, and the client's own back end with Name Card Maker and Invoice Maker. Faster delivery is 15% more." },
          ],
        },
      ],
    },
    {
      id: "brief",
      title: "The project brief",
      intro:
        "The most important flow on the site. A non-technical owner describes what they need in about two minutes, and the studio receives a structured brief instead of a vague email.",
      blocks: [
        {
          type: "flow",
          title: "Start a project, step by step",
          intro:
            "Each step asks one thing in plain words. Answers are kept on the device until the visitor presses send, and they can clear everything with one tap.",
          frame: "phone",
          steps: [
            {
              image: "studio-r7/intake-1-phone",
              live: "https://studior7.com/en/start",
              title: "What would you like to do?",
              body: "Three plain choices: a single fixed-price job, a care plan or the platform, or a build such as an industry pack. Not sure is a valid answer.",
            },
            {
              image: "studio-r7/intake-2-phone",
              title: "Which job would you like?",
              body: "Fixed, one-off prices are shown right on the options, so there is no surprise later.",
            },
            {
              image: "studio-r7/intake-3-phone",
              title: "What is it for?",
              body: "One line is enough. The example text shows the level of detail that helps.",
            },
            {
              image: "studio-r7/intake-4-phone",
              title: "How should we reach you?",
              body: "LINE, WhatsApp, Telegram or email. The form only asks for what is needed to reply.",
            },
          ],
        },
        {
          type: "shot",
          image: "studio-r7/intake-2",
          frame: "browser",
          title: "The same flow on a computer",
          body: [
            "On a wide screen the brief sits beside a short reminder of what the studio builds, with the progress bar and the step count always visible.",
            "Behind the form, the answers are validated, turned into a lead review and a PDF, and emailed to the studio. The visitor gets a confirmation that repeats what they sent.",
          ],
        },
      ],
    },
    {
      id: "apps",
      title: "Free apps",
      intro:
        "Two small tools that solve a real daily problem for Thai businesses, free and without sign-up. They show the studio's work better than any claim could.",
      blocks: [
        {
          type: "shot",
          image: "studio-r7/live-invoice",
          frame: "browser",
          live: "https://studior7.com/en/apps/invoice",
          title: "Invoice Maker",
          body: [
            "Quotations, invoices and receipts that look the way a Thai accountant expects: the amount in baht written out in words, VAT and withholding tax worked out, and a PromptPay QR with the amount filled in.",
            "The data stays in the browser. The result is an A4 PDF with Thai fonts embedded, and a picture sized for LINE.",
          ],
        },
        {
          type: "gallery",
          frame: "plain",
          columns: 2,
          items: [
            { image: "studio-r7/app-invoice-doc-en", caption: "The English invoice" },
            { image: "studio-r7/app-invoice-doc-th", caption: "The same invoice in Thai, with Buddhist-era dates" },
          ],
        },
        {
          type: "shot",
          image: "studio-r7/live-namecard",
          frame: "browser",
          live: "https://studior7.com/en/apps/namecard",
          title: "Namecard Maker",
          body: [
            "Pick a design, type your details, and download a print-ready business card with bleed, plus a picture for LINE. The back of the card carries a QR code that adds the contact to a phone.",
            "Every sample card uses a made-up business, clearly so.",
          ],
        },
        {
          type: "gallery",
          frame: "plain",
          columns: 2,
          items: [
            { image: "studio-r7/app-namecard-front", caption: "Card front" },
            { image: "studio-r7/app-namecard-back", caption: "Card back with contact QR" },
          ],
        },
      ],
    },
    {
      id: "demos",
      title: "Showing, not telling",
      intro:
        "Instead of saying \"we build chat automation\", the site lets a visitor watch one run. Every example business is fictional and labelled as such.",
      blocks: [
        {
          type: "shot",
          image: "studio-r7/live-demos",
          frame: "browser",
          live: "https://studior7.com/en/demos",
          title: "One spa, one Saturday, in chat",
          body: [
            "A made-up spa runs its Saturday through LINE, WhatsApp and Telegram. The chat screens are real; the spa and its guests are fictional, and the page says so in its first lines.",
            "The visitor watches the day unfold message by message, then can plan the same thing for their own business.",
          ],
        },
        {
          type: "shot",
          image: "studio-r7/live-agents",
          frame: "browser",
          title: "AI agents, unpacked",
          body: [
            "No magic. The page takes an agent apart into eight parts and shows how each one is tested and wired to the next. It is written for owners, not engineers.",
          ],
        },
        {
          type: "gallery",
          title: "Sections from the site",
          frame: "browser",
          columns: 2,
          items: [
            { image: "studio-r7/section-line-chat", caption: "A LINE conversation that does the work" },
            { image: "studio-r7/section-stack-assembly", caption: "One booking, five layers, under a second" },
            { image: "studio-r7/section-brand-board", caption: "A brand set for a made-up restaurant" },
            { image: "studio-r7/section-telegram-demo", caption: "Following one guest from first message to kitchen" },
          ],
        },
      ],
    },
    {
      id: "flow-lab",
      title: "The Flow lab: every motion, live",
      intro:
        "Before a motion reaches a client's page it lives in the Flow lab, an internal page where each one runs next to the site's Animations switch, so it is judged with motion on and with motion off.",
      blocks: [
        {
          type: "video",
          video: "studio-r7/lab-flow-scroll",
          poster: "studio-r7/lab-flow-scroll-poster",
          frame: "browser",
          title: "The lab, scrolled",
          body: [
            "A screen recording of the lab on the studio's machine. Each panel carries its record number, so what you see here is exactly what the Library describes. All content is sample content and says so.",
          ],
          points: ["32 motions on the public site, each with its own record", "One switch turns every motion off, site-wide", "Made-up content only, labelled as samples"],
        },
        {
          type: "gallery",
          title: "A few of the motions",
          intro: "Each one looks and behaves visibly differently from its neighbours. Look-alikes are merged into one record instead of being added: a first brief of 25 motions became 20.",
          frame: "plain",
          columns: 2,
          items: [
            { image: "studio-r7/motion-heroexit", caption: "Hero exit: the first screen sinks away as the page begins" },
            { image: "studio-r7/motion-river", caption: "Card river: cards flow sideways; press one to turn it over" },
            { image: "studio-r7/motion-ring", caption: "Ring: modules turn around a centre as you scroll" },
            { image: "studio-r7/motion-shuffle", caption: "Shuffle: filter, and the cards move to their new places" },
            { image: "studio-r7/motion-spot", caption: "Light and lean: cards light up and tilt toward the pointer" },
            { image: "studio-r7/motion-depth", caption: "Depth: the phone drifts faster than the page behind it" },
            { image: "studio-r7/motion-glass", caption: "Glass that bends whatever is behind it" },
            { image: "studio-r7/motion-portal", caption: "Portal: a frame that opens into the whole screen" },
          ],
        },
        {
          type: "list",
          title: "Rules every motion follows",
          intro: "Motion is only worth having if it never costs the visitor anything.",
          items: [
            { title: "A resting state", body: "With reduced motion, each motion becomes a fade or nothing, and the content is fully readable. A page check flags anything left hidden." },
            { title: "Only transform and opacity", body: "Motions move things without making the browser lay the page out again. A test across the whole codebase refuses the slower kinds." },
            { title: "Measured, not guessed", body: "Durations and easing curves are named tokens. Changing one value changes every motion that uses it." },
            { title: "Loaded only where used", body: "The flagship's motion styles load on the pages that use them, not on every page of the site." },
          ],
        },
      ],
    },
    {
      id: "modules",
      title: "Eighteen page modules, in any order",
      intro:
        "A one-page site is assembled from modules: hero, trust bar, benefits, products, how it works, gallery, video, testimonials, case study, compare, pricing, FAQ, lead form, map and hours, AI chat, chat button, closing band and footer. Any module can follow any other; the page itself owns the seams between them.",
      blocks: [
        {
          type: "shot",
          image: "studio-r7/lab-modules",
          frame: "browser",
          title: "The module lab",
          body: [
            "All 18 modules on one internal page, in any order the address asks for, so a new combination can be seen before it is promised to a client.",
            "Every module card carries a stamp that says which package includes it, so the price and the page can never disagree.",
          ],
        },
        {
          type: "gallery",
          frame: "plain",
          columns: 2,
          items: [
            { image: "studio-r7/module-hero", caption: "Hero: one headline, one main action" },
            { image: "studio-r7/module-pricing", caption: "Pricing: clear prices, one recommended" },
            { image: "studio-r7/module-faq", caption: "Questions: answers arrive like a chat, with filters" },
            { image: "studio-r7/module-gallery", caption: "Gallery: real pictures on a night band" },
            { image: "studio-r7/module-compare", caption: "Compare: options side by side" },
            { image: "studio-r7/module-leadform", caption: "Lead form: says what happens next" },
          ],
        },
        {
          type: "list",
          title: "Checked by code, not by taste",
          intro: "A page plan is data, so it can be checked before anyone builds it, and the built page is checked again.",
          items: [
            { title: "The plan", body: "Hero first, footer last, nothing twice, nothing that is not built yet, and no more sections than the package allows. Each package has a template that passes." },
            { title: "The rendered page", body: "Nine composition checks read the finished page: one main heading, one main action, named sections, quiet headings, and a last section that ends with a next step." },
            { title: "Every week, on the live site", body: "The page check reads the live sitemap and runs on every public page in Thai and English, with accessibility, speed and links." },
            { title: "Overrides are written down", body: "A check can be accepted on purpose, but only with a written reason, and it stays listed." },
          ],
        },
      ],
    },
    {
      id: "library",
      title: "The Library: one source for every part",
      intro:
        "Every reusable piece of the studio's work is a record in one library: interface parts, motions, page modules, interaction presets, tokens and the design principles behind them. People and AI sessions read the same records, so the next site starts from the last one.",
      blocks: [
        {
          type: "shot",
          image: "studio-r7/lib-parts",
          frame: "browser",
          title: "Parts, with a real picture of each",
          body: [
            "The Library lives in the studio's own back end: 106 parts today, from buttons and dialogs to motions and whole page sections. Each has a picture taken from the live labs by a script, a search that ranks a part's own name first, and filters by kind and approval.",
            "The screens here are from the sample workspace, with sample content.",
          ],
        },
        {
          type: "shot",
          image: "studio-r7/lib-part",
          frame: "browser",
          title: "One part, and its motion lab",
          body: [
            "A part's page says what it is for, when not to use it, how it looks and moves, its accessibility notes and the design rules it follows.",
            "The motion lab sits on the same page. Pick a starting point (the house setting, or a brisker or calmer one), move the durations, change the curves, slow everything down five times, and press Play again: the real part moves with the new values and nothing else on the page changes.",
            "Nothing is saved. The setting is kept in the address so it can be shared, and the changed values are given as code to copy when the owner decides on a new house setting.",
          ],
        },
        {
          type: "shot",
          image: "studio-r7/lib-principles",
          frame: "browser",
          title: "Twenty-two principles, and how sure we are",
          body: [
            "What is known about how people see, choose and remember, in plain words, each with a small drawing: Fitts's law, Hick's law, the peak-end rule, progressive disclosure and more.",
            "Each says how sure the studio is: shown in studies (13), common practice (7) or our working guess (2). Every house rule a part follows links to the principle behind it, so an argument about design starts from the same page.",
          ],
        },
        {
          type: "list",
          title: "How a part becomes reusable",
          items: [
            { title: "Approve in one press", body: "The owner's Approve button opens a change request that records the approval, so the history lives with the code." },
            { title: "Install anywhere", body: "Approved parts are packaged as a private registry: one command adds a part to another project. Built, switched off until it is needed." },
            { title: "Pictures that stay true", body: "When a part changes version, its picture is taken again from the lab. A check fails if a part has no picture." },
            { title: "No near-duplicates", body: "Before anything is added, the library is searched. If something close exists, it is extended instead." },
          ],
        },
      ],
    },
    {
      id: "portal",
      title: "The client portal",
      intro:
        "Where a client follows their project after they say yes. One question drives the design: what does the studio need from me right now?",
      blocks: [
        {
          type: "shot",
          image: "studio-r7/portal-home",
          frame: "browser",
          title: "Home: what needs you",
          body: [
            "The first thing a client sees is a short list of things only they can do: send a logo, review a draft, answer a question. Everything else is progress they can read when they like.",
            "The screens here use sample data for a made-up café, and the yellow bar at the top says so.",
          ],
        },
        {
          type: "flow",
          title: "From request to delivered file",
          intro: "One request, followed from the studio asking to the client sending.",
          frame: "browser",
          steps: [
            {
              image: "studio-r7/portal-timeline",
              title: "The delivery timeline",
              body: "Every job is a list of steps with dates. The client sees which step is waiting on them.",
            },
            {
              image: "studio-r7/portal-request",
              title: "The request",
              body: "What is needed, why, and which file types work. Written so a busy owner can act in one visit.",
            },
            {
              image: "studio-r7/portal-upload",
              title: "The upload",
              body: "Progress is shown while the file sends, and the client can cancel.",
            },
            {
              image: "studio-r7/portal-staff-delivery",
              title: "The staff side",
              body: "The studio reviews what arrived, accepts it or asks for a change, and the timeline moves on.",
            },
          ],
        },
        {
          type: "gallery",
          title: "On a phone, in Thai",
          frame: "phone",
          columns: 3,
          items: [
            { image: "studio-r7/portal-home-phone", caption: "Home" },
            { image: "studio-r7/portal-timeline-phone-th", caption: "Timeline, Thai" },
            { image: "studio-r7/portal-request-phone-th", caption: "Request, Thai" },
          ],
        },
        {
          type: "gallery",
          title: "Designs for what comes next",
          intro: "The first designs for approvals and the request email. Approvals tied to a version are now built in the client back end; the email is still a design.",
          frame: "browser",
          columns: 2,
          items: [
            { image: "studio-r7/portal-mock-approvals", caption: "Approvals: approve a version or request changes" },
            { image: "studio-r7/portal-mock-email", caption: "The request email, with one clear button" },
          ],
        },
      ],
    },
    {
      id: "engine",
      title: "The growth engine",
      intro:
        "The long-term plan behind the site: 36 building blocks that the studio assembles for each client, each with a written contract, a cost and a test.",
      blocks: [
        {
          type: "shot",
          image: "studio-r7/engine-map",
          frame: "browser",
          title: "The engine map",
          body: [
            "Every block, what it needs before it can be built, who calls whom at run time, and where each one stands today. The dependency diagrams in the docs are generated from the code, and the build fails if they drift.",
            "Many blocks are still planned, and the map shows that plainly: each block carries its real status, from planned to built.",
          ],
          points: ["36 blocks, each with its own written dossier", "Diagrams generated from code; the build fails if they drift", "A cost ledger and rate card so every AI call has a price"],
        },
        {
          type: "gallery",
          frame: "browser",
          columns: 2,
          items: [
            { image: "studio-r7/engine-map-selected", caption: "One block selected: what it depends on and who depends on it" },
            { image: "studio-r7/section-portal-demo", caption: "Inside the portal preview on the public site" },
          ],
        },
        {
          type: "list",
          title: "Guardrails in the codebase",
          intro: "The parts no visitor sees, and the reason the visible parts hold up.",
          items: [
            { title: "Boundaries enforced by the linter", body: "Modules may only import what their contract allows. A wrong import fails the build." },
            { title: "A page quality check", body: "Accessibility, Lighthouse and broken-link checks run against real pages, and the evidence is committed." },
            { title: "Search set up properly", body: "Every public page is in the sitemap in both languages with canonical and hreflang tags, structured data and an llms.txt file." },
            { title: "Experiments with attribution", body: "A/B tests and source tracking are configuration, not scattered code." },
          ],
        },
      ],
    },
    {
      id: "brand",
      title: "Brand and social",
      intro: "One mark, one blue, one voice, carried across the site, LINE, WhatsApp, Facebook and LinkedIn.",
      blocks: [
        {
          type: "shot",
          image: "studio-r7/brand-sheet",
          frame: "plain",
          title: "The brand sheet",
          body: [
            "Night blue for depth, action blue for anything you can press, signal teal for the moment something works. Plus Jakarta Sans for Latin text and Noto Sans Thai for Thai, chosen so both scripts carry the same weight.",
          ],
        },
        {
          type: "gallery",
          title: "Social posts, made as code",
          intro: "Each post is an HTML page rendered to an image by a script, so a wording change is one edit and one command.",
          frame: "plain",
          columns: 4,
          items: [
            { image: "studio-r7/social-post-manifesto", caption: "What we believe" },
            { image: "studio-r7/social-post-how-we-decide", caption: "Keep, integrate, build" },
            { image: "studio-r7/social-post-before-after", caption: "Before and after" },
            { image: "studio-r7/social-post-carousel", caption: "Carousel cover" },
            { image: "studio-r7/social-linkedin-belief", caption: "LinkedIn: belief" },
            { image: "studio-r7/social-linkedin-how-we-build", caption: "LinkedIn: how we build" },
            { image: "studio-r7/social-linkedin-keep-integrate-build", caption: "LinkedIn: the first question" },
            { image: "studio-r7/social-post-pricing-faq", caption: "Pricing, explained" },
          ],
        },
        {
          type: "gallery",
          title: "Chat channels",
          frame: "plain",
          columns: 2,
          items: [
            { image: "studio-r7/social-line-richmenu-en", caption: "LINE rich menu, English" },
            { image: "studio-r7/social-line-richmenu-th", caption: "LINE rich menu, Thai" },
            { image: "studio-r7/social-facebook-cover", caption: "Facebook cover" },
            { image: "studio-r7/social-facebook-sheet", caption: "The full Facebook and Instagram kit on one sheet" },
          ],
        },
        {
          type: "gallery",
          title: "WhatsApp catalogue tiles",
          frame: "plain",
          columns: 3,
          items: [
            { image: "studio-r7/social-wa-01", caption: "Free project brief" },
            { image: "studio-r7/social-wa-02", caption: "Build a solution" },
            { image: "studio-r7/social-wa-03", caption: "Connect your systems" },
          ],
        },
      ],
    },
    {
      id: "papers",
      title: "Papers",
      intro: "The thinking is written down before the code is.",
      blocks: [
        {
          type: "papers",
          title: "Research and design documents",
          intro: "A selection from the repository. Summaries are public; the full documents are shared on request.",
          project: "Studio R7",
        },
      ],
    },
  ],
};
