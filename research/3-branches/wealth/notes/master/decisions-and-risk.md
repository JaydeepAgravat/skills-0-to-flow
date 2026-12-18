# Decisions & Risk in Money (Wealth — Master)

Educational content only — not personalized financial advice. Investing-behavior papers (Barber & Odean, disposition effect, myopic loss aversion) and generic critical-thinking debiasing (Morewedge 2015, Sellier 2019, premortem) are covered by other researchers and only cross-referenced here.

Status: complete — 12 entries.

## Paper entries

### 1. Kahneman & Tversky (1979). Prospect theory [Full text]
- **Citation:** Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. *Econometrica*, 47(2), 263–292. https://doi.org/10.2307/1914185 (full text read via JSTOR copy at http://www.dklevine.com/archive/refs47656.pdf)
- **Study type:** Landmark theory paper backed by hypothetical-choice questionnaires.
- **Sample:** Students and university faculty. Each problem was answered by roughly 66–95 people (e.g., N=72, 95, 66, 70, 68). Stakes were in Israeli pounds, scaled against a median monthly net family income of about 3,000. The authors say groups at Stockholm and Michigan gave "essentially identical" results.
- **Protocol:** Paired hypothetical choices between gambles that test expected-utility axioms.
- **Key findings:**
  - Certainty effect (Allais-type). 82% chose a sure 2,400 over (2,500 at .33 / 2,400 at .66 / 0 at .01). But 83% preferred (2,500, .33) over (2,400, .34) once neither option was certain (Problems 1–2).
  - Reflection effect. 80% took a sure 3,000 over (4,000, .80). Flip the signs to losses and 92% chose the gamble (−4,000, .80) over a sure −3,000 (Problems 3/3').
  - Framing / isolation. Given +1,000, 84% chose a sure +500 over a 50% chance of +1,000. Given +2,000, 69% chose a 50% chance of −1,000 over a sure −500 (Problems 11–12). Final wealth is the same in both, yet the choices flip.
  - The value function is defined on gains and losses from a reference point. It is concave for gains, convex for losses, and "steeper for losses than for gains". Decision weights replace probabilities, and low probabilities are overweighted. The authors say this may explain the appeal of both insurance and gambling.
  - Probabilistic insurance (pay half the premium for a 50% chance of coverage) was rejected by 80% of 95 Stanford students.
- **Caveats:** Answers were hypothetical with no real money. Samples were small, convenience groups of students and faculty. It is descriptive, not prescriptive. The 1979 paper did not estimate a numeric loss-aversion coefficient.

### 2. Tversky & Kahneman (1992). Cumulative prospect theory [Abstract + secondary]
- **Citation:** Tversky, A., & Kahneman, D. (1992). Advances in prospect theory: Cumulative representation of uncertainty. *Journal of Risk and Uncertainty*, 5(4), 297–323. https://doi.org/10.1007/BF00122574
- **Study type:** Theory plus a lab experiment that estimates parameters.
- **Sample / protocol (from Brown et al. 2024, which describes it):** 25 graduate students gave certainty equivalents for gambles over gains and losses. Parameters were fitted to each person.
- **Key findings:** The often-cited median loss-aversion coefficient is **λ = 2.25**: losses weigh about 2.25 times as much as equal gains. Brown et al. stress that "no mean nor statistic of dispersion was reported" ([Brown et al. preprint, p. 3](https://backoffice.biblio.ugent.be/download/8756103/8756105)). Brown et al. also give the value-function form as v(x)=x^α for gains and v(x)=−λ(−x)^β for losses. Cumulative prospect theory applies probability weights to ranked outcomes (rank-dependent weighting), so the model also handles uncertainty and many-outcome prospects.
- **Caveats:** Tiny student sample. λ = 2.25 is a median, reported without dispersion. The exact curvature and weighting parameters (often quoted as α=β≈0.88, γ≈0.61 for gains, δ≈0.69 for losses) were **not checked against the primary text in this session**, so treat them as unverified.

### 3. Brown, Imai, Vieider & Camerer (2024). Meta-analysis of loss aversion [Full text, preprint version + published abstract]
- **Citation:** Brown, A. L., Imai, T., Vieider, F. M., & Camerer, C. F. (2024). Meta-analysis of empirical estimates of loss aversion. *Journal of Economic Literature*, 62(2), 485–516. https://doi.org/10.1257/jel.20221698 (full-text preprint dated June 2, 2022, read at https://backoffice.biblio.ugent.be/download/8756103/8756105)
- **Study type:** Bayesian hierarchical meta-analysis across disciplines.
- **Sample:** 607 estimates of λ from 150 articles published 1992–2017, covering economics, psychology, neuroscience and other fields.
- **Key findings:**
  - Preferred mean **λ = 1.955**, 95% credible interval [1.820, 2.102] (published abstract; the preprint gives [1.820, 2.105]).
  - The raw distribution is right-skewed. Across 522 data points the median is **1.69** and the mean 1.97. Aggregate-level estimates had a mean of 1.95 and a median of 1.52.
  - A simpler model put the overall mean at 1.809 (CrI 1.740–1.878).
  - A publication-bias correction model gives about **1.742** (CrI 1.674–1.811). Unpublished papers come out about 0.25 lower. The authors suggest that researchers worried about publication bias use λ ≈ 1.73–1.74.
  - Few design features change the estimates much. Non-university samples, field experiments and individual-level means are linked to modestly *higher* λ.
- **Caveats:** Mostly published studies. The usual funnel-plot tools fit poorly because λ is bounded at zero and skewed. Study quality was coded with conventional methods, not Cochrane risk-of-bias. Studies run after 2017 are not included. The paper summarises λ estimates and does not settle whether loss aversion holds in every context (see Gal & Rucker).

### 4. Gal & Rucker (2018). "The loss of loss aversion" [Abstract]
- **Citation:** Gal, D., & Rucker, D. D. (2018). The loss of loss aversion: Will it loom larger than its gain? *Journal of Consumer Psychology*, 28(3), 497–516. https://doi.org/10.1002/jcpy.1047
- **Study type:** Critical narrative review. It is not a meta-analysis.
- **Sample:** None. It is a review of the existing literature.
- **Key claims (abstract):** The authors conclude that "current evidence does not support that losses, on balance, tend to be any more impactful than gains." They argue that loss aversion persists as a general principle partly for sociology-of-science reasons. They call for a "more contextualized perspective": losses outweigh gains under some conditions but not as a universal law.
- **Caveats:** Only the abstract was read. Specific examples (e.g., small-stakes gambles, endowment-effect reinterpretations) are not verified here. The paper sparked published commentaries and rebuttals, which were not read. Brown et al. 2024 find λ reliably above 1 on average, so the two sources partly conflict: the average estimate is about 1.7–2, but whether that holds in a given context remains disputed.

### 5. Ruggeri et al. (2020). Prospect theory replicated in 19 countries [Full text, author manuscript]
- **Citation:** Ruggeri, K., Alí, S., Berge, M. L., Bertoldo, G., … Folke, T. (2020). Replicating patterns of prospect theory for decision under risk. *Nature Human Behaviour*, 4(6), 622–633. https://doi.org/10.1038/s41562-020-0886-x (author manuscript read via Oxford ORA: https://ora.ox.ac.uk/objects/uuid:9da308a9-010d-4e44-9943-9cbd989e5e01/files/ss1784k89r)
- **Study type:** Large multinational direct replication.
- **Sample:** **N = 4,099** (author manuscript figure) from **19 countries in 13 languages**. Recruited via convenience samples plus paid panels. The authors deliberately avoided psychology-student pools. Participants skewed young.
- **Protocol:** The 1979 K&T items, still hypothetical. Money amounts were rescaled to each country's median net household income (June 2019). All participants answered all items. Two items were dropped: the "trip to England" item and the probabilistic-insurance item.
- **Key findings:**
  - Results replicated for **94% of the 17 choice items** (15/16 testable items = 93.8%).
  - **12 of 13 theoretical contrasts** replicated in pooled data. Split by country, 89% of all contrasts replicated, reaching 100% in some countries.
  - Five of the six behavioural effects replicated in all 19 countries. The **reflection effect** was the exception, with a 73% combined replication rate (items 4 vs 8: 16% of countries).
  - **77% of effect sizes were smaller** than in 1979.
  - A third of participants said they already knew about loss aversion, and another 50% found it intuitively true.
- **Caveats:** Hypothetical choices only. Convenience and online samples with a young skew. Attenuated effects. The author manuscript may differ slightly from the published version (e.g., the exact N).

### 6. Moore & Healy (2008). The trouble with overconfidence [Full text]
- **Citation:** Moore, D. A., & Healy, P. J. (2008). The trouble with overconfidence. *Psychological Review*, 115(2), 502–517. https://doi.org/10.1037/0033-295X.115.2.502 (full text read: https://healy.econ.ohio-state.edu/papers/Moore_Healy-TroubleWithOverconfidence.pdf)
- **Study type:** Theory paper with one incentivized lab experiment.
- **Sample:** 82 Carnegie Mellon University students (mean age 24; 51% men).
- **Protocol:** 18 rounds of 10-item trivia quizzes at easy, medium and hard difficulty. Before and after each quiz, participants gave probability distributions over their own score and the score of a randomly selected previous participant. Beliefs were scored with a quadratic scoring rule, and 5 rounds were paid.
- **Key findings:**
  - The paper separates three kinds of overconfidence: **overestimation** (thinking you scored higher than you did), **overplacement** (thinking you beat others when you didn't) and **overprecision** (being too sure of what you believe).
  - Hard–easy effect. Actual mean scores were 8.86 on easy, 5.92 on medium and 0.71 on hard quizzes. Believed scores were 8.64, 5.93 and 1.50. People underestimated themselves on easy tasks but overplaced (+0.48). They overestimated themselves on hard tasks but underplaced (−1.36).
  - Overprecision was persistent. Intervals people held with 90.5% confidence contained the true score only **73.1%** of the time (binomial p ≈ 6 per million). This held at every difficulty level and in every round.
  - Estimation errors did not shrink over the 18 rounds.
- **Caveats:** Student sample doing trivia, not money decisions. The bridge to money (e.g., over-trading, too-narrow forecast ranges for budgets) is an extrapolation. Investing-specific overconfidence (Barber & Odean) is covered by another researcher.

### 7. Dohmen, Falk, Huffman, Sunde, Schupp & Wagner (2011). Individual risk attitudes [Full text, IZA DP 1730 working-paper version + published abstract]
- **Citation:** Dohmen, T., Falk, A., Huffman, D., Sunde, U., Schupp, J., & Wagner, G. G. (2011). Individual risk attitudes: Measurement, determinants, and behavioral consequences. *Journal of the European Economic Association*, 9(3), 522–550. https://doi.org/10.1111/j.1542-4774.2011.01015.x (working paper read: https://repec.iza.org/dp1730.pdf)
- **Study type:** Large representative survey plus a representative field experiment with real money.
- **Sample:** German Socio-Economic Panel (SOEP), 2004 wave: **22,019 individuals in 11,803 households**. Validation experiment: a representative sample of **450 adults**, run in their homes.
- **Protocol:**
  - Survey wording: "Are you generally a person who is fully prepared to take risks or do you try to avoid taking risks?" Answered on a 0–10 scale (0 = unwilling, 10 = fully prepared). Five domain versions covered car driving, financial matters, leisure/sports, career and health. A hypothetical lottery-investment question was also asked.
  - Experiment: a 20-row choice list between a safe payment and a 50/50 lottery for €300 or €0 (expected value €150). One row was randomly chosen for real payment.
- **Key findings:**
  - The general question predicts paid risk-taking. Answers were significantly linked to the switching point in the experiment, including with controls.
  - About **78%** of experiment participants were risk-averse (took a safe amount under €150 rather than the lottery). About 13% were roughly risk-neutral.
  - Women were less willing to take risks at all ages. Willingness fell with age. Taller people and those with highly educated parents were more willing.
  - Domain answers were strongly but imperfectly correlated with each other.
  - In a "horse race" across stockholding, self-employment, smoking, sports, migration and traffic offences, the general question predicted **all** behaviours, while the lottery measure did not predict smoking, migration or self-employment. The best predictor in each domain was usually the question about that domain (e.g., the financial-matters question for stockholding).
- **Caveats:** Germany only. Results are correlational for behaviour (the authors argue gender, age, height and parental background are plausibly exogenous). Self-report. Lottery stakes were small (€300), so curvature estimates are limited (the authors cite Rabin 2000).

### 8. Arkes & Blumer (1985). The psychology of sunk cost [Secondary]
- **Citation:** Arkes, H. R., & Blumer, C. (1985). The psychology of sunk cost. *Organizational Behavior and Human Decision Processes*, 35(1), 124–140. https://doi.org/10.1016/0749-5978(85)90049-4 (citation details confirmed via Crossref)
- **Study type:** Landmark paper combining questionnaire scenarios and a randomized field experiment.
- **Field experiment (secondary description):** Theater season tickets were sold at **three randomly assigned prices**. Buyers who got either discount **attended fewer events** than full-price buyers. Source: Baliga & Ely (2011), *AEJ: Microeconomics* 3(4), 35–67, http://www.aeaweb.org/articles.php?doi=10.1257/mic.3.4.35, PDF read at https://www.kellogg.northwestern.edu/faculty/baliga/htm/Mnemonomics-%20The%20Sunk%20Cost%20Fallacy%20as%20a%20Memory%20Kludge.pdf. Arkes & Ayton (1999) explain this as people who had "sunk" more money being more motivated to use the tickets.
- **Unverified details:** A web-search summary described the setup as the first 60 season-ticket buyers at the Ohio University Theater, paying a normal $15 or getting a $2 or $7 discount, with full-price buyers using more tickets in the first half of the season. That summary also noted that other sources give the prices as $15/$13/$8. **The primary text could not be read** (the PDF host timed out; the abstract is withheld by the publisher in Semantic Scholar), so treat these specifics as unverified. The well-known questionnaire scenarios (e.g., the double-booked ski trip) were also not verified here.
- **Caveats:** The field sample was small. Baliga & Ely's own lab experiment found a "pro-rata" bias rather than the classic "Concorde" (throwing good money after bad) bias when payoffs were controlled, so the direction and nature of sunk-cost effects depend on context. See Roth et al. for the meta-analytic picture.

### 9. Roth, Robbert & Straus (2015). Sunk-cost effect meta-analysis [Abstract + secondary]
- **Citation:** Roth, S., Robbert, T., & Straus, L. (2015). On the sunk-cost effect in economic decision-making: A meta-analytic review. *Business Research*, 8(1), 99–138 (online 19 Sept 2014). https://doi.org/10.1007/s40685-014-0014-8 (open access, but the full text could not be fetched in this session)
- **Study type:** Meta-analysis.
- **Sample:** **98 effect sizes** of the monetary sunk-cost effect (abstract). Total N, the pooled effect-size value and confidence intervals were **not retrieved**.
- **Key findings (abstract):**
  - There is "clear evidence that the sunk-cost effect emerges". Its size and moderators depend on the decision type: **utilization** decisions (using something already paid for) versus **progress** decisions (continuing to invest in a project).
  - **Time weakens the effect** in utilization decisions.
  - **Older adults are less prone** to the effect than younger adults.
  - A search-engine summary of the paper adds two points: the effect is particularly high in young people and students, and economic education did *not* reliably reduce it. These are **not verified against the full text**.
- **Caveats:** Pooled numbers are unknown here. The literature is mostly hypothetical vignettes. A later, larger organizational meta-analysis on escalation of commitment exists (Sleesman et al. 2012) but was not reviewed.

### 10. Peters, Västfjäll, Slovic, Mertz, Mazzocco & Dickert (2006). Numeracy and decision making [Abstract + secondary]
- **Citation:** Peters, E., Västfjäll, D., Slovic, P., Mertz, C. K., Mazzocco, K., & Dickert, S. (2006). Numeracy and decision making. *Psychological Science*, 17(5), 407–413. https://doi.org/10.1111/j.1467-9280.2006.01720.x
- **Study type:** Four experiments (correlational on numeracy, with framing and format manipulations).
- **Sample:** About 100 students according to the BPS Research Digest summary (https://www.bps.org.uk/research-digest/reasons-do-your-maths-homework, 14 May 2006). Numeracy was measured with 11 probability-maths questions. General intelligence was also measured.
- **Key findings:**
  - Abstract: highly numerate people are more likely to "retrieve and use appropriate numerical principles" and are less susceptible to framing. They draw more precise affective meaning from numbers. The less numerate are swayed more by "irrelevant affective considerations". The numeracy effect was **not due to general intelligence**.
  - Attribute framing (BPS digest): less numerate students rated an exam result better when it was described as "74% correct" than as "26% incorrect". More numerate students were less affected.
  - Ratio bias (BPS digest): **33% of less-numerate vs 5% of more-numerate** students chose to draw from a jar with 9 red beans in 100 (9%) rather than 1 in 10 (10%) for a cash prize.
  - The abstract also notes that the precise affect of the highly numerate "may sometimes lead to worse decisions".
- **Caveats:** Student samples. Exact Ns per study were not verified from the primary text. Correlational design: numeracy was measured, not manipulated.

### 11. Gigerenzer & Hoffrage (1995). Natural frequencies [Full text]
- **Citation:** Gigerenzer, G., & Hoffrage, U. (1995). How to improve Bayesian reasoning without instruction: Frequency formats. *Psychological Review*, 102(4), 684–704. https://doi.org/10.1037/0033-295X.102.4.684 (full text read: https://pages.ucsd.edu/~scoulson/203/GG_How_1995.pdf)
- **Study type:** Theory plus two experiments (within-subject format manipulation).
- **Sample:** Study 1 had **60 paid students** at the University of Salzburg (21 men, 39 women, median age 21) with no knowledge of Bayes' theorem. Each worked through **15 inference problems** (e.g., mammography) presented in probability formats and in frequency formats. Study 2 had 15 students, 24 problems each, and 72 inferences per participant in total.
- **Key findings:**
  - In Study 1, the standard **probability** format produced **16%** Bayesian answers (28% with the "short menu").
  - **Natural frequency** formats produced **46%** (standard menu) and **50%** (short menu), with no instruction.
  - Several thousand solutions were analysed. In probability formats, practice alone did little to increase Bayesian answers.
- **Caveats:** Students only. Even with frequencies, about half of answers were not Bayesian. Money applications (e.g., explaining fund or credit risk as "x out of 100") are an extrapolation.

### 12. Garcia-Retamero & Cokely (2017). Visual aids and risk literacy: systematic review [Abstract]
- **Citation:** Garcia-Retamero, R., & Cokely, E. T. (2017). Designing visual aids that promote risk literacy: A systematic review of health research and evidence-based design heuristics. *Human Factors*, 59(4), 582–627. https://doi.org/10.1177/0018720817690634
- **Study type:** Systematic review plus a conceptual framework.
- **Sample:** **36 publications, 27,885 participants from 60 countries.** Sources were Web of Science, PubMed, PsycINFO, ERIC, Medline and Google Scholar, January 1995 to April 2016.
- **Key findings (abstract):**
  - **Transparent visual aids robustly improved risk understanding** by encouraging deliberation, improving people's self-assessment and reducing biases.
  - Better understanding was followed by better attitudes, intentions, trust and behaviour.
  - Visual aids helped **less numerate and less skilled people the most**.
  - The review gives five categories of design guidelines.
- **Caveats:** The evidence is from health risks, not finance, so applying it to money is an extrapolation. No pooled effect size (narrative synthesis). Only the abstract was read.

## Brief cross-references (not among the 12)
- **Soll, J. B., Milkman, K. L., & Payne, J. W. (2015).** A user's guide to debiasing. In *Wiley Blackwell Handbook of Judgment and Decision Making* (pp. 924–951). https://doi.org/10.1002/9781118468333.ch33 [Abstract]. Sorts debiasing tools into those that **modify the person** (training, decision readiness) and those that **modify the environment** (choice architecture, "cognitive repairs" in organizations).
- **Read, Loewenstein & Rabin (1999), "Choice bracketing".** The Crossref record found was the book reprint: *Elicitation of Preferences* (1999), pp. 171–202, https://doi.org/10.1007/978-94-017-1406-8_7. The original journal article (*J. Risk & Uncertainty*) and its content were not read in this session.
- **Not verified this session (gaps):** Slovic (1987) *Science* on risk perception; Larrick (2004) debiasing chapter; Cokely et al. (2012) Berlin Numeracy Test; Fischhoff. Also covered by other researchers: Barber & Odean, the disposition effect, myopic loss aversion, Morewedge et al. 2015, Sellier et al. 2019, premortem.

## Top 10 facts (plain language)
1. People judge money outcomes as **gains or losses from a reference point**, not as total wealth. They tend to play safe with gains and gamble to avoid sure losses: 80% took a sure 3,000 over a gamble for 4,000, yet 92% gambled to avoid a sure loss of 3,000. (Kahneman & Tversky 1979)
2. On average, **a loss feels about twice as heavy as an equal gain**. The best meta-analytic estimate is about 1.96 (median 1.69; about 1.74 after adjusting for publication bias), slightly below the famous 2.25. (Brown et al. 2024; Tversky & Kahneman 1992)
3. Loss aversion is **not universal**. A prominent review argues that losses don't reliably outweigh gains in every context, so treat "losses loom larger" as a tendency, not a law. (Gal & Rucker 2018)
4. The core patterns of prospect theory **held up in about 4,100 people across 19 countries**: 94% of items replicated. But most effects (77%) were smaller than in 1979. (Ruggeri et al. 2020)
5. People **overweight sure things and small probabilities**. This helps explain why people both buy insurance and buy lottery tickets. (Kahneman & Tversky 1979)
6. Money already spent ("sunk costs") pulls people into continuing. The effect is reliable across 98 effect sizes, fades with time, and is weaker in older adults. (Roth et al. 2015; Arkes & Blumer 1985)
7. The most stubborn form of overconfidence is **being too sure**: answers given with 90% confidence were right only 73% of the time. (Moore & Healy 2008)
8. A single 0–10 question ("How willing are you to take risks in general?") **predicts real risky behaviour**, including stockholding. Asking about financial risk specifically predicts financial behaviour best. (Dohmen et al. 2011)
9. Number skills matter more than IQ for some choices. Less numerate people were far more likely (33% vs 5%) to pick worse odds that "looked" better, and were more swayed by framing. (Peters et al. 2006)
10. Showing odds as **natural frequencies** ("9 out of 100") instead of percentages roughly **tripled correct reasoning** (16% to 46–50%). Clear visual aids help the least numerate most. (Gigerenzer & Hoffrage 1995; Garcia-Retamero & Cokely 2017)

## Practical protocol suggested by evidence (educational only, not financial advice)
1. **Reframe every option in final-wealth terms, and also flip the frame.** Ask both "What does my total look like in each case?" and "Would I choose differently if this were described as a loss instead of a gain?" (Supported: K&T 1979 framing problems; Peters 2006. *Extrapolation:* the benefit of self-reframing as a personal technique was not tested in these papers.)
2. **Discount your own "loss pain" by about half.** When a downside feels about twice as bad as an equal upside, notice that this is the typical loss-aversion weight (λ ≈ 1.7–2), not information about the decision. Evaluate the expected value as well. (Brown et al. 2024. *Extrapolation:* no study here tested this as an intervention, and Gal & Rucker caution that the effect depends on context.)
3. **Convert probabilities into "x out of 100" and draw them** (e.g., an icon array) before deciding on insurance, warranties, lotteries or investments. (Gigerenzer & Hoffrage 1995; Garcia-Retamero & Cokely 2017. *Extrapolation* from health and lab tasks to finance.)
4. **Run a sunk-cost check:** "If I hadn't already spent this, would I start/buy this today?" Waiting a little before re-deciding may help. (Roth et al. 2015 found the effect weakens with time. The question itself is an extrapolation.)
5. **Widen your forecast ranges.** For any budget, timeline or return estimate, give a 90% range and then widen it. In the lab, people's 90% ranges captured the truth only 73% of the time. (Moore & Healy 2008; applying this to money is an *extrapolation*.)
6. **Know your risk profile.** Rate yourself 0–10 on willingness to take financial risk, and compare it with your actual holdings and choices. (Dohmen et al. 2011 validated the measure. Using it as a self-check is an *extrapolation*.)
7. **Build numeracy.** Practise percentages, ratios and base rates. (Peters 2006 is correlational. That training numeracy causes better money decisions is *not established here*.)
8. **Change the environment, not just yourself.** Use defaults, checklists and rules decided in advance. (Soll, Milkman & Payne 2015, abstract-level. Details are covered by the critical-thinking researcher.)
9. Avoid narrow bracketing: evaluate risks **as a portfolio** rather than one at a time. (Read et al. 1999 is *not verified* here. See also myopic loss aversion, covered by the investing researcher.)

Status: COMPLETE (12 entries).
