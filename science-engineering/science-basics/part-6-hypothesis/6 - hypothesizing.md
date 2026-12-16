## Hypothesizing and Confirmation

The term "hypothesis" is frequently bastardized. Confirmation, and its counterpart disconfirmation, are also incredibly misunderstood by the general public. Broadly speaking, a scientific hypothesis is a tentative claim about the world that can be investigated empirically, often derived from a theoretical framework. It might propose a relationship, a mechanism, or an explanation for some phenomenon, from which we derive more specific predictions. For example, "If plants are given more light, they will grow faster" is a hypothesis. It can be wrong, and we can design an experiment to find out whether the observations support it.

It is different in its role from an axiom (a starting assumption in a formal system), a mathematical conjecture, or a proposition that makes no empirically testable claim. In science, the hypothesis has to be expressed precisely enough to allow us to derive observable consequences. The discussion in the [previous essay on data, statistics, and uncertainty](../part-5-data/5%20-%20data_literacy-blogger.html) is relevant here: before we can test our plant-growth hypothesis, we need to decide what counts as light exposure, how growth is measured, which plants are being compared, and what process generated the observations. A verbal hypothesis and a statistical model used to test it are not the same thing.

I'd like to follow this with a few caveats. Scientific practice is often messy, and not defined by one thing such as falsification. Very often, strict falsifiability is not feasible. In practice, this might restrict the applicability of certain testing procedures, such as statistical testing. As Richard McElreath writes in Statistical Rethinking:

> Science is not described by the falsification standard, and Popper recognized that. In fact, deductive falsification is impossible in nearly every scientific context.
>
> - Hypotheses are not models. The relations among hypotheses and different kinds of models are complex. Many models correspond to the same hypothesis, and many hypotheses correspond to a single model. This makes strict falsification impossible.
> - Measurement matters. Even when we think the data falsify a model, another observer will debate our methods and measures. They don’t trust the data. Sometimes they are right. (in addition to issues such as false positives and false negatives, observation error)

So in other words, the scientific method is not reducible to a statistical procedure. Statistical evidence is nevertheless an important feature of the process, and statistical methods can relate hypotheses to data, but they are not sufficient.  

Since modern science relies so heavily on statistical procedures, it is impossible to fully separate hypothesizing from statistical inference. But there is an important distinction between deductive and probabilistic reasoning. If a hypothesis $H$, together with its necessary auxiliary assumptions, logically entails an observation $D$, then failing to observe $D$ under the specified conditions challenges that conjunction. Observing $D$, on the other hand, does not establish $H$, because many competing hypotheses may also entail $D$.

Most scientific tests are not of this strictly deductive sort. A hypothesis, represented using a statistical model, typically makes some observations more probable than others. A result can be unlikely under a hypothesis without being logically impossible. We need ways of reasoning about how compatible the observations are with a hypothesized process, how well competing hypotheses account for the same observations, and what standard of evidence we require before drawing a conclusion. Traditional hypothesis testing and Bayesian confirmation approach these questions somewhat differently.

### Traditional statistical hypothesis testing

#### The null and alternative hypotheses

In a familiar form of frequentist statistical inference, researchers formulate a null hypothesis, denoted $H_0$, and an alternative hypothesis, denoted $H_1$ (or $H_a$).

The null hypothesis is the proposition under which the test calibrates its behavior. It often represents the absence of an effect or departure from a specified value, but it need not. The alternative defines the departures or competing possibilities that the test is designed to detect. The distinction is procedural: the researcher sets up a specified comparison, with a rule for deciding when the data provide sufficient grounds for rejecting the null model.

Return to our plant example. Suppose we randomly assign plants to two different light exposures, maintain comparable growing conditions, and measure their growth over a fixed period. Define $\delta$ as the difference in population mean growth between the high-light and low-light conditions, measured in centimeters. A two-sided test might be formulated as

$$
H_0:\delta=0,
\qquad
H_1:\delta\ne0.
$$

This test asks whether there is evidence of a difference in either direction. Alternatively, if our research question specifically concerns whether more light increases growth, we might specify a directional test:

$$
H_0:\delta\le0,
\qquad
H_1:\delta>0.
$$

A directional or one-sided test should usually be chosen in advance. If we look at the data and then select the direction that produces the most impressive result, we are no longer conducting the same test with the same error guarantees.

