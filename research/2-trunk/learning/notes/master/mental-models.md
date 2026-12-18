# Mental Models (Learning — Master tier)

Scope: building a toolkit of thinking frameworks; decision tools (base rates, premortems, reference-class forecasting, outside view); how experts organize knowledge; mental model theory. Adults.

**Framing caveat:** The "mental models toolkit" (Munger / Farnam Street: a latticework of big ideas from many disciplines) is a popular idea, **not a research field**. No study tests "learn ~100 models from many disciplines → better decisions." The closest real literatures are:
- (a) **Mental model theory of reasoning** (Johnson-Laird): how people reason by imagining possibilities.
- (b) **Mental models of dynamic systems / managerial cognition** (Doyle & Ford; Gary & Wood): how accurate a person's causal map is, and whether accuracy predicts performance.
- (c) **Expert knowledge organization** (Ericsson & Kintsch).
- (d) **Specific decision tools** from judgment and decision-making research: base rates, natural frequencies, outside view / reference class, prospective hindsight / premortem, forecasting.

Evidence is strongest for (d)-type single tools tested on their own. It is weakest for "a toolkit" as a whole.

Adjacent topics covered by other researchers, cited only briefly here: debiasing training (Morewedge), the Good Judgment Project (Mellers 2015 appears as paper 12 only), and first principles / analogical transfer.

Tag legend:
- [Full text]: I read the paper's PDF.
- [Abstract]: I read the official abstract only.
- [Abstract + secondary]: abstract plus a secondary description.
- [Secondary]: no primary text was accessible.

---

## Q1. What is a "mental model" scientifically, and does model accuracy matter for performance?

### Takeaway
Psychology uses "mental model" in at least two senses. One is a simulation of possibilities used in reasoning (Johnson-Laird). The other is an internal causal map of a system (system dynamics / management). The term is vague enough that Doyle & Ford argued it should be unbundled. The best direct evidence that "better mental models → better performance" is a management-simulation study (Gary & Wood 2011). It found that accurate models of the *key principles* were enough; complete knowledge was not needed.

### Cited Findings

