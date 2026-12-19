# Top personal sites: what the best ones do, and what it means for the redesign

Research for the portfolio map (#2), feeding site structure (#7) and testing the design direction (#10, D-021). Researched 2026-11-15.

Question: what do the best personal sites of people near Sean's profile do with their home page, navigation, proof and palette, and does the editorial print direction (paper `#FAF7F2`, terracotta `#C75B39`, light Fraunces) hold up against them?

## Method and source trust

- **Primary only.** Every site below was loaded in headless Chrome (1440 x 900, light colour scheme) on 2026-11-15 and returned HTTP 200. First-screen copy, nav links, headings, fonts and colours were read from the rendered page, and a screenshot of each was looked at.
- **Hex values are computed styles**, not guesses: the page background, the most-used text colour, the most-used link colour, weighted by how much text or area carries them. A site may define other colours that never showed on the pages loaded. Values converted from `oklch()` are marked "converted". Anything judged by eye is marked "estimate".
- **Contrast ratios** are WCAG 2 ratios computed from those hex values.
- **Sample.** About 65 candidate sites were loaded; 15 are written up. Selection is my judgement, weighted toward people who both think and build, then a few pure design benchmarks. It is not a ranking from any external list.
- **Not reached:** `https://nabeelqu.co` (Nabeel Qureshi, ex-Palantir forward-deployed, a strong profile match) returned HTTP 429 from a bot checkpoint on two attempts. UNVERIFIED, so it is not written up.
- **Design verdicts are opinion.** Where a sentence says a site "feels" a certain way, that is my reading of the screenshot, not a measurement.

## 1. The exemplars

"Fits 2+1" means the pages loaded use two base colours (ground and ink, plus greys that are tints of the ink) and one accent hue.

### Close to the profile

**1. Eugene Yan** · https://eugeneyan.com · applied AI, Member of Technical Staff at Anthropic
- **First screen:** "Hi, I'm Eugene Yan." then "I work to bridge the field and the frontier, and help build safe, reliable AI systems that scale." The next line links the three verbs to three sections: write, speak, prototypes.
- **Nav (5):** Start Here, Writing, Speaking, Prototyping, About. Plus search.
- **Proof:** volume and venue, not metrics. Home lists Latest, Reader favourites, Explore by theme, Featured talks, Prototypes, each with a count ("All 182 posts", "All 32 talks"). `/start-here` is a hand-curated reading list by topic. Each talk page gives slides, a link to the recording, and a written version. Prototypes each carry GitHub and Demo links. About has an Experience list and a ready-made Bio.
- **Type:** Atkinson Hyperlegible Next for display (70px, weight 900) and UI; Literata for the lede and body (23px lede).
- **Palette:** ground `#FFFFFF`, ink `#131311`, secondary text `#62605A`, accent `#FBF0BB` (a yellow used only as a highlighter behind words). **Fits 2+1**, and the accent is a background, never a text colour.

**2. Benedict Evans** · https://www.ben-evans.com · independent analyst and strategist
- **First screen:** "What matters in tech?" then "Stepping back from the noise, I try to work out what's really happening, what matters, and what it might mean." Nothing else above the fold but a hairline rule.
- **Nav (4):** Essays, Newsletter, Presentations, About & Contact.
- **Proof:** `/presentations` names the companies he has presented to (Alphabet, Amazon, LVMH, Nasdaq and others) and offers every deck since 2013 as a download. `/contact` gives one number ("a weekly newsletter with 175,000 subscribers") and the same client list. No case studies.
- **Type:** MessinaSans for headlines and labels, MessinaModern for body.
- **Palette:** ground `#FFFFFF`, ink `#414141`, accent `#E64632` (headline, section labels, hairline rules). **Fits 2+1**, the cleanest example in the set. The accent is 3.97:1 on white, so he keeps it to large type, labels and rules.

**3. Ethan Marcotte** · https://ethanmarcotte.com · independent designer and writer who takes client work
- **First screen:** "Hi, I'm Ethan. I'm a writer and working designer based in Boston. I created responsive web design, and I write about design and labor in my journal."
- **Nav (5):** About, Journal, Books, Work, Links.
- **Proof:** `/work/` is the page to study. In order: a pitch paragraph, "I am available for hire. I typically work on a contract basis for my clients, but I'm open to full-time roles if the opportunity's right", then "What I do, and what I like doing", "Some names I've worked with", "Select projects" (seven, each a name plus one line such as "The Boston Globe: The world's first major responsive design"), "How we can work together" (three offers: design project, advisory consulting, workshops and speaking), and a contact line. Each project page (for example `/work/klaxon/`) is about 400 words of plain narrative under a title and a one-line deck. No metrics.
- **Type:** Cambon for headlines, Vesterbro for body, Untitled Sans for labels (stated on his `/colophon/`).
- **Palette:** paper `#FFF8F4`, ink `#222222`, link red `#BD222E` (5.82:1), with the header band in darker shades of the same red (`#8A0E18`, `#DC2034`) under a watercolour illustration. **Fits 2+1 in hue**; it is one red in several shades, and the illustration adds orange.

**4. Buzz Usborne** · https://buzzusborne.com · Principal Designer and coach, case-study led
- **First screen:** "I'm Buzz, a Principal Designer and Coach. I help businesses turn their most complex problems into simple, memorable and lovable products."
- **Nav (3, behind a menu):** Work, Writing, About. Footer adds Press and CV.
- **Proof:** the strongest case studies in the set. `/work/` lists about 20 projects as an image plus a one-line caption. Each case study opens with a boxed **Summary** paragraph, then four or five titled sections with anchor links, then a results section and a "Next project" link. `/work/designing-with-ai/` (about 1,500 words) has sections titled "Encoding design judgement", "Design systems for LLMs", "Tools for speed" and "Proving it in production", and closes on "The results:". Outcomes are stated in words (a feature shipped "in under an hour", "more production code than I had in the previous decade"), not against a baseline.
- **Type:** Roboto body, Raleway 700 headings, Poetsen One for the wordmark.
- **Palette:** ground `#FFFFFF`, ink `#2A394E`, tinted panels `#F9F6FF` and `#F5EEFF`, plus purple, green and pink accents. **Does not fit 2+1.** Study the structure, not the look.
- **Note for positioning:** "Encoding design judgement" plus "a repeatable series of evals" is the same idea as Sean's claim, already in public from a designer. The phrase alone will not differentiate; the commerce and ads proof will.

**5. April Dunford** · https://www.aprildunford.com · positioning consultant, speaker, author
- **First screen:** "Practical positioning that accelerates marketing and sales." over a photograph of a conference audience, with "+ Contact now" in the nav and a "Contact April" button.
- **Nav (7 + contact):** Consulting, Speaking, Books, Templates, About, Newsletter, Podcast.
- **Proof:** one page per buyer. `/consultant` describes a single flagship workshop, prints the price ("$80K - $100K"), and carries two named client testimonials. `/speaker` lists recent talks and more than 20 past events by name. `/templates` gives away the working tools.
- **Type:** Poppins with Space Mono labels. Built on Webflow.
- **Palette:** white and black with orange-red `#FF4F2A`, dark green `#194641` and yellow `#FFC125`. **Does not fit 2+1**, and it reads as a marketing site. Study the offer pages, not the look.

**6. Hamel Husain** · https://hamel.dev · applied AI engineer, evals teacher and consultant
- **First screen:** "Hamel Husain's Blog. Notes on applied AI engineering, machine learning, and data science." Then two short paragraphs: 20+ years, Airbnb and GitHub, "helping teams debug, analyze, and measure their systems. I call this 'evals'". A banner above the nav sells the course.
- **Nav (4):** Blog, Notes, OSS, Teaching.
- **Proof:** numbers on the teaching, not on client work: the course "with over 5,000 students from 500+ companies (including OpenAI, Anthropic, and Google)". Then a dated table of long posts, a list of talks, and an open-source page.
- **Type and palette:** a stock Quarto theme. Source Sans Pro, ground `#FFFFFF`, ink `#343A40`, link `#39729E`, navbar `#2B3B4D`, emoji in headings. **Not a design model.**
- **Why it is here:** it is the counter-case. The most credible evals site in the field is visually a default template, and nobody doubts him. Proof carries a plain site; design cannot carry thin proof.

**7. Shreya Shankar** · https://www.sh-reya.com · AI and data systems researcher, co-teaches the evals course
- **First screen:** photo, name, email and four links in a left column; a bio paragraph and "Recent news" on the right. An academic layout.
- **Nav (2):** Home, Blog. Plus Scholar, Twitter, GitHub icons.
- **Proof:** named awards and numbers inside the bio prose ("4.1k+ GitHub stars", best-paper awards), a book, a CV PDF.
- **Type:** Lora for the name and headings, Inter for body (15px).
- **Palette:** paper `#FDFCFA`, ink `#1A1A1A` (body `#333333`), accent `#8B5A3C` for every link (5.65:1), with the same brown at 4% as a panel tint. **Fits 2+1.** This is the nearest existing site to Sean's palette: warm paper, near-black, one earth-red accent. It reads calm and credible, and slightly generic, because the layout is a standard two-column profile.

**8. swyx (Shawn Wang)** · https://www.swyx.io · writer and founder at the frontier of AI engineering, Singaporean in San Francisco
- **First screen:** small label "A notebook by Shawn Wang", then "Hey, I'm swyx." and "I write about technology, markets, and networks. Building in public at the frontier of AI." A small illustration joins San Francisco and Singapore.
- **Nav (4 + subscribe):** home, ideas, podcasts, about. Plus search and a dark toggle.
- **Proof:** numbered essay teasers on the home page ("01 A useful philosophy: Learn in Public"), then "What I'm building". `/about` is the part to study: a "What brings you here?" router with five numbered exits (Something to read, What I'm building, Building a company?, Sponsor my work, Bio & photos), an intro with Short / Medium / Long versions and a copy button, and press photos.
- **Type:** Inter for UI and home, Newsreader accents, Cardo for long text on About.
- **Palette:** paper `#F5F0E7` (panels `#FBF8F2`), ink `#292A24`, secondary `#6C675D`, accent `#974337` (5.83:1). Section rules also appear in teal `#427D86` and gold `#B48A3A`. **Nearly fits 2+1**; the extra rule colours are what tip it toward "designed with an AI tool".

**9. Greg Kamradt** · https://gregkamradt.com · President of ARC Prize Foundation, builds and teaches with AI
- **First screen:** "I'm the president of ARC Prize Foundation, working to measure and advance progress toward AGI. I also build products, invest, and help people build with AI through Leverage." Small portrait at right.
- **Nav (4):** Projects, Writing, Media, Contact.
- **Proof:** one "Latest" stream that mixes projects, writing and appearances, each row a title, a date, a type label (Project, Conference, Interview) and one line. `/media` lists about 20 talks and interviews the same way. No outcomes.
- **Type:** SF Mono throughout, Georgia for the name.
- **Palette:** paper `#F5F4EF`, ink `#23231F`, secondary `#62635B`, rule `#D9DAD2`. No accent. **Fits (2+0).** This is the "technical instrument" direction Sean rejected, done well: rigorous, and as cold as he found it.

**10. Maggie Appleton** · https://maggieappleton.com · designer and essayist, GitHub Next
- **First screen:** an 82px serif sentence, "Maggie makes visual essays about programming, design, and anthropology.", then "Designer, anthropologist, and mediocre developer. Currently exploring AI & software engineering at GitHub Next".
- **Nav (3):** The Garden (a dropdown of 8: Essays, Notes, Patterns, Smidgeons, Talks, Podcasts, Library, Antilibrary), Now, About.
- **Proof:** the work itself, shown as illustrated essay cards on a slightly lighter panel. `/talks` lists 12 talks with cover art. `/now` is a dated personal log. `/colophon` explains how the site is made.
- **Type:** Canela Deck for display (weight 400), Canela Text for essays, Lato for UI.
- **Palette:** paper `#F6F5F1` (cards `#FCFBF7`), ink `#353534`, secondary `#8E8F94`, accent magenta `#960462` on links (7.73:1). A teal and red monogram sits in the corner. **Fits 2+1** apart from the logo. The best evidence in the set that warm paper plus a big serif sentence can look singular rather than templated; what makes it singular is the commercial typeface and her own illustrations.

**11. Tom Critchlow** · https://tomcritchlow.com · strategy consultant turned AI-and-marketing operator
- **First screen:** "Hey, I'm Tom. I'm a dad, blogger, and AI search obsessive based in Brooklyn, NY. I've been an executive, a consultant and a founder." then what the site is for, then Latest Writing as a dated list.
- **Nav (left rail, 6 + 2 + 3):** Home, About me, Writing, Library, Newsletter, Search; Projects: My Book, AI Search Leaders; Elsewhere: Twitter, LinkedIn, Are.na.
- **Proof:** `/about` runs a dated timeline of roles, then "Knowledge Sharing & Teaching", then "Get in touch". A full book on independent consulting is published free at `/strategy/`.
- **Type:** Libre Franklin throughout.
- **Palette:** ground `#FFFFFF` (rail `#F4F4F4`), ink `#212121`, accent green `#02AD28` on bold inline links (3.0:1, which is weak). **Fits 2+1.** Useful for the timeline and for giving the framework away as a book; the icon rail is the dated part.

### Pure design benchmarks

**12. Robin Sloan** · https://www.robinsloan.com · novelist
- **First screen:** a blackletter headline in orange, "Robin Sloan, a creative industrialist" (set over two lines), then a three-line list of what else he does and a newsletter box.
- **Nav (3):** Home, About, Moonbound.
- **Proof:** book titles and publishers in the first sentence; live counts of library holds lower down.
- **Type:** Kyrios for the headline, Trade Gothic Next for body, Filosofia on the colophon (named on his `/colophon/`).
- **Palette:** an orange frame `oklch(0.7 0.195 37)` (converted: about `#FF6739`) around a `#F5F5F5` sheet, text black at 95%. **Fits 2+1.** The lesson: one colour used at full strength as a frame, plus one unexpected typeface, is enough to be unmistakable. The orange is 2.66:1 on the sheet, so it only ever sets the huge headline and the frame.

**13. Dario Amodei** · https://darioamodei.com · CEO of Anthropic
- **First screen:** name, then three paragraphs of biography in a single narrow column. No headline claim.
- **Nav (0):** the name links home. The page is five lists: Essays, Short posts, Research, Op-eds, Interviews.
- **Proof:** titles only.
- **Type:** Newsreader Text, 20px on a 32px line, bold for the name (62px).
- **Palette:** paper `#F0EEE6`, ink `#1F1E1D` (14.33:1). No accent; links are underlined ink. **Fits (2+0).** The benchmark for restraint, and worth knowing because Sean's target readers have seen it.

**14. Julian Shapiro** · https://www.julian.com · writer of long handbooks
- **First screen:** "The Writings of" in small caps, then his name in EB Garamond at 255px with the surname in italic, then an engraving-style illustration and "I write handbooks to hold myself accountable to mastering hard skills. Each takes around 500 hours."
- **Nav (2 + 1):** Home, About, x.com/julian.
- **Proof:** "Read by Millions" as a small-caps label, and the stated cost per handbook (500 hours).
- **Type:** EB Garamond for everything large and for body, IBM Plex Mono for labels.
- **Palette:** paper `#FFF8F0`, ink `#1C120B`, panels `#F6E6D5` and `#F1DECB`, brown `#5E4637` for secondary links. **Fits as 2 bases plus tints**; no separate accent hue. The closest thing in the set to "editorial print" done at full volume: masthead rules, small-caps labels, one enormous serif.

**15. Wilson Miner** · https://wilsonminer.com · product designer (Apple, formerly Stripe)
- **First screen:** "WILSON MINER IS A DIGITAL DESIGNER IN SAN FRANCISCO." in a condensed 112px black weight, a duotone portrait, a three-paragraph bio, and two short link lists (Talks & Writing, Interviews).
- **Nav (0):** one page.
- **Proof:** employer names in the bio.
- **Type:** Soehne Schmal 900 for the headline, Soehne for the rest.
- **Palette:** ground `#FDFFB7` (pale yellow), ink `#3E3A5F` (dusk purple). Two colours in total, the portrait included. **Fits (2+0).** Proof that two colours are enough if neither is a default.

Also loaded and worth a look for the same paper-and-ink family, not written up: Paul Stamatiou (https://paulstamatiou.com, paper `#F7F2ED`, warm greys, no accent) and Mandy Brown (https://aworkinglibrary.com, ground `#F2F1EE`, ink `#3C4142`, Chaparral).

## 2. Cross-cutting patterns

### Information architecture

- **Nav is small.** Across the 15: 0, 0, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 7, and Critchlow's 11-item rail. The median is 4. The two largest navs (Dunford, Critchlow) are the two that read most like a product site or a wiki.
- **Nav labels are things or verbs the person does**, not audiences: Writing, Speaking, Prototyping, Work, Presentations, Projects, Media. Nobody has "Services", "Portfolio" or "Hire me" as a top-level word except Dunford (Consulting, Speaking).
- **The home page does one job: say who this is, in a sentence, then hand over the best work.** Almost all of the 15 open with a first-person or third-person sentence. Only Dunford has a sales call-to-action above the fold; where another site shows a button there, it is a newsletter sign-up or a "read more". Typical order below the sentence: latest or selected writing, then talks or projects, each as a short list with a "see all N" link.
- **Curation beats chronology.** Yan has Start Here and Reader favourites; swyx numbers "A few places to start"; Marcotte has "A few faves"; Brown has "Selected essays". The best sites choose for the reader.
- **Counts are quiet proof.** "All 182 posts", "All 32 talks", "175,000 subscribers", "5,000 students from 500+ companies". A number next to a link does the work a badge would.
- **Hire-me lives on one page, in plain words.** Marcotte's `/work/` and Dunford's `/consultant` are the only pages in the set that sell. Both follow: what I do, who I have done it for, selected projects or one named offer, how to engage, contact. Marcotte's sentence covering contract work and full-time roles in one breath is the same split Sean needs.
- **About pages carry the kit.** Short, medium and long bios with a copy button (swyx; Lee Robinson's https://leerob.com has the same Default / Long toggle), headshots, an experience list (Yan), a timeline (Critchlow).
- **Personal material sits at the edge, and only when it exists.** Appleton's Now, Marcotte's Journal, Stamatiou's Photos and Gear are all real, filled pages. None of the 15 shows a "coming soon" item in its top navigation.

### How case studies are built

- **They are rare.** Only Usborne and Marcotte have true case studies. Everyone else proves by essays, talks, tools and names.
- **Index entry:** project name plus one line that states the result or the stake ("The world's first major responsive design"). Usborne adds an image; Marcotte does not.
- **Page shape (Usborne):** a boxed Summary first, then 4 or 5 titled sections that read as the argument (the titles alone tell the story), a named results section last, then "Next project". 800 to 1,500 words. Marcotte's are 400 words of narrative with images.
- **Measured outcomes against a baseline appear nowhere in the set.** Results are told in words. Given what #4 found hiring managers ask for (hypothesis, baseline, KPI, pre and post), a short outcome block with real numbers at the top of each case study would put Sean ahead of every site here on the one thing his readers check. D-021's outcome block is supported; Usborne's Summary box is its nearest precedent.
- **Images are a designer habit.** The strategists and engineers (Yan, Evans, Husain, Kamradt, Critchlow) show almost no imagery and lose nothing. D-021 makes image-led teasers the default and text the fallback; for internal ads and agent work the text teaser (title, one concrete detail, one outcome line, set large) is likely to be the normal case, and the exemplars say that is fine.

### What makes the best ones feel world-class rather than templated

1. **One decision taken to the limit.** Shapiro's 255px name, Sloan's orange frame, Miner's two colours, Evans's empty first screen, Amodei's refusal to decorate. Each site has exactly one loud idea and everything else is quiet.
2. **A typeface the reader has not seen this week.** Canela, Cambon and Vesterbro, Kyrios, Soehne Schmal, Messina. Of the 15, the most distinctive all use commercial or unusual faces; the ones on Inter, Roboto, Poppins or Source Sans read as their framework's default. EB Garamond (Shapiro) shows a free face can work when it is set at an extreme.
3. **Colour is rationed by role, not by area.** The accent has one or two jobs (Yan: highlighter; Evans: headline and rules; Shankar: links) and is never also a button fill, a tag and a gradient.
4. **Lists and rules, not cards.** Evans, Amodei, Brown, Kamradt, Marcotte and Yan separate content with hairlines and whitespace. This confirms D-021's "no cards, shadows, gradients, icon badges".
5. **Evidence of a hand.** A colophon naming the typefaces (Marcotte, Sloan, Appleton, Brown), a meta generator tag reading "The very hands of Sloan", hand-drawn illustration, an odd 404 or changelog. Small signs that a person chose things.
6. **Copy that could only be theirs.** "mediocre developer", "Each takes around 500 hours", "Mostly, that means trying to work out what questions to ask." Specific, slightly self-deprecating, with a number or an odd detail.

## 3. Anti-patterns that read as AI-generated or template

Seen on the weaker candidates and on the less successful parts of the exemplars:

- **Three or more accent colours.** Coloured section rules in rotation (swyx), pastel panels in four tints (Usborne), brand orange plus green plus yellow (Dunford). The second accent is where the template look starts, which matches the call in #10 to drop sage.
- **Emoji or icons as section markers.** Husain's headings, Usborne's menu, Critchlow's icon rail.
- **Framework defaults left visible.** Quarto navbar (Husain), MkDocs Material header (Jason Liu, https://jxnl.co), Webflow hero over a stock-style photo (Dunford), Framer scroll effects.
- **Small-caps eyebrow label over every heading, numbered 01 / 02 / 03 cards, "Read essay" arrows, a "live readers" pill.** One of these is a choice; all of them together (swyx's home page) is the current look of a site built with an AI assistant.
- **A headline that names a category instead of a person.** "Tools for building better products and stronger teams." (Ravi Mehta, https://www.ravi-mehta.com) could sit on any site. Compare "I created responsive web design".
- **A sales button in the hero** on a personal site. Only the marketing-style sites do it.
- **Warm cream, a soft serif and an earth-orange accent, with nothing else.** This is now a common family: at least 9 of the sites loaded sit on warm off-white, and Anthropic's own home page (https://www.anthropic.com) measures paper `#FAF9F5` and ink `#141413` with a serif. It is also, in my judgement, the palette AI design tools reach for first. The family is fine; relying on it alone for character is the risk. See 4b.
- **Polish with no outcome**, already named in #4. In this set it shows as project lists with a tech description and no result.

## 4. Implications

### (a) Site structure (issue #7)

- **Top nav: four items.** `Work`, `Writing`, `Teaching`, `About`. Contact is not a nav item; it is the one accent-coloured link, at the right of the nav and at the foot of every page. This matches the median of the set and the Yan and Marcotte shapes.
- **Home proves the claim in one screen.** One sentence in Sean's voice (who, what he does, for whom), with no button. Below it, in order: two or three case-study teasers (title, one concrete detail, one outcome line), a short list of frameworks or essays, the courses framed as teaching, then one closing line that carries both asks in a sentence, as Marcotte does.
- **Work** is the index of case studies and the hire page in one: pitch paragraph, the availability sentence covering roles and projects, selected projects, "how we can work together" (role, project, workshop or talk), contact. Each case study: outcome block (Context, Role, Built, Outcome, Status), then four or five sections whose titles read as the argument, then the reusable pattern, then next project. Proves: shipped, measured, reusable.
- **Writing** holds frameworks and point-of-view essays, with a curated "start here" group at the top before any dated list. Proves: thinking and evals literacy. Whether essays live here or on LinkedIn is still open in #2; the page works either way if it links out.
- **Teaching** holds the existing courses, with learning outcomes and any reach numbers, and later talks with slides, recording and write-up per talk (Yan's pattern). Proves: enablement. Speaking stays inside this page until there is footage; it does not earn a nav slot yet.
- **About** carries the timeline, short and long bios, headshot, and contact. Proves: executive-facing range and the Greater China commerce depth.
- **`/life` and `/journal`: footer, not top nav.** Put them in a small "Elsewhere on this site" row in the footer and mention them once on About, each plainly marked as not yet written. That keeps them signposted, as #2 asks, without giving an empty page one of four nav slots; no exemplar shows a placeholder in its nav. Promote `/journal` to the nav only when it has entries.
- **The `/ai` course tree** can stay as a subordinate section reached from Teaching. Nothing in the exemplars argues for restructuring it now; that is #8's question.

### (b) Palette

**Does paper + ink + terracotta hold up? Yes, with two fixes and one warning.**

- It is a true 2+1 and it sits squarely in the family the best editorial sites use (Shankar, Appleton, Marcotte, Shapiro, Amodei).
- **Fix 1, contrast.** `#C75B39` on `#FAF7F2` is 3.94:1, below the 4.5:1 needed for small text. D-021 uses it for the contact link, folio numbers and hover, which are small. The peers that set links in an earth red all go darker: `#8B5A3C` (5.65), `#974337` (5.83), `#BD222E` (5.82). Evans's `#E64632` is 3.97:1 and he keeps it to large type and rules.
- **Fix 2, define the greys.** Every exemplar has a secondary text colour. Make it the ink at reduced opacity, and the hairline the same, so the palette stays three values on paper.
- **Warning.** Warm paper plus serif plus terracotta is the most common look in this sample and close to Anthropic's own (`#FAF7F2` against their `#FAF9F5`). It will read as tasteful, not as Sean's. The distinctiveness has to come from the one loud idea (type scale, the outcome block, the copy), not from the colours. Fraunces is a widely used free face; nothing in the set uses it, and the standouts use faces readers rarely see. That is a judgement worth testing at prototype stage, not a measured finding.

**Three options, each two bases and one accent:**

| | Paper | Ink | Accent | Rationale |
|---|---|---|---|---|
| **A. Keep, corrected (recommended)** | `#FAF7F2` | `#2D2A26` (13.36:1) | `#A8452A` (5.54:1) | The current direction with the terracotta deepened so it passes at small sizes. Keeps continuity with The Workshop. `#C75B39` may survive for display-size uses only (the italic word, large folios). |
| **B. Cooler sheet, oxblood** | `#F0EEE6` | `#1F1E1D` (14.33:1) | `#8A2B1F` (7.39:1) | Paper and ink measured on Amodei's site, plus a deeper red in Marcotte's range. More print, less "warm template"; the accent can set body-size text. Risk: closest of the three to the Anthropic house look. |
| **C. Paper with a cold accent** | `#FAF7F2` | `#1C1A17` (16.25:1) | `#1F3FD1` (7.31:1) | Keeps the paper, swaps the expected earth red for a cobalt, the way Appleton's magenta and Miner's purple break their grounds. The most distinctive and the furthest from D-021; it would need Sean's eye on a prototype. |

The accent hexes in A, B and C are my proposals, checked for contrast; they are not taken from any site. The paper and ink values in A are from the existing prototypes and in B from darioamodei.com.

**Rules that apply to whichever is chosen, taken from the exemplars:** the accent gets at most two jobs (suggest: the contact link and one mark per page, such as the outcome figure); it never fills a background; secondary text and rules are tints of the ink; no fourth colour arrives with illustrations or charts.

## Gaps

- No site in the set combines editorial design with measured deployment outcomes, so there is no direct model for the page Sean most needs. The recommendation joins Usborne's case-study shape to Marcotte's and Evans's restraint.
- Hex values describe the pages loaded on 2026-11-15 in light mode. Dark modes were not examined.
- Mobile layouts were not examined.
- nabeelqu.co was not reachable (UNVERIFIED) and would be worth a manual look as the nearest forward-deployed essayist.
