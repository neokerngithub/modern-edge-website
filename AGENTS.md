<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep process-chain layout and connector interactions inside the shared ProcessTimelines component so Home and Process stay consistent without affecting other sections.
- Use shared CountUp for animated metrics; retain final values for SSR/accessibility, reserve numeral space, trigger once on visibility, and honor reduced motion to prevent jitter and distracting repetition.
- Keep selected Google review quotations in the shared Testimonials component, preserve source wording and translation attribution, and use the enclosing Section reveal rather than adding nested animations; curated screenshots are not a live or independently verified feed.
- Keep testimonial autoplay, synchronized progress, directional transitions, pause controls and touch gestures inside Testimonials; overlapping grid slides reserve the longest review's height to prevent page jumps.
- Mount the shared back-to-top control once in the root layout and calculate visibility from scrollable page length; this keeps the one-third threshold consistent across routes and screen sizes.
- Keep header dimensions independent of SiteHeader's solid state and match PageHeader clearance to the fixed height; scrolling changes appearance without resizing navigation or shifting content.
- Separate the fixed header from page content with a soft ambient elevation shadow while it is solid, never a border or divider line; keep the shadow value theme-aware so dark mode gets a heavier lift.
- Pair the footer with that floating header using one faint brand-blue base line at the footer's bottom edge; keep the accent a theme token value so the two frames stay deliberately matched without adding dividers elsewhere.
- Keep Why Choose Us as a shared, numbered typography-led grid so Home and About retain consistent presentation without decorative icons.
- Mount one ConsultationProvider in the root layout and use shared ConsultationButton triggers; desktop mouse users go to Contact, while mobile and touch tablets use the Radix bottom sheet to avoid desktop WhatsApp friction.
- Represent the consultation sheet with a same-page TanStack history state and dismiss it with history Back; this preserves router indices, page scroll and Android/browser back behavior without trapping ordinary navigation.
- Keep WhatsApp inquiry encoding and validation in the browser-safe consultation helper; the handoff opens a draft, never claims delivery or stores personal information.
- Keep the conditional Other inquiry field in Consultation and require its details in the browser-safe helper; standard services omit those details to prevent stale custom text in drafts.
- Center incomplete process rows using span-based tracks in the shared step grid, preserving card widths and workflow order across service and Process pages.
