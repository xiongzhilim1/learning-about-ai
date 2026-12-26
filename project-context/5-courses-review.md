# Courses and About: content and copy review

Status: approved (2026-12-26): all five priorities.

Owner's answers (2026-12-26):
- The harness "Story:" tips are not the owner's; the courses were generated earlier with another AI tool. Reframe or remove every first-person story so nothing reads as the owner's experience.
- The course text follows the owner's voice rules: no em dashes, no ellipses.
- A deeper rewrite of the lesson material is not yet decided.
Agent: product-manager · Date: 2026-12-26 · Asked for by the owner on 2026-12-26 ("have product manager look through the courses content and copywriting")
Gate: `project-context/0-review.md` is `approved (2026-12-20)`. This file changes no course content. It only proposes changes.

Labels: **[O]** observed in the code, **[G]** a guess, **check** means a claim about models, APIs, prices or tools that may have changed since it was written. I have not checked these against today's sources and I am not saying they are wrong.

---

## 1. The five changes that would help a visitor most

| # | Change | Why it matters to someone arriving from the Atlas | Cost | Changes layout? |
|---|---|---|---|---|
| 1 | **Give the courses a front door.** Point the Atlas "Courses" link and the course breadcrumbs at a real chooser page (`AiLanding.tsx` exists but no route uses it), and fix the "AI Education" breadcrumb, which today sends Context and Harness readers back into the prompt engineering course. | [O] `/ai` redirects to `/ai/prompt-engineering` (`sections/ai/routes.tsx:16-18`), so "Courses" in the Atlas drops the visitor on "Course 1 of 3" with no view of the other two. | Small | **Yes.** It adds a landing page that the Designer would restyle into the Atlas look, and it changes breadcrumb labels. |
| 2 | **Remove or reframe the nine first-person "Story:" tips** in the Harness course. They read as the owner's own experiences ("I once watched a senior engineer", "a team I worked with"), and nothing shows they are. | Visitors will take them as the owner's track record. The site's rule is not to invent facts about the owner. | Small | No. |
| 3 | **Date the facts that age.** Add a "last checked" date to model sizes, prices and model names, and replace model-name tables with plain sizes where possible (prompt engineering Module 1, the context engineering Visualizer and pricing, model IDs in Harness Module 9). This is backlog item #18, widened. | The course lists "GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro" as current "as of early 2026" while the Atlas is dated to November 2026. A visitor who knows the field will distrust the rest. | Medium | Slightly. A small date line under some sections, and the Visualizer's model picker may change. |
| 4 | **Make the three courses speak one language.** "Tenets" means techniques in course 1, operating principles in course 2 and design principles in course 3. There are two different L0 to L5 ladders with different names. Course 1 Module 6 teaches the model to critique its own work, while course 3 Tenet 6 and the Atlas evals stop ("the checker is not the builder") say not to let the builder grade itself. | A visitor moving between courses meets the same word meaning different things, and advice that contradicts itself. | Medium | Mostly no. Nav and heading labels change length, which the Designer should know about. |
| 5 | **Close the dead ends.** Four Harness diagrams point at `/manus-storage/*.png` files that are not in the repo. "Open the Simulator" leads to "Coming Soon". Both proficiency pages (prompt `FrameworkPage.tsx`, harness `Proficiency.tsx`) are built but not routed, yet modules show "L2 → L3" badges with nothing to explain them. The prompt Exercises page promises capstone projects that do not exist. Three context pages show empty gradient placeholder boxes. | Each one is a moment where the visitor clicks or reads and finds nothing. | Medium | **Yes.** Images, hero buttons, placeholder boxes and possibly two new pages. |

Next after these (not top five): link each module to its part of the Atlas AI map (section 3). It is medium to large and changes layout, because each module page would gain a "where this sits on the map" link.

---

## 2. Per-course findings

### Course 1: Prompt engineering (`client/src/sections/ai/prompt-engineering`)