Notice that the statistical hypothesis of zero difference in mean growth is narrower than the underlying scientific claim. It says nothing about the proposed physiological mechanism, how individual plants respond, or whether the effect generalizes to other species and environments. Testing a statistical hypothesis requires auxiliary assumptions about the experimental design, measurement, variability, and sampling process. This is the issue of scientific underdetermination again.

#### A test statistic and a distribution under the null

The main idea behind a traditional test is to construct a statistic from the observed data, and ask how that statistic would behave over hypothetical repetitions of the study if the null model were true.

Suppose our experiment produces an estimated difference in mean growth of $\widehat\delta=2$ centimeters, with a standard error of $0.8$ centimeters. Assume for illustration that the design and sample size justify a normal approximation for the estimated difference and the standard error is sufficiently well estimated. Under $H_0:\delta=0$, we can form the standardized test statistic

$$
z=\frac{\widehat\delta-0}{\widehat{\operatorname{SE}}(\widehat\delta)}
=\frac{2}{0.8}=2.5.
$$

Under the null model, $Z$ is approximately standard normal. Our observed difference lies 2.5 estimated standard errors away from the null value. That is the distance measured in units of sampling uncertainty, not in centimeters.

The two-sided p-value is the probability, assuming the null model and the specified sampling or randomization procedure, of obtaining a statistic at least as far from zero as the one observed:

$$
p=P_{H_0}(|Z|\ge2.5)\approx0.0124.
$$

Results at least this extreme would occur in only about 1.24% of repetitions under the specified null model. This is a statement about the incompatibility of the observation with the null model, not a statement that there is a 1.24% chance the null hypothesis is true. These are two different conditional probabilities.

#### Significance levels, errors, and power

How unusual must our result be before we decide to reject the null? In the traditional decision-oriented framework, we can specify a significance level $\alpha$ in advance, for example $\alpha=0.05$. If the p-value falls at or below this level, we reject $H_0$ according to the testing rule. Otherwise, we fail to reject it.

The significance level represents a bound on the long-run probability of making a Type I error, a false rejection when the null hypothesis is true, assuming the test's conditions are satisfied. A test that controls this error at 5% is not making a promise that every individual rejection has only a 5% chance of being wrong.

A Type II error occurs when we fail to reject the null even though an alternative is true. Its probability, $\beta(\delta)$, depends on the particular effect being considered. The statistical power of the test at that effect is $1-\beta(\delta)$.

| Actual state | Reject $H_0$ | Fail to reject $H_0$ |
|---|---|---|
| $H_0$ true | Type I error (false positive) | Correct non-rejection |
| $H_1$ true | Correct rejection | Type II error (false negative) |

With a two-sided 5% normal test, the rejection region is approximately $|Z|\ge1.96$. If the true difference were 2 cm and the standard error were fixed at 0.8 cm, the statistic would be approximately $\mathcal{N}(2.5,1)$; the probability it lands in the rejection region is roughly 71%. In other words, even when this particular effect is present, repeated experiments of the same size would fail to reject the null around 29% of the time under these assumptions.

This is one reason a nonsignificant result cannot simply be interpreted as proof that nothing is going on. An underpowered study may be unable to detect a meaningful effect. If the uncertainty interval remains wide, the data may be consistent with both no effect and scientifically important effects. In contrast, a sufficiently precise estimate clustered near zero can provide evidence against effects of a substantively important size. We can design equivalence tests to investigate that possibility by setting a meaningful tolerance $\Delta$ in advance and testing whether the effect lies within $(-\Delta,\Delta)$.

The choice of a standard is not independent of the consequences of getting things wrong. Holding the study size and design fixed, requiring stronger evidence to reject the null generally lowers the risk of false positives at the cost of a higher risk of false negatives. Increasing sample size or improving measurement and design can help make both kinds of error less likely at a specified alternative.

#### What a rejection actually tells us

In the example, $p\approx0.0124$ falls below $0.05$, so we would reject the null of equal population means under the specified test. But we should also report the effect estimate and uncertainty. The corresponding approximate 95% confidence interval is

$$
2\pm1.96(0.8)\approx[0.43,\;3.57]\text{ cm}.
$$

The estimated effect, sampling uncertainty, and interpretation are substantive parts of the result. A statistically significant difference might be practically trivial, particularly with a huge sample. An important difference may be statistically nonsignificant in a small, noisy study. Neither the p-value nor the confidence interval establishes the validity of the measurements, the causal interpretation, or the credibility of every assumption.

