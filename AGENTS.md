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
