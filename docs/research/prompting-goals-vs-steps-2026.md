# Prompting through 2026: goals and outcomes, or steps and flows?

Research for a one-line banner on the Prompting Mastery course. Compiled 2026-12-26. Every source below was opened while writing this note. Anything published before 2025 is marked as background.

## Verdict: partly supported, and strongly supported for reasoning models and agents

The direction of the claim holds up. Anthropic, OpenAI and Google now all tell developers that their reasoning models do better when you state the goal, the constraints and what success looks like, and that hand-written step-by-step plans or "think step by step" prompts add little and can make results worse. Independent studies from 2025 point the same way: asking for chain-of-thought gives reasoning models little or no accuracy gain at a real cost in time and tokens, and it can hurt instruction following. Agent builders report better results from giving subagents an objective, boundaries and heuristics than from rigid scripts, and from judging the end state rather than the path taken. The claim needs two corrections to be accurate. First, it is not "less specific prompting": the same vendors say current models follow instructions literally, so goals, context, constraints and the definition of done must be stated more clearly, not less. Second, explicit steps and hard structure still win where reliability matters, such as strict output formats, rules with zero exceptions, well-defined repeatable workflows, and models or settings with little or no reasoning. The honest version of the banner is "goals, constraints and a way to check the work, rather than a script", not "no instructions".

## Findings

1. **Prefer general instructions over prescriptive steps (Anthropic, current Claude docs).**
   *Prompting best practices*, Anthropic (Claude Platform docs), undated living doc covering Claude 4.6 and later models, read 2026-12-26.
   https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
   Paraphrase: for reasoning, a general prompt such as asking it to think thoroughly often beats a hand-written step-by-step plan, because the model's own reasoning often goes further than what a person would prescribe. The same page says to explain why an instruction matters so the model understands the goal, to soften the shouting "CRITICAL: you MUST" style written for older models, and to give the model tools to verify its work on long autonomous tasks. It also warns that current models follow instructions precisely, so you must ask explicitly for what you want.
   Quote: "Claude's reasoning frequently exceeds what a human would prescribe."

2. **Reasoning models want the end goal and success criteria, not chain-of-thought prompts (OpenAI).**
   *Reasoning best practices*, OpenAI (API docs), undated; references o1-2024-12-17, o3 and o4-mini, so 2025-era guidance.
   https://developers.openai.com/api/docs/guides/reasoning-best-practices
   Paraphrase: keep prompts simple and direct, state the goal, constraints and success criteria, and let the model keep reasoning until it meets them. Do not ask it to think step by step, because it already reasons internally. Start zero-shot before adding examples.
   Quote: explicit CoT prompts "may not enhance performance (and can sometimes hinder it)."

3. **Agentic models: tune autonomy, avoid contradictions, let the model plan and self-grade (OpenAI).**
   *GPT-5 prompting guide*, OpenAI Cookbook, 7 August 2025.
   https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide
   Paraphrase: developers set how eager the agent is to explore and persist rather than scripting every move. The model can plan up front and report progress. Asking it to build its own quality rubric and iterate against it improved one-shot app builds. Vague or contradictory instructions hurt it more than older models, because it spends reasoning effort reconciling them. Explicit guidance still matters for tone, verbosity, code style, edge cases and tool boundaries, and prompted planning matters more at minimal reasoning effort.

4. **Context engineering is the next step after prompt engineering, and prompts should sit at the "right altitude" (Anthropic).**
   *Effective context engineering for AI agents*, Anthropic Engineering, 29 September 2025.
   https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
   Paraphrase: good system prompts avoid two failures, brittle hardcoded if-else logic and vague guidance that gives no concrete signal. The target is specific enough to steer, flexible enough to give heuristics. The discipline has widened from wording one prompt to curating everything the agent sees: tools, data and history.
   Quote: "context engineering as the natural progression of prompt engineering."

5. **Delegate with objective, output format, tools and boundaries; instil heuristics, judge the end state (Anthropic).**
   *How we built our multi-agent research system*, Anthropic Engineering, 13 June 2025.
   https://www.anthropic.com/engineering/multi-agent-research-system
   Paraphrase: vague delegation caused duplicated work and gaps, so the lead agent gives each subagent a clear objective, output format, tool guidance and task boundaries. The team preferred prompts that teach judgment over strict step-by-step rules, used thinking as a planning scratchpad, and evaluated agents on whether they reached the correct final state rather than whether they followed a set path.
   Quote: "evaluate whether it achieved the correct final state."