- **Who it is for [G]:** people in client-facing business roles who use a chat assistant at work. Every worked example is B2B SaaS sales, marketing or account management (deal strategy, objection handling, QBR summaries).
- **What a learner leaves with:** a mental model of tokens and context, the CRAFT checklist, five techniques (examples, step-by-step reasoning, decomposition, ensembling, self-critique), and reusable templates. **Does it deliver?** Mostly yes. The eight modules are thorough and the capstones show whole chains of prompts, which is the strongest part.
- **Gaps.**
  - [O] The proficiency ladder (L0 to L5) is used on every module card but its page is not routed.
  - [O] Module 3 (Persona and Tone) is tagged to the In-Context Learning tenet, but roles and tone are not in-context learning. The course has no home for role prompting.
  - [O] Nothing on reasoning models, which already think before answering. Module 4's advice ("By default, LLMs don't reason") may now mislead. **check**
  - [O] Nothing on system prompts beyond one paragraph, nor on structured output features offered by providers. **check**
  - [O] Durations of 10 to 15 minutes for modules of six to eight long sections (backlog #17). The Harness course says 14 to 22 minutes for similar length.
- **Internal inconsistencies.** Tenet order differs (Module 1 lists Self-Criticism 4th and Ensembling 5th; the Tenets page has them the other way round). L3 is "AI Proficient" in the ladder but "AI Accelerated" in Module 4. L2 mastery includes Thought Generation, which is taught in Module 4 (L2 → L3). Module 8's description and topics name scenarios (objection handling, account research, competitive analysis) that are not among its five capstones.
- **Claims to check.** Context window table "as of early 2026" (`courseData.ts:240`, also "Llama 3: 128K"). Temperature range "0-2" stated as universal (`:260`), and whether reasoning models still accept temperature and top-p. "Let's think step by step can improve accuracy by 10-40%" credited to Wei et al. 2022 (`:409`, `:418`); the zero-shot phrase is usually credited to Kojima et al. 2022. The "strawberry" example (`:245`). Unsourced numbers: "v2 outputs ... 20-40% stronger" (`:547`), "first GCR cycle captures 60-80%" (`:586`), "Saves 5+ hours/week" (`:1075`). Resource links: Anthropic docs domain, OpenAI guide URL, Azure OpenAI page (now under a different product name), DeepLearning.AI course title (`ResourcesPage.tsx`).
- **Overlap.** Prompt chaining appears in Module 5 (sequential decomposition) and Module 7 (chaining); the course explains the difference, so it is fine. Module 7 "multi-prompt systems" and Module 8 "prompt library" overlap with course 3's loop and skills.
- **Contradiction with course 3 and the Atlas.** Module 6 (Self-Criticism) asks the same model to grade its own draft. Harness Tenet 6 says "Don't let the agent grade its own homework", and the Atlas evals stop for November says "Only a verdict from an agent that did not write the work counts". Both can be true (self-critique for a draft, an independent check for a verdict), but the course should say so.

### Course 2: Context engineering (`client/src/sections/ai/context-engineering`)

- **Who it is for [G]:** engineers building agents or retrieval systems. Code recipes, token budgets and cost per million tokens.
- **What a learner leaves with:** a three-layer model of the context window, six architectures, twelve principles, a selector, a budget visualizer, recipes, three case studies and a checklist. **Does it deliver?** As a reference, yes. As a course, not quite. It has no modules, no exercises, no level ladder and no single path, so it reads as a library. The Home CTA does suggest an order (Mental Model, then Approaches, then Tenets).
- **Gaps.**
  - [O] Big jump in audience from course 1 (non-technical prompts) to course 2 (Python and TypeScript). Nothing bridges it. [G] One short "if you came from course 1" paragraph on the Mental Model page would help.
  - [O] Three empty gradient placeholder boxes (`MentalModel.tsx:42`, `Approaches.tsx:42`, `Sources.tsx:48`).
  - [O] Home shows 8 of the 12 tenets, which is fine, but the heading says "12 Canonical Tenets".
- **Internal inconsistencies.** "28 canonical sources" on a page that lists 30. "7 canonical framework articles" when there are 8. The tenets' "three tests" are named differently at the top and bottom of the same page. Rules Engineering is "Medium-High" efficiency in the matrix and "Medium" on its card. The dynamic layer is "Turn-level" on the Mental Model page and "per-session" in the data. Two quotes used as trigger phrases do not match their tenet (Tenet 8 on position quotes "Stochastic Graduate Descent", which is about rebuilding a framework; Tenet 9 on the file system quotes the "rising tide ... boat" line, which is about model progress). Skills are called "Free" in the Skills vs Sub-agents table, against Tenet 11's "Tools are context too".
- **Claims to check.** Anthropic cache prices "0.30 vs 3.00 USD/MTok" (`data.ts:70`, `Visualizer.tsx:117-118`, `Recipes.tsx:54`). Claude "smart zone ~75K tokens" (`data.ts:62`, Home hero panel, Visualizer). "Frontier models reliably follow only ~150-200 instructions" and "Claude Code's system prompt already consumes ~50" (`data.ts:140`, `:372`). Visualizer model list (Claude 3.5 Sonnet, GPT-4o, Gemini 1.5 Pro, Claude 3 Haiku, GPT-4 Turbo). Gemini 1.5 recall figures. "1250x cheaper", "45x faster" (Phan et al.). Logit masking as something API users can do. The Cursor case study rests on a Medium post by a third party (`CaseStudies.tsx:75`) and numbers like "46.9%". Whether Cognition still holds the "Don't Build Multi-Agents" stance. The OpenHands URL spelling "condensensation" (`data.ts:600`). Recipes put `"role": "system"` messages mid-conversation, which not every provider's API accepts.
- **Numbers that look invented [G].** "$80K/month in unnecessary compute" (`data.ts:326`), "tool selection errors 15% of the time" (`:533`). Fine as illustrations if labelled as such.
- **Overlap with course 3.** Progressive disclosure and skills (CE Tenet 4 and recipe; HE Module 2 and 3, HE Tenet 3), compaction (CE Tenet 5 and recipe; HE Module 5), sub-agent isolation (CE Tenet 12, case studies; HE Module 7), errors kept in context (CE Tenet 7; HE hooks feeding errors back). [G] Suggest course 2 owns "what goes in the window and why" and course 3 owns "the code that enforces it", with one cross-link at each overlap.
- **Overclaims.** "The Multi-Agent Debate Is Resolved" (`CaseStudies.tsx:353`). "Each handling millions of requests ... validated at scale" (`:154`).

### Course 3: Harness engineering (`client/src/sections/ai/harness-engineering`)

- **Who it is for [G]:** engineers putting agents into production. One running case study (RefundCo, a refunds agent on Stripe) carries all nine modules.
- **What a learner leaves with:** Agent = LLM + Harness, five components (loop, context, tools, hooks, state), seven tenets, nine modules from AGENTS.md to evals, five exercises. **Does it deliver?** Yes. It is the most course-like of the three: outcomes, worked traces, failure anatomies, self-checks and further reading per module.
- **Gaps.**
  - [O] Nine "Story:" coach tips written in the first person (`modules.ts:268, 480, 694, 928, 1100, 1350, 1569, 1776, 1992`). See priority 2.
  - [O] Four diagrams point at files not in the repo (`modules.ts:115, 760, 1167, 1417`). [G] They probably render as broken images. Not checked in a browser.
  - [O] Simulator is in the nav and the hero, and is "Coming Soon".
  - [O] Proficiency page exists but is not routed (`routes.tsx` has no `/proficiency`).
- **Internal inconsistencies.** The approval threshold is $500 in the modules (`modules.ts:136`, `:775`) and $50 in Tenet 7 (`tenets.ts:385-404`). Tenet 7 quotes "Allow-list tools, never blocklist" (`tenets.ts:373`) while Tenet 5's engineered example is a blocklist (`tenets.ts:279-283`). Resources says "seven clusters"; there are eight. One sentence is garbled (`modules.ts:1992`).
- **Claims to check.** Model id `claude-3-7-sonnet` (`modules.ts:1900`). The CLI named `claude-code` in the Ralph example (`:1936`, `:1943`). The origin of the name Ralph (`:1936`). "Anthropic's harness ships dozens of skills" (`:582`). "The model will obey 70-90% of the time" (`:874`, unsourced). OpenTelemetry GenAI attribute names such as `gen_ai.system` (`:1893`, `:1900`), which were draft. OSWorld "state-of-the-art is still well below human" (`:1907`). "Use JSON, never markdown" stated as absolute (`tenets.ts:190`).
- **Fits the Atlas well.** Module 9 (rank with pairwise comparisons, not absolute scores) matches the Atlas evals stop for September ("Rank, don't score"). Tenet 6 matches November ("the checker is not the builder").
- **One map gap [G].** Hooks are central to this course, but the Atlas AI map has no Hooks part. Permissions is the nearest. Whether to add one is the owner's call, since map content comes from the owner's notes (D-030).

### Course landing and About (`AiLanding.tsx`, `pages/AboutMe.tsx`)

- [O] `AiLanding.tsx` is titled "AI Education" while the Atlas calls the same thing "Courses". It is not routed.
- About is identity-first by design. I suggest only clarity and flow changes (rows A1 to A8), no new facts. It has no em dashes or ellipses today.

---

## 3. Where each module could link on the Atlas AI map

Part IDs are from `client/src/atlas/volumes/ai/map.ts`. These are suggestions, not data changes.

| Course and module | Atlas part(s) |
|---|---|
| PE 1 Foundations | `pre-training`, `model`, `inference` (sampling), `context-window` |
| PE 2 Clarity and Structure | `prompts` |
| PE 3 Persona and Tone | `prompts` |
| PE 4 Reasoning Techniques | `inference`, `post-training` (reasoning training) |
| PE 5 Complex Problem Solving | `prompts`, `loop` |
| PE 6 Iteration and Refinement | `evals` (with the note on the checker, see course 1 above) |
| PE 7 Advanced Strategies | `harness`, `sub-agents`, `loop` |
| PE 8 Real-World Applications | `prompts`, `skills` (a prompt library is close to skills) |
| CE Mental Model, Visualizer | `context-window`, `inference` (cost of long context) |
| CE Approaches: Brute-force, Rules, GraphRAG, Modular RAG, Cognitive, Classic RAG | `context-window`; `memory`, `skills`; `retrieval`; `sub-agents`; `memory`; `retrieval` |
| CE Tenets 1, 8, 10 | `context-window` |
| CE Tenet 2 (token economics) | `inference` |
| CE Tenet 3 (editorial retrieval) | `retrieval` |
| CE Tenet 4 (progressive disclosure) | `skills` |
| CE Tenets 5, 9 (compaction, file system) | `memory` |
| CE Tenets 6, 7 (filtering, errors) | `tool-results` |
| CE Tenet 11 (tools are context) | `tools` |
| CE Tenet 12 (isolation) | `sub-agents` |
| CE Case Studies | `harness` |
| HE 1 Foundations | `harness`, `loop` |
| HE 2 The Agent File | `memory`, `skills` |
| HE 3 Steering | `skills`, `prompts` |
| HE 4 Closing the Loop (hooks) | `permissions`, `tools`, `tool-results` (no hooks part exists) |
| HE 5 Memory Management | `context-window`, `memory` |
| HE 6 Long-Running Tasks | `memory`, `loop` |
| HE 7 Multi-Agent Systems | `sub-agents`, `evals` |
| HE 8 Production Readiness | `permissions`, `runtime` |
| HE 9 Measuring the Harness | `evals`, `task-evals`, `model-benchmarks` |

Not covered by any course: `data`, and only lightly `post-training`.

---

## 4. Copy table

Paths are relative to `client/src/`. Suggested wording follows the owner's voice rules (full sentences, no em dashes, no ellipses, flowing rather than chopped). Where the current text contains an em dash I have left it out of the quote and marked the gap as "(dash)".

### Prompt engineering (`sections/ai/prompt-engineering/`)

| ID | Location | Current | Suggested |
|---|---|---|---|
| P1 | `lib/courseData.ts:418` | "the difference between a useful tool and a unreliable one" | "the difference between a useful tool and an unreliable one" |
| P2 | `lib/courseData.ts:418`, `:409` | "Research by Wei et al. (2022) showed that Chain-of-Thought prompting improves accuracy by 10-40% on reasoning tasks." | "Research on chain-of-thought prompting (Wei et al., 2022, and, for the plain 'think step by step' version, Kojima et al., 2022) found large gains on reasoning benchmarks, although the size of the gain depends on the model and the task, and newer reasoning models already work step by step on their own." **check** |
| P3 | `lib/courseData.ts:240` | "Current context window sizes (as of early 2026): GPT-4o: 128K ... Llama 3: 128K" | "Context windows grow with almost every model release, so check your provider's current documentation; when this module was last checked (date to add), common windows ran from about 128,000 tokens to well over a million." |
| P4 | `lib/courseData.ts:240` | "Recency bias is real. In very long contexts, models tend to pay more attention to content at the beginning and end of the prompt." | "Position matters too: in very long contexts, models attend most to the beginning and the end and least to the middle (researchers call this being 'lost in the middle'), so put the most important instructions at the start and the task itself at the end." |
| P5 | `lib/courseData.ts:418` | "from L2 (AI Assisted) to L3 (AI Accelerated)" | "from L2 (AI Assisted) to L3 (AI Proficient)", to match the ladder at `:1028` |
| P6 | `lib/courseData.ts:265` | "4. Self-Criticism (SC) ... 5. Ensembling (ENS)" while the Tenets page shows Ensembling as Tenet 4 | "In the order you will meet them in the modules (which differs slightly from the numbering on the Tenets page):" then the same list without numbers |
| P7 | `lib/courseData.ts:722` | "the 4-prompt deal strategy chain from the capstone above" | "the five-prompt deal strategy chain from the capstone above" |
| P8 | `lib/courseData.ts:657` | "Apply all 5 Core Tenets to real-world scenarios: pitch creation, objection handling, account research, competitive analysis, and crisis response." | "Apply all five techniques to five worked scenarios (an enterprise deal, a crisis response, a market expansion, a fundraising pitch and a technical blog post), each shown as the actual chain of prompts rather than a summary of it." Topics at `:661` should match. |
| P9 | `lib/courseData.ts:92` and every "Chain-of-Thought" mention | Tenet named "Thought Generation", short name "CoT", taught as "Chain-of-Thought" | Use "Chain-of-Thought" everywhere, and say once on the Tenets page: "The Prompt Report calls this family of techniques Thought Generation." (backlog #16) |
| P10 | `lib/courseData.ts:265`, `pages/Home.tsx:110`, `PromptEngineeringLayout.tsx:21` | "5 techniques (dash) the Core Tenets", "5 Core Tenets of Prompting", nav "5 Core Tenets" | [G] "The five core techniques", with nav "Techniques", because these are techniques, and "tenets" is used for principles in the other two courses (backlog #15). Owner to decide. |
| P11 | `pages/Home.tsx:46-48` | "A structured learning journey through the 5 Core Tenets of effective prompting. Progress from AI novice to AI-native practitioner with hands-on exercises and real-world applications." | "Eight modules that start with how a language model actually reads your words and then work through the five techniques that make prompts reliable, with exercises and fully worked chains of prompts you can adapt to your own work." |
| P12 | `pages/ExercisesPage.tsx:59-60` | "Start with beginner drills and work up to advanced capstone projects that combine all five tenets." | "Fifteen exercises, from beginner drills to advanced challenges, each built around one technique; the capstones that combine all five are in Module 8." |
| P13 | `pages/ResourcesPage.tsx:213` | "The Prompting Mastery training program is built on the taxonomy" | "This course is built on the taxonomy" (the course is called Prompt Engineering everywhere else) |
| P14 | `lib/courseData.ts:218` and each module's `duration` | "10 min", "12 min", "15 min" | [G] "About 25 minutes, longer with the exercises", adjusted per module after a timed read (backlog #17) |
| P15 | `lib/courseData.ts:1012`, `:1063` | L2 mastery "In-Context Learning + Thought Generation"; L5 "All 5 Tenets + Ensembling" | L2 "In-Context Learning and clear structure"; L5 "All five techniques, combined to fit the task" |
| P16 | `lib/courseData.ts:547`, `:586` | "Research shows that v2 outputs from this cycle are typically 20-40% stronger"; "The first GCR cycle captures 60-80% of the possible improvement." | "In practice the first revision captures most of the gain and each later round adds less, so keep extra rounds for work where the stakes justify them." (no unsourced numbers) |
| P17 | `lib/courseData.ts:356` | "This isn't metaphorical. LLMs learned from text written by people in specific roles" | "A role works less like a switch and more like a strong hint about vocabulary, standards and audience, which is why the detail you give the role (and who it is speaking to) matters more than its title." **check** |
| P18 | `lib/courseData.ts:639` | "Meta-prompting is the most advanced technique in prompt engineering." | "Meta-prompting, where you write a prompt whose job is to write other prompts, is how you scale from a handful of use cases to hundreds." |
| P19 | `lib/courseData.ts:418` | "By default, LLMs don't reason (dash) they predict the most likely next token." | "Without a nudge, many models answer straight away rather than working through the problem, although reasoning models now think before they answer, so this module matters most when you are using a fast, non-reasoning model." **check** |
| P20 | `lib/courseData.ts:245` | "surprisingly weak at tasks like 'how many r's in strawberry'" | **check** whether this still holds; if not, "weak at exact counting and character-level tasks, which they see as tokens rather than letters" |

### Context engineering (`sections/ai/context-engineering/`)

| ID | Location | Current | Suggested |
|---|---|---|---|
| C1 | `pages/Sources.tsx:43` | "28 canonical sources underpinning this course" | "Thirty sources underpin this course: framework articles, research papers and technical references, each with a note on what it contributes." (or compute the number from the data) |
| C2 | `pages/Tenets.tsx:29` and `:199-209` | Top: "So What?", "Monday Morning", "Universal". Bottom: "So What?", "Universal", "Cross-Validation". | Use one set in both places; [G] the bottom set, since "Monday Morning" is folded into "So What?" already. |
| C3 | `pages/Tenets.tsx:195` | "zero-base analysis of 7 canonical framework articles and 20+ research papers" | "a review of eight framework articles and more than twenty research papers" |
| C4 | `pages/Approaches.tsx:64` | Rules / Markdown FS: "Medium-High" | "Medium", to match its card (`lib/data.ts:148`) |
| C5 | `pages/MentalModel.tsx:101` | Dynamic layer "Lifecycle: Turn-level" | "Lifecycle: per session, managed every turn", to match `lib/data.ts:506` |
| C6 | `lib/data.ts:571` | Skill cost: "Free (just tokens in existing call)" | "No extra call, but its tokens use the same window and are billed like any other input" |
| C7 | `pages/Approaches.tsx:194` | Tenet titles cut at 40 characters and ended with three dots | Show the full title and let it wrap, or use the short tenet names. (Small layout effect.) |
| C8 | `lib/data.ts:450` | Tenet 8 (position) quotes "Stochastic Graduate Descent", which is about rebuilding a framework, not about position | Replace with a verified quote about position (for example from Liu et al. 2023 or Manus's todo recitation section). Owner or researcher to pick; I have not verified a replacement. |
| C9 | `lib/data.ts:473` | Tenet 9 (file system) quotes "If model progress is the rising tide, we want Manus to be the boat" | Replace with Manus's own line about treating the file system as context. Needs verifying. |
| C10 | `pages/Home.tsx:44-46` | "The art and science of curating what the model sees on a single turn. Prompting is one message. Harness engineering is many turns. Context engineering is the craft in between." | "Context engineering is the craft of choosing, ordering and budgeting everything a model sees on a single turn, and it sits between prompting (one message) and harness engineering (many turns, run as a system)." |
| C11 | `pages/Home.tsx:116-117` | "Cross-validated operating principles grounding the discipline in measurable reality (dash) each with naive vs. engineered comparisons." | "Twelve working principles, each backed by at least two independent sources and each shown as a naive version beside an engineered one." |
| C12 | `pages/Home.tsx:263`, `pages/Checklist.tsx:39`, `:42`, `ContextEngineeringLayout.tsx:28` | "Pre-Flight Checklist", "Pre-Flight Check", "Practitioner's Checklist", nav "Checklist" | One name everywhere: "Practitioner's checklist" (nav "Checklist") |
| C13 | `lib/data.ts:62` | "HumanLayer's research shows Claude's 'smart zone' is approximately 75K tokens" | "One practitioner team (HumanLayer, 2025) reported that quality dropped noticeably past roughly 75,000 tokens on the Claude models they used, which makes a useful rule of thumb rather than a law, and newer models may behave differently." **check** |
| C14 | `lib/data.ts:70` | "Anthropic charges 0.30 USD/MTok for cache hits vs 3.00 USD/MTok for cache misses" | "On Anthropic's pricing when this was written, reading from the cache cost about a tenth of normal input (for one mid-sized model, 0.30 against 3.00 US dollars per million tokens), so check the current price list before relying on the figure." **check** |
| C15 | `pages/Visualizer.tsx:169-173` | Claude 3.5 Sonnet, GPT-4o, Gemini 1.5 Pro, Claude 3 Haiku, GPT-4 Turbo | [G] Offer window sizes ("128K", "200K", "1M") instead of model names, so the tool does not date. **check** |
| C16 | `pages/CaseStudies.tsx:154-155` | "each handling millions of requests ... validated at scale" | "How three well-known products describe their own context engineering in public, each a deliberate architectural bet with its own costs and trade-offs." |
| C17 | `pages/CaseStudies.tsx:182` | Cursor, multi-agent stance: "N/A (IDE, not agent)" | "Background agents, each with a fresh context", which matches the Cursor overview at `:77` and `:86` |
| C18 | `pages/CaseStudies.tsx:353` | "The Multi-Agent Debate Is Resolved" | "A way through the multi-agent debate" |
| C19 | `lib/data.ts:326`, `:533` | "this costs $80K/month in unnecessary compute"; "tool selection errors 15% of the time" | Open each failure story with "An illustrative example:" so invented figures are not read as measurements. |
| C20 | `pages/Visualizer.tsx:107` | "You have significant headroom. Consider adding more context for better grounding." | "You have plenty of headroom, so add more only if the model is missing something it needs for this turn." |
| C21 | `pages/Visualizer.tsx:226-228` | Label "Cost/Turn" over a number captioned "per 1K turns" | Label "Cost per 1,000 turns" |
| C22 | `pages/Home.tsx:36-38` | "Context Engineering Mastery" | "Context Engineering", to match the nav, the site config and the other course titles |
| C23 | `pages/MentalModel.tsx:173` | "Approaches are like choosing between a car, train, or airplane ... But a car cares more about friction (retrieval quality) while an airplane cares more about fuel efficiency (token economics)." | "Think of the approaches as choosing a car, a train or a plane, and the tenets as the physics all three must obey: every vehicle has to deal with friction and fuel, but a car worries most about the road surface (retrieval quality) while a plane worries most about fuel (token cost)." |
| C24 | `lib/data.ts:600` | URL `.../openhands-context-condensensation-for-more-efficient-ai-agents` | **check** the link; the spelling looks like a typo, though it may be the real slug |

### Harness engineering (`sections/ai/harness-engineering/`)

| ID | Location | Current | Suggested |
|---|---|---|---|
| H1 | `content/modules.ts:268, 480, 694, 928, 1100, 1350, 1569, 1776, 1992` (nine instances) | "Story: I once watched a senior engineer spend three days A/B-testing prompts ..." and eight more in the same voice | Reframe each one as a pattern, not a memory. Example for `:268`: "A common pattern: an engineer spends days A/B-testing prompts to fix a 'creativity bug', when the real fault is a tool that returns garbled text on some days, because the harness is invisible to them and the model is the only suspect they can see." Keep any that are the owner's real experiences, but only if the owner says so. |
| H2 | `content/modules.ts:1992` | "They noticed two weeks later their eval had a single 'safe default'ed up by accident, masking the regression." | (as a pattern, per H1) "Two weeks later the team found that one eval case had quietly fallen back to a safe default, which hid the regression, and a no-skill baseline would have caught it on the first day." |
| H3 | `content/tenets.ts:385`, `:396`, `:408` against `content/modules.ts:136`, `:775` | "Only refund up to $50." and `if amount > 50`, while RefundCo's limit is $500 | Use $500 in Tenet 7 so the running case study stays consistent. |
| H4 | `content/tenets.ts:373` against `:279-283` | Trigger phrase "Allow-list tools, never blocklist." while Tenet 5's engineered example is a blocklist | Keep the quote, and add one line under Tenet 5's example: "A blocklist like this is a quick ratchet after an incident, while the lasting fix is an allow-list (see Tenet 7)." |
| H5 | `pages/Resources.tsx:74` | "organized as a field map across seven clusters" | "across eight clusters" (there are eight in `content/sources.ts`) |
| H6 | `pages/Home.tsx:58-62` | Secondary hero button "Open the Simulator" (the page says "Coming Soon") | "Browse the nine modules", or keep the Simulator out of the hero until it exists. (Layout: button change.) |
| H7 | `content/modules.ts:115`, `:760`, `:1167`, `:1417` | Diagrams at `/manus-storage/loop_...png`, `hooks_...png`, `phase_...png`, `three_agent_...png` | Supply the images or remove the four diagram blocks. [G] They render broken today; not checked in a browser. (Layout.) |
| H8 | `pages/Home.tsx:47-49` | "The model is the CPU. The harness is the operating system. Stop debugging the model and start engineering the system around it. Seven tenets, nine modules (dash) synthesized from the canonical sources of the field." | "If the model is the processor, the harness is the operating system around it, and this course (seven tenets, nine modules and one running case study about a refunds agent) shows you how to engineer that system instead of debugging the model." |
| H9 | `content/modules.ts:1900`, `:1936`, `:1943` | `'gen_ai.request.model': 'claude-3-7-sonnet'`; `cat PROMPT.md \| claude-code` | **check** the current model id and the CLI's command name before readers copy them. |
| H10 | `content/modules.ts:1936` | "(named after Ralph Wiggum, after a famous line about being smart enough to know what he doesn't know)" | **check** the origin; if unsure, "(named after the Simpsons character Ralph Wiggum)" |
| H11 | `content/modules.ts:874` | "the model will obey 70-90% of the time. The other 10-30% becomes incidents." | "the model will usually obey, and the times it does not become incidents." |
| H12 | `content/modules.ts:1844` | "If that's true (dash) and it is (dash) then your harness is the thing that's competing" | "The evidence for this (the two sources at the end of this module) is strong enough that your harness, not your model, is the thing that is really competing" |
| H13 | `content/modules.ts:582` | "Anthropic's harness ships dozens of skills; only a handful are ever loaded in a given session." | **check**; if unverified, "A harness can ship many skills while loading only the few a session needs." |
| H14 | `pages/Modules.tsx:14` | Eyebrow "9 MODULES · L0 → L5" with no reachable page that explains the levels | Route the existing Proficiency page and link the eyebrow to it, or drop the level badges. (Layout.) |
| H15 | `content/tenets.ts:190` | "a structured progress file (JSON, never markdown (dash) markdown gets accidentally rewritten)" | "a structured progress file (JSON rather than markdown, because models tend to rewrite markdown freely)" **check** the source wording |
| H16 | `pages/Exercises.tsx:29-30` | "Interactive Exercises" ... "a concrete five-step path" | [G] If the exercises are read rather than run, "Exercises". Check the step count shown on the page against "five-step". |
| H17 | `content/modules.ts:1907` | "OSWorld ... where state-of-the-art is still well below human" | **check**; this kind of claim dates within months, so add "when this was written". |

### Cross-course and landing (`sections/ai/`, `lib/siteConfig.ts`)

| ID | Location | Current | Suggested |
|---|---|---|---|
| X1 | All three layouts, for example `prompt-engineering/PromptEngineeringLayout.tsx:129-135` | Breadcrumb "Home › AI Education › ..." where "AI Education" links to `/ai`, which redirects to course 1 | "Atlas › Courses › Context Engineering › Tenets", with "Courses" opening a chooser (priority 1). (Layout.) |
| X2 | `AiLanding.tsx:26`, `:32` | Title "AI Education"; "Structured learning paths for mastering AI tools and techniques (dash) from prompting to context engineering and beyond." | Title "Courses"; "Three courses that build on each other, from writing one good prompt, through choosing what a model sees on each turn, to engineering the system an agent runs inside." |
| X3 | `lib/siteConfig.ts:25` | "Master the craft of AI prompting through the 5 Core Tenets" | "Write prompts that work, using five core techniques" (wording depends on P10) |
| X4 | `lib/siteConfig.ts:32` | "The art of curating what the model sees (dash) tokens, retrieval, and memory" | "The craft of curating what a model sees on each turn: tokens, retrieval and memory" |
| X5 | `lib/siteConfig.ts:39` | "Engineer the system around the model (dash) loops, tools, hooks, and state" | "Engineering the system around the model: its loop, tools, hooks and state" |
| X6 | 35 files under `sections/ai/` | 346 em dashes in course copy | Not a rewrite: a question for the owner (Q2). The courses are imported material written in a different voice from the owner's own pages. |
| X7 | `prompt-engineering/lib/courseData.ts:976-1079` against `harness-engineering/content/proficiency.ts` | Two L0 to L5 ladders: "AI Unaware ... AI Native" and "Awareness ... Systems Thinker" | [G] Keep both but give each a scope in its heading, for example "Prompting levels" and "Harness levels", so a visitor does not think an L3 in one is an L3 in the other. |
| X8 | `prompt-engineering/lib/courseData.ts` Module 6 (`:545-588`) | Self-critique by the same model, with no mention of independent checks | Add one sentence at the end of "Knowing When to Stop": "Self-critique improves a draft, but when you need a verdict you can trust, have a different agent or a person do the checking, which Course 3 covers in its tenet on separating generation from evaluation." |

### About (`pages/AboutMe.tsx`), clarity and flow only

| ID | Location | Current | Suggested |
|---|---|---|---|
| A1 | `:33` and `:245` | Hero: "Who I am, the road I took, what I keep coming back to." Section 03: "What I keep returning to" | "Who I am, the road I took, and what I keep coming back to." and title section 03 "What I keep coming back to", so the promise and the heading match. |
| A2 | `:83-86` | "I love life, in its beauty and its majesty, that we are so small, a speckle in the continuum of time" | "I love life in its beauty and its majesty: that we are so small, a speck in the continuum of time" (the colon makes "that we are so small" read as what is loved; "speck" is the usual word, "speckle" being a pattern of spots) |
| A3 | `:93-97` | "I'm presently curious about second brains, brain protocols, team and org brain formation, experimenting with what makes a good digital brain and drawing lots of reference from a good first one" | "I'm presently curious about second brains, brain protocols and how team and organisation brains form, and I'm experimenting with what makes a good digital brain, drawing a lot from a good first one" (fixes the dangling "experimenting") |
| A4 | `:115-120` | "On the side, I'm building toward an Agentic Economy that's finding its footing. AI agents that don't just browse, but act, monitor, transact, loop, judge, self-heal, climb the hill." | "On the side, I'm building toward an agentic economy that is still finding its footing: AI agents that don't just browse but act, monitor, transact, loop, judge, self-heal and climb the hill." (joins the fragment; the highlighted span stays as it is) |
| A5 | `:212-216` | "After that, I followed the curiosity. Tried software engineering. Then product management in blockchain finance. Then payments. Now social adtech. Not a straight line by any stretch" | "After that I followed the curiosity, into software engineering, then product management in blockchain finance, then payments and now social adtech, which is not a straight line by any stretch" (same facts, one flowing sentence) |
| A6 | `:223-226` | "A series of open doors. Kind people and friends who said 'you should try this.' A hunger to see how different worlds actually run, where smart and intelligent people gather, where the beauty in things quietly lives." | "What carried me was a series of open doors, kind people and friends who said 'you should try this', and a hunger to see how different worlds actually run, where thoughtful people gather and where the beauty in things quietly lives." ("smart and intelligent" says the same thing twice) |
| A7 | `:265-267` | "This is the part that's harder to put on a CV. It's also the thing that quietly connects everything above. The wonder underneath the careers." | "This is the part that's harder to put on a CV, and also the thing that quietly connects everything above: the wonder underneath the careers." |
| A8 | `:299-302` | "The work is to follow the breadcrumbs gently. What pulls at you. What keeps coming back. Refine over years, not weekends." | "The work is to follow the breadcrumbs gently, noticing what pulls at you and what keeps coming back, and to refine it over years rather than weekends." |

Not changed on purpose: the day-job line, the named references (2 Corinthians, Shreyas Doshi, Karpathy) and the closing LinkedIn invitation. They are already on the page, and the brief was not to add or reshape facts.

---

## 5. Questions only the owner can answer

1. **Audience.** Course 1 reads as written for client-facing business people, and courses 2 and 3 for engineers. Is that the intent, and should the landing page say so?
2. **Voice.** Should the course copy follow your personal voice rules (346 em dashes today), or keep a separate "course voice"? This decides whether a full copy pass is small or large.
3. **The nine "Story:" tips** in the Harness course. Are any of them yours? If none are, may they be reframed as patterns (H1)?
4. **Names.** Should course 1 say "Techniques" rather than "Tenets"? Should the courses be "Prompt Engineering", "Context Engineering" and "Harness Engineering", dropping "Prompting Mastery", "Mastery" and "for AI Agents"?
5. **Atlas links.** Do you want module pages to link to Atlas parts (section 3), and the Atlas parts to link back? Linking back is a change to `map.ts`, which comes from your notes (D-030). Should the map gain a Hooks part?
6. **Front door.** Should "Courses" in the Atlas open a chooser page, or go straight to course 1 as it does now? Should the breadcrumb's first step read "Atlas" or "Home"?
7. **Dates.** When was each course written and when were its facts last checked? I need your dates to write "last checked" lines. The sandbox and the map snapshots are not evidence of course dates.
8. **Keep or cut.** The Simulator placeholder, the Cursor case study (which rests on a third-party Medium post), and the two unrouted proficiency pages.
9. **Examples.** Course 1's examples are almost all B2B SaaS sales and marketing. Keep that, or widen them?
10. **About.** Keep "Honestly? Somehow haha." (`:203`) as it is? Use British "synthesised" (`:273`) or American "synthesized", which the courses use?

---

## Sources

- `AGENTS.md`, `CLAUDE.md`, `project-context/0-review.md` (gate), `docs/todo.md` (content polish #15 to #18), `docs/decision_log.md` (D-021, D-028, D-030).
- Prompt engineering: `lib/courseData.ts`, `PromptEngineeringLayout.tsx`, `routes.tsx`, `pages/Home.tsx`, `TenetsPage.tsx`, `ModulesListPage.tsx`, `ModulePage.tsx`, `ExercisesPage.tsx`, `ResourcesPage.tsx`, `FrameworkPage.tsx`.
- Context engineering: `lib/data.ts`, `ContextEngineeringLayout.tsx`, `routes.tsx`, and all ten pages.
- Harness engineering: `content/modules.ts` (lines 1 to 1009 and 1820 to 2053 read in full; the rest read by headings, summaries and story lines), `content/tenets.ts`, `content/mentalModel.ts`, `content/proficiency.ts`, the first 80 lines of `content/sources.ts`, headings of `content/exercises.ts`, `HarnessEngineeringLayout.tsx`, `routes.tsx`, `pages/Home.tsx`, `MentalModel.tsx`, `SimulatorPlaceholder.tsx`, and page headers of the rest.
- `sections/ai/AiLanding.tsx`, `sections/ai/routes.tsx`, `lib/siteConfig.ts`, `App.tsx` (routes), `atlas/AtlasShell.tsx` (nav), `atlas/volumes/ai/map.ts`, `pages/AboutMe.tsx`.

## Assumptions

- Line numbers are from the files as of commit `b0acc3d` on branch `claude/project-thread-c5d0es`.
- I read the source, not the rendered pages. CLAUDE.md asks for rendered pages to be read, and I could not do that within this role's single-file scope, so the broken-image and exercise-format points are guesses until someone opens them in a browser.
- Harness modules 5 to 8 (lines 1010 to 1819) were reviewed through their titles, summaries, headings and coach-tip stories only. A full read may find more copy issues.
- "Who it is for" lines are my reading of the examples and tone, not something the courses state.
- "Check" items are flagged because they name models, prices, URLs or tools that change often. I did not look up current values.
