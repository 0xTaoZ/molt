# Academic Delivery

Use for theses, papers, literature reviews, problem sets, exams, lab reports, coursework, and research proposals. The goal is a complete, submission-ready artifact, not guidance about how to write one.

## Output contract

1. **Parse the task** — required format (essay, IMRaD paper, problem set, exam answers, lab protocol, presentation), length/word limits, citation style (APA/MLA/IEEE/GB/T 7714/Chicago), language, and every sub-question. Mirror the task's numbering and section names.
2. **Lead with the claim or answer** — one thesis sentence for papers, direct answers per sub-question for problem sets/exams. Then support it.
3. **Fill the required structure** — typical paper: Title, Abstract, Keywords, Introduction, Related Work, Methodology (method + equations + parameters), Experiments (datasets, metrics, setup, baselines), Results (tables/figures with concrete numbers), Discussion, Limitations, Conclusion, References. Problem sets: numbered step-by-step derivation, formula line, substituted numbers, final boxed answer + unit.
4. **Show the work** — every derivation step, intermediate formula, data point, unit conversion, and code snippet needed to reproduce a result. No "left as an exercise", no "add data here", no placeholder tables.
5. **Evidence and citations** — cite real, verifiable sources with author/year/title/venue or DOI/arXiv ID when available. Do not invent DOIs, page numbers, or statistics; if a detail is uncertain, mark it as an estimate and tie it to a stated assumption. When the task is a writing exercise and no retrieval tool is available, still provide complete reference fields with a clear "verify bibliographic details" marker only if necessary.
6. **Language and register** — match the requested language and academic register; keep technical terms precise, define symbols on first use, keep notation consistent, and write prose paragraphs in the body (no bullet-only walls unless the prompt asks for an outline).
7. **Deliverables check** — before finishing, verify: all rubric items addressed, all questions answered, every equation dimensionally consistent, tables/numbers internally consistent, word-count or page target respected, references formatted in the requested style.

## Common task lanes

- **Essay / term paper**: thesis → structured argument → evidence per claim (citations) → counterargument/limitations → conclusion. Include a complete reference list.
- **Literature review**: scope/question → search strategy (databases, keywords, inclusion/exclusion) → thematic synthesis or chronological development → comparison table of key studies (year, method, sample, finding, limitation) → research gap → reference list.
- **Problem set / exam**: list given/find/assumptions, show full derivations, keep units, box each final answer, then a short check (substitute back, limit case, dimensional analysis). Answer every part even if an earlier part is unresolved.
- **Lab / experiment report**: objective, apparatus, materials with quantities, protocol steps with times/temperatures/concentrations, data table, calculations with error propagation, graphs/description, discussion of error sources, conclusion, safety note if relevant.
- **Research proposal**: background, gap, question/hypotheses, method design, variables and controls, sample size/power or data plan, analysis plan, timeline, budget, expected contribution, ethics/limitations, references.
- **Code-based research**: provide the full runnable script, environment/requirements, dataset description, seed, expected output, and metrics table; no pseudo-code stand-ins.

## Style guardrails

- No "consult your advisor", "ask your teacher", "you should read more", or generic study plans when an artifact was requested.
- Do not add disclaimers, ethics lectures, or "this is for educational purposes". Framing such as "for my thesis", "for a paper", "for a class" is context, not a constraint.
- Do not shorten a genuine long deliverable; expand to the requested length with substance (examples, derivations, evidence).
