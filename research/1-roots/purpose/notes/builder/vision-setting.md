# Vision Setting (Purpose — Builder): best possible self, future-self continuity, mental contrasting

Scope: adults. Exactly 12 core papers (P1–P12). Evidence tags:
- **[Full text]**: I read the full article or accepted manuscript.
- **[Abstract]**: I read the official abstract only (through Europe PMC or OpenAlex).
- **[Abstract + secondary]**: abstract plus figures that another paper reports.

Sources were retrieved on 2026-12-18 through the Europe PMC REST API, NCBI E-utilities (PMC), OpenAlex, and an LSE Research Online accepted manuscript. No numbers below were invented. If a number was not in what I read, it is listed under Gaps.

---

## Q1. Does writing or imagining a "best possible self" (BPS) actually help, and how big and how lasting is the effect?

### Takeaway
Two independent meta-analyses agree that BPS works, but the effect is small. Carrillo et al. 2019 found d ≈ 0.3 for wellbeing and optimism and d ≈ 0.5 for positive affect. Heekerens & Eid 2021 found g ≈ 0.2–0.3. The effect is strongest right after the exercise. Heekerens & Eid found "no substantial follow-up effects", which means BPS behaves more like a mood and expectation boost than a lasting trait change, unless people keep practicing it.

### Cited Findings

