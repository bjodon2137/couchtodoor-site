# CEO log

## December 21, 2026: acting-CEO shift

### Owner decisions waiting for you (in priority order)

1. **Call PUCO (Public Utilities Commission of Ohio), motor carrier office.** Ohio law appears to require a household goods certificate for paid moves of used furniture within Ohio. Ask:
   - Does a single-item Marketplace pickup-and-delivery need a household goods certificate?
   - What's the application fee, and what insurance minimums (cargo and liability) apply?
   - If Couch To Door books jobs and passes them to other certificated haulers, does Couch To Door also need a certificate?
   - Write the answers here. They decide prices (insurance cost) and how the driver network is set up.
2. **Get 3 insurance quotes:** commercial auto for the truck, general liability, and cargo/inland marine. Tell the agent: "single-item furniture pickup and delivery within 25 miles of Akron, one pickup truck, launching January 2027." The plan assumes $3,000–$6,000 a year. Over $6,000 means raising prices or driving for Dolly or GoShare first.
3. **Merge the website changes into `main`.** Everything is on branch `claude/nice-ptolemy-hyza25`. Say "open a PR" and I'll make one for you to review.
4. **Confirm the 888 number can receive texts.** Every "Text us" button depends on it. If it can't, get a local 330 number that can (Google Voice is free), and I'll update the site.
5. **Decide whether the repository should be private.** It's public right now, so anyone can read `docs/` (your prices, margins and plans) on GitHub. Website hosting usually still works with a private repo, but check your host first. Where is the site hosted? I couldn't tell from here.
6. **Review the default policies** in [operations.md](operations.md) (pay after delivery, $25 trip fee, free cancellation up to 2 hours before, the "won't move" list). They're already in the website's FAQ.

### Decisions I made (all reversible)

| Decision | Reason |
|---|---|
| Removed testimonials and the "5-Star" and "Insured & Background Checked" badges | No customers or insurance yet; false claims risk FTC fines and losing trust |
| Packages: Curbside $59–$89 / Inside $119 / White Glove $179 + add-ons | Copied from Lugg's and Cleveland competitors' price ladders, adjusted for Akron ([market-research.md](market-research.md)) |
| Customer pays the seller directly; pays us after delivery | Removes fraud risk, and builds trust while there are no reviews yet |
| Expanded service area list to Cuyahoga Falls, Stow, Fairlawn, Barberton | All within the 15-mile base radius of Akron; more town names helps local search |
| "Recommended" instead of "Most popular" on Inside | Nothing is popular yet |
| Postponed: driver signup page and other-city waitlist pages | Your notes say demand before supply. These come in months 3–6 |
| Store handout offer: 10% off with the card | Gives the stores a reason to hand cards out, and tracks which store sent each job |

### Done this shift

- **Website**
  - Fixed the broken quote button and added text-for-quote and click-to-call buttons.
  - Added the pricing section and an FAQ with 8 questions.
  - Added a header with the logo, and a footer with the service area.
  - Made a real logo, favicon and Facebook share image to replace the blank placeholders.
  - Swapped the prototype Tailwind CDN script for a built stylesheet (faster, production-ready).
  - Added search-engine data (business details and FAQ), `robots.txt` and `sitemap.xml`.
  - Checked layout on desktop and phone.
- **Research:** [market-research.md](market-research.md). Competitor prices, the Akron competitors (none market Marketplace delivery directly), unit economics, legal check.
- **Launch kit:** [launch-kit.md](launch-kit.md). 3 Facebook post versions to test, 6 text templates, free listings to set up, 8 local stores to visit with a pitch, content ideas.
- **Operations:** [operations.md](operations.md). Policies, job checklist, safety, equipment list (about $235–$485), and how to add drivers later.
- **Tracking:** [weekly-tracker.csv](weekly-tracker.csv). Open it in Google Sheets and fill it in every Sunday.
- **Print:** `print/cards.pdf`. 8 handout cards per letter-size page for the store visits.

### Your first week, in order

1. Call PUCO and the insurance agents (items 1–2 above).
2. Buy equipment (see operations.md).
3. Set up the Google Business Profile.
4. Post version A in 2 Akron buy/sell groups. Start answering "who can pick this up?" posts.
5. Print the cards. Visit Abbey Ann's, Pieces and Franklin's.
6. Sunday: fill in the tracker.

**Goal for the first 30 days:** 10 paid jobs and $100 profit.
