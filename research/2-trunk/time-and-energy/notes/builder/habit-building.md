# Habit Building: Research Notes (12 papers)

Time & Energy > Builder skill: **Habit building**. This covers forming good habits and breaking bad ones, automaticity, cues and context, habit stacking (tying a new action to an existing routine), and how long habits take to form, for adults.

Compiled: 2026-12-18.

**How the papers were read:**
- Abstracts were pulled from Europe PMC (REST API) and OpenAlex for all 12 papers.
- **Full text was read** for:
  - Singh et al. 2024 (PMC)
  - Buyalskaya et al. 2023 (PMC)
  - Milkman et al. 2021 (PMC)
  - Gardner, Lally & Wardle 2012 (PMC page, read via fetch summary)
- Wiley full texts (Lally 2010, Keller 2021) returned HTTP 403. Lally details beyond the abstract come from Singh 2024 and Gardner 2012, which both report its numbers.
- The Adriaanse 2011 PDF downloaded but could not be text-extracted, so that paper is abstract-only.
- Tags: [Full text], [Abstract], [Abstract + secondary] (abstract plus numbers reported in another paper I read), [Secondary].

**Honest note on the evidence:**
- The "how long does a habit take" literature is **small**. Singh 2024 found only **4 studies** that actually timed habit formation, and most included studies were rated high risk of bias.
- Nearly all habit-strength data are **self-reported automaticity**, using the SRHI or its automaticity sub-scale, the SRBAI.
- The two big objective datasets (Buyalskaya: gym check-ins and hospital hand-hygiene sensors; Milkman: gym check-ins) are observational or nudge studies, not habit-training trials.
- "Habit stacking" is a popular term, not a research term. The closest research concepts are **routine-based cues** and **placement within an existing routine** (Judah 2013; Keller 2021).

**Words used in these notes:**
- **Automaticity:** doing something without having to think about or decide it. This is the core feature of a habit.
- **Cue / context:** the time, place, preceding action, or situation that triggers the habit.
- **SRHI / SRBAI:** self-report questionnaires that measure habit strength and automaticity.
- **Asymptote / plateau:** the point where automaticity stops increasing.
- **Implementation intention:** an "if-then" plan of the form "If situation X, then I will do Y".

---

## Part A: The 12 papers