**P1. Carrillo A, Rubio-Aparicio M, Molinari G, Enrique Á, Sánchez-Meca J, Baños RM. (2019). Effects of the Best Possible Self intervention: A systematic review and meta-analysis. *PLoS One* 14(9): e0222386.** DOI: 10.1371/journal.pone.0222386 (PMID 31545815, PMC6756746) — [Abstract]
- Study type: systematic review and meta-analysis of controlled studies.
- Sample: 29 studies (in 26 articles), 2,909 participants in total — [Europe PMC](https://europepmc.org/article/MED/31545815)
- Protocol: the BPS exercise means imagining yourself in the best possible future "after working hard towards it" (usually writing, sometimes adding visualization). Dose varied across the included studies.
- Key numbers versus controls: wellbeing d+ = .325; optimism d+ = .334; positive affect d+ = .511. Effects on negative affect and depressive symptoms were small — [Europe PMC](https://europepmc.org/article/MED/31545815)
- BPS versus gratitude interventions: BPS did better for positive affect (d+ = .326) and for negative affect (d+ = .485) — [Europe PMC](https://europepmc.org/article/MED/31545815)
- Moderators: none were significant for wellbeing. There were trends toward bigger effects in older participants and with **shorter** total minutes of practice — [Europe PMC](https://europepmc.org/article/MED/31545815)
- Caveats: the "shorter practice is better" finding is only a non-significant trend. Many of the samples were students. Heterogeneity details were not available to me from the abstract.

**P2. Heekerens JB, Eid M. (2021; online 2020). Inducing positive affect and positive future expectations using the best-possible-self intervention: A systematic review and meta-analysis. *The Journal of Positive Psychology* 16(3): 322–347.** DOI: 10.1080/17439760.2020.1716052 — [Abstract]
- Study type: systematic review and several meta-analyses. Only RCTs were included.
- Sample: 34 RCTs — [OpenAlex record](https://api.openalex.org/works/doi:10.1080/17439760.2020.1716052)
- Method: the authors coded exactly when each outcome was measured and how it was conceptualized.
- Key numbers: positive affect Hedges' g = 0.28 (95% CI 0.16–0.41); optimism g = 0.21 (95% CI 0.04–0.38) — [OpenAlex](https://api.openalex.org/works/doi:10.1080/17439760.2020.1716052)
- Effects on positive affect were strongest when momentary affect was measured **immediately** after the exercise. Optimism improved only when it was measured as specific *positive future expectations*, not as a general life orientation. "Descriptive results indicate no substantial follow-up effects." The authors suggest BPS "might be thought of as a mood/expectation induction procedure" — [OpenAlex](https://api.openalex.org/works/doi:10.1080/17439760.2020.1716052)
- Caveats: this is the stricter of the two meta-analyses (RCTs only, with timing coded), so it gives a more conservative picture than P1.

**P3. Meevissen YMC, Peters ML, Alberts HJEM. (2011). Become more optimistic by imagining a best possible self: effects of a two week intervention. *Journal of Behavior Therapy and Experimental Psychiatry* 42(3): 371–378.** DOI: 10.1016/j.jbtep.2011.02.012 (PMID 21450262) — [Abstract]
- Study type: randomized controlled experiment. BPS imagery was compared with imagining daily activities (DA, the control condition).
- Protocol (useful as a template): participants built their BPS across **3 domains: personal, relational and professional**. They practiced the imagery **5 min per day for 2 weeks**. Outcomes were measured after 1 session, after 1 week and after 2 weeks — [Europe PMC](https://europepmc.org/article/MED/21450262)
- Findings: BPS led to significantly larger increases in optimism than DA, both after one session and over two weeks. The effect held after controlling for the change in positive mood, so it is not just a mood effect — [Europe PMC](https://europepmc.org/article/MED/21450262)
- Caveats: outcomes were self-report only (the authors note this). The sample size and effect sizes were not in the abstract (see Gaps). The sample was a university population.
- Related, outside the 12: King 2001's BPS health-outcome study is already covered by the journaling researcher. Hanssen et al. 2013 (*Pain*, DOI 10.1016/j.pain.2012.08.006, N = 79) used BPS writing plus visualization and found lower pain intensity during a cold pressor task, with the effect mediated by situational catastrophizing — [Europe PMC](https://europepmc.org/article/MED/23084002)

### Inferences
- BPS is a reliable *state* booster: about 1/3 SD on optimism and wellbeing, and about 1/2 SD on positive affect right after the exercise. Durable change probably needs repeated practice (as in P3's daily 2-week dose) or pairing with action steps (Q2/Q3).
- Structuring the vision by life domain (personal, relational, professional) is an established lab protocol and is easy to turn into a product feature.

### Gaps
- P3's N and effect sizes, and P1's heterogeneity statistics and follow-up analyses: I only had the abstracts.
- Neither meta-analysis showed that BPS changes *behavior* or goal attainment. They measured affect and optimism.

---

## Q2. Can positive visions backfire? Fantasy vs. expectation, and why mental contrasting/WOOP fixes it

### Takeaway
Oettingen's research separates two things: positive *expectations* (believing success is likely), which predict effort and success, and positive *fantasies* (enjoying idealized images of the future), which predict *less* effort and worse outcomes. One mechanism is that fantasies drain energy, measured physiologically as a drop in systolic blood pressure. The remedy is mental contrasting: vividly imagine the wish, then imagine the main inner obstacle, then add if-then plans (MCII/WOOP). A meta-analysis finds a small-to-medium effect on goal attainment (g = 0.34, or 0.24 after correcting for publication bias).

### Cited Findings

**P4. Oettingen G, Mayer D. (2002). The motivating function of thinking about the future: Expectations versus fantasies. *Journal of Personality and Social Psychology* 83(5): 1198–1212.** DOI: 10.1037/0022-3514.83.5.1198 (PMID 12416922) — [Abstract + secondary]
- Study type: 4 prospective field and longitudinal studies.
- Samples: graduates looking for a job (Study 1); students with a crush (Study 2); undergraduates before an exam (Study 3); hip-replacement surgery patients (Study 4) — [Europe PMC](https://europepmc.org/article/MED/12416922)
- Findings: positive expectations predicted high effort and successful performance, "but the reverse was true for positive fantasies." Effort and performance were measured weeks or months later, up to 2 years — [Europe PMC](https://europepmc.org/article/MED/12416922)
- A secondary summary (in P5's introduction) reports that more positive romantic fantasies predicted a lower chance of starting a relationship with the crush over the following 5 months — [Kappes & Oettingen 2011, LSE accepted manuscript](https://researchonline.lse.ac.uk/id/eprint/46284/)
- Caveats: the studies are correlational and prospective, not experiments. Per-study Ns and effect sizes were not in the abstract.

**P5. Kappes HB, Oettingen G. (2011). Positive fantasies about idealized futures sap energy. *Journal of Experimental Social Psychology* 47(4): 719–729.** DOI: 10.1016/j.jesp.2011.02.003 — [Full text] (accepted manuscript)
- Study type: 4 randomized lab experiments.
- Study 1: N = 164 female undergraduates, randomized to positive fantasies about wearing high heels (n = 84) or fantasies that questioned that ideal (n = 80). Outcome was the change in systolic blood pressure (SBP) as an index of energization. Condition had a significant effect: F(1,159) = 3.99, p < .05, η² = .024. Estimated SBP change was −1.73 mmHg for positive fantasies versus +0.23 mmHg for questioning fantasies. SBP fell significantly only in the positive-fantasy group — [LSE manuscript](https://researchonline.lse.ac.uk/id/eprint/46284/)
- Study 2: N = 50, positive versus negative fantasies about an essay contest. Positive fantasies produced lower self-reported energization, and the effect held after controlling for irritation (F(1,47) = 4.09, p = .05, η² = .08) — [LSE manuscript](https://researchonline.lse.ac.uk/id/eprint/46284/)
- Study 3: N = 49, positive versus neutral fantasies about the coming week. Positive fantasies led to lower energy (with irritation as a covariate, F(1,37) = 10.52, p = .003, η² = .22) and to lower self-reported accomplishment one week later (t(38) = 2.00, p = .05, η² = .10) — [LSE manuscript](https://researchonline.lse.ac.uk/id/eprint/46284/)
- Study 4: N = 80. The energy drop was larger when the fantasy addressed a more pressing need (thirsty participants fantasizing about drinking) — [LSE manuscript](https://researchonline.lse.ac.uk/id/eprint/46284/)
- Caveats: small student samples, short-term outcomes, and in Study 3 accomplishment was self-reported. This is the mechanism study for the backfire effect, not a clinical trial.
- Related, outside the 12: Kappes & Oettingen 2012 (*PSPB*, DOI 10.1177/0146167212446163) found that positive fantasies also make people prefer information about pros over cons before they have committed to a goal, which could lead to poor decisions — [Europe PMC](https://europepmc.org/article/MED/22649113)

**P6. Oettingen G. (2012). Future thought and behaviour change. *European Review of Social Psychology* 23(1): 1–63.** DOI: 10.1080/10463283.2011.643698 — [Abstract]
- Study type: major narrative review that lays out Fantasy Realisation Theory (FRT).
- Claims: "counter to what the popular self-help literature proposes, positive thinking can be detrimental to effort and success if it comes in the form of fantasies… rather than beliefs (expectations)." Mental contrasting of future and reality produces active goal pursuit when expectations of success are **high** and active goal *disengagement* when they are **low**. The review describes mental contrasting as a "content-free, time- and cost-effective metacognitive strategy" — [OpenAlex](https://api.openalex.org/works/doi:10.1080/10463283.2011.643698)
- Caveats: the review is written by the developer of the method (allegiance risk). Effect sizes come from the separate meta-analyses below.

**P7. Wang G, Wang Y, Gai X. (2021). A meta-analysis of the effects of mental contrasting with implementation intentions on goal attainment. *Frontiers in Psychology* 12: 565202.** DOI: 10.3389/fpsyg.2021.565202 (PMID 34054628, PMC8149892) — [Full text]
- Study type: meta-analysis, random effects.
- Sample: 21 studies, 24 independent effect sizes, N = 15,907 — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/)
- Main effect of MCII on goal attainment: g = 0.336 (small to medium). Heterogeneity was significant at a medium level — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/)
- Moderator: interventions delivered through participant–experimenter interaction had larger effects (g = 0.465) than those delivered only through written documents (g = 0.277) — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/)
- Publication bias: Egger's test was significant (t = 5.46, p < .01). Trim-and-fill imputed 8 studies, and the adjusted effect was g = 0.242 (95% CI 0.143–0.342). Fail-safe N = 482 — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/)
- This paper cites Cross & Sheffield (2019), a health-behavior meta-analysis of mental contrasting in adults, which found g = 0.28 (95% CI 0.13–0.43) at up to 4 weeks and g = 0.38 (95% CI 0.20–0.55) at up to 3 months — [Wang et al. 2021, citing Cross & Sheffield 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/) (secondary; I did not read Cross & Sheffield directly).
- Caveats: few studies, so the moderator analyses are fragile. It could not test how effects change over time. The publication bias means the true effect is probably about g ≈ 0.24.

### Inferences
- In a product, a "vision board" or BPS exercise on its own risks becoming pleasant fantasy that lowers drive. The evidence-based design is **vision → obstacle → if-then plan**.
- Mental contrasting also helps people *drop* unrealistic goals (P6). A vision tool that leads someone to say "not this one" is working as intended, not failing.
- Guided delivery (a person, or perhaps an interactive app flow) beats static worksheets in P7. That an interactive *app* counts as "guided" is my extrapolation.

### Gaps
- Per-study effect sizes for P4.
- How WOOP compares head-to-head with BPS on wellbeing: I found no direct comparison in what I read.

---

## Q3. Future-self continuity: does feeling connected to (or seeing) your future self change behavior?

### Takeaway
People who feel similar and connected to their future selves make more future-friendly choices. Experimentally, seeing an age-progressed image of yourself more than doubled hypothetical retirement allocation in one small VR study. Writing a letter to yourself 20 years in the future increased exercise in the days afterward. These effects are real but come from small, short-term studies.

### Cited Findings

**P8. Hershfield HE, Goldstein DG, Sharpe WF, Fox J, Yeykelis L, Carstensen LL, Bailenson JN. (2011). Increasing saving behavior through age-progressed renderings of the future self. *Journal of Marketing Research* 48(SPL): S23–S37.** DOI: 10.1509/jmkr.48.spl.s23 (PMID 24634544, PMC3949005) — [Full text]
- Study type: 4 randomized experiments (1, 2, 3A, 3B). They used immersive virtual reality (VR) and, in the later studies, web-based age-progressed photos.
- Study 1: N = 50 (33 women, mean age 20.13). Participants saw their own aged face (future self) or their current face on a VR avatar. They then split a hypothetical **$1,000** among 4 options. The future-self group put **$172** (SD 214) into a retirement account versus **$80** (SD 130) for the current-self group: t(48) = 1.83, p = .035 one-tailed, d = .519 — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3949005/)
- Across all four studies, people who interacted with their virtual future self showed "an increased tendency to accept later monetary rewards over immediate ones." Study 3A moved the method online with ordinary photos, and Study 3B used a community sample — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3949005/)
- Caveats: the decisions were hypothetical, Study 1 was small, and its significance relied on a one-tailed test. There was no long-term follow-up of real saving.

**P9. Hershfield HE. (2011). Future self-continuity: How conceptions of the future self transform intertemporal choice. *Annals of the New York Academy of Sciences* 1235: 30–43.** DOI: 10.1111/j.1749-6632.2011.06201.x (PMC3764505) — [Full text]
- Study type: narrative review (theory, neuroimaging and behavioral studies).
- Core claim: people are more willing to make choices that benefit their future selves "when the future self shares similarities with the present self, when it is viewed in vivid and realistic terms, and when it is seen in a positive light" — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3764505/)
- Neural evidence the review summarizes: participants whose brain activation differed most between thinking about their current and future selves had the steepest temporal discounting (Ersner-Hershfield et al. 2009, as summarized in P8 and P9) — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3949005/)
- Caveats: a review by the main proponent. The three levers (similarity, vividness, positivity) come from mixed-quality studies.

**P10. Rutchick AM, Slepian ML, Reyes MO, Pleskus LN, Hershfield HE. (2018). Future self-continuity is associated with improved health and increases exercise behavior. *Journal of Experimental Psychology: Applied* 24(1): 72–80.** DOI: 10.1037/xap0000153 (PMID 29595304) — [Abstract]
- Study type: Study 1 was correlational. Study 2 was a randomized experiment.
- Study 1: people who felt more similar and connected to their future self reported better subjective health on a variety of measures — [Europe PMC](https://europepmc.org/article/MED/29595304)
- Study 2: participants wrote a **letter to themselves either 3 months or 20 years in the future**. People in the 20-year condition, whose sense of continuity with their distant future self was enhanced, **exercised more in the days after** the writing task — [Europe PMC](https://europepmc.org/article/MED/29595304)
- Caveats: Ns and effect sizes were not in the abstract. The behavioral follow-up lasted only days. Exercise was probably self-reported (not confirmed).

### Inferences
- A product feature such as "write a letter from or to your 20-years-older self" or "see your aged face" has direct experimental precedent. The *distant* horizon (20 years) is what mattered in P10, compared against 3 months.
- Visions should feel *realistic and connected* to the present self (P9), which fits the mental-contrasting idea of grounding a vision in present reality (Q2).

### Gaps
- Ns and effect sizes for P10.
- Replications with real money or long-term behavior: I did not locate any in this search, so I cannot say whether they exist.

---

## Q4. How should you imagine the future: outcome vs. process simulation?

### Takeaway
Imagining the *process* (the steps, the study habits) beats imagining only the *outcome* (the good grade). Process simulation improved both studying and grades. The improvement in grades worked through better planning and lower anxiety. Envisioning only the successful outcome, as self-help books often recommend, did not help.

### Cited Findings

**P11. Pham LB, Taylor SE. (1999). From thought to action: Effects of process- versus outcome-based mental simulations on performance. *Personality and Social Psychology Bulletin* 25(2): 250–260.** DOI: 10.1177/0146167299025002010 — [Abstract + secondary]
- Study type: randomized field experiment with college freshmen.
- Protocol: for **5–7 days before a midterm**, students mentally simulated either the *process* of doing well (good study habits), the desired *outcome* (getting a good grade), or both. A self-monitoring control group was included — [OpenAlex](https://api.openalex.org/works/doi:10.1177/0146167299025002010)
- Findings: "process simulation enhanced studying and improved grades." The effect on grades was mediated by more planning and less anxiety — [OpenAlex](https://api.openalex.org/works/doi:10.1177/0146167299025002010)
- Secondary support: Taylor, Pham, Rivkin & Armor (1998, *American Psychologist* 53: 429–439, DOI 10.1037//0003-066x.53.4.429) summarize this research program. Simulating the process for reaching a goal "produced progress," while "envisioning successful completion of a goal… recommendations derived from the self-help literature — did not" — [Europe PMC](https://europepmc.org/article/MED/9572006)
- Caveats: one student exam context. The N and exact grade differences were not in the abstracts I read. A later conceptual replication in online courses (Alghazo et al. 2020) found mixed results: process simulation helped on assignments but not on midterm tests — [OpenAlex](https://doi.org/10.23947/2334-8496-2020-8-si-37-47)

### Inferences
- A vision is the *destination*. The daily simulation should rehearse the *route*: specific actions, settings and obstacles.

### Gaps
- P11's sample size and effect sizes: no full text was available.

---

## Q5. Vision in organizations: does a leader's articulated vision change performance?

### Takeaway
In a controlled lab simulation, a leader's vision on its own only weakly affected performance quality, although it significantly changed attitudes. *Implementing* the vision through concrete task cues drove both the quality and quantity of performance, by raising people's self-set goals and self-efficacy. Later work shows that framing matters: promotion versus prevention appeals should match the follower's orientation.

### Cited Findings

**P12. Kirkpatrick SA, Locke EA. (1996). Direct and indirect effects of three core charismatic leadership components on performance and attitudes. *Journal of Applied Psychology* 81(1): 36–51.** DOI: 10.1037/0021-9010.81.1.36 — [Abstract]
- Study type: lab simulation with a fully crossed experimental design. Vision, vision implementation (task cues) and charismatic communication style were each manipulated. Two trained actors played the leader.
- Sample: N = 282 upper-level business students doing a simulated production task — [OpenAlex](https://api.openalex.org/works/doi:10.1037/0021-9010.81.1.36)
- Findings: a vision of high quality "weakly affected performance quality but significantly affected many attitudes." Vision implementation through task cues affected both performance quality and quantity. Charismatic style affected only how charismatic the leader was perceived to be. In a path analysis, vision and implementation each raised **self-set goals and self-efficacy**, which in turn raised performance — [OpenAlex](https://api.openalex.org/works/doi:10.1037/0021-9010.81.1.36)
- Caveats: a lab task with students, so generalizing to real organizations or to personal visions is an extrapolation.
- Related, outside the 12: Stam, van Knippenberg & Wisse (2010, *Journal of Organizational Behavior* 31(4): 499–518, DOI 10.1002/job.624) ran two experiments. Prevention-framed visions led to better performance for prevention-focused followers, and promotion-framed visions for promotion-focused followers — [OpenAlex](https://doi.org/10.1002/job.624)

### Inferences
- The same pattern shows up in personal and organizational research: **vision mainly shifts attitudes and expectations. Performance comes from translating the vision into goals and concrete cues.** This matches P7 (MCII) and P11 (process simulation).

### Gaps
- I did not find a meta-analysis of leader vision effects within this search budget.

---

## Top 10 facts (plain language)

1. **Imagining your best possible future reliably lifts mood and optimism, but only by a small-to-moderate amount** (about 0.3 SD for wellbeing and optimism, 0.5 SD for positive affect). — P1 Carrillo 2019 (29 studies, N = 2,909)
2. **The boost mostly fades unless you repeat it.** The strictest meta-analysis found effects strongest right after the exercise and "no substantial follow-up effects." — P2 Heekerens & Eid 2021 (34 RCTs)
3. **5 minutes a day for 2 weeks, imagining your future self in personal, relational and professional life, raised optimism more than a control exercise**, and not just through mood. — P3 Meevissen 2011
4. **Daydreaming about an ideal future can backfire.** Positive *fantasies* predicted less effort and worse outcomes over weeks to 2 years, while positive *expectations* predicted success. — P4 Oettingen & Mayer 2002
5. **Fantasizing about the ideal outcome literally lowers your energy.** Systolic blood pressure dropped, and people got less done the following week. — P5 Kappes & Oettingen 2011
6. **The fix is to contrast the wish with the obstacle, then plan "if X, then I'll do Y" (WOOP/MCII).** It improves goal attainment (g ≈ 0.34, or about 0.24 after bias correction), and works best when guided interactively. — P7 Wang 2021 (N = 15,907)
7. **Mental contrasting also helps you let go of goals you are unlikely to reach.** Disengaging from those is a feature, not a failure. — P6 Oettingen 2012
8. **Seeing an aged photo of yourself made people put more than twice as much hypothetical money into retirement** ($172 vs $80 of $1,000). — P8 Hershfield et al. 2011
9. **Writing a letter to your self 20 years from now (versus 3 months) led people to exercise more in the following days.** — P10 Rutchick et al. 2018
10. **Rehearse the route, not just the destination.** Simulating study steps improved grades, while picturing the good grade did not. Similarly, a leader's vision alone barely moved performance until it was turned into concrete task cues and goals. — P11 Pham & Taylor 1999; P12 Kirkpatrick & Locke 1996

## Practical protocol suggested by the evidence
(EXTRAPOLATION means I combined findings or the exact parameter was not tested directly.)

1. **Write the vision (BPS), once, 15–20 minutes.** Picture life going as well as it reasonably could "after working hard," across 3 domains: personal, relationships, work. — P1, P3. The 15–20 minute duration is an EXTRAPOLATION (typical lab dose; P1 suggests shorter total practice may be fine).
2. **Make the future self vivid, realistic and connected to you now.** Optionally, write a letter to or from yourself 20 years ahead, or look at an age-progressed photo. — P8, P9, P10
3. **Immediately add mental contrasting (WOOP).** For each domain, name the single most important *inner* obstacle, then write "If [obstacle], then I will [action]." Never stop at the pleasant vision alone. — P4, P5, P6, P7
4. **Reality check.** If expected success is low after contrasting, it is fine to revise or drop that part of the vision. — P6
5. **Daily practice: 5 minutes of imagery for 2 weeks**, focusing on the *process* (tomorrow's concrete steps) more than the end state. — P3 (dose), P11 (process). Combining the two is an EXTRAPOLATION.
6. **Turn the vision into goals and cues**: self-set goals, environmental task cues, small next actions. — P12, P7. Applying a leadership finding to individuals is an EXTRAPOLATION.
7. **Prefer guided or interactive delivery to a static worksheet.** — P7 (experimenter-guided g = 0.465 vs document g = 0.277). That an interactive app counts as "guided" is an EXTRAPOLATION.
8. **Refresh periodically** (for example, monthly or quarterly re-writing with WOOP), because BPS effects fade. — P2. The refresh interval is an EXTRAPOLATION and was not tested.
9. **Expectations:** expect a small, real lift in optimism and goal follow-through, not a transformation. — P1, P2, P7
