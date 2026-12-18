# Using AI & Tech to Learn Faster (Learning — Builder tier)

Scope: generative AI assistants and tutors, how AI changes productivity, the risks of leaning on it too much (cognitive offloading), intelligent tutoring systems (ITS), and educational technology for adults. Compiled December 2026.

**Evidence tags:** [Full text] = I read the full paper. [Abstract] = I read the official abstract or publisher metadata (via Crossref, Semantic Scholar, ERIC or arXiv). [Abstract + secondary] = abstract plus secondary sources for extra numbers. [Secondary] = only secondary summaries were available. [Preprint] = not peer reviewed as far as I could verify.

**IMPORTANT correction to the brief:** Wang & Fan (2025), *Humanities and Social Sciences Communications* 12, doi:10.1057/s41599-025-04787-y, was **RETRACTED on 22 April 2026**. The retraction note is doi:10.1057/s41599-026-07310-z. Crossref metadata now titles the paper "RETRACTED ARTICLE: ..." and Retraction Watch lists it as record 70475. I could not read the reason (nature.com redirected to a login page). **Do not cite it as evidence.** In its place I use Deng et al. (2025), *Computers & Education*, a meta-analysis of experimental ChatGPT studies.

**The 12 papers:**
1. Noy & Zhang 2023
2. Brynjolfsson, Li & Raymond 2025
3. Dell'Acqua et al. 2026
4. Peng et al. 2023
5. Bastani et al. 2025
6. Kestin et al. 2025
7. Deng et al. 2025
8. Kosmyna et al. 2025
9. Gerlich 2025
10. Lee et al. 2025
11. VanLehn 2011
12. Kulik & Fletcher 2016

---

## Q1. Does generative AI make adults faster and better at real work tasks?

### Takeaway
Yes, often by a lot. Randomized experiments found time cut by 40–56% and quality up 18% or more. The biggest gains go to novices and lower performers. On tasks just outside what the AI can do (the "jagged frontier"), people who rely on it get **worse**. These studies measure performance *while the tool is available*. They do not measure learning.

### Cited Findings

**1. Noy, S. & Zhang, W. (2023).** Experimental evidence on the productivity effects of generative artificial intelligence. *Science* 381(6654), 187–192. https://doi.org/10.1126/science.adh2586 [Abstract]
- **Study type:** Preregistered online RCT.
- **Sample:** 453 college-educated professionals.
- **Protocol:** Occupation-specific, incentivized writing tasks (mid-level professional writing). Half were randomly given ChatGPT.
- **Key findings:**
  - Average time taken fell **40%**.
  - Output quality rose **18%**.
  - Inequality between workers decreased.
  - People exposed to ChatGPT were **2×** as likely to use it in their real job 2 weeks later, and **1.6×** as likely 2 months later.
- **Caveats:**
  - Short, self-contained writing tasks graded by evaluators.
  - Measures output with the tool, not skill gained.
  - Early ChatGPT (3.5-era).

**2. Brynjolfsson, E., Li, D. & Raymond, L. (2025).** Generative AI at Work. *Quarterly Journal of Economics* 140(2), 889–942. https://doi.org/10.1093/qje/qjae044 (NBER working paper 2023) [Abstract]
- **Study type:** Field study of a staggered rollout (quasi-experimental).
- **Sample:** 5,172 customer-support agents.
- **Protocol:** A GPT-based conversational assistant was introduced in stages, which allowed comparison of agents with and without access over time.
- **Key findings:**
  - Issues resolved per hour rose **15%** on average. The published QJE abstract says 15%; the 2023 working paper said 14%.
  - Less experienced and lower-skilled workers improved in both speed and quality.
  - The most experienced and highest-skilled workers gained a little speed and lost a little quality.
  - Evidence that AI assistance **helps workers learn** and improves English fluency, especially among international agents.
  - Gains were largest for moderately rare problems.
  - Customers were more polite and less likely to ask for a manager.