I would also distinguish the p-value as a graded indication of incompatibility with a null model from a binary reject-or-not-reject decision based on a prespecified significance level. These are connected but distinct ideas. The danger of treating thresholds like they are natural boundaries in the world is that $p=0.049$ and $p=0.051$ are almost indistinguishable as numerical results, yet an arbitrary convention can cause them to be described as fundamentally different findings.

When researchers search through many hypotheses, outcomes, or model specifications until a significant result appears, the nominal error rate for a single prespecified test no longer describes the whole analysis. For example, 20 independent tests of true null hypotheses, each performed at the 5% level, have probability $1-0.95^{20}\approx64\%$ of producing at least one false rejection. Exploratory work is often valuable, but its results should be distinguished from evidence obtained through planned tests or independent confirmation. The [American Statistical Association's statement on p-values](https://www.amstat.org/asa/files/pdfs/P-ValueStatement.pdf) is useful on this issue and the interpretation of statistical significance more generally.

### Bayesian confirmation and the likelihood ratio

In the [earlier essay on evidence](../part-3-evidence/3%20-%20evidence-blogger.html), we encountered David Schum's idea of inferential force: how strongly an item of evidence discriminates between rival accounts of the world. The Bayesian approach provides a particularly intuitive way to formalize this idea.

#### Likelihood is not the probability of a hypothesis

Suppose we are considering two fully specified hypotheses $H_0$ and $H_1$ and we obtain evidence $E$. Each hypothesis and its auxiliary assumptions tell us something about how probable the evidence would be. The likelihood ratio in favor of $H_1$ over $H_0$ is

$$
\operatorname{LR}_{10}(E)
=\frac{P(E\mid H_1)}{P(E\mid H_0)}.
$$

Here we have assumed the denominator is positive. For continuous observations, we use probability densities evaluated at the observation in place of the probabilities of exact values. The evidence is held fixed, and we compare how well the rival hypotheses predict it. A ratio greater than one favors $H_1$ relative to $H_0$, a ratio below one favors $H_0$, and a ratio of one does not discriminate between them. The magnitude of the ratio measures the relative predictive support provided by that item of evidence under the specified hypotheses.

Suppose that we actually observe a difference of exactly 2 cm in our plant experiment (treat this estimated difference as a continuous observation). For a simple illustration, compare two point hypotheses: $H_0:\delta=0$ and $H_1:\delta=2$. Assume that the standard error is fixed at 0.8 cm under both hypotheses and that the sampling distribution of $\widehat\delta$ is normal. The likelihood of a hypothesized value of $\delta$, apart from a common constant, is

$$
L(\delta;\widehat\delta)
\propto\exp\left[-\frac{(\widehat\delta-\delta)^2}{2(0.8)^2}\right].
$$

Hence, for $\widehat\delta=2$,

$$
\operatorname{LR}_{10}
=\frac{L(2;2)}{L(0;2)}
=\exp\left[\frac{2^2}{2(0.8)^2}\right]
\approx22.76.
$$

The observed estimate has about 22.8 times the probability density under the specified 2 cm effect than under the zero-effect model. Note that this is not the same comparison as our two-sided significance test, where the alternative allowed every nonzero effect. To interpret this ratio as a comparison of prespecified hypotheses, the 2 cm alternative must have been motivated independently of the observed estimate. Choosing the exact observed value afterward gives the alternative an unfair advantage in a simple comparison.

#### Bayes' theorem: from inferential force to revised belief

The likelihood ratio tells us how evidence favors one hypothesis relative to another. To move from how probable the evidence is under a hypothesis to how credible the hypothesis is given the evidence, we need to incorporate our starting beliefs or background information.

Applying Bayes' theorem gives an especially useful expression in terms of odds:

$$
\frac{P(H_1\mid E)}{P(H_0\mid E)}
=\underbrace{\frac{P(E\mid H_1)}{P(E\mid H_0)}}_{\text{likelihood ratio}}
\underbrace{\frac{P(H_1)}{P(H_0)}}_{\text{prior odds}}.
$$

In words: **posterior odds = likelihood ratio × prior odds.**

If the two point hypotheses are the only possibilities in our illustrative Bayesian comparison, and prior information makes the 2 cm effect unlikely, say $P(H_1)=0.10$ and $P(H_0)=0.90$, the prior odds are $1:9$. After obtaining the result, the posterior odds in favor of $H_1$ become $22.76/9\approx2.53:1$. The corresponding posterior probability of $H_1$ is approximately

$$
P(H_1\mid E)=\frac{2.53}{1+2.53}\approx0.717.
$$

The evidence substantially raises our confidence in $H_1$, from 10% to about 72% within this restricted model comparison. Yet it does not make the proposition certain. If our justified prior odds were different, our posterior odds would also differ. The likelihood ratio remains the same for these two specified models and the same observation.

This is why **confirmation and acceptance are not synonymous**. Evidence can very substantially confirm a hypothesis relative to our previous state of information without making it credible enough to accept for some purpose. Conversely, evidence can slightly disconfirm a well-supported hypothesis without making it unreasonable to maintain belief in that hypothesis. When $H_0$ and $H_1$ are exhaustive and mutually exclusive with positive prior probabilities, a likelihood ratio above one raises the probability of $H_1$; it need not raise it above any particular threshold.

In more realistic scenarios, our hypotheses or models may allow ranges of parameter values rather than a single value. In Bayesian model comparison we then average the likelihood under each model over its within-model prior distribution:

$$
m_k(E)=\int p(E\mid\theta_k,H_k)\,
p(\theta_k\mid H_k)\,d\theta_k,
\qquad
BF_{10}=\frac{m_1(E)}{m_0(E)}.
$$

The quantity $BF_{10}$ is the Bayes factor. For two fully specified point hypotheses it reduces to the likelihood ratio above. In the general case, priors over the parameter values matter as well as the prior odds of the models. A frequentist likelihood-ratio test often compares maximized likelihoods instead; it is not automatically a Bayes factor.

There is also an issue with cumulative evidence. Suppose we obtain evidence $E_1$ and then $E_2$. The combined likelihood ratio is

$$
\frac{P(E_1,E_2\mid H_1)}{P(E_1,E_2\mid H_0)}
=\frac{P(E_1\mid H_1)}{P(E_1\mid H_0)}
\frac{P(E_2\mid E_1,H_1)}{P(E_2\mid E_1,H_0)}.
$$

If the two observations are conditionally independent under each hypothesis, then the second factor simplifies to the likelihood ratio for $E_2$ alone. If they are not, we have to account for their dependence. This connects to Schum's discussion of redundancy and synergy: two reports that originate from the same observation may contribute little more than one. Two different measurements made with the same biased instrument do not necessarily provide independent corroboration. We want to learn not simply how much evidence has been collected, but how it is structured and how much it discriminates between the relevant possibilities.

#### Comparing the different questions

For the same estimated 2 cm difference, we obtained several different numerical results. They summarize distinct aspects of inference:

| Quantity | Illustrative result | What question is being answered? |
|---|---:|---|
| Two-sided p-value | 0.0124 | How often would a result at least as extreme occur under the null model? |
| Likelihood ratio | 22.76 | How much better does the specified 2 cm model predict the observed estimate than the zero-effect model? |
| Posterior probability | 0.717 | Given the evidence and prior probabilities in the two-model comparison, how probable is the 2 cm model? |

The p-value uses tail probabilities under a null model; the likelihood ratio compares the actual observation under specified alternatives; and the posterior probability adds prior information. They are not interchangeable measures. None of them, considered in isolation, establishes what we ought to believe about the original biological hypothesis, let alone what decision we ought to make in response to the result.

### Burdens of proof and standards of acceptance: an analogy with law

#### Who must establish a claim, and to what standard?

In the essay on evidence, we also touched on how law formalizes reasoning about evidence. I find the comparison useful because a legal proceeding makes explicit a distinction that is easy to miss in discussions of science: there is the question of how evidence bears on a proposition, and there is a further question about whether we have sufficient grounds to accept that proposition for some purpose.

In legal contexts, the burden of proof specifies obligations associated with advancing a claim. Legal discussions distinguish the [burden of production](https://www.law.cornell.edu/wex/burden_of_production), essentially the obligation to put forward sufficient evidence for an issue to be considered, from the [burden of persuasion](https://www.law.cornell.edu/wex/burden_of_persuasion), which concerns the degree to which the party carrying that burden must establish the claim.

Imagine I assert that an intervention has an effect. There is a parallel epistemic obligation in science: I need to do more than articulate a possible explanation. I need to specify what I mean, make relevant predictions, provide credible observations, and explain why those observations support my claim over alternative explanations. It is not enough to challenge others to demonstrate that I am wrong. At the same time, a well-established claim is not immune to revision when compelling contrary evidence arises.

Legal systems distinguish standards of proof according to the kind of decision being made. For illustration, common standards in U.S. law include:

- **Preponderance of the evidence:** usually the less demanding civil standard; the fact asserted must be more likely true than false in light of the evidence.
- **Clear and convincing evidence:** a more demanding civil standard in certain matters, requiring a substantially stronger basis for accepting a claim.
- **Beyond a reasonable doubt:** the demanding standard imposed on the prosecution for establishing guilt in ordinary criminal proceedings. It does not require the elimination of every imaginable doubt.

These are general illustrations, not rules for every proceeding or jurisdiction. The [Third Circuit's civil model jury instructions](https://www.ca3.uscourts.gov/sites/ca3/files/chapters%201_2_3_%20after%20spring%202026%20meeting.pdf#page=16), [District of Hawaii civil jury instructions](https://www.hid.uscourts.gov/cms/assets/c469aec9-f838-4845-ac11-44df5700d995/JMS%20August%207%202023%20Civ%20Jury%20Instrs.pdf#page=36), and [Ninth Circuit criminal model instructions](https://www3.ce9.uscourts.gov/jury-instructions/node/881) provide representative formulations.

The scientific analogy is that what counts as enough evidence may depend on the claim and its consequences. A preliminary result that justifies pursuing a promising research direction need not meet the standard required to conclude that a new mechanism has been established or to justify a consequential intervention. The standards used in science are heterogeneous: they depend on the discipline, the quality of evidence, the proposed decision, and the nature of the competing explanations.

#### Presumptions, defaults, and the difference between non-rejection and proof

The presumption of innocence in a criminal case is a useful procedural analogy for the asymmetric organization of null-hypothesis testing. In the legal example, the prosecution carries the burden of establishing the charged elements to the requisite standard. If it fails to meet that burden, a not-guilty verdict does not represent a factual demonstration of innocence; it represents a failure to establish guilt to that standard under the law.

Similarly, failing to reject $H_0$ does not prove $H_0$. It means the specified test has not supplied the requisite grounds to reject it. This makes the analogy useful for readers who interpret a nonsignificant result as a positive demonstration of the absence of an effect.

But the analogy has limits. The presumption of innocence is a legal and procedural protection, not an empirical probability assignment to innocence. A statistical null hypothesis is a model against which a testing procedure is calibrated, not a universal presumption that nature has no effect, and a rejection is not a legal conviction. Nor is a significance level of 5% equivalent to a legal standard of proof of 95%. It controls a long-run error rate under a specified procedure; it is not the probability that a proposition is false. Legal standards are not prescribed p-values or universally assigned numerical posterior-probability thresholds.

#### Evidential strength versus a decision to accept

Let us consider a hypothetical dispute about a damaged shipment. Suppose a particular mark on a package is much more likely if it was subjected to a certain handling process than if it was transported normally. That mark may provide evidence about the handling process. But there may be alternative explanations for the mark, uncertainty about the reliability of the examination, or uncertainty about how common the handling process is. And even a well-supported conclusion about what happened may not establish all the other facts relevant to resolving the dispute.

For Bayesian reasoning, it would be a mistake to confuse $P(E\mid H_0)$ with $P(H_0\mid E)$. This is sometimes called the prosecutor's fallacy when an evidentiary probability conditional on innocence or an alternative explanation is mistaken for the probability of that explanation given the evidence. A rare observation under one hypothesis is relevant only in comparison with what we expect under credible rivals and the rest of the information available to us.

A decision-oriented example in science further illustrates this distinction. Suppose $q$ is our posterior probability that a proposition is true. Imagine we have just two actions, accept or do not accept it, and assign costs $C_{\mathrm{FP}}$ to accepting a false proposition and $C_{\mathrm{FN}}$ to withholding acceptance from a true one. If correct decisions have zero loss for illustration, the expected losses are

$$
\begin{aligned}
\mathbb{E}[L(\text{accept})]&=C_{\mathrm{FP}}(1-q),\\
\mathbb{E}[L(\text{withhold})]&=C_{\mathrm{FN}}q.
\end{aligned}
$$

Accepting minimizes expected loss when

$$
q>\frac{C_{\mathrm{FP}}}{C_{\mathrm{FP}}+C_{\mathrm{FN}}}.
$$

Thus, if both kinds of error were equally costly, the simplified decision threshold would be 0.5. If false acceptance were nine times as costly as false nonacceptance, the threshold would be 0.9. These are hypothetical decision rules in an abstract Bayesian model, emphatically not proposed numerical definitions of legal proof standards.

The example helps separate two issues: the probability assigned to a proposition given the evidence and the standard of acceptance appropriate to a particular decision. In practice, decisions can involve more actions, consequences, ethical constraints, and unresolved uncertainty than this model represents. The choice of evidential standards, as distinct from the calculation of evidential support, is often partly a normative problem. This is true even when the underlying inference is mathematically sophisticated.

The key difference is that a court generally has an institutional task of reaching a legally operative decision under particular rules. Science is an ongoing, revisable enterprise with no requirement that every contested question be settled at a particular moment. We may regard a claim as well supported for now, suspend judgment, demand further evidence, or use it provisionally while continuing to investigate.

### Confirmation as a cumulative and critical process

Evidence does not generally provide deductive proof of a scientific hypothesis; it shifts how credible it is. Many different stories can fit the same facts. What matters is which story makes those facts more expected than rival stories. The same observation can match multiple hypotheses, this is the idea of underdetermination. Also, analysis choices matter. What you count, how you measure, which model you use, and when you stop collecting data can all tilt the result without changing the raw facts. Instead of "proof", you should think of "support"; how much evidence tips the scales relative to alternatives, not in isolation. Vague hypotheses also carry little weight; if almost anything you observe feels like confirmation, the statement doesn't discriminate against anything; specific predictions force real tests. Here are a few questions to ask yourself when evaluating a hypothesis:

- What are the live alternatives? What else could explain this?
- What did each hypothesis specifically predict? (Before seeing the data)
- Would this result have surprised the rival more?
- What would disconfirm your hypothesis?
- Did we tune our analysis after seeing results?
- Does this hold in new data or by a different method?
- Would those alternatives have expected this result as much as your hypothesis does? If your hypothesis makes the result less surprising than the alternatives, that’s good support. If lots of stories would’ve predicted it, it’s mild at best.

This implies a set of red flags. This includes no explicit alternatives considered, vague hypotheses that predict almost anything, only in-sample success, no preregistration or out-of-sample tests, and heavy reliance on one method/measure with no replication by an independent approach. In empirical science, evidence typically supports or undermines claims rather than proving them deductively. A result raises or lowers our confidence depending on how expected it was under your hypothesis versus the alternatives. Vague claims make everything look like confirmation; specific, risky predictions make support meaningful. Real progress comes from putting rival ideas on the table, making predictions that could fail, and seeing which idea makes the world’s surprises least surprising.

Evidence that matches a hypothesis can confirm it when that evidence is more expected under the hypothesis than its relevant alternatives. Confirmation is graded, not all-or-nothing. Some evidence slightly raises confidence, some strongly raises it. A single observation can have considerable inferential force if it is highly discriminating, but merely establishing that it is compatible with a hypothesis tells us very little. Only seeking confirmation is dangerous. If you set out to collect only agreeable observations, weak or vague hypotheses can often “explain” almost anything after the fact. You may be accumulating anecdotes without understanding how representative or discriminating they are. Real confirmation involves three disciplines; predictive specificity, active search for disconfirmation, and total evidence (not cherry-picked bits). A single confirming case is cheap, what matters is the entire pattern including:  how often the prediction fails vs. succeeds, whether alternative hypotheses explain the same data better, and whether you saw not only what you expected — but didn’t see what would have refuted it. Confirmation raises your confidence in a hypothesis but only when you’ve given disconfirmation a fair chance to happen. The total balance of evidence is what matters.

### Sources and further reading

- [ASA statement on statistical significance and p-values](https://doi.org/10.1080/00031305.2016.1154108)
- [Cornell Legal Information Institute: burden of production](https://www.law.cornell.edu/wex/burden_of_production)
- [Cornell Legal Information Institute: burden of persuasion](https://www.law.cornell.edu/wex/burden_of_persuasion)
- [Third Circuit civil model jury instructions](https://www.ca3.uscourts.gov/sites/ca3/files/chapters%201_2_3_%20after%20spring%202026%20meeting.pdf#page=16)
- [Ninth Circuit criminal model jury instructions: presumption of innocence and burden of proof](https://www3.ce9.uscourts.gov/jury-instructions/node/881)
- [Hypotheses](https://en.wikipedia.org/wiki/Category:Hypotheses)
- [Confirmation](https://plato.stanford.edu/entries/confirmation/)
- [Statistical Rethinking](https://github.com/rmcelreath/stat_rethinking_2023)
