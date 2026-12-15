# Ertan Özaydin: portfolio brief (one page)

## Who it presents
A **hybrid UX Designer / UX Manager in Paris** with about 5 years in product teams who can also build. Education spans EPITECH and ETNA (software) plus a HETIC Master's in UX & web marketing. Most recent role: **UX Manager at Wezen (Datawords), 2021–2024**. There he owned research, end-to-end design, A/B tests, a unified design system, JIRA steering and stakeholder keynotes, and raised NPS by **+4 pts** and response rates by **+35%**. Before that: Junior Product Designer at Proprioo (internal tools and a design system). Alongside that: freelance UX/CRM consulting (Salesforce, Brevo) and running a retail business. He speaks six languages: FR and TR native, EN C1, DE B1, plus some ZH and EL.

His own tagline in the PDF portfolio sums it up best: **"Swiss Army knife in a product team."**

## The job he's after
Senior UX / Product Designer or UX Lead roles (full-time CDI or freelance), in Paris or elsewhere in Europe. The best fit is a product team that values designers who do research, design systems and data, and can talk to developers in their own language. The *Works* page (shipped side projects built with AI-assisted coding) backs up that last point.

## Voice: how the site sounds today
- **Confident, results-first, "leadership" register.** Section titles: *Designed for Impact*, *Ready to make an impact?*, *From zero to one*.
- **Polished but generic.** The hero line *"Designing experiences that inspire and connect"* could sit on any designer's site, and none of it says *Ertan*.
- **Two voices that don't match.** The case studies read like a big-tech design director (2M users, 12 markets, 5x team growth, $1.2M revenue). The Works page and the CV read like what he actually is: a hands-on, honest maker ("AI accelerates my workflow, it doesn't replace my judgement"). The second voice is stronger and more credible.
- **Bilingual by default** (FR/EN), which is a real asset for Paris and international recruiters.

## Look: how the site feels today
- **Stripe-inspired SaaS minimalism:** Inter, large bold tight headlines, lots of white space, pill buttons, soft shadows, rounded 2xl/3xl cards.
- **Palette:** cool off-white (#f6f9fc) or slate-900 dark mode, blue accent (#3b82f6), and an indigo → purple → pink gradient on the hero words. That gives the site two accent systems (blue vs. purple/pink) that never meet.
- **Imagery:** Unsplash stock photos (dashboards, a team meeting, a globe, laptops). Nothing on the site shows *his* screens, wireframes or research artifacts.
- **Motion:** framer-motion fades and slides plus an auto-rotating Impact carousel with a progress ring. Smooth, but it's decoration rather than storytelling.

## My honest take
The build quality is good. It's clean, responsive, has dark mode, is bilingual and deploys itself, and it already proves the "designer who ships" claim. What holds it back is **credibility and specificity**, not polish:

1. ~~**Some case-study numbers can't be backed up by the CV**~~ (fixed: case studies now use only CV facts) (and they contradict each other: "1 year" in EN vs "2.5 ans" in FR). A recruiter who cross-checks will lose trust in *all* the numbers, including the real ones (+4 NPS, +35%).
2. **There is no real work on screen.** For a UX designer, the process artifacts (interview synthesis, flows, before/after screens, the design system) *are* the portfolio. They currently live only in the 9 MB PDF.
3. **The positioning is generic.** "Swiss Army knife," "designer who codes," "data-driven UX manager" and "six languages" are distinctive, and none of them are on the homepage.

**Suggested direction:** keep the visual system and swap generic for specific. Make the hero something like *"UX designer who ships: research, design systems and the code to prove it,"* rebuild the four case studies around Wezen, Proprioo, freelance CRM and the side projects with real screens and real numbers, and pick one accent family.

## UX issues found → status
| # | Issue | Status |
|---|---|---|
| 1 | Footer mail link went to a misspelled address (`ertanozaydin@…`); icon links had no labels/`rel` | Fixed |
| 2 | Case-study title was white on white in light mode; hero misaligned; "Back / Role / Duration / Tags" English-only | Fixed |
| 3 | Case-study cards: "Read Case Study" hard-coded in English and visible only on hover (invisible on touch) | Fixed |
| 4 | Impact carousel kept rotating while you read; "Read full story" hover-only on mobile; no tab semantics; ignored reduced motion | Fixed |
| 5 | Header logo said "Portfolio." not his name; two competing pill CTAs; 9 MB PDF downloaded without warning; mobile menu had no ARIA labels and stayed open after navigating | Fixed (name + role logo, CV primary, file sizes, ARIA, auto-close) |
| 6 | Language always reset to French, not remembered, `<html lang>` always "en" | Fixed (remembered, browser-detected, `lang` synced) |
| 7 | New pages opened scrolled down; same tab title everywhere; unknown URLs blank; no skip link | Fixed |
| 8 | 800 ms color transition on *every* element made hovers and focus states feel slow | Fixed (fade only during theme switch, reduced-motion respected) |
| 9 | Hero: EN intro missing his name; only CTA was a faint outline (`border-tertiary` undefined); no path to the work | Fixed (primary "See my case studies" CTA) |
| 10 | Copy-email failed silently without the Clipboard API; no meta description or share preview | Fixed |
| 11 | Case-study numbers and durations not backed by the CV (FR/EN mismatch too) | Fixed: rewritten from the CV and PDF portfolio only (Wezen NPS emails, Wezen design system, Proprioo sales tool, BTPBuddy). Homepage Impact tabs match |
| 12 | Stock photos instead of real work; external dependency on Unsplash | **Needs real screenshots** |
| 13 | Two accent systems (blue UI vs purple/pink hero gradient) | Design decision, open |
| 15 | Case-study detail on mobile showed the result stats twice (cramped 3-column copy + full grid) | Fixed |
| 14 | Works page: "Built with AI" banner + the same badge on every card is redundant; cards have no visuals | Open (minor) |