- **Caveats:**
  - One firm, one occupation.
  - Not individually randomized.
  - The "learning" evidence is indirect (inferred from performance over time).

**3. Dell'Acqua, F., McFowland III, E., Mollick, E., Lifshitz-Assaf, H., Kellogg, K. C., Rajendran, S., Krayer, L., Candelon, F. & Lakhani, K. R. (2026).** Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality. *Organization Science* (published March 2026). https://doi.org/10.1287/orsc.2025.21838 (HBS working paper 2023: https://doi.org/10.2139/ssrn.4573321) [Abstract]
- **Study type:** Preregistered field experiment run with Boston Consulting Group (BCG).
- **Sample:** 758 knowledge workers (BCG consultants).
- **Protocol:** A baseline task was measured first. Participants were then randomized to one of three arms: no AI, GPT-4, or GPT-4 plus a prompt-engineering overview.
  - 18 realistic consulting tasks sat "inside the frontier" (tasks AI does well).
  - One complex managerial task was chosen to sit "outside the frontier".
- **Key findings:**
  - Inside the frontier, AI users completed **12.2% more tasks**, **25.1% faster**, with "significantly improved quality".
  - Outside the frontier, AI users were **19% less likely** to produce correct solutions.
  - The brief's figures of "+40% quality" and "−19 percentage points" come from the paper's body or press coverage, which I did not read. The abstract I verified says "significantly improved quality" and "19% less likely". Use those wordings unless the full text is checked.
- **Caveats:**
  - Elite consultants doing artificial (if realistic) tasks.
  - Single session.
  - Measures performance, not learning.

**4. Peng, S., Kalliamvakou, E., Cihon, P. & Demirer, M. (2023).** The Impact of AI on Developer Productivity: Evidence from GitHub Copilot. arXiv:2302.06590. https://doi.org/10.48550/arXiv.2302.06590 [Full text] [Preprint]
- **Study type:** Controlled experiment (RCT).
- **Sample:** 95 professional freelance programmers recruited on Upwork (166 offers sent). Only 35 completed the task and the survey, so the completer sample is small.
- **Protocol:** Write an HTTP server in JavaScript as fast as possible. The treated group got GitHub Copilot and a short video. Success was graded by a 12-test suite.
- **Key findings:**
  - Among completers, mean completion time was **71.17 vs 160.89 minutes**, which is **55.8% faster**.
  - 95% confidence interval 21–89%; t-test p = 0.0017.
  - The treated group's success rate was 7 percentage points higher.
  - Developers with less experience, older developers, and those who program more hours per day benefited most.
- **Caveats:**
  - Authors are from GitHub, Microsoft and MIT, so there is a potential conflict of interest.
  - One greenfield task.
  - Heavy dropout.
  - Arm sizes per completer were not reported in the parts I read.
  - Measures speed, not code quality or learning.

### Inferences
- Across 4 independent designs (online RCT, field rollout, field experiment, coding RCT), AI assistance reliably speeds up routine knowledge work. Gains are largest for people with less experience. This is the "leveling" effect.
- The Dell'Acqua result means a learner cannot tell from the inside whether a task is within the AI's competence. Blind trust is most dangerous exactly where the learner is least able to check the answer.
- Faster output is not the same as learning. Only Brynjolfsson offers (indirect) evidence that skill improved.

### Gaps
- I did not read the Dell'Acqua full text, so the quality-effect size (the brief's 40%) is unverified.
- None of these studies tested retained skill after the tool was removed, except indirectly in Brynjolfsson.

---

## Q2. Do AI tutors and intelligent tutoring systems actually improve learning?

### Takeaway
Well-designed tutoring software works. Classic step-based ITS approach human tutoring (d ≈ 0.76 vs 0.79), with a median effect of about +0.66 SD. A 2025 RCT found a carefully scaffolded GPT-4 tutor beat active-learning lectures, with more than double the learning gains in less time. Meta-analyses of ChatGPT in education are positive but rest on weak primary studies, and one prominent meta-analysis has been retracted.