### 1. Lally et al. (2010): How are habits formed (the landmark "66 days" study)
- **Citation:** Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010). How are habits formed: Modelling habit formation in the real world. *European Journal of Social Psychology, 40*(6), 998–1009. https://doi.org/10.1002/ejsp.674. Published online in 2009; the print volume is 2010. **[Abstract + secondary]** The numbers 66 days and 18–254 come from the Singh 2024 and Gardner 2012 full texts.
- **Type:** Prospective, observational, real-world study. No control group.
- **Sample:** 96 volunteers (described as undergraduates in Buyalskaya 2023's introduction). 82 gave enough data to analyse. The curve model fitted 62 people, 39 of them well.
- **Protocol:**
  - Each person chose one eating, drinking or activity behaviour to do daily in the same context (e.g., "after breakfast") for **12 weeks (84 days)**.
  - Each day they logged whether they did it and completed SRHI automaticity items.
  - An asymptotic curve was fitted to each person's data.
- **Key findings:**
  - Automaticity rose along an **asymptotic curve**: quick gains early, then a plateau.
  - Time to reach 95% of each person's plateau ranged from **18 to 254 days**, with a **median of 66 days** (reported in [Singh 2024](https://doi.org/10.3390/healthcare12232488) and [Gardner 2012](https://doi.org/10.3399/bjgp12X659466)).
  - **"Missing one opportunity to perform the behaviour did not materially affect the habit formation process"** (abstract).
  - Doing the behaviour more consistently was linked to better model fit.
  - Gardner 2012 adds that a simple action (drinking water) plateaued sooner than a more effortful one (50 sit-ups).
- **Caveats:**
  - Small sample, and self-selected behaviours.
  - Automaticity was self-reported.
  - About a third of the 96 did not yield usable curves.
  - The 254-day upper value is an extrapolation beyond the 84-day observation window.
  - It is not an intervention trial.

### 2. Singh et al. (2024): Time to form a habit (systematic review and meta-analysis)
- **Citation:** Singh, B., Murphy, A., Maher, C., & Smith, A. E. (2024). Time to form a habit: A systematic review and meta-analysis of health behaviour habit formation and its determinants. *Healthcare, 12*(23), 2488. https://doi.org/10.3390/healthcare12232488 (PMID 39685110; PMC11641623). **[Full text]**
- **Type:** Systematic review plus meta-analysis of experimental studies. Six databases were searched, and quality was rated with the PEDro scale.
- **Sample:** **20 studies, 2,601 participants.** Mean ages ranged from 21.5 to 73.5 years. Study sizes ranged from 20 to 537 (median 103).
- **Behaviours studied:** physical activity (8 studies), healthy diet (8), flossing (3), drinking water (2), microwaving a dishcloth (2), vitamins (1), and reducing sedentary time (1).
- **Key findings:**
  - Only **4 studies** timed habit formation:
    - **Keller 2021:** median **59 days** (range 4–335), and only **23%** of participants reached the habit threshold.
    - **Lally 2010:** median **66 days** (range 18–254).
    - **Lally 2008:** self-reported mean **91 days** (SD 55).
    - **Fournier 2017 (stretching):** mean **106 days** when done in the morning vs **154 days** in the evening.
  - Pooled change in habit strength from before to after the intervention: **SMD 0.69 (95% CI 0.49–0.88)**, based on 12 studies and 19 arms, with **I² = 87%** (very high heterogeneity).
  - Factors linked to stronger habits included:
    - frequency
    - **morning timing**
    - **choosing the habit yourself** (vs being assigned one)
    - enjoyment and positive feelings about the behaviour
    - specific plans and a stable context
  - **Time cues and routine cues worked about equally** (Keller 2021).
  - The authors explicitly reject the "21 days" claim.
- **Caveats:**
  - **11 of 20 studies were high risk of bias.**
  - The pooled effect is a before-vs-after change, not a comparison against a control group.
  - Heterogeneity was very high.
  - Few studies covered each behaviour.

### 3. Wood & Rünger (2016): Psychology of habit (Annual Review)
- **Citation:** Wood, W., & Rünger, D. (2016). Psychology of habit. *Annual Review of Psychology, 67*, 289–314. https://doi.org/10.1146/annurev-psych-122414-033417 (PMID 26361052). **[Abstract]**
- **Type:** Narrative review covering the cognitive, motivational and neurobiological sides of habit.
- **Key points:**
  - People tend to repeat the same behaviours in **recurring contexts**.
  - Habits form *as a by-product* of pursuing goals by repeating the same response in a given context.
  - Habits are the **efficient default mode** of responding and work alongside deliberate goals.
  - People tend to infer that frequent habitual behaviour must have been intended.
  - The review applies habit research to stress, addiction, and health and consumer interventions.
- **Companion theory paper:** Wood, W., & Neal, D. T. (2007). A new look at habits and the habit-goal interface. *Psychological Review, 114*(4), 843–863. https://doi.org/10.1037/0033-295X.114.4.843 **[Abstract]**. Its abstract says:
  - Habits come from slowly learned links between a response and features of its context (physical settings, preceding actions).
  - Once formed, **seeing the context triggers the response without a mediating goal**.
  - The links **do not shift appreciably with current goals or with occasional counter-habitual responses**.
  - Habit change therefore requires managing the cues. (Listed here as background, not as one of the 12.)
- **Caveats:** Theory and review papers with no new data. Specific numbers were not verified.

### 4. Gardner, Lally & Wardle (2012): Making health habitual (BJGP)
- **Citation:** Gardner, B., Lally, P., & Wardle, J. (2012). Making health habitual: The psychology of "habit-formation" and general practice. *British Journal of General Practice, 62*(605), 664–666. https://doi.org/10.3399/bjgp12X659466 (PMID 23211256; PMC3505409). **[Full text]** (read via a fetch summary of the PMC page).
- **Type:** Debate and analysis article for GPs. It is a practice paper, not a review.
- **Key content:**
  - Advice that relies on conscious motivation fades over time. Habits keep going when motivation drops.
  - It cites Lally's **66-day** plateau and says that missing an occasional day did not derail the process.
  - It cites a weight-loss trial (Lally et al. 2008) using a leaflet of 10 simple habits vs a waiting list:
    - At 8 weeks: **about 2 kg vs 0.4 kg** lost.
    - At 32 weeks: completers had lost **3.8 kg**.
  - It traces the **"21 days" myth** to Maltz (1960), who made anecdotal observations of plastic-surgery patients.
  - Advice to patients:
    - Choose the behaviour yourself.
    - **Add a new behaviour rather than try to "not do" something.**
    - Start small.
    - Use a stable cue inside an existing routine.
    - Don't vary the behaviour.
    - Expect about **10 weeks** of effort.
  - Box 1 is a patient handout:
    - Pick a goal.
    - Pick a simple daily action.
    - Choose a time and place you encounter every day.
    - Do the action every time you meet that cue.
    - It says that "within 10 weeks you should find you are doing it automatically".
    - It comes with a 10-week tick sheet and a weekly automaticity rating from 1 to 10.
- **Caveats:**
  - It is an opinion and practice piece.
  - The trial it relies on is small and early.
  - The larger trial it mentions (10 Top Tips) had no results at the time.
  - Some recommendations come from the authors' clinical experience.

### 5. Gardner (2015): A review and analysis of the use of "habit"
- **Citation:** Gardner, B. (2015). A review and analysis of the use of "habit" in understanding, predicting and influencing health-related behaviour. *Health Psychology Review, 9*(3), 277–295. https://doi.org/10.1080/17437199.2013.876238 (PMID 25207647; PMC4566897). **[Abstract]**
- **Type:** Narrative review drawing on a scoping review.
- **Sample:** **136 empirical studies and 8 literature reviews.**
- **Key findings:**
  - Definitions of "habit" vary and are often not tied to a theory.
  - Proposed definition: habit is **a process in which a stimulus generates an impulse to act, because of a learned stimulus-response link**.
  - Impulses from habit can **compete or combine** with conscious decisions, and they **need not produce behaviour**.
  - **Most habit research is correlational and uses self-report.**
- **Caveats:** It is conceptual. It is useful mainly as a warning that the evidence base is mostly self-report and correlational.

### 6. Verplanken & Wood (2006): Interventions to break and create consumer habits (habit discontinuity)
- **Citation:** Verplanken, B., & Wood, W. (2006). Interventions to break and create consumer habits. *Journal of Public Policy & Marketing, 25*(1), 90–103. https://doi.org/10.1509/jppm.25.1.90. **[Abstract]**
- **Type:** Conceptual and policy review.
- **Key points:**
  - Interventions that change beliefs and intentions are **unlikely to change behaviours that have become habits**.
  - Successful habit change **disrupts the environmental cues** that trigger the habit.
  - **"Downstream-plus" interventions:** give information *when habits are vulnerable*, i.e. during natural context changes such as **moving house or changing jobs**. This is the "habit discontinuity" idea.
  - **"Upstream" interventions:** remove old cues and set up new ones before the behaviour happens.
- **Caveats:**
  - Theoretical, with no new data.
  - A 2025 UK retail analysis (Haggar et al., *Frontiers in Psychology*, https://doi.org/10.3389/fpsyg.2025.1550091; N = 12,968 customers) found **no evidence for habit discontinuity around New Year** for green-product buying. The discontinuity idea is plausible but not proven for every kind of "fresh start".

### 7. Neal, Wood, Wu & Kurlander (2011): The pull of the past (cinema popcorn)
- **Citation:** Neal, D. T., Wood, W., Wu, M., & Kurlander, D. E. (2011). The pull of the past: When do habits persist despite conflict with motives? *Personality and Social Psychology Bulletin, 37*(11), 1428–1437. https://doi.org/10.1177/0146167211419863. **[Abstract]**
- **Type:** Two field experiments.
- **Sample:** Not stated in the abstract (not verified).
- **Protocol:** Participants were given fresh or **stale** (week-old) popcorn. The studies varied the setting (cinema vs a meeting room showing music videos) and which hand they ate with (dominant vs non-dominant).
- **Key findings:**
  - People with strong cinema-popcorn habits **ate equal amounts of stale and fresh popcorn**, and were barely influenced by hunger or liking.
  - This happened **only in the cinema context** (Study 1) and **only when eating with the dominant hand** (Study 2).
  - People with weak habits ate according to how much they liked the popcorn.
  - Practical lesson: **changing the context or making the action awkward breaks the autopilot.**
- **Caveats:** Snack-eating in a single setting. Sample sizes and effect sizes were not verified.

### 8. Buyalskaya et al. (2023): Machine learning on gym and handwashing habits (PNAS)
- **Citation:** Buyalskaya, A., Ho, H., Milkman, K. L., Li, X., Duckworth, A. L., & Camerer, C. (2023). What can machine learning teach us about habit formation? Evidence from exercise and hygiene. *PNAS, 120*(17), e2216115120. https://doi.org/10.1073/pnas.2216115120 (PMID 37068252; PMC10151500; a correction was published at doi:10.1073/pnas.2312763120). **[Full text]**
- **Type:** Observational analysis of large panel datasets. The method ("Predicting Context Sensitivity", using LASSO) measures how predictable each person's behaviour is from their context.
- **Samples:**
  - **30,110 gym-goers:** over 12 million check-ins, a median of 1,525 days observed each, 62% female, median age 34.
  - **3,124 hospital workers:** over 40 million handwashing opportunities, a median of 98 shifts each.
- **Key findings:**
  - **Gym habit:** median time to reach 95% of the predictability plateau was **122–226 days (about 4–7 months)**.
  - **Handwashing habit:** about **9–10 shifts (about 220 washing opportunities), "a couple of weeks"**.
  - **There is no "magic number"**: the time depends on the behaviour.
  - The strongest predictor of going to the gym was **time since the last visit**. For **76%** of people, the longer the gap, the less likely they were to go.
  - The **same-weekday streak** was predictive for **69%** of people.
  - Handwashing compliance on the previous shift positively predicted washing for **100%** of workers.
  - **More predictable (habitual) gym-goers responded *less* to a reward intervention** (p < .001). This mirrors animal findings that habits become insensitive to reward.
- **Caveats:**
  - "Predictability" is a stand-in for habit, not a direct measure of automaticity.
  - Gym-goers with less than a year of data were excluded (28,878 people), so the sample is biased toward people who stuck with it.
  - The handwashing incentive checks had no proper control groups.

### 9. Judah, Gardner & Aunger (2013): Forming a flossing habit
- **Citation:** Judah, G., Gardner, B., & Aunger, R. (2013). Forming a flossing habit: An exploratory study of the psychological determinants of habit formation. *British Journal of Health Psychology, 18*(2), 338–353. https://doi.org/10.1111/j.2044-8287.2012.02086.x (PMID 22989272). **[Abstract]**
- **Type:** Exploratory study with participants assigned to floss either before or after brushing.
- **Sample:** **N = 50.**
- **Protocol:**
  - Everyone received a motivational intervention.
  - Half were told to floss **before** brushing their teeth and half **after**.
  - Flossing was self-reported daily, with automaticity measured at 4 weeks and again at 8 months.
- **Key findings:**
  - Flossing **after** brushing (the new action placed right after an existing routine, i.e. "stacking") tended to produce stronger habits.
  - At **8 months** the after-brushing group had stronger habits and flossed more often.
  - Stronger prospective memory, more past flossing, and a more positive attitude predicted more frequent flossing.
  - **Positive attitudes predicted automaticity independently of repetition.**
- **Caveats:**
  - Small and exploratory; the authors themselves call for more rigorous designs.
  - Self-reported data.
  - Effect sizes were not verified.

### 10. Milkman et al. (2021): Megastudy of gym nudges (Nature)
- **Citation:** Milkman, K. L., Gromet, D., Ho, H., … Duckworth, A. L. (2021). Megastudies improve the impact of applied behavioural science. *Nature, 600*, 478–483. https://doi.org/10.1038/s41586-021-04128-4 (PMID 34880497; PMC8822539). **[Full text]**
- **Type:** "Megastudy": a massive randomized field experiment testing **54 four-week digital programmes** at the same time.
- **Sample:** **61,293 members** of 24 Hour Fitness across 46 US states (65% female, mean age 39).
- **Key findings:**
  - **45%** of the interventions increased weekly gym visits by **9–27%** (0.14–0.40 extra visits per week). The placebo control group averaged 1.48 visits per week.
  - **Top intervention:** a microreward of 125 points (**US$0.09**) for **returning after a missed workout** gave **+0.40 visits per week (+27%)**. That was 16% better than the baseline condition of planning, reminders and micro-incentives.
  - **Only 8%** of interventions had significant effects in the 4 weeks **after** the programme ended (2.5% would be expected by chance).
  - Each extra visit generated during the programme was followed by roughly 0.16–0.46 extra visits afterwards, in line with earlier studies.
  - **Forecasts by impartial judges failed to predict** which interventions would work best.
- **Caveats:**
  - Short programmes (4 weeks) with modest absolute effects.
  - The paper notes that the estimated effects of the winning interventions are probably inflated (the "winner's curse").
  - Gym members who volunteered are not representative of everyone.

### 11. Keller et al. (2021): Routine-based vs time-based cues (RCT)
- **Citation:** Keller, J., Kwaśnicka, D., Klaiber, P., Sichert, L., Lally, P., & Fleig, L. (2021). Habit formation following routine-based versus time-based cue planning: A randomized controlled trial. *British Journal of Health Psychology, 26*(3), 807–824. https://doi.org/10.1111/bjhp.12504 (PMID 33405284). **[Abstract + secondary]** (the range and the 23% figure come from Singh 2024).
- **Type:** RCT.
- **Sample:** **N = 192 adults aged 18–77.**
- **Protocol:**
  - Participants were randomly assigned to link a self-chosen daily nutrition behaviour either to a **daily routine** ("after breakfast") or to a **clock time** ("at 9 am").
  - Daily diaries were kept for 84 days.
- **Key findings:**
  - Among those who formed habits, the median time to peak automaticity was **59 days**. Singh reports a range of **4–335 days**, and says only **about 23%** of participants reached the habit threshold.
  - **Both cue types increased automaticity, with no difference between them.**
  - **Repeatedly carrying out the plan** was the key predictor of automaticity.
- **Caveats:**
  - Self-report.
  - Most participants did not reach a clear plateau within 84 days.
  - Rated low quality (PEDro 5) in Singh 2024.
  - It **does not support the claim that "stacking" on a routine beats a time cue**.

### 12. Adriaanse et al. (2011): Breaking habits with implementation intentions
- **Citation:** Adriaanse, M. A., Gollwitzer, P. M., De Ridder, D. T. D., de Wit, J. B. F., & Kroese, F. M. (2011). Breaking habits with implementation intentions: A test of underlying processes. *Personality and Social Psychology Bulletin, 37*(4), 502–513. https://doi.org/10.1177/0146167211399102. **[Abstract]**
- **Type:** 3 lab experiments.
- **Sample:** Not stated in the abstract (not verified).
- **Protocol:** Participants formed "counter-habitual" if-then plans ("If [critical situation], then I will [alternative] instead of [habit]"). The experiments measured how mentally accessible the habitual vs the alternative response was.
- **Key findings:**
  - In the control condition, the habitual response was more accessible when the critical situation came up.
  - The if-then plans **removed the habit's head start**.
  - **But they did not automatically activate the new response.** Behaviour departs from habit only to the extent that people have **strong goal intentions** for the alternative.
- **Related paper (not one of the 12):** Verhoeven, Adriaanse et al. 2013, *EJSP*, https://doi.org/10.1002/ejsp.1963 **[Abstract]**. It found that making **multiple** if-then plans against snacking **did not work**, whereas a **single** plan did.
- **Caveats:**
  - Lab tasks.
  - Behavioural effect sizes and sample sizes were not verified.

---

## Part B: Top 10 facts (plain language)

1. **There is no magic 21 days.** In the best-known study, a simple daily habit took a median of **66 days** to become as automatic as it would get, with a range of **18–254 days**. (Lally 2010; Gardner 2012 traces the "21 days" claim to a 1960 anecdote.)
2. **Expect about 2–5 months, and wide variation.** Across the few studies that timed habit formation, medians were 59–66 days and means 106–154 days. Individuals ranged from 4 to 335 days. (Singh 2024)
3. **Harder habits take longer.** Gym habits took about **4–7 months** in 30,000 gym-goers, while handwashing at work took about **2 weeks**. (Buyalskaya 2023)
4. **Missing one day doesn't ruin it.** Skipping a single opportunity did not materially affect habit formation. (Lally 2010)
5. **But long gaps do.** The longer since someone's last gym visit, the less likely they were to go (true for 76% of people). The best-performing nudge in a 61,000-person study rewarded **coming back after a miss**. (Buyalskaya 2023; Milkman 2021)
6. **Same cue, every time.** Habits form through repetition in a stable context. Once formed, the context triggers the action without needing a goal. (Wood & Neal 2007; Wood & Rünger 2016)
7. **Tie it to a routine, and put it *after* that routine.** Flossing after brushing built stronger habits than flossing before, and the difference held at 8 months. (Judah 2013) A clock-time cue worked about as well as a routine cue. (Keller 2021)
8. **Strong habits ignore taste and rewards.** Habitual cinema-goers ate stale popcorn as readily as fresh. Highly habitual gym-goers responded less to incentives. (Neal 2011; Buyalskaya 2023)
9. **To break a habit, change or disrupt the context.** The popcorn habit vanished outside the cinema or when eating with the non-dominant hand. Life changes such as moving house or starting a new job are windows for change. (Neal 2011; Verplanken & Wood 2006)
10. **If-then plans loosen a bad habit's grip, but only with real motivation.** Use **one** plan, not many. (Adriaanse 2011; Verhoeven 2013). Most short nudge programmes do **not** last: only 8% of 54 had effects after they ended. (Milkman 2021)

---

## Part C: Practical protocol suggested by the evidence

**Building a habit:**
1. **Pick one simple, self-chosen action that you add, not one you stop.** Self-chosen habits were stronger (Singh 2024). Gardner 2012 advises adding rather than "not doing", and starting small. *The "start small" advice is expert recommendation, not trial-tested.*
2. **Anchor it to a cue you meet every day.** Write it as "After I [existing routine], I will [action]", or as a fixed time. Routine and time cues worked equally well (Keller 2021). Placing the new action *after* the existing one helped for flossing (Judah 2013).
   - *Extrapolation:* calling this "habit stacking" and assuming it works for all behaviours generalises from one small flossing study.
3. **Keep the action the same every time**, with the same place and same form (Gardner 2012; Wood & Neal 2007).
4. **Consider mornings.** Morning stretching formed a habit faster than evening stretching (106 vs 154 days, Fournier 2017, as reported by Singh 2024). *This is a single small study, rated low quality.*
5. **Track it for at least 10 weeks, and plan for 2–6 months.** Use a daily tick sheet and a weekly "how automatic, 1–10" rating, as in the Gardner 2012 handout. For complex habits like exercise, plan for months (Buyalskaya 2023).
6. **Never miss twice.** One miss is harmless (Lally 2010). Long gaps predict dropping off (Buyalskaya 2023). Reward yourself for coming back after a miss (Milkman 2021).
   - *Extrapolation:* the "never miss twice" rule is a reasonable synthesis of these findings, not a tested rule.
7. **Don't rely on willpower nudges alone.** Most 4-week programmes faded once they ended (Milkman 2021). The goal is repetition in a stable context until the behaviour becomes automatic.

**Breaking a habit:**
1. **Find the cue** (place, time, preceding action, people) and **remove it or change it** (Verplanken & Wood 2006; Neal 2011).
2. **Add friction or awkwardness**, such as using the non-dominant hand, a different route, or a different room. This disrupted automatic eating in Neal 2011. *Applying this beyond snacking is an extrapolation.*
3. **Use life transitions** (a move, a new job, a new term) to install new routines (Verplanken & Wood 2006). *Evidence for "fresh start" dates like New Year is mixed (Haggar 2025).*
4. **Write one if-then replacement plan:** "If [cue], then I will [alternative] instead." Pair it with a genuine wish to change. Use one plan, not many (Adriaanse 2011; Verhoeven 2013).

**Not verified / gaps:**
- Sample sizes for Neal 2011 and Adriaanse 2011.
- Keller 2021 group sizes and attrition.
- Lally 2010 numbers broken down by type of behaviour.
- The 10 Top Tips trial outcomes, which are not covered here.
- No RCT has directly tested "habit stacking" as marketed.