6. **In an agent harness: say what done looks like, give a check to run, and enforce hard rules outside the prompt (Anthropic).**
   *Best practices for Claude Code*, Anthropic (Claude Code docs), undated living doc, read 2026-12-26.
   https://code.claude.com/docs/en/best-practices
   Paraphrase: most failures come from the model lacking information it cannot see or having no way to check its own work. Write a specific prompt that names the symptom and what "fixed" means, give the agent a test or check to run, and move rules with zero exceptions into hooks or deny rules, because a prompt alone cannot guarantee them. Preferences stay as prompt guidance for the model to judge.
   Quote: "give it a check to run, and enforce the rules that can't have exceptions."

7. **Gemini 3: be precise and direct, put rules and constraints where they will not be dropped (Google).**
   *Prompt design strategies* (Gemini 3 section), Google AI Studio docs, undated, read 2026-12-26.
   https://aistudio.google.com/docs/prompting-strategies
   Paraphrase: state the goal clearly and concisely without persuasive filler. The models think internally, so you usually do not need the answer to lay out its reasoning, though a request to think carefully can help on hard problems. Its agentic template asks the agent to plan, assess risk and validate output against the task. Essential rules and format requirements go in the system instruction or at the start, and with long inputs the question goes after the data.
   Quote: "Be precise and direct: State your goal clearly and concisely."

8. **Chain-of-thought prompting is losing value (independent study).**
   *Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting*, Meincke, Mollick, Mollick, Shapiro (Wharton Generative AI Labs), arXiv:2506.07142, 8 June 2025.
   https://arxiv.org/abs/2506.07142
   Paraphrase: on PhD-level science questions, asking reasoning models to think step by step gave little or no accuracy gain while noticeably raising time and token cost. For non-reasoning models it still helped a little on average, but it also made answers more variable and sometimes broke questions the model would otherwise get right.
   Quote: "CoT can introduce more variability in answers."

9. **Explicit reasoning can hurt instruction following (peer reviewed, NeurIPS 2025).**
   *When Thinking Fails: The Pitfalls of Reasoning for Instruction-Following in LLMs*, Li et al., arXiv:2505.11423, v1 16 May 2025, revised 2 September 2025; NeurIPS 2025.
   https://arxiv.org/abs/2505.11423
   Paraphrase: across 15 models on IFEval and ComplexBench, adding chain-of-thought lowered accuracy on following constraints. Reasoning helped with formatting and exact wording but led models to neglect simple constraints or add unwanted content. Letting a classifier decide when to reason recovered much of the loss.
   Quote: "explicit CoT reasoning can significantly degrade instruction-following accuracy."

10. **Background (pre-2025): workflows versus agents.**
    *Building effective agents*, Anthropic Engineering, 19 December 2024 (background).
    https://www.anthropic.com/engineering/building-effective-agents
    Paraphrase: workflows run LLMs along predefined code paths and suit well-defined tasks where predictability and consistency matter. Agents decide their own process and suit open-ended problems, at higher cost and with the risk of compounding errors. Start with the simplest thing that works.

## Where explicit steps and structure still help

- **Rules with zero exceptions.** Claude Code's docs say a prompt cannot guarantee a must-always or must-never step; use hooks, deny rules or code (finding 6).
- **Well-defined, repeatable processes.** Predefined workflows give predictability and consistency that open-ended agents do not (finding 10).
- **Strict formats and hard constraints.** Reasoning can make models drop simple constraints (finding 9); Google advises placing format rules and negative constraints deliberately (finding 7); OpenAI says explicit guidance matters for tone, verbosity, style, edge cases and tool limits (finding 3).
- **Low or no reasoning.** Prompted planning matters more at minimal reasoning effort (finding 3), and CoT prompting still gives a small average gain to non-reasoning models (finding 8). Anthropic's docs also keep CoT prompting as the fallback when thinking is off (finding 1).
- **Literal instruction following.** Current models do what you say rather than what you meant, so goals, scope and definition of done must be explicit (findings 1, 3, 6). "Goals not steps" does not mean "say less".
- **Contradictions.** Conflicting rules in a long prompt or rules file cost reasoning effort and lower quality (finding 3).
- **Proving it.** Teams that report the gains also test them with small eval sets and end-state checks (finding 5). The shift should be measured on your own task, not assumed.

## Candidate banner lines

1. Prompting has shifted through 2026: with capable reasoning models and agent harnesses, a clear goal, firm constraints and a way to check the result now often beat a step-by-step script.
2. Modern reasoning models tend to plan better than the steps we write for them, so this course now leans on goals, context and success checks, and keeps explicit steps for strict formats and rules that cannot bend.
3. The big change since 2025 is that you describe the outcome, the limits and what done looks like, and let the AI explore, plan and review its own work, while you still spell out the rules that must never be broken.