**Paper 1 — Johnson-Laird, P. N. (2010). Mental models and human reasoning. *PNAS*, 107(43), 18243–18250. https://doi.org/10.1073/pnas.1012933107 (PMC2972923) [Abstract]**
- Study type: theoretical review / synthesis (an Inaugural Article, not an empirical study). Sample size: N/A.
- Core claim: reasoning is not formal logic. "We construct mental models of each distinct possibility and derive a conclusion from them"; reasoning is "a simulation of the world fleshed out with our knowledge" — [PNAS abstract via Crossref](https://doi.org/10.1073/pnas.1012933107)
- The theory predicts systematic errors, and the evidence corroborates this. The ability to use counterexamples to refute invalid inferences "provides a foundation for rationality" — [same](https://doi.org/10.1073/pnas.1012933107)
- Caveat: PMC full text was blocked by a reCAPTCHA, and E-utilities said the publisher does not allow XML download. I could not verify numeric error rates (for example, for "illusory inferences"). Do not quote figures from this paper without checking the PDF.

**Paper 2 — Doyle, J. K., & Ford, D. N. (1998). Mental models concepts for system dynamics research. *System Dynamics Review*, 14(1), 3–29. https://doi.org/10.1002/(SICI)1099-1727(199821)14:1<3::AID-SDR140>3.0.CO;2-K [Abstract]**
- Study type: conceptual literature review across system dynamics and cognitive science. Sample size: N/A.
- Findings: existing definitions were "overly brief, general, and vague," and authors "markedly disagree on the basic characteristics of mental models." The authors recommend "unbundling" the concept, using the term more narrowly, and propose a new definition of "mental models of dynamic systems" — [OpenAlex abstract](https://api.openalex.org/works/doi:10.1002/(sici)1099-1727(199821)14:1%3C3::aid-sdr140%3E3.0.co;2-k)
- A follow-up reply exists: Doyle & Ford (1999), "Mental models concepts revisited," *SDR* 15(4), 411–415 — [Crossref](https://doi.org/10.1002/(sici)1099-1727(199924)15:4<411::aid-sdr181>3.0.co;2-r)
- Caveat: I did not read the exact wording of their definition. Check the full text before quoting it. The paper is a definition, not evidence of efficacy.

**Paper 3 — Gary, M. S., & Wood, R. E. (2011). Mental models, decision rules, and performance heterogeneity. *Strategic Management Journal*, 32(6), 569–594. https://doi.org/10.1002/smj.899 [Abstract]** (online Nov 2010; SSRN working-paper version 2008: https://doi.org/10.2139/ssrn.1095665)
- Study type: observational / correlational analysis of participants in a management simulation (decision makers run a simulated firm). Mental model accuracy was measured, decision rules were estimated as information weights, and performance was tracked.
- Findings: there was "substantial variation in mental model accuracy," and "decision makers with more accurate mental models achieve higher performance levels." More accurate mental models lead to more effective decision rules. Distinct strategy patterns differed in model accuracy and explained performance variation — [SSRN abstract](https://doi.org/10.2139/ssrn.1095665)
- Key nuance: "decision makers do not need accurate knowledge of the entire business environment; accurate mental models of the key principles are sufficient to achieve superior performance" — [SMJ abstract](https://doi.org/10.1002/smj.899)
- Caveats: I did not locate the sample size or effect sizes in what I read; they are not in the abstract. The task is a lab simulation, and the design is correlational, so causation is "lead to" only in the authors' modeling sense.
- Note: the Gentner & Stevens (Eds.) (1983) *Mental Models* (Erlbaum) is a **book (edited volume)**. I did not locate or read it, so it is not counted among the 12. It is the classic source for the "mental models of physical/technical systems" tradition.

### Inferences
- For a site visitor, the useful scientific meaning of "mental model" is an accurate causal map of a domain's key principles. This is closer to Gary & Wood than to a list of catchy model names.
- Gary & Wood's "key principles are sufficient" finding loosely supports curating a few high-leverage models over collecting many. This is an extrapolation.

### Gaps
- No RCT or meta-analysis tests whether learning a multidisciplinary "latticework" improves real-world decisions.
- Johnson-Laird numeric findings and Gary & Wood's N and effect sizes are not verified.

---

## Q2. How do experts organize knowledge?

### Takeaway
Expertise involves domain-specific retrieval structures. These let experts keep large amounts of information accessible in long-term memory ("long-term working memory"), which extends the limits of short-term memory.

### Cited Findings

**Paper 4 — Ericsson, K. A., & Kintsch, W. (1995). Long-term working memory. *Psychological Review*, 102(2), 211–245. https://doi.org/10.1037/0033-295X.102.2.211 [Abstract]**
- Study type: theoretical paper plus narrative review of evidence. Sample size: N/A.
- Claim: traditional working-memory models "must be extended to include working memory based on storage in long-term memory." In skilled activities, "acquired memory skills allow these end products to be stored in long-term memory and kept directly accessible by means of retrieval cues in short-term memory" — [OpenAlex abstract](https://api.openalex.org/works/doi:10.1037/0033-295X.102.2.211)
- Evidence domains reviewed: text comprehension, mental calculation, medical diagnosis, chess — [same](https://api.openalex.org/works/doi:10.1037/0033-295X.102.2.211)
- Caveats: this is a theory paper. The retrieval structures are domain-specific, so they do not show that general "thinking models" transfer across domains.

### Inferences
- The expertise literature implies that mental models become powerful when they are richly connected to domain knowledge and practiced retrieval cues. Memorizing abstract frameworks is not enough. This is an inference from the theory, not a tested claim about "model toolkits."

### Gaps
- I did not read the empirical details (such as chess recall numbers) in the full text.

---

## Q3. Do premortems / prospective hindsight work?

### Takeaway
Imagining that an outcome *has already happened* changes how people explain it. Secondary sources say the premortem lowered overconfidence more than critiques or pro/con lists. However, the literature is thin, and the popular "+30% better at identifying reasons" claim misstates the original study.

### Cited Findings

**Paper 5 — Mitchell, D. J., Russo, J. E., & Pennington, N. (1989). Back to the future: Temporal perspective in the explanation of events. *Journal of Behavioral Decision Making*, 2(1), 25–38. https://doi.org/10.1002/bdm.3960020103 [Abstract + secondary]**
- Study type: two lab experiments. I did not locate the sample size.
- Manipulations: temporal perspective (event set in the future vs the past) and outcome uncertainty (certain vs uncertain).
- Findings (abstract):
  - In Experiment 1, temporal perspective "showed little influence," while outcome uncertainty "strongly affected the nature of explanations." Explanations for sure events were longer, had a higher proportion of episodic reasons, and were in past tense.
  - In Experiment 2, uncertainty mediates "not the amount of time spent explaining, but rather subjects' choice of explanation type" — [Crossref abstract](https://doi.org/10.1002/bdm.3960020103)
- The "30%" figure: a secondary source says the study found that imagining an event has occurred increases "the number of reasons generated... by approximately 30%." Klein (2007) restated this as improving "the ability to correctly identify reasons for future outcomes by 30%." The secondary author notes that Mitchell et al. "did not assess the quality of the reasons" — [Collins, *The premortem*](https://corporate.jcx.au/premortem)
- Caveats: I could not verify the ~30% figure in the original. The abstract emphasizes *certainty*, not time travel per se, as the active ingredient. Klein's "correctly identify" wording overstates the study.

**Paper 6 — Veinott, B., Klein, G. A., & Wiggins, S. (2010). Evaluating the effectiveness of the PreMortem technique on plan confidence. *Proceedings of the 7th International ISCRAM Conference*, Seattle. https://researchr.org/publication/VeinottKW10 [Secondary]**
- Study type: lab experiment, 5 conditions. Sample: 178 university students evaluating an H1N1 lockdown plan.
- Conditions named in secondary sources: PreMortem, Pro/Cons, Cons-only, and critique-type conditions. Two of the five were not named in the source I read.
- Finding: the premortem "reduced confidence significantly more than the other approaches," at "about twice the effect of Pro/Cons or Cons-only methods." After generating solutions, confidence "increased most in the PreMortem condition" — [Collins, *The premortem*](https://corporate.jcx.au/premortem)
- Caveats:
  - The ISCRAM PDF returned HTTP 503, so I read no primary text and have no exact numbers, p-values or effect sizes.
  - It is a conference paper with a student sample and a single scenario.
  - The outcome is confidence, not decision quality.
  - Gary Klein, the technique's originator, is a co-author.
- Related, cited only: Klein, G. (2007). Performing a project premortem. *Harvard Business Review* (reprinted in *IEEE Engineering Management Review*, 36(2), 103–104, 2008, https://doi.org/10.1109/emr.2008.4534313). This is a practitioner essay, not research, and I did not read it. Gallop & Bischoff (2016) is reported secondhand: 101 program managers/engineers in teams; premortem teams found "significantly more" quality risks than brainstorming teams — [Collins](https://corporate.jcx.au/premortem). Not verified.
- A 2026 HFES proceedings paper (Kannan, Hartz & Veinott) reports two experiments (individual N = 108; group N = 30). Premortem reasoning reduced confidence and then supported recovery once solutions were generated, whereas "promortem" (imagined success) increased confidence throughout. Effects were more pronounced in groups — [Crossref abstract](https://doi.org/10.1177/10711813261498843). Not counted in the 12.

### Inferences
- The premortem is best supported as an overconfidence-calibration and risk-surfacing tool. It is not proven to improve outcomes.
- The certainty frame ("it *has* failed") seems to be the key ingredient, based on Mitchell 1989's uncertainty finding.

### Gaps
- No meta-analysis or field RCT on premortems with outcome measures was found.
- Primary numbers for Veinott 2010 and Mitchell 1989 are unverified.

---

## Q4. Outside view, reference classes, and base rates: what is the evidence?

### Takeaway
People treat their own plans as unique. They take an "inside view" anchored on scenarios and neglect base rates. Reference-class forecasting operationalizes the outside view. Large datasets of infrastructure projects show systematic cost overruns, and the method has been adopted in UK government guidance.

### Cited Findings

**Paper 7 — Kahneman, D., & Lovallo, D. (1993). Timid choices and bold forecasts: A cognitive perspective on risk taking. *Management Science*, 39(1), 17–31. https://doi.org/10.1287/mnsc.39.1.17 [Abstract]**
- Study type: conceptual review / theory synthesis. Sample size: N/A.
- Claims:
  - Decision makers "consider problems as unique," isolate the current choice, and "neglect the statistics of the past."
  - Overly optimistic forecasts "result from the adoption of an inside view of the problem, which anchors predictions on plans and scenarios."
  - Overly cautious risk attitudes come from failing to appreciate statistical aggregation.
  - Source: [Crossref abstract](https://doi.org/10.1287/mnsc.39.1.17)
- Caveat: this is a review, not a trial. Its well-known anecdotes (such as the curriculum team) are illustrative.

**Paper 8 — Flyvbjerg, B. (2006). From Nobel Prize to project management: Getting risks right. *Project Management Journal*, 37(3), 5–15. Preprint: https://arxiv.org/abs/1302.3642 [Full text]**
- Study type: applied methods paper. It uses a large project database to derive empirically based uplifts and describes the first practical application of reference class forecasting (RCF).
- Three steps of RCF:
  1. Identify a reference class of past, similar projects. It must be "broad enough to be statistically meaningful but narrow enough to be truly comparable."
  2. Establish a probability distribution for the outcome in that class.
  3. Compare the specific project with the distribution and adjust (uplift).
  - Source: [arXiv full text](https://arxiv.org/abs/1302.3642)
- Cost inaccuracy in constant prices averages 44.7% for rail, 33.8% for bridges/tunnels, and 20.4% for roads. Over the 70-year period with available data, "accuracy in cost forecasts has not improved." Average inaccuracy for rail passenger forecasts is –51.4% — [same](https://arxiv.org/abs/1302.3642)
- Uplifts (UK Department for Transport guidance), as % added to the estimated budget:

  | Project type | 50% risk of overrun accepted | 10% risk of overrun accepted |
  |---|---|---|
  | Road | 15% | 45% |
  | Rail | 40% | 68% |

  - Road example at the 80% level (20% risk of overrun accepted): a 32% uplift, so £100m becomes £132m — [same](https://arxiv.org/abs/1302.3642)
- The first practical use was in October 2004 for Edinburgh Tram Line 2 — [same](https://arxiv.org/abs/1302.3642)
- Caveats:
  - The author's own reference-class data come from transport infrastructure.
  - No controlled comparison of RCF against conventional forecasts appears in this paper.
  - Flyvbjerg attributes overruns partly to strategic misrepresentation (deliberate lowballing), not only to cognitive bias.
  - The commonly cited "258 projects" figure was not confirmed in the text I searched.

**Paper 9 — Bar-Hillel, M. (1980). The base-rate fallacy in probability judgments. *Acta Psychologica*, 44(3), 211–233. https://doi.org/10.1016/0001-6918(80)90046-3 [Secondary]**
- Study type: series of questionnaire experiments, including cab-problem variants. I did not locate the sample size.
- Crossref and OpenAlex have no abstract. Gigerenzer & Hoffrage (1995) quote it as stating: "The genuineness, the robustness, and the generality of the base-rate fallacy are matters of established fact" (p. 215) — [Gigerenzer & Hoffrage 1995 full text](https://pages.ucsd.edu/~scoulson/203/GG_How_1995.pdf)
- Caveat: I read no primary findings, only the metadata and this quote. Bar-Hillel's argument that base rates are used when perceived as *relevant* (specific/causal) is widely attributed to this paper, but I did not verify it here.

### Inferences
- The "outside view first" step is the most evidence-backed single habit in this area for estimates of time, cost and success. Its strongest field data are from megaprojects, so applying it to personal projects is an extrapolation.

### Gaps
- I did not find an RCT showing that individuals trained in the outside view make better personal forecasts.
- Bar-Hillel's primary text is unread.

---

## Q5. Can Bayesian / base-rate reasoning be improved by representation or training?

### Takeaway
Putting the same information as natural frequencies ("10 out of 1,000") instead of single-event probabilities roughly triples the rate of correct Bayesian reasoning in untrained people. Short training in building frequency representations is learned quickly and retained better than rule training.

### Cited Findings

**Paper 10 — Gigerenzer, G., & Hoffrage, U. (1995). How to improve Bayesian reasoning without instruction: Frequency formats. *Psychological Review*, 102(4), 684–704. https://doi.org/10.1037/0033-295X.102.4.684 [Full text]**
- Study type: two experiments with think-aloud / write-aloud process tracing.
  - Study 1: 60 students (21 men, 39 women, 10 disciplines); 15 inference problems (breast cancer, blue cab, AIDS, etc.); a 2 formats × 2 menus design.
  - Study 2: 15 students, focused on probability vs relative-frequency formats.
- Strict criterion: a response counted as Bayesian only if both the process and the outcome matched Bayes.
- Key numbers (Study 1):
  - Standard probability format: 16% Bayesian algorithms (28% with the short menu).
  - Frequency format: 46% (standard menu) and 50% (short menu).
  - The pattern "held fairly stable across 15 different inference problems." The highest probability-format rate (28%) was below the lowest frequency-format rate (46%).
  - Source: [full text](https://pages.ucsd.edu/~scoulson/203/GG_How_1995.pdf)
- Study 2: cognitive algorithms were identified in 67% of 1,080 solutions — [same](https://pages.ucsd.edu/~scoulson/203/GG_How_1995.pdf)
- Background cited: for the mammography problem (correct answer 7.8%), most physicians in Eddy (1982) estimated 70–80% — [same](https://pages.ucsd.edu/~scoulson/203/GG_How_1995.pdf)
- Caveats:
  - Samples are small, mostly German university students.
  - About half still failed even with frequencies.
  - Later debate exists on whether the "nested sets" structure, rather than frequencies per se, drives the effect. That debate was not reviewed here.

**Paper 11 — Sedlmeier, P., & Gigerenzer, G. (2001). Teaching Bayesian reasoning in less than two hours. *Journal of Experimental Psychology: General*, 130(3), 380–400. https://doi.org/10.1037/0096-3445.130.3.380 [Abstract + secondary]**
- Study type: two training experiments with a computerized tutorial.
  - Comparison: representation training (translate problems into natural frequencies / frequency trees) vs rule training (plug probabilities into Bayes' rule).
  - Criteria: immediate learning effect, transfer to new problems, and long-term temporal stability.
- Findings: "Rule training was as good in transfer as representation training, but representation training had a higher immediate learning effect and greater temporal stability" — [abstract as quoted in search summary of causeweb / APA record](https://causeweb.org/cause/node/6925)
- Caveat: the APA PDF link returned HTML, not the paper. Exact percentages, sample sizes and follow-up interval are **not verified**; the commonly cited "~5 weeks / ~3 months follow-up" figures are unconfirmed here.

### Inferences
- A cheap, high-yield practice is to convert any "probability that X given Y" question into counts of people or cases (natural frequencies / a frequency tree). This tool has direct experimental support.

### Gaps
- Exact Sedlmeier & Gigerenzer numbers are unverified.
- A meta-analysis of natural-frequency effects (McDowell & Jacobs 2017, *Psychological Bulletin*) exists to my knowledge but was not located or read here. It needs to be verified before citing.

---

## Q6. Forecasting and cognitive style (brief; other researchers cover this)

### Takeaway
Good forecasters are partly selected and partly made. Tetlock's foxes-vs-hedgehogs work is a book I did not read, so it is flagged rather than counted.

### Cited Findings

**Paper 12 — Mellers, B., Stone, E., Murray, T., Minster, A., et al. (2015). Identifying and cultivating superforecasters as a method of improving probabilistic predictions. *Perspectives on Psychological Science*, 10(3), 267–281. https://doi.org/10.1177/1745691615577794 (PMID 25987508) [Abstract]**
- Study type: analysis of a multi-year geopolitical forecasting tournament sponsored by the US Intelligence Community.
- Findings:
  - Top performers placed in elite teams "maintained high accuracy across hundreds of questions," defying regression toward the mean 2 years running.
  - Four explanations: cognitive abilities/styles, task-specific skills, motivation/commitment, and enriched environments.
  - Superforecasters are "partly discovered and partly created."
  - Source: [Crossref abstract](https://doi.org/10.1177/1745691615577794)
- Caveat: these are tournament participants, not the general population. See the critical-thinking/debiasing researcher for the full Good Judgment Project training RCT data.

Flagged, not counted (not located or read):
- Tetlock, P. E. (2005). *Expert Political Judgment: How Good Is It? How Can We Know?* Princeton University Press. A **book**. The fox (eclectic, many small ideas) vs hedgehog (one big idea) finding is well known, but I read no text and have no verified numbers.
- Larrick, R. P. (2004). Debiasing. In D. Koehler & N. Harvey (Eds.), *Blackwell Handbook of Judgment and Decision Making*. A **book chapter**, not located or read here.

### Inferences
- Tetlock's "foxes beat hedgehogs" is the closest empirical analogue to Munger's "many models beat one model." It is unverified here, and it concerns cognitive style, not a trained toolkit.

### Gaps
- Tetlock 2005 and Larrick 2004 are not verified.

---

## Top 10 facts (plain language)

### Takeaway
These are plain-language facts, each tied to one paper above.

### Cited Findings
1. When people are given health-test statistics as percentages, only about 1 in 6 reason them through correctly. Given the same facts as counts ("10 out of 1,000"), about half do — [Gigerenzer & Hoffrage 1995](https://doi.org/10.1037/0033-295X.102.4.684)
2. Learning to redraw problems as frequency counts takes under two hours, and the skill sticks better than memorizing Bayes' formula — [Sedlmeier & Gigerenzer 2001](https://doi.org/10.1037/0096-3445.130.3.380)
3. People forecast badly because they treat their plan as unique and ignore how similar plans turned out (the "inside view") — [Kahneman & Lovallo 1993](https://doi.org/10.1287/mnsc.39.1.17)
4. Big transport projects overran cost estimates by about 45% (rail), 34% (bridges/tunnels) and 20% (roads) on average, and forecasts did not improve over 70 years — [Flyvbjerg 2006](https://arxiv.org/abs/1302.3642)
5. Reference-class forecasting has 3 steps: find similar past cases, look at how they turned out, and adjust your estimate toward that record. The UK government adopted it — [Flyvbjerg 2006](https://arxiv.org/abs/1302.3642)
6. Imagining an outcome as certain changes how you explain it: explanations become longer and more story-like — [Mitchell, Russo & Pennington 1989](https://doi.org/10.1002/bdm.3960020103)
7. In one study of 178 students, "imagine the plan already failed" cut overconfidence about twice as much as listing pros and cons (secondary report) — [Veinott, Klein & Wiggins 2010](https://researchr.org/publication/VeinottKW10)
8. In a business simulation, people with more accurate mental models made better decisions and earned more. You only need the *key principles* right, not everything — [Gary & Wood 2011](https://doi.org/10.1002/smj.899)
9. Experts handle huge amounts of information by building memory structures that keep domain knowledge instantly retrievable — [Ericsson & Kintsch 1995](https://doi.org/10.1037/0033-295X.102.2.211)
10. Human reasoning works by imagining possibilities and hunting for counterexamples, not by applying logic rules. Failing to imagine all the possibilities is a main source of error — [Johnson-Laird 2010](https://doi.org/10.1073/pnas.1012933107)

(Fact 12-adjacent: top forecasters stay accurate across hundreds of questions and are "partly discovered and partly created" — [Mellers et al. 2015](https://doi.org/10.1177/1745691615577794))

### Inferences
- Facts 1, 2, 4 and 5 are best supported (full text or quantitative data). Fact 7 rests on secondary reporting only.

### Gaps
- None of these facts tests the "latticework of many models" idea directly.

---

## Practical protocol suggested by evidence

### Takeaway
A short, evidence-anchored routine for important decisions. Items are tagged [Direct] when tested in the cited study, or [Extrapolation] when that study does not test that use.

### Cited Findings
1. **Outside view first** [Direct for project cost forecasting; Extrapolation for personal decisions]. Before estimating time, cost or odds of success, name a reference class of similar past cases, look up or estimate their distribution of outcomes, then adjust your own estimate toward it. Add a buffer sized to the risk you can tolerate — [Flyvbjerg 2006](https://arxiv.org/abs/1302.3642); [Kahneman & Lovallo 1993](https://doi.org/10.1287/mnsc.39.1.17)
2. **Translate probabilities into counts** [Direct]. For any "chance of X given Y" question, rewrite it as "out of 1,000 people/cases, how many…" and draw a frequency tree — [Gigerenzer & Hoffrage 1995](https://doi.org/10.1037/0033-295X.102.4.684). Practice it in one short session with several worked problems [Direct for the training format; exact dosage unverified] — [Sedlmeier & Gigerenzer 2001](https://doi.org/10.1037/0096-3445.130.3.380)
3. **Run a premortem** [Direct for confidence calibration in students; Extrapolation for decision quality]. State "It is a year from now and this has failed. Write down why," using certainty language. Then generate fixes for the top reasons — [Veinott et al. 2010](https://researchr.org/publication/VeinottKW10); [Mitchell et al. 1989](https://doi.org/10.1002/bdm.3960020103)
4. **Map the key principles of your domain** [Extrapolation from correlational simulation data]. Sketch the 3–5 causal drivers that matter most in a domain and check them against feedback. Aim for accurate core principles rather than an exhaustive model — [Gary & Wood 2011](https://doi.org/10.1002/smj.899)
5. **Search for counterexamples** [Extrapolation from reasoning theory]. Before accepting a conclusion, deliberately list possibilities in which the premises hold but the conclusion is false — [Johnson-Laird 2010](https://doi.org/10.1073/pnas.1012933107)
6. **Embed models in deep domain practice** [Extrapolation]. Tools become expert-level only when tied to rich, practiced domain knowledge and retrieval cues — [Ericsson & Kintsch 1995](https://doi.org/10.1037/0033-295X.102.2.211)
7. **Track your forecasts and keep score** [Extrapolation; see the critical-thinking researcher for training RCTs]. Write down probabilistic predictions and review your accuracy. Tournament evidence suggests forecasting skill can be cultivated — [Mellers et al. 2015](https://doi.org/10.1177/1745691615577794)

### Inferences
- Collecting many named "mental models" (the Farnam Street approach) is **not** evidence-backed as such. The tested parts are a handful of specific tools (1–3) and the general finding that accurate causal understanding of key principles predicts performance (4).

### Gaps
- No study tests the full protocol, or the "latticework" approach, against a control group.
- The ideal dosage and retention for premortem and outside-view training in individuals are unknown.