### Cited Findings

**5. VanLehn, K. (2011).** The Relative Effectiveness of Human Tutoring, Intelligent Tutoring Systems, and Other Tutoring Systems. *Educational Psychologist* 46(4), 197–221. https://doi.org/10.1080/00461520.2011.611369 (ERIC EJ946764) [Abstract + secondary]
- **Study type:** Systematic review of experiments comparing human tutoring, computer tutoring and no tutoring.
- **Protocol:** Computer tutors were classified by how finely they interact with the learner:
  - answer-based (feedback only on final answers; typical older CAI/CBT software),
  - step-based (feedback on each problem-solving step),
  - substep-based (feedback within steps).
- **Key findings:**
  - Human tutoring **d = 0.79**, far below the popular belief of 2.0 (Bloom's "2-sigma").
  - Intelligent tutoring systems **d = 0.76**, so "nearly as effective as human tutoring" (abstract).
  - Answer-based systems about **0.31** [secondary: MIT symposium slides from VanLehn and secondary summaries; the step-based figure rests on 28 effects].
  - Below a certain level, finer-grained interaction did **not** keep adding benefit.
- **Caveats:**
  - Mostly STEM and problem-solving domains.
  - Few human-tutoring studies.
  - Kulik & Fletcher describe 0.79 as a median of 10 studies (0.68 without one outlier).
  - Pre-LLM.

**6. Kulik, J. A. & Fletcher, J. D. (2016).** Effectiveness of Intelligent Tutoring Systems: A Meta-Analytic Review. *Review of Educational Research* 86(1), 42–78. https://doi.org/10.3102/0034654315581420 [Abstract]
- **Study type:** Meta-analysis of 50 controlled evaluations.
- **Key findings:**
  - Median effect **+0.66 SD**, which moves a typical learner from the 50th to the **75th percentile**.
  - Effects were much larger on locally developed tests than on standardized tests, so test alignment matters.
  - Evaluations with nonconventional control groups or flawed implementations showed small effects.
- **Caveats:**
  - Mixed populations (K-12, college, military/adult).
  - Effects shrink on standardized measures.
  - Pre-LLM.

**7. Kestin, G., Miller, K., Klales, A., Milbourne, T. & Ponti, G. (2025).** AI tutoring outperforms in-class active learning: an RCT introducing a novel research-based design in an authentic educational setting. *Scientific Reports* 15, 17458. https://doi.org/10.1038/s41598-025-97652-6 (PMC12179260) [Full text]
- **Study type:** Randomized crossover RCT.
- **Sample:** Harvard introductory physics course for life sciences. 233 enrolled, **N = 194 eligible**.
- **Protocol:**
  - Each student did one week with a custom GPT-4 tutor at home and one week of in-class active learning (75-minute session), on surface tension and fluids, with groups swapped.
  - Pre- and post-tests were given in both conditions.
  - The tutor's prompts were written by instructors for each question and designed to promote active engagement, manage cognitive load, encourage a growth mindset, scaffold step by step, and include quality videos.
- **Key findings:**
  - Median post-test score **4.5 (AI, n = 142) vs 3.5 (class, n = 174)**, against a pre-test baseline median of 2.75. That means AI-group learning gains were **more than double**.
  - Mann–Whitney z = −5.6, p < 10⁻⁸.
  - Effect size **0.63 SD** (linear regression). Quantile regression, which corrects for the ceiling effect, gave **0.73–1.3 SD**.
  - Median time on task **49 minutes vs about 60 minutes** in class. 70% of AI students spent under 60 minutes.
  - Time on task was not correlated with score.
  - Engagement rating 4.1 vs 3.6 (t(311) = −4.5, p < 0.0001). Motivation rating 3.4 vs 3.1.
- **Caveats (authors' own):**
  - First exposure to material, at Bloom levels understand, apply and analyze.
  - Depended on expert-crafted prompts, GPT-4 and a structured scaffold.
  - Authors "do not presume" the AI tutor wins in contexts needing complex synthesis or higher-order critical thinking.
  - Short (2 lessons), one elite institution, immediate post-test only (no retention test).

**8. Deng, R., Jiang, M., Yu, X., Lu, Y. & Liu, S. (2025).** Does ChatGPT enhance student learning? A systematic review and meta-analysis of experimental studies. *Computers & Education* 227, 105224. https://doi.org/10.1016/j.compedu.2024.105224 [Secondary]
- **Study type:** Systematic review and meta-analysis.
- **Sample:** **69 experimental studies** (2022–2024).
- **Key findings (direction only; I could not access effect sizes):**
  - ChatGPT use improved academic performance and affective-motivational states.
  - It increased higher-order-thinking propensities.
  - It reduced mental effort in some contexts.
  - **No change in self-efficacy.**
  - Effects were strongest when ChatGPT was integrated into regular practice rather than added on. Source: [UMPI CTL summary](https://www.umpi.edu/ctl/?p=5058).
- **Caveats:**
  - The authors themselves criticize primary-study quality (sample-size planning, baselines, simplistic outcome measures), per search-result summaries.
  - Weidlich et al. (2025, *J Computer Assisted Learning*, "ChatGPT in Education: An Effect in Search of a Cause") argue such gains cannot yet be confidently attributed to ChatGPT. I did not read that paper.
  - "Reduced mental effort" may be a warning sign rather than a benefit (see Q3).
- **Retraction note:** The brief's Wang & Fan (2025) meta-analysis was retracted 22 April 2026 (see the header).

### Inferences
- Design is the active ingredient. Step-level, scaffolded tutors (classic ITS, Kestin's prompted GPT-4) produce large gains. Unstructured chatbot access is a different intervention (see Bastani in Q3).
- For an adult self-learner, the realistic benefit of a well-used AI tutor is plausibly in the range of +0.4 to +0.8 SD on aligned tests. This is an extrapolation from ITS meta-analyses plus one RCT, not a measured adult self-study effect.

### Gaps
- Exact Deng et al. effect sizes were not verified (ScienceDirect blocked access).
- No high-quality RCT located on adult self-directed learners using general LLMs over weeks or months with delayed retention tests.
- Reason for the Wang & Fan retraction not read.

---

## Q3. What are the risks of over-reliance and cognitive offloading?

### Takeaway
The strongest causal evidence (Bastani, a field RCT with about 1,000 students) shows that unrestricted GPT-4 use during practice boosts practice scores but **lowers** later unaided exam performance by 17%. A tutor with guardrails largely removes that harm. Survey, correlational and EEG studies point the same way (less effort, less ownership, less critical thinking when people trust AI). These weaker studies are suggestive, not proof.

### Cited Findings

**9. Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö. & Mariman, R. (2025).** Generative AI without guardrails can harm learning: Evidence from high school mathematics. *PNAS* 122(26), e2422633122. https://doi.org/10.1073/pnas.2422633122 (2024 SSRN preprint titled "Generative AI can harm learning") [Abstract]
- **Study type:** Field experiment (randomized).
- **Sample:** Nearly 1,000 high-school math students (Turkey).
- **Protocol:** Three conditions during practice sessions:
  - GPT Base (standard ChatGPT-like interface),
  - GPT Tutor (prompts that give hints, not answers),
  - control (no AI).
  - Access was then removed for the exam.
- **Key findings:**
  - With access, practice grades rose **48%** (GPT Base) and **127%** (GPT Tutor).
  - After access was removed, GPT Base students scored **17% lower** than controls who never had access.
  - GPT Tutor safeguards "largely mitigated" the harm.
  - Students used Base as a "crutch".
- **Caveats:**
  - Adolescents, not adults.
  - One subject and one country.
  - GPT Tutor reduced harm but did not clearly produce a net learning gain in the abstract's framing.

**10. Lee, H.-P., Sarkar, A., Tankelevitch, L., Drosos, I., Rintel, S., Banks, R. & Wilson, N. (2025).** The Impact of Generative AI on Critical Thinking: Self-Reported Reductions in Cognitive Effort and Confidence Effects From a Survey of Knowledge Workers. *Proc. CHI 2025*, 1–22. https://doi.org/10.1145/3706598.3713778 [Abstract]
- **Study type:** Survey (cross-sectional).
- **Sample:** 319 knowledge workers, sharing 936 first-hand examples of GenAI use.
- **Key findings:**
  - **Higher confidence in GenAI → less critical thinking.**
  - **Higher self-confidence (in one's own task skill) → more critical thinking.**
  - GenAI shifts critical thinking toward verifying information, integrating responses and stewarding the task.
- **Caveats:**
  - Self-report; correlational.
  - Microsoft Research authors.

**11. Gerlich, M. (2025).** AI Tools in Society: Impacts on Cognitive Offloading and the Future of Critical Thinking. *Societies* 15(1), 6. https://doi.org/10.3390/soc15010006 [Abstract]
- **Study type:** Mixed methods (surveys and interviews).
- **Sample:** 666 participants.
- **Key findings:**
  - Significant **negative correlation** between frequent AI-tool use and critical-thinking scores.
  - The link was mediated by cognitive offloading.
  - Younger participants were more dependent on AI and scored lower.
  - Higher education was associated with better critical thinking regardless of AI use.
- **Caveats:**
  - **Correlational only.** Reverse causation is possible (weaker critical thinkers may lean on AI more).
  - Self-report measures.
  - Single author; MDPI journal.

**12. Kosmyna, N., Hauptmann, E., Yuan, Y. T., Situ, J., Liao, X.-H., Beresnitzky, A. V., Braunstein, I. & Maes, P. (2025).** Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task. arXiv:2506.08872 (v1 10 June 2025; v2 31 December 2025). https://doi.org/10.48550/arXiv.2506.08872 [Abstract] [Preprint]
- **Study type:** EEG and behavioral experiment (MIT Media Lab).
- **Sample:** **54 participants** in sessions 1–3; only **18** in session 4.
- **Protocol:**
  - Three groups (LLM, search engine, brain-only) each wrote essays across 3 sessions over about 4 months.
  - In session 4, groups crossed over: LLM users wrote without tools (LLM→Brain) and brain-only users got the LLM (Brain→LLM).
- **Key findings:**
  - Brain-only writers showed the strongest, most widely distributed brain connectivity. Search users were intermediate and LLM users weakest.
  - LLM→Brain participants showed reduced alpha and beta connectivity (under-engagement).
  - Brain→LLM participants showed higher recall and more brain activation.
  - LLM users reported the lowest ownership of their essays and struggled to quote their own essays.
- **Caveats:**
  - **Not peer reviewed (preprint).**
  - Small N, very small crossover.
  - EEG connectivity is not a direct measure of learning.
  - Heavy media over-interpretation.

### Inferences
- The pattern across all four: AI that *does the thinking* reduces the effort that produces learning. The Bastani RCT gives this causal weight. The others are convergent but weaker.
- The Brain→LLM result (Kosmyna) and Bastani's GPT Tutor result together suggest an order of operations: **think first, then use AI**, and use AI that gives hints rather than answers. This is suggestive (small-N preprint plus one RCT).

### Gaps
- No long-term adult RCT found that measures skill decay from AI reliance.
- The Kosmyna peer-review status was unknown as of v2 (Dec 2025).

---

## Q4. Synthesis: Top 10 facts and a practical protocol

### Takeaway
AI is a strong accelerator for doing work and, when set up as a scaffolded tutor, for learning. Used as an answer machine, it can leave you worse off once it is taken away. How you use it matters more than whether you use it.

### Cited Findings: Top 10 facts (plain language)
1. With ChatGPT, professionals finished writing tasks about 40% faster with 18% better quality. — Noy & Zhang 2023, *Science*
2. Customer-support agents with an AI assistant resolved about 15% more issues per hour, and the newest, least-skilled agents gained most. — Brynjolfsson, Li & Raymond 2025, *QJE*
3. Programmers with Copilot built a server 55.8% faster (71 vs 161 minutes). — Peng et al. 2023 [Preprint]
4. AI made consultants faster and better on tasks it was good at, but 19% less likely to be right on a task just beyond its ability. — Dell'Acqua et al. 2026, *Organization Science*
5. Students given plain GPT-4 for practice scored 17% *worse* on the exam once it was taken away. A hint-giving tutor version mostly prevented this. — Bastani et al. 2025, *PNAS*
6. A carefully designed GPT-4 physics tutor produced more than double the learning gains of an active-learning class, in less time (median 49 vs 60 minutes). — Kestin et al. 2025, *Sci Reports*
7. Good step-by-step tutoring software is almost as effective as a human tutor (d 0.76 vs 0.79). — VanLehn 2011
8. Across 50 studies, intelligent tutors raised scores by about two-thirds of a standard deviation (50th to 75th percentile). — Kulik & Fletcher 2016
9. Knowledge workers who trust AI more report doing less critical thinking. Those confident in their own skills think more critically. — Lee et al. 2025, CHI
10. People who wrote essays with ChatGPT showed lower brain engagement and could barely quote what they had "written". (Small preprint study.) — Kosmyna et al. 2025 [Preprint]

(Supporting evidence, not in the Top 10: Gerlich 2025 found heavier AI use goes with weaker critical thinking, but only as a correlation. Deng et al. 2025 found ChatGPT studies positive on average but of weak quality.)

### Inferences: practical protocol suggested by the evidence
Labels: **[E]** = directly supported. **[X]** = extrapolation.

1. **Attempt first, then consult AI.** Generate your own answer, outline or code before asking. [E-partial: Bastani crutch effect; Kosmyna Brain→LLM order effect is a preprint. X for adults]
2. **Make the AI a tutor, not an answer key.** Use a standing prompt such as: "Don't give me the answer. Ask me one guiding question at a time, give hints step by step, and check my reasoning." [E: Bastani GPT Tutor; Kestin scaffolded design; VanLehn step-level feedback]
3. **Work at the step level.** Ask for feedback on each step of your reasoning, not just the final answer. [E: VanLehn, where step-based 0.76 beats answer-based about 0.31]
4. **Test yourself without the AI regularly.** Do a weekly "tools off" quiz or rebuild. Practice scores with AI hide skill gaps. [E: Bastani; X for cadence]
5. **Use AI for first exposure and explanation, where it shines.** Use your own effortful practice and synthesis for higher-order work. [E: Kestin authors' scope statement; X otherwise]
6. **Map the jagged frontier.** Verify AI output most carefully on complex, judgment-heavy or unfamiliar tasks, and anywhere you cannot easily check the answer. [E: Dell'Acqua]
7. **Keep your own confidence calibrated.** Build enough base skill to judge outputs, since self-confidence predicts more critical thinking and trust in AI predicts less. [E-correlational: Lee et al.]
8. **Explain it back.** After an AI-assisted session, summarize or teach the idea from memory, and keep ownership of your work. [X: inferred from Kosmyna ownership and recall findings, plus general retrieval-practice research outside this note's scope]
9. **For pure output tasks (not learning goals), use AI freely.** The productivity gains are real and largest for beginners. Just know that this is producing, not learning. [E: Noy & Zhang; Brynjolfsson; Peng]
10. **Prefer structured, integrated use over ad-hoc chatting.** [E-weak: Deng moderator finding; Kestin]

### Gaps
- Nearly all learning RCTs involve students (high school or undergraduate), not working adults learning on their own.
- Retention beyond days or weeks is largely unmeasured for LLM tutors.
- The best "dose" of AI-free practice is unknown.
