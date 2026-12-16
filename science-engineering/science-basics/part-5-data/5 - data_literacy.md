# Data, Statistics, and Uncertainty

## From Measurement to Data

### From a measurement result to a scientific claim

In the [previous essay on measurement](../part-4-measurement/blog.html), we considered measurement as more than the assignment of a number to an object. We distinguished the property a scientist intends to measure from the property that the measurement procedure actually captures. We also distinguished the indication produced by an instrument from the measurement result inferred from that indication. Calibration, traceability, uncertainty, and validity all matter to the strength of that inference.

I want to carry this distinction into the present discussion. Suppose we are interested in understanding how urban heat affects people's lives. A thermometer may give us a well-calibrated measure of the outdoor temperature at a particular location. But if the property we are interested in is an individual's exposure to heat, that temperature is only one component of what we need to know. Where is the person during the day? Do they work outdoors? Do they have air conditioning? What is the temperature inside their home at night? We might have a very reliable measure of outdoor temperature without having a particularly valid measure of personal heat exposure.

Now suppose we use readings from several weather stations, link them to residential addresses, and combine them with hospital records. We have moved from the problem of producing a single measurement to the problem of constructing a dataset. In the process we acquire additional questions. Which neighborhoods have weather stations? Are residential addresses good proxies for people's whereabouts? Who visits a hospital when they experience heat stress, and who never shows up in the records? Are temperatures and visits aligned in time? These questions concern the population, sampling frame, design, linkage, and operational definitions of the study, not just the accuracy of a thermometer.

The movement from the phenomenon to a scientific conclusion can be thought of as a chain:

> Phenomenon of interest → conceptual definition → measurement procedure and indication → measurement result → recorded observations → constructed dataset → statistical inference.

Each link in the chain has its own success criteria and sources of uncertainty. Even impeccable individual measurements may produce an uninformative or misleading dataset if the units measured, the times of measurement, or the properties recorded are inappropriate for the question. And a beautifully executed statistical analysis cannot by itself establish whether the effective property captured by a column is the intended property discussed in the conclusion.

### A dataset as a collection of measurements in context

A dataset is not a transparent window onto reality. It is a constructed artifact, produced through decisions about what counts as an observation, which properties are worth recording, how those properties should be represented, and which measurements are included or excluded. Data are not “the world” in raw form. They are the world after it has passed through concepts, instruments, protocols, sampling schemes, coding rules, database structures, and cleaning decisions.

This is where the measurement discussion becomes a discussion of statistics. Measurement concerns how we obtain information about particular objects and their properties. Statistical reasoning concerns, among other things, what can be learned about patterns, populations, or processes by combining such information. A mean, a regression coefficient, a confidence interval, or a model prediction inherits the consequences of all the preceding choices. Statistics begins long before calculation. It begins when we decide how the world will be allowed to appear in our data.

### Records, variables, and units of analysis

A dataset usually has an internal grammar. At its most familiar, this grammar is tabular: rows and columns. Each row is a record, and each column is a variable. But this simple structure hides an important conceptual question: what does each row represent?

The answer is the unit of analysis. A unit of analysis is the kind of thing about which observations are being made. In one study, the unit might be a person. In another, it might be a household, a school, a hospital visit, a cell line, a tissue sample, an experimental run, a region, a species, a galaxy, or a social media post. Once we know the unit of analysis, variables become the features measured on each unit. If the unit is a person, variables might include age, blood pressure, educational attainment, or survey responses. If the unit is a region, variables might include rainfall, population density, disease incidence, or average income. If the unit is an experimental run, variables might include temperature, treatment condition, reaction time, and observed yield.

A record is the pairing of a unit with measured or assigned variables. In a tidy table, each row says, in effect: here is one unit, and here are the values we have recorded for that unit. But not all datasets are tidy, and not all records correspond cleanly to the conceptual object we care about. Problems emerge when the conceptual unit and the recorded unit diverge.

Suppose a researcher wants to study households, but the available dataset records information about the “household head.” Income, occupation, education, and age may be attached to that one individual, even though the scientific question concerns the household as a collective unit. In that case, the recorded unit is not quite the same as the conceptual unit. A household may contain multiple earners, dependents, relationships, and internal inequalities that are invisible if the household is represented by one person. The row appears to describe a household, but much of the actual household structure has disappeared.

Similar problems arise in many domains. A hospital dataset may record visits rather than patients, so one person can appear multiple times. A school dataset may record classrooms rather than students. A biological dataset may record samples rather than organisms. A platform dataset may record posts rather than users. None of these choices is automatically wrong, but each one changes what the data can legitimately support. Before asking what a dataset shows, we need to ask what its rows are.

### Scoping a dataset in terms of a scientific problem

A dataset should be scoped around a scientific problem, not merely assembled because information is available. The question should guide the design. What are the appropriate units? What variables need to be measured on each unit? What time window matters? What geographic or institutional boundaries define the setting? What contextual information is necessary for interpretation?

Consider a question such as: Does urban heat exposure increase emergency room visits among older adults? To build data for this question, we must decide what the units are. Are they individual people, emergency room visits, neighborhoods, days, or hospitals? Each choice creates a different dataset and a different kind of claim. If the unit is an individual person, we might need age, address, health history, and daily exposure estimates. If the unit is a neighborhood-day, we might need daily temperature, neighborhood demographics, and counts of emergency room visits. If the unit is a hospital, we might study changes in patient volume under different weather conditions.

We also need to define the time window. Are we studying one heat wave, one summer, ten years, or a changing climate trend over decades? We need to define geography. Are we studying one city, several cities, or an entire country? We need to define what counts as heat exposure and what counts as a relevant emergency room visit. Does exposure refer to outdoor temperature, indoor temperature, heat index, nighttime cooling, or individual-level sensor readings? Does the outcome include only heat-related diagnoses, all cardiovascular events, respiratory distress, dehydration, or total emergency visits?

These decisions happen before any formal statistical analysis. They are part of conceptual design. A dataset is useful only to the extent that its structure matches the scientific problem. If the data are poorly scoped, later statistical sophistication can create the appearance of rigor without actually answering the intended question.

## Populations, Samples, and the Scope of Claims

### Defining a population conceptually

Most scientific studies observe less than everything they care about. A researcher rarely measures every human, every mouse of a particular strain, every galaxy of a certain type, every social media post on a topic, or every ecosystem in a biome. Instead, researchers observe some units and then use those observations to reason about a larger set. This larger set is the population.

The target population is the full set of units to which we want our conclusions to apply. It is defined conceptually by the scientific question. If we ask whether a vaccine is effective in adults, the target population might be all adults in a given country, or all adults globally, or all adults with a particular health condition. If we ask how a pollutant affects fish development, the target population might be a species in a particular watershed or a broader class of organisms exposed to similar chemicals. If we study online misinformation, the target population might be all posts about a topic during a specified time period on a platform or across multiple platforms.

The accessible population is the subset of the target population that can realistically be reached or observed. This distinction is crucial. A researcher may care about all adults, but only be able to recruit adults who live near a clinic, speak a particular language, have internet access, or are enrolled in a health system. A biologist may care about a wild species broadly, but can only sample accessible sites. A social scientist may care about political attitudes across a country, but can only reach people listed in certain contact databases or willing to answer surveys.

The sample is the set of units actually observed. It is the concrete data-bearing subset. Inference is the bridge from sample to population. Every inferential claim therefore depends on how sturdy that bridge is. If the sampling design or well-supported assumptions justify treating the sample as informative about the target population in relevant ways, the bridge may be strong. If the sample differs systematically from the target population, the bridge becomes fragile. Statistical tools can estimate some forms of uncertainty in crossing from sample to population, but they cannot magically erase a mismatch between the people, organisms, places, or events observed and the ones we ultimately want to understand.

### Units, aggregation, and level problems

Population claims also depend on the level at which data are measured and analyzed. Individual-level data describe individual units: persons, cells, animals, transactions, or events. Group-level data describe aggregates: schools, neighborhoods, countries, laboratories, companies, tissues, or populations. Both levels are valuable, but they answer different questions.

A classic danger is the ecological fallacy: drawing conclusions about individuals from group-level data. Suppose neighborhoods with higher average income also have higher average rates of some health screening. It does not necessarily follow that higher-income individuals within each neighborhood are the ones receiving more screening. The group-level association may reflect neighborhood infrastructure, clinic density, local policy, or demographic composition rather than individual income effects.

The reverse danger is sometimes called the atomistic fallacy: drawing conclusions about groups from individual-level data without accounting for group-level structure. Suppose individual students in a dataset show a relationship between study time and exam performance. That does not automatically explain differences between schools. School-level outcomes may depend on funding, curriculum, teacher experience, peer networks, class size, and institutional culture. Individual associations do not automatically scale up to group explanations.

The level of analysis changes what the population is. If rows are people, the population may be people. If rows are schools, the population may be schools. If rows are region-years, the population may be region-years. Confusion about level can lead to overclaiming. A dataset of hospital visits is not automatically a dataset of people. A dataset of countries is not automatically evidence about citizens. A dataset of cells in culture is not automatically evidence about whole organisms. The statistical unit and the scientific claim must be aligned.

### Framing the scope of conclusions

A responsible analysis states not only what it found but also where, when, and for whom the finding is meant to hold. The question is: for which population and time period do my conclusions apply?

Sometimes the scope is narrow. A study may support a conclusion about students at a particular university in 2024, patients at a specific hospital system between 2018 and 2023, or measurements from one experimental apparatus under a particular protocol. Narrow claims can be extremely valuable. They are often more honest than broad claims because they stay close to the data-generating conditions.

Broader claims require stronger justification. To move from “students at this particular university in 2024” to “university students in similar institutions globally,” we need arguments about similarity across institutions, countries, curricula, cultures, and time periods. We may need replication, comparative samples, or theory explaining why the observed pattern should generalize. Broadness is not merely a rhetorical choice; it is an evidential burden.

This is why scope statements are part of statistical reasoning. They define the boundaries of inference. Without them, results float free of their conditions of production and are easily misused. A precise estimate for a narrow sample may be less useful for broad policy than a less precise estimate from a representative design. Conversely, a small, carefully defined experiment may reveal a mechanism that is scientifically important even if it does not immediately estimate population prevalence. The right scope depends on the question.

## How Data Are Obtained

### Sampling frames and access to the population

Sampling is often described as selecting units from a population. But in practice, researchers usually do not sample directly from an abstract population. They sample from a sampling frame: the list, system, map, registry, platform, or mechanism through which units can be selected.

A sampling frame might be a census register, an email list, a voter file, a patient registry, a school enrollment database, a biobank, a sensor grid, a map of field sites, a directory of firms, or an archive of platform activity. The sampling frame is operational. It says not just who exists, but who can appear in the data.

Frame problems are common. Undercoverage occurs when some members of the target population have no chance of being selected because they are absent from the frame. A phone survey that excludes people without stable phone access undercovers certain populations. A biobank based on volunteers may underrepresent people with limited healthcare access or mistrust of medical institutions. A sensor grid may fail to cover rural areas, indoor environments, or informal settlements.

Overcoverage occurs when the frame includes units that are not part of the target population or includes duplicate and outdated entries. A business directory may include closed firms. A patient list may include people who moved away. A database may contain multiple records for the same person under slightly different identifiers. These problems affect who appears to exist from the perspective of the data.

The sampling frame silently defines the doorway into the dataset. Units outside that doorway cannot be observed, no matter how large the eventual sample is. This is one of the most important reasons that “more data” does not automatically mean “better data.” A huge dataset drawn from a distorted frame can produce extremely precise estimates of the wrong population.

### Probability sampling: the basic idea

Probability sampling refers to designs in which units are selected according to known or specifiable probabilities. The technical details can become sophisticated, but the central idea is simple: the selection process is deliberately structured so that sampling uncertainty can be understood.

In simple random sampling without replacement, every possible subset of a given size has the same chance of selection, so every unit in the frame has an equal chance of selection. If we have a complete list of 10,000 eligible units and randomly select 1,000, then chance determines which units enter the sample. This does not guarantee a perfect miniature of the population in every sample, but it makes the process transparent. We can reason about the variability we would expect if the sampling were repeated.

In stratified sampling, the population is divided into meaningful subgroups, or strata, and samples are drawn within each stratum. For example, a health survey might stratify by age group, region, or sex to ensure that key subgroups are represented. Stratification is useful when some groups are small but scientifically important, or when researchers want more precise estimates within subgroups.

In cluster sampling, groups are sampled first, and then units within those groups are measured. A researcher might sample schools and then students within schools, villages and then households within villages, hospitals and then patients within hospitals. Cluster sampling is often practical and cost-effective, especially when a complete list of individuals is unavailable but a list of groups exists. However, units within clusters may be similar to each other, so cluster designs usually carry different uncertainty than simple random samples of the same size.

Randomization in sampling is not magic. It does not ensure that every sample is representative in every respect. Rather, within a suitable sampling frame, it prevents the researcher from systematically favoring particular units and gives us a principled way to quantify sampling variability. Because the selection process is known, we can ask how estimates would vary across imaginary repetitions of the same design.

### What random sampling buys us

Consider a finite population with $N$ units, each of which has a value $y_i$ for a property of interest. To keep matters simple, suppose the frame covers this population, and that our measurements are exact and every selected unit responds. The population mean is

$$
\mu = \frac{1}{N}\sum_{i=1}^{N} y_i.
$$

We want to know $\mu$, but we can only measure a sample of $n$ units. Let $S_i=1$ if unit $i$ is selected and $S_i=0$ otherwise. Under simple random sampling without replacement, every unit has the same inclusion probability:

$$
P(S_i=1)=\frac{n}{N}.
$$

The sample mean is an estimator of the population mean:

$$
\bar y = \frac{1}{n}\sum_{i=1}^{N} S_i y_i.
$$

Before drawing our sample, the $y_i$ values are fixed and the indicators $S_i$ are random. We can therefore take an expectation over the sampling procedure:

$$
\begin{aligned}
\mathbb{E}_S[\bar y]
&=\frac{1}{n}\sum_{i=1}^{N} y_i\,\mathbb{E}_S[S_i]\\
&=\frac{1}{n}\sum_{i=1}^{N} y_i\frac{n}{N}\\
&=\mu.
\end{aligned}
$$

The subscript $S$ means that the expectation is taken over repeated random selections. This is what it means for the sample mean to be **design-unbiased**: if we repeatedly drew samples by the same procedure and averaged their means, that average would approach the population mean. It does not mean any one sample is perfectly representative, or that its mean necessarily equals $\mu$.

Randomization also makes the extent of sampling variation mathematically tractable. If $s^2$ is the sample variance, an estimate of the standard error of the sample mean is

$$
\widehat{\operatorname{SE}}(\bar y)
=\sqrt{\left(1-\frac{n}{N}\right)\frac{s^2}{n}}.
$$

When the sample is small relative to the population, the finite-population correction $1-n/N$ is close to one, and this reduces approximately to $s/\sqrt{n}$. If individual values have a standard deviation of roughly 20 units, samples of size 100 and 400 have approximate standard errors of 2 and 1 unit, respectively. Quadrupling the sample size cuts this source of uncertainty in half. It does not cut systematic bias in half.

There are other probability designs where inclusion probabilities differ. A stratified survey might deliberately sample a higher proportion of a small subgroup. Known probabilities give us a way to account for the unequal representation, for example by weighting units inversely to their inclusion probabilities. The appropriate variance calculation must also reflect the design.

The crucial point is that randomization makes the selection mechanism something we can reason about mathematically instead of something we have to guess at. If the frame systematically excludes units, if selected people refuse to respond in a nonrandom way, or if measurements are systematically distorted, the calculation above does not repair those problems. It tells us exactly which part of uncertainty has been brought under control.

### Non-probability sampling and found data

Many datasets are not produced by probability sampling. Convenience samples include units that are easy to reach: students in a laboratory class, patients at a nearby clinic, volunteers responding to an online advertisement, or organisms collected from accessible field sites. Snowball samples recruit through networks: one participant refers another, who refers another. Administrative and platform data arise because institutions or systems record activity for operational reasons: hospital records, tax files, app logs, purchase histories, web scrapes, learning management systems, and social media archives.

These data are not bad by default. In many fields, they are indispensable. Administrative data can be large, detailed, and longitudinal. Platform data can capture behavior at scales impossible for traditional surveys. Clinical records can reveal patterns in real-world care. Convenience samples can be appropriate for early-stage experiments, mechanism testing, teaching laboratories, or contexts where the target population is intentionally narrow.

The problem is not that non-probability data are useless. The problem is that population claims become more assumption-laden. If units enter the data because they are easy to reach, because they volunteer, because they use a platform, because they interact with an institution, or because their activity leaves digital traces, then the data reflect those access mechanisms. The observed units may differ systematically from the unobserved units.

Big data can make this problem harder to see. A dataset with millions of records can feel authoritative. But size does not guarantee representativeness. A social media dataset may contain millions of posts while excluding people who do not use the platform, people who only read but do not post, people whose posts were deleted, or people whose language is not captured by the search terms. A hospital dataset may contain millions of encounters while excluding people who could not access care. The question is always: large relative to what population, and generated by what process?

### Sources of sampling bias

Sampling bias arises when the way observations enter the data systematically distorts the estimate of a quantity or relationship of interest. The underlying question in each case is not merely whether the data are accurate, but whether the units we observe support the inference we intend to draw. The following mechanisms can overlap.

**Coverage bias.** Parts of the intended population cannot appear in the sampling frame. A survey distributed through an online app cannot reach people who never use the app. A study of tree health that samples exclusively alongside roads may give a distorted picture of the forest interior. Both may measure the included units accurately while misrepresenting the larger population.

**Voluntary-response or self-selection bias.** The people who choose to participate may differ systematically from those who do not. Suppose a city publishes an open poll asking residents to rate local transit. People with especially good or bad experiences may be more motivated to answer than occasional riders. The poll measures the views of those who chose to respond, not necessarily the distribution of views among all residents.

**Nonresponse bias.** Units are selected or invited, but some do not provide information, and their likelihood of responding is related to the quantity being estimated. In a survey about working hours, employees working the longest shifts may be the least available to answer. Even if the original invitations were randomized, the completed responses may systematically underestimate hours worked.

**Survivorship bias.** We observe the units that survived a process and omit those that did not. Imagine studying 100 businesses established in the same year. Five years later, 60 are still operating and only those 60 appear in a current business directory. Suppose 30 businesses are expanding. The proportion expanding is 50% among surviving businesses, but just 30% among the original cohort if the other 40 have closed. If our goal is to estimate the success of new businesses, studying the surviving firms selects on an outcome closely related to success. Their practices may also look more effective than they are if firms that used similar practices and failed are invisible. We need information about the original cohort, including exits.

**Attrition bias.** In a longitudinal study, some of the original participants may become unavailable or stop providing measurements. Imagine assessing the difficulty of a training program by following participants' progress over six months. Those who struggle most may be more likely to stop attending. The mean score of the remaining participants can improve because the composition of the sample has changed, even in the absence of improvement among individual participants. This is closely related to survivorship bias, though a participant need not literally cease to exist or fail in order to disappear from follow-up.

**Length-biased sampling.** How long a unit remains observable can affect its chance of being sampled. If we interview people passing through a service center at a single moment, people who wait for a long time are more likely to be present than people whose visits are brief. A survey taken from a snapshot of visitors can therefore overrepresent long waits compared with a sample of all visits. To learn about a typical visit, we might instead sample arrivals over an appropriate period.

**Detection or ascertainment bias.** Some phenomena are more likely to be noticed, tested, or recorded than others. Suppose two nature reserves contain the same mix of species, but one has much more intensive wildlife monitoring. Rare species may appear more abundant in its records simply because observers are more likely to encounter them. The same logic applies when comparing incidents detected by two different reporting systems.

**Selection through an institution.** An administrative database represents people or events that pass through a particular institution. Hospital visits are not a sample of everyone experiencing a symptom, complaints are not a sample of all unsatisfactory experiences, and recorded transactions are not necessarily a sample of all economic activity. If access to that institution depends on resources, location, or the severity of an event, then the data describe the institution's contact with the world, not the entire world of interest.

One way to formalize the intuition is to let $S=1$ mean that a unit appears in our data, and let $Y$ be the outcome we care about. For a population mean, the quantity we want is $\mathbb{E}[Y]$. A mean of the observed records is instead estimating $\mathbb{E}[Y\mid S=1]$ under appropriate sampling assumptions. These need not be the same:

$$
\mathbb{E}[Y\mid S=1] \ne \mathbb{E}[Y].
$$

The discrepancy can even be expressed in terms of how inclusion and the outcome covary. When $P(S=1)>0$,

$$
\mathbb{E}[Y\mid S=1]-\mathbb{E}[Y]
=\frac{\operatorname{Cov}(Y,S)}{P(S=1)}.
$$

If larger values of $Y$ tend to make units more likely to be included, the observed mean will be shifted upward; if they make inclusion less likely, it can be shifted downward. The same general problem extends beyond means to relationships: selection may change the associations we observe between variables.

These examples illustrate why it is often productive to work backward from the dataset. Start with the target population and ask which units have a chance of being observed, which ones actually make it into the sample, and what must happen for their records to be retained. In some situations weighting, additional data, a different sampling frame, or revised follow-up can help. But the observed records alone may not tell us enough about the unobserved units to correct the problem. A very large biased sample can produce a result that is stable, precise, and wrong.

## Data Collection as a Process, Not an Event

### Study designs and their implications for data

Data collection is not a single moment when facts are gathered. It is a process organized by a study design. The design determines what comparisons are possible, what temporal relationships can be observed, and what causal claims are plausible.

In experimental designs, researchers intervene. They assign treatments, conditions, exposures, or manipulations and then observe outcomes. Randomized experiments are powerful because random assignment can balance known and unknown factors across groups, making causal interpretation more credible. But experiments are not automatically generalizable, ethical, or realistic. Laboratory control may come at the cost of ecological validity, and some interventions cannot be assigned.

In observational designs, researchers observe without assigning the exposure or condition of interest. Much of epidemiology, ecology, astronomy, economics, sociology, and clinical research is observational. Observational data can be rich and realistic, but causal claims require careful attention to confounding, selection, measurement, and timing. If people who receive a treatment are already different from those who do not, then outcome differences cannot automatically be attributed to the treatment.

Cross-sectional designs measure units at one point in time or over a short interval. They are useful for describing prevalence, relationships, and snapshots. Longitudinal designs follow units over time. Panels repeatedly measure the same units. Cohorts follow people, organisms, organizations, or other units from a defined starting point. Longitudinal data allow researchers to study change, timing, trajectories, and temporal ordering, but they introduce challenges such as attrition, changing measurement practices, and time-dependent confounding.

In biomedical contexts, case-control studies begin with outcome status: researchers compare units with a condition to units without it and look backward for exposures or risk factors. Case series describe a set of cases, often useful for identifying new phenomena, rare conditions, or clinical patterns. Each design produces a different kind of evidence. The statistical analysis must respect the design rather than pretending all datasets are interchangeable tables.

### Random assignment and the logic of comparison

It is worth distinguishing random sampling from another use of randomization: random assignment. When we randomly sample, we determine **who enters the study**. When we randomly assign, we determine **which condition those already in the study experience**. The former helps us reason about a population; the latter helps us reason about causal comparisons.

Suppose we recruit $N$ plants and want to study the effect of a fertilizer on growth. For plant $i$, let $Y_i(1)$ be the growth that would occur with fertilizer and $Y_i(0)$ the growth that would occur without it. The average causal effect among the plants in our experiment is

$$
\tau=\frac{1}{N}\sum_{i=1}^{N}
\left(Y_i(1)-Y_i(0)\right).
$$

The difficulty is that we can observe only one of these two potential outcomes for each plant. We cannot watch precisely the same plant grow under both conditions at the same time. Suppose, however, we randomly assign a fixed number $n_1$ to receive fertilizer and the remaining $n_0=N-n_1$ to the control condition. Write $A_i=1$ for assignment to fertilizer and $A_i=0$ for control. Under complete random assignment, the assignment is independent of the plants' potential outcomes in the design.

We can estimate the average effect using the difference in observed group means:

$$
\widehat{\tau}
=\frac{1}{n_1}\sum_{i:A_i=1}Y_i
-\frac{1}{n_0}\sum_{i:A_i=0}Y_i.
$$

Under the specified randomization, with the assigned treatment actually received, consistent outcome measurement, and no interference between plants, the expected difference across possible assignments is the average causal effect:

$$
\mathbb{E}_A[\widehat{\tau}]=\tau.
$$

Random assignment does not guarantee exact balance in soil quality, initial plant size, or any other property in a particular experiment. It makes systematic differences in these properties due to the assignment procedure vanish in expectation, even for properties we did not measure. It also lets us reason about chance imbalances. In a nonrandom experiment, perhaps the healthiest plants are deliberately given fertilizer; the resulting group difference could reflect pre-existing health rather than the treatment.

Random assignment cannot solve all problems: differential dropout, interference between plants, poor measurements, and departures from the treatment protocol can still compromise the interpretation. Nor does random assignment of a convenience sample make that sample representative of all plants. These are distinct problems. We will return to the logic of potential outcomes, causal assumptions, and experimental design in the later essay on causality.

### Protocols, standardization, and field or lab practice

A protocol defines how data should be collected. It specifies when measurements are taken, where they are taken, who takes them, which instruments are used, how those instruments are calibrated, how specimens are handled, how observers are trained, how questions are asked, and how deviations are documented. Protocols are an attempt to make data collection stable enough that observations can be compared.

Standardization matters because variation in procedure can masquerade as variation in the phenomenon. If one clinic measures blood pressure after five minutes of rest and another measures it immediately after patients arrive, differences between clinics may reflect protocol rather than health. If one field team samples water after rainfall and another during dry conditions, site differences may reflect timing. If one coder receives extensive training and another does not, disagreement may reflect coding practice rather than the events being coded.

But reality is messier than protocols. Field sites are inaccessible. Instruments drift. Participants misunderstand questions. Biological specimens degrade. Observers are tired. Software updates change defaults. Laboratories replace equipment. A protocol may say that measurements are taken under identical conditions, while actual practice involves compromises.

These deviations are not always catastrophic. Science routinely operates under imperfect conditions. The problem arises when deviations are invisible. If we do not know that one batch of samples was processed differently, one interviewer paraphrased questions, one sensor was miscalibrated, or one site changed its procedure midway through the study, we may interpret procedural artifacts as scientific findings. Documentation is therefore not administrative overhead. It is part of the evidential structure of the data.

### Defining and operationalizing what we count

This is a continuation of the issue of validity from Part 4. Before a concept can appear as a variable in a dataset, it needs an operational definition: a procedure or set of rules linking the concept to observable indications. This includes decisions about particular indicators, thresholds, categories, units, observation periods, and the rules by which observations count as instances of a concept. Operationalization is not just the final act of labeling a row. It can determine which events we go looking for in the first place.

Consider the statement that “crime increased by 20%.” What would that statement mean? Are we referring to offenses that occurred, offenses reported by victims, incidents recorded by authorities, arrests, or convictions? Are we counting events or people? Are we using the same categories and counting rules each year? Are we comparing counts or rates relative to the population at risk? Each of these questions matters to what the number means.

Imagine a jurisdiction whose reporting system initially counts only a narrow set of offenses within a particular category. Suppose it records 1,000 incidents in year one. In year two, the definition expands to include another class of conduct. Under the old definition there are still 1,000 incidents, but 200 additional incidents meet the new definition.

| Component | Year 1 | Year 2 |
|---|---:|---:|
| Incidents under the old definition | 1,000 | 1,000 |
| Additional incidents counted under the expanded definition | Not counted | 200 |
| Published count under each year's definition | 1,000 | 1,200 |

This is a hypothetical example, not a claim about any particular crime statistic. The published count rises by 20%, yet the number of incidents under the original definition has not risen. We have changed **categorical membership**: a different set of events now counts as an instance of the category. If we naively compare the two published numbers, we confound a change in the definition with a possible change in the phenomenon. A genuine change in the broader phenomenon cannot be inferred without applying a comparable definition to both years.

Now imagine that the definition stays the same, but a better reporting system is introduced. Suppose there are actually 1,000 relevant events each year; initially 60% are captured, and after a reporting improvement 80% are captured. The expected recorded counts change from 600 to 800, an increase of roughly 33%, despite no change in the actual number of events. A more accessible reporting process, improved detection technology, better-trained observers, or better identification rules can all increase the proportion of real events that become data.

For a simple illustration, let $T_t$ be the number of true events under a fixed definition during period $t$, and $p_t$ be the probability that each event is captured. If there are no duplicate or falsely recorded events, the expected recorded count, $C_t$, is

$$
\mathbb{E}[C_t\mid T_t,p_t]=p_t T_t.
$$

The recorded count depends on both the frequency of the phenomenon and the mechanism through which we observe it. Neither can generally be inferred from the count alone. A change in recorded events could be due to changes in $T_t$, changes in $p_t$, or both. If the definition itself changes, even the meaning of $T_t$ may no longer be constant.

This distinction is not unique to crime. Better sensors may detect pollution at concentrations that older sensors could not reliably distinguish; a new survey question may reveal experiences missed by an earlier question; a revised eligibility threshold may cause a larger number of people to be classified as belonging to a category even if the underlying distribution has not changed. Sometimes a rise in a number is evidence of a worsening problem. Sometimes it is evidence that a problem we previously failed to capture has become more visible. Both possibilities must be taken seriously.

**Comparability is something we have to establish.** When faced with a change in a numerical indicator, look for changes in definitions, methods of detection, incentives to report, population denominators, and record-keeping practices. We may need to reconstruct a historical series using a consistent definition, apply both old and new classifications to an overlap period, compare against an independent measurement system, or explicitly mark a break in the series. These practices do not require us to assume that operational definitions are arbitrary. They allow us to assess whether measurements are valid for our intended concepts and transferable across different contexts.

### From events to data entries: coding, classification, and judgment

Many data do not begin as numbers. They begin as events, behaviors, symptoms, images, narratives, specimens, or traces. Turning these into data often requires coding and classification.

A physician assigns diagnostic codes. A survey respondent chooses from response categories. A researcher labels animal behavior from video. A social scientist codes interview transcripts. A machine learning system classifies images. A laboratory threshold turns a continuous measurement into “positive” or “negative.” A government agency classifies causes of death, employment status, migration status, or industry type.

Coding creates analyzable variables, but it also introduces judgment. Categories are never purely natural. They depend on definitions, thresholds, conventions, institutional needs, and historical context. What counts as “high blood pressure”? Which symptoms qualify for a diagnosis? How should ambiguous survey responses be treated? When does a behavior begin and end? What counts as an outlier, a duplicate, a valid record, or a censored value?

These decisions should be visible in metadata. Metadata are data about the data: descriptions of variables, coding schemes, category definitions, measurement units, thresholds, instruments, protocols, transformations, and provenance. Without metadata, a dataset may be technically readable but scientifically opaque. A column labeled `status` or `score` is not self-explanatory. A category labeled `3` is meaningless without a codebook. A threshold-based variable cannot be interpreted without knowing the threshold.

The act of coding is part of the data-generating process. It is where concepts become columns.

### Data cleaning as part of the generative story

Data cleaning is often described as the unglamorous work that happens before “real analysis.” That description is misleading. Cleaning is not merely janitorial. It actively shapes the dataset and therefore the conclusions drawn from it.

Cleaning may involve removing duplicates, reconciling inconsistent identifiers, correcting impossible values, standardizing units, fixing dates, harmonizing categories, linking records across sources, detecting outliers, excluding records, or imputing missing values. Each of these actions requires judgment.

Suppose a dataset contains two records with the same name and birthdate. Are they duplicates, or two different people? Suppose a blood pressure value is physiologically impossible. Is it a data entry error, a unit conversion problem, or evidence that the row should be removed? Suppose a participant skipped half a survey. Should their partial responses be retained? Suppose a sensor produced extreme readings during a storm. Are those readings invalid noise or exactly the phenomenon of interest?

Cleaning decisions can change estimates, associations, and uncertainty. Excluding outliers may make results look cleaner while removing rare but important cases. Imputing missing values may preserve sample size while adding model-based assumptions. Linking records may enrich data while introducing linkage errors. Harmonizing categories across datasets may enable comparison while erasing local distinctions.

The key is not to avoid cleaning. Uncleaned data can be unusable. The key is to treat cleaning as part of the generative story and document it accordingly. A final dataset is not simply collected; it is produced.

## Conceptualizing Data-Generating Processes

### The data-generating process as a narrative

A data-generating process, or DGP, encompasses the mechanisms that produce the phenomena of interest and the processes that make those phenomena observable in a particular dataset. In formal statistics, we often represent aspects of a DGP using a probability model. But before equations, we can try to understand it narratively. A proposed data-generating story is not the actual process itself; it is an attempt to represent what may have happened.

A DGP begins with the world state: the true properties of units, many of which we may never observe directly. People have health statuses, preferences, histories, exposures, and constraints. Cells have molecular states. Ecosystems have species interactions. Galaxies have masses, distances, and histories. These properties exist whether or not our instruments capture them well.

Next come the processes that select units. Which people enter a study? Which cells are sampled? Which hospitals contribute records? Which posts are scraped? Which field sites are accessible? Selection determines which parts of the world become visible.

Then come the processes that measure units. Instruments, surveys, observers, sensors, assays, and algorithms translate properties into recorded values. Measurement error can enter here. Some errors are random, such as small fluctuations in repeated readings. Others are systematic, such as an instrument that is consistently miscalibrated or a survey question that consistently leads respondents toward a particular answer.

Finally, there are processes that record, code, store, clean, and transform the data. Values may be rounded, categorized, censored, linked, excluded, imputed, or aggregated. Missingness may occur because someone refused to answer, a machine failed, a record system did not capture a field, or a value was judged invalid.

Thinking through the DGP helps us ask better questions before fitting any model. What must have happened for this row to appear? What must have happened for this value to be missing? What selection processes are invisible? What measurement processes introduce error? What coding decisions turned reality into this column? A DGP narrative keeps statistics connected to the conditions that produced the data.

### Aleatory and epistemic uncertainty

Uncertainty is not all of one kind. A useful distinction separates aleatory uncertainty from epistemic uncertainty.

Aleatory uncertainty is variability inherent in a system. Even if we knew a great deal, some variation would remain. Biological organisms differ. People make different choices. Weather fluctuates. Quantum and thermal processes involve randomness. Experimental runs vary. If we sampled another person, another mouse, another storm, another day, or another cell, we might observe a different outcome because the world itself is variable.

Epistemic uncertainty comes from limited knowledge. It reflects what we do not know but might learn. A small sample creates epistemic uncertainty because more observations could sharpen our estimate. Unknown mechanisms create epistemic uncertainty because better theory or measurement could clarify the process. Missing covariates, poor instrumentation, limited follow-up, and incomplete records all contribute to epistemic uncertainty.

A simple way to express the distinction is this: aleatory uncertainty is variability treated as intrinsic to the process at the level we are modeling; epistemic uncertainty arises from limited knowledge about that process, its parameters, or its conditions. In practice, the boundary is not always sharp. What seems random at one level may become explainable at another. Still, the distinction helps clarify what kind of uncertainty we are facing and what kind of response is appropriate.

More data may reduce epistemic uncertainty, especially when the data are relevant and well measured. But more data cannot eliminate aleatory variability. Better design, better theory, better measurement, and better documentation may reduce epistemic uncertainty in ways that mere sample size cannot.

### Imaginary repetitions and sampling variability

One of the central ideas in statistics is that the dataset we have is only one of many datasets we might have obtained under the same design. Imagine repeating the same study many times: drawing new samples from the same population, measuring them with the same instruments, applying the same protocol, and calculating the same summary each time. The results would not be identical. They would vary.

This thought experiment motivates sampling variability. If we sample 1,000 people to estimate average blood pressure, another random sample of 1,000 people would likely produce a slightly different average. If we conduct an experiment with a finite number of participants, another run of the experiment would likely produce a slightly different treatment effect estimate. Even a perfectly executed study has variability because sampling itself is a random process.

Confidence intervals, p-values, error bars, standard errors, and related tools are ways of reasoning about this imaginary repetition. They do not eliminate uncertainty. They organize it. They ask: how much would our estimate tend to move around if the study were repeated under the same design? How surprising would a result like this be under a specified assumption? How precisely have we estimated the quantity of interest?

This is why uncertainty is not a sign that a study failed. Uncertainty is a normal feature of learning from samples. The goal is not to pretend it is absent, but to characterize it honestly.

### Why uncertainty is central to inference

Recall the discussion of evidence in Part 3: observations can be compatible with different explanations. Data are valuable because they constrain which accounts of the world are plausible, not because they automatically select one account as the truth. A dataset may support some conclusions quite strongly and leave others largely unresolved.

There is an important distinction between the variability of a phenomenon and our uncertainty about a claim concerning that phenomenon. Suppose temperatures in a city fluctuate from day to day. That variability is a feature of the weather. Our uncertainty about its long-run mean temperature is a different matter. If we estimate the mean from a short series, we are unsure how close the estimate is to the long-run mean. A long, comparable series may sharpen that estimate, while tomorrow's temperature remains variable and difficult to predict.

Uncertainty is also relative to the question and to the information available to us. If we observe 800 recorded incidents, we might know that recorded count exactly. We are not therefore certain how many qualifying incidents actually occurred. The uncertainty enters when we infer the intended property from our indicator. If several plausible combinations of event frequency and detection produce the same observed count, the data cannot tell us which is correct without additional information or assumptions.

This is why it is so important to state what quantity we are trying to learn about, sometimes called the **estimand**. Is the object of uncertainty a population mean, a difference between groups, a causal effect, a future observation, a latent property, or a model parameter? The same data can leave us with very different degrees of uncertainty about each. Nor does uncertainty imply that all answers are equally credible. The point of evidential reasoning is to distinguish between answers with varying degrees of support.

## Data Quality and the Anatomy of Uncertainty

### Types of error

Data quality is not a single property. A dataset can be excellent in one respect and weak in another. To understand quality, it helps to distinguish types of error.

Measurement error occurs when recorded values differ from the values we intend to measure. A scale may be miscalibrated. A diagnostic test may misclassify patients. A respondent may misunderstand a survey question. An observer may code behavior inconsistently. A sensor may drift over time. Measurement error can be random, adding noise, or systematic, creating bias. A thermometer that fluctuates unpredictably adds random error; a thermometer that is always two degrees too high creates systematic error.

Sampling error arises because we observe a sample rather than the entire population. Even with an ideal sampling frame and a probability design, the particular units selected will vary from sample to sample. This produces variability in estimates. Sampling error is not a mistake; it is the expected consequence of learning from a subset.

Processing error occurs after measurement, during data entry, linkage, coding, storage, transformation, or cleaning. A value may be typed incorrectly. Dates may be parsed in the wrong format. Units may be mixed. Records may be linked to the wrong person. Categories may be recoded inconsistently. Duplicates may remain or valid records may be removed.

Each error type can be random or systematic. Random errors tend to increase variability and reduce precision. Systematic errors can shift conclusions in a particular direction. The distinction matters because different errors require different remedies. Repeating measurements may reduce random measurement noise, but it will not fix a systematically biased instrument. Increasing sample size may reduce sampling variability, but it will not correct coverage bias. More sophisticated modeling may account for some processing errors, but it cannot recover information that was destroyed by undocumented transformations.

### Bias versus variability

Bias and variability are two different ways results can be uncertain or wrong.

Variability refers to how much estimates would spread across imaginary repetitions of a study. If a study were repeated many times and the estimates bounced widely from one repetition to another, the estimate is noisy. High variability means low precision. The result may be centered on the right target but difficult to pin down.

Bias refers to a systematic tendency to miss the inferential target. For an estimator $\widehat\theta$ of a quantity $\theta$, we can express this difference mathematically:

$$
\operatorname{Bias}(\widehat\theta)
=\mathbb{E}[\widehat\theta]-\theta.
$$

Variability is described by $\operatorname{Var}(\widehat\theta)$, the variance of the estimator across repetitions. A useful summary of both is mean squared error:

$$
\mathbb{E}[(\widehat\theta-\theta)^2]
=\operatorname{Var}(\widehat\theta)
+\operatorname{Bias}(\widehat\theta)^2.
$$

Reducing the variance alone need not substantially reduce overall error if bias remains large. If an instrument is miscalibrated, a sampling frame excludes a relevant group, or a survey question consistently pushes respondents toward one answer, results may be biased. Low variability does not protect against bias. A biased process can produce highly consistent wrong answers.

Consider two bathroom scales. One scale gives slightly different readings each time you step on it: 160, 163, 158, 162. It is noisy, but perhaps centered near the truth. Another scale gives the same reading every time, but it is always ten pounds too high. It is precise but biased. The second scale may look more reliable because it is consistent, but consistency alone is not truth.

Scientific results can fail in either way. A small randomized study may be relatively unbiased but noisy. A massive convenience sample may produce extremely precise estimates that are systematically off. Good statistical reasoning asks both questions: how variable are the results, and are they aimed at the right target?

### Missing data as structured uncertainty

Missing data are often treated as a nuisance, but missingness is itself informative about the data-generating process. A blank cell is not just absence; it is the result of something that happened or failed to happen.

Sometimes data are missing for reasons that are effectively random with respect to the variables of interest. A lab machine may fail unpredictably for a small number of samples. A survey page may be skipped because of a software glitch. In such cases, missingness may mainly reduce sample size and precision.

Other times, missingness is related to variables we observe. Younger participants may be less likely to answer landline surveys, but we may know their age from registration data. Patients with longer hospital stays may have more complete lab records because they are observed more often. If missingness is related to observed variables, careful adjustment may help.

The most difficult cases occur when missingness is related to variables we do not observe, including the missing value itself. People with the highest income may be less willing to report income. Patients with severe symptoms may be more likely to drop out of a longitudinal study. Students struggling most may be least likely to complete evaluations. In these cases, the missing data may conceal precisely the information most needed.

Missingness can change the effective population represented by the sample. If the people who remain in a dataset differ from those who are missing, then the analysis may describe the reachable, recorded, complete-case population rather than the intended target population. Treating missingness as part of the DGP helps us ask: who is missing, why are they missing, and how might their absence alter the conclusions?

### Descriptive summaries as tools for uncertainty awareness

Descriptive statistics are often introduced as simple ways to summarize data: means, medians, ranges, quantiles, histograms, standard deviations. But they are more than tidy summaries. They are instruments for inspecting uncertainty, variation, and data quality.

A mean tells us about a center of gravity, but it can be pulled by extreme values. A median tells us about the middle case and may better represent skewed distributions. Quantiles show how values are spread across the distribution. Ranges reveal extremes. Histograms and density plots show shape: symmetry, skew, multimodality, gaps, and outliers. These summaries help us see whether a single number is adequate or misleading.

The standard deviation describes variability among the observed data values. If we measure heights in a sample, the standard deviation tells us how spread out individual heights are around the average. It is about variation in the data.

The standard error describes variability in an estimate across hypothetical samples. If we estimate a mean, the standard error asks how much that estimated mean would tend to vary if we repeated the sampling process. It is about uncertainty in the estimate.

Confusing the two leads to conceptual mistakes. A population can have high individual variability but a precisely estimated mean if the sample is large and well designed. Conversely, a population can have modest individual variability but an imprecise estimate if the sample is small or poorly designed.

Descriptive summaries should be used early and often, not as a mechanical prelude but as a way of learning what kind of uncertainty the data contain. They can reveal implausible values, unexpected clusters, missingness patterns, subgroup differences, and distributions that challenge later modeling assumptions.

### What is uncertainty quantification?

Uncertainty quantification is the attempt to characterize how uncertain we are about quantities and predictions of interest, given our information, measurement procedures, design, and modeling assumptions. It can involve assigning probability distributions, calculating intervals, propagating uncertainty through a model, or examining plausible alternatives when probabilities are difficult to justify.

A useful first step is to inventory the uncertainties along the measurement-to-inference chain. They need not all have the same remedy.

| Source of uncertainty | Question it raises | Ways to investigate it |
|---|---|---|
| Measurement | How well do the recorded values represent the intended property? | Calibration, repeat measurements, validation studies |
| Sampling | How much would we learn differently from another sample? | Design-based standard errors, confidence intervals, appropriate resampling |
| Parameter estimation | How precisely have we learned the parameters of a model? | Sampling distributions, likelihood or posterior summaries |
| Structural or model uncertainty | Would a different plausible account of the process change the answer? | Alternative models, diagnostic checks, sensitivity analysis |
| Selection or missingness | What might unseen units or absent values change? | Additional follow-up, weighting, explicit missingness assumptions and bounds |
| Prediction | How uncertain is a future or previously unobserved outcome? | Predictive distributions, prediction intervals and out-of-sample evaluation |

These sources overlap. Sometimes measurement or selection mechanisms are represented explicitly inside a model; sometimes they must be investigated outside it. We should not expect a single interval to capture all sources automatically.

#### A worked example: from a point estimate to an interval

Suppose in an illustrative simple random sample of 400 people from a much larger population, 160 answer “yes” to a survey question. Assume complete response and consistent, error-free coding of the responses. The estimated population proportion is $\widehat p=160/400=0.40$. Under an independent Bernoulli approximation (reasonable here when the sampling fraction is negligible), its estimated standard error is

$$
\widehat{\operatorname{SE}}(\widehat p)
=\sqrt{\frac{\widehat p(1-\widehat p)}{n}}
=\sqrt{\frac{0.40(0.60)}{400}}
\approx 0.0245.
$$

A normal-approximation 95% confidence interval is

$$
0.40\;\pm\;1.96(0.0245)
\approx [0.352,\;0.448].
$$

Under the specified assumptions, a result of 40% is better communicated alongside the approximate interval of 35.2% to 44.8%. The interval describes sampling uncertainty using a procedure designed to cover the true proportion approximately 95% of the time over repeated samples, not a guarantee about where the true proportion lies in this particular interval.

Now suppose the question was ambiguous, or that a substantial portion of the eligible population was excluded from the sampling frame. Those problems are not represented in the standard error calculation. If the assumptions fail, a narrow interval can convey a misleading impression of our knowledge. The interval is conditional on the inferential procedure and its justification.

#### Different intervals answer different questions

A confidence interval is concerned with the performance of an estimation procedure over repeated samples. A Bayesian credible interval describes posterior probability for an unknown quantity, conditional on the observed data, the likelihood, and the prior. A prediction interval concerns the value of a new observation; it usually needs to incorporate both uncertainty about estimated quantities and the variability of the process. A prediction interval for one individual's outcome is not interchangeable with an interval for the population mean. Error bars may encode any of these or other quantities, so always find out what they represent.

#### Propagating uncertainty and examining assumptions

Consider again the example of recorded incidents. If an independent audit cannot pin down the capture probability but suggests that $p$ is somewhere between 0.60 and 0.80, then 800 recorded incidents would correspond to a simple adjusted estimate $\widehat T=800/p$ ranging from 1,000 to about 1,333 incidents. We are deliberately holding the recorded count fixed and varying a plausible detection assumption. This range is a **sensitivity analysis**, not a 95% confidence interval or a full probabilistic estimate of the true count. It does not account for chance variation in capture, false reports, or unequal capture probabilities.

If we can justify probability distributions for uncertain inputs, we can propagate uncertainty by repeatedly drawing plausible inputs and calculating the resulting output, a technique we will encounter again in the essay on simulation. When such distributions cannot be justified, scenarios, plausible ranges, or partial identification bounds may be more informative than imposing a precise probability distribution.

The objective is not to quantify uncertainty at any cost. It is to be clear about which uncertainties we can quantify, which depend critically on assumptions, and which remain unresolved. When two credible assumptions yield substantially different conclusions, that is itself an important scientific finding: it tells us what additional measurements, designs, or evidence would be most valuable.

## Statistics as Organized Reasoning from Samples

### Descriptive versus inferential statistics

Descriptive statistics characterize the data in hand. They tell us what is present in the sample: the average age of participants, the distribution of incomes, the proportion of records with missing values, the range of temperatures observed, the difference between treatment groups in the collected data. Descriptive statistics do not require a leap beyond the observed dataset, though they still depend on how the data were generated and cleaned.

Inferential statistics go further. They use the sample to make claims about a broader population or process. An inferential claim might estimate the average effect of a treatment in a target population, the prevalence of a disease in a region, the relationship between exposure and outcome in a population, or the parameters of a process that generated observations.

The movement from description to inference is the movement from “what did we observe?” to “what does this imply beyond what we observed?” That movement always rests on assumptions. We assume something about sampling, measurement, independence, missingness, model structure, or the stability of processes across contexts. Sometimes those assumptions are well supported by design. Sometimes they are speculative. But they are never absent.

This is why descriptive and inferential statistics should not be treated as merely two chapters in a textbook. They represent different kinds of claims. A descriptive claim can be true of the sample and still fail as a population claim. A sample may contain 60% women, but that does not mean the target population is 60% women unless the sampling process supports that inference. Inference requires a bridge, and the bridge is built from design plus assumptions.

### Frequentist and Bayesian lenses

Two major traditions offer different ways to organize statistical uncertainty: frequentist and Bayesian reasoning. At this stage, the distinction can be introduced lightly.

In a frequentist lens, probability is connected to long-run behavior under repeated procedures. A confidence interval is not usually interpreted as the probability that this particular interval contains the true value. Rather, it is tied to a procedure that, if repeated many times under specified conditions, would produce intervals that contain the true value a certain proportion of the time. A p-value is the probability, under a specified null model and testing procedure, of obtaining a test statistic at least as extreme as the observed one. It is not the probability that the null hypothesis is true.

Frequentist reasoning fits naturally with the imaginary repetition idea. What would happen if we repeated the sampling, experiment, or estimation procedure again and again? How often would a method make errors? How variable is an estimator across repetitions?

In a Bayesian lens, probability represents degrees of belief or uncertainty about unknown quantities. We begin with prior beliefs or prior information, observe data, and update to posterior beliefs. The posterior distribution expresses uncertainty after combining prior information with the evidence in the data. Bayesian reasoning asks: given what we believed before and what we observed, what should we believe now?

Both approaches are ways of reasoning from samples to broader claims. They differ in interpretation, workflow, and philosophical grounding, but both require assumptions. Both can be used well or poorly. Both can express uncertainty. The important point here is not to choose a side prematurely, but to see that statistical frameworks are organized languages for uncertainty.

### The role of assumptions

No inference happens without assumptions. Some assumptions are explicit, such as a model stating that errors are normally distributed or that observations are independent. Others are implicit, such as assuming that nonrespondents resemble respondents after adjustment, that a measurement instrument behaves the same across groups, or that a relationship observed in one setting applies to another.

Distributional assumptions concern the shape of variability. Are errors roughly symmetric? Are extreme values common? Are counts better represented by one process than another? Independence assumptions concern whether observations can be treated as separate. If students are nested in classrooms, patients in hospitals, cells in plates, or repeated measures within individuals, independence may be unrealistic. Temporal assumptions concern whether processes are stable over time. Measurement assumptions concern whether variables capture the constructs they claim to capture.

Design can make assumptions more or less plausible. Random sampling supports certain population inferences. Random assignment supports causal comparisons. Standardized protocols support comparability. Longitudinal follow-up supports temporal reasoning. Good metadata supports interpretation. Weak design forces heavier reliance on modeling assumptions.

A mature statistical analysis does not hide assumptions. It names them, motivates them, checks them where possible, and asks how conclusions might change if they fail. Assumptions are not embarrassing. They are the scaffolding of inference.

## Introducing Statistical Models as Golems

### What a statistical model is in this narrative

A statistical model is a formalized version of a data-generating story. It encodes ideas about which variables matter, how they are related, where randomness enters, and what patterns we expect to see across possible datasets.

A model might say that an outcome varies around a mean, that the mean depends on predictors, that observations are grouped, that measurement error exists, that some values are missing through a particular process, or that individual trajectories change over time. These statements can be written mathematically, but their roots are conceptual. A model is not merely a formula. It is a disciplined guess about how data could have arisen.

This connection to the DGP is crucial. A model does not only describe the one dataset we observed. It imagines a space of possible datasets. It asks what kinds of data would be plausible if the model’s assumptions were true. Fitting a model to observed data is then a way of comparing the observed dataset to that imagined generative structure.

Models can summarize, estimate, predict, explain, and simulate. But they always simplify. They leave things out. They impose structure. They translate messy reality into a system that can be reasoned with. That simplification is both their power and their danger.

### From a generative story to a probability model

Let us express the relationship between the DGP and a statistical model a little more formally. Imagine units in a target population indexed by $i$. Let $Y_i^*$ represent the underlying quantity we care about, $X_i$ other relevant properties, and $S_i$ an indicator of whether the unit enters the data. For a numerical measurement, a simple representation is

$$
\begin{aligned}
Y_i^*&=f(X_i,U_i),\\
S_i&\sim\operatorname{Bernoulli}(\pi_i),\\
Y_i&=g(Y_i^*,X_i)+\varepsilon_i,
\qquad\text{observed when }S_i=1.
\end{aligned}
$$

The first line represents a hypothesized mechanism in the world: $U_i$ includes influences we have not explicitly modeled. The second represents an observation or selection mechanism, with inclusion probability $\pi_i$ potentially depending on properties of the unit. The third represents a measurement mechanism: $g$ maps the intended quantity to an effective measured property, and $\varepsilon_i$ represents additive measurement error in this simplified example. Recorded values may subsequently be rounded, coded, censored, linked, or transformed. This is only one possible representation of a DGP, but it makes explicit how a process in the world and the process of obtaining data about it are distinct.

In practice, we cannot model every component. Statistical models typically specify probability distributions for some relevant aspect of the observed data, indexed by unknown quantities called parameters. The choice of distribution is itself part of the generative story.

#### Modeling the process that generates a recorded count

Return to our illustrative incident-count example. Suppose the defined events are correctly classified, each real event is independently captured with the same probability $p$, and false or duplicate reports are absent. If $T$ is the number of events, one possible model for the recorded count $C$ is

$$
C\mid T,p\sim\operatorname{Binomial}(T,p).
$$

That expression says considerably more than $C\approx pT$. It specifies a distribution over possible recorded counts. The model's mean is $Tp$ and its variance is $Tp(1-p)$. Even if the true event count and observation probability stay the same, imaginary repetitions of the observation process could generate different counts.

Suppose $T=1{,}000$ and $p=0.80$. The expected count is 800 and the standard deviation is $\sqrt{1{,}000(0.80)(0.20)}\approx 12.65$. If the capture rate falls to 0.60, the model predicts a recorded count centered at 600. Conversely, suppose all we see is a single count of 800. The data alone do not generally pin down both the true number of incidents and the probability of capturing them. We need information about the measurement or reporting mechanism: perhaps an independent survey, an audit, or defensible restrictions on $p$.

This illustrates a problem known as identification. Can the quantity we care about be distinguished from competing possibilities using the available evidence and assumptions? Even a correctly specified mathematical procedure for analyzing the observed count may leave the underlying phenomenon poorly determined.

#### A simple statistical model for a relationship

Suppose we want to model the relationship between daily outdoor temperature and electricity use in comparable households. Let $x_i$ be the recorded temperature and $y_i$ the electricity use. One possible statistical model is

$$
\begin{aligned}
Y_i\mid x_i,\alpha,\beta,\sigma
&\sim\mathcal{N}(\alpha+\beta x_i,\sigma^2),\\
\mu_i&=\alpha+\beta x_i.
\end{aligned}
$$

For a fixed temperature, this model imagines a distribution of possible electricity-use values centered at $\mu_i$. The intercept $\alpha$ is the model's mean at $x=0$ in the chosen temperature units, the slope $\beta$ expresses the expected change in electricity use per unit of temperature, and $\sigma$ expresses the residual variability around that mean. A large $\sigma$ implies a wider range of plausible outcomes for a given temperature. This model assumes a linear conditional mean and constant residual variance; neither is automatically reasonable. Temperature might have a nonlinear relationship with electricity use, and building size, heating and cooling systems, occupancy, and repeated observations of the same household might matter.

We can think of the model as a recipe for generating hypothetical datasets: for each temperature $x_i$, calculate the expected mean and then draw a value from the specified distribution around that mean. If errors are conditionally independent, the likelihood for the model parameters $\theta=(\alpha,\beta,\sigma)$ is

$$
L(\theta;\mathbf y,\mathbf x)
=\prod_{i=1}^{n}
p(y_i\mid x_i,\theta).
$$

Here $p$ is the conditional probability density for each recorded value. Fitting the model is a way of learning which parameter values are better supported by the observed data under this generative story. In Bayesian analysis, for instance, the likelihood is combined with a prior distribution to produce a posterior distribution:

$$
p(\theta\mid\mathbf y,\mathbf x)
\propto L(\theta;\mathbf y,\mathbf x)\,p(\theta).
$$

The resulting parameter estimates, uncertainty intervals, and predictions are not context-free facts: they depend on the model and the conditions under which we obtained the data. Even if the model fits our observations well, the slope is not automatically a causal effect. It describes a modeled association unless additional causal assumptions and an appropriate design support a stronger interpretation.

We can also work in the opposite direction. Using fitted parameter values or draws from their estimated distributions, simulate new datasets and compare their patterns to the observed data. Do the model-generated data exhibit a similar range of electricity use, a similar relationship with temperature, and similar variability? If not, the model may be missing important aspects of the process. This is one way statistical modeling becomes an iterative activity of proposing, fitting, checking, and revising a generative story instead of treating an equation as the last word.

### Models as golems

Richard McElreath’s metaphor of statistical models as golems is useful because it captures their strange combination of power and mindlessness. In folklore, a golem is a creature animated to perform tasks. It can be strong and useful, but it does not understand the world in the way a person does. It follows instructions.

Statistical models are similar. They can process large amounts of information, estimate complex relationships, propagate uncertainty, and generate predictions. But they have no common sense. They do not know whether the sampling frame excluded half the population. They do not know whether a variable is poorly measured unless we tell them. They do not know whether a causal interpretation is inappropriate. They do not know whether a category is socially constructed, historically unstable, or ethically fraught.

Models are built from assumptions rather than clay. If the assumptions are thoughtful, transparent, and connected to design, the model can be a powerful helper. If the assumptions are careless, the model may produce nonsense with great confidence. Harm does not come because the model is malicious. It comes because the model does exactly what it was instructed to do, even when the instructions are incomplete or misguided.

This metaphor prepares us for later questions: how do we design models, fit them, check them, compare them, criticize them, and refine them? A model should not be worshipped as an oracle. It should be treated as a constructed tool whose behavior must be understood.

### How modeling connects back to sampling and data collection

A model cannot fully repair a broken data-generating process. It cannot make an inaccessible population appear in the data. It cannot remove severe sampling bias by mathematical elegance alone. It cannot turn poor measurements into good measurements without additional information. It cannot recover distinctions erased by coding, or reconstruct undocumented cleaning decisions with certainty.

What a model can do is help quantify uncertainty under stated assumptions. It can help adjust for known design features, estimate relationships, pool information across groups, incorporate prior knowledge, represent measurement error, account for clustering, and extrapolate cautiously. It can make assumptions explicit enough to criticize. It can show how conclusions depend on different ways of representing the DGP.

But modeling always inherits the conditions of data collection. A model fitted to a convenience sample may describe that sample well while failing to generalize. A model fitted to biased measurements may estimate the wrong relationship precisely. A model fitted to a dataset with undocumented exclusions may produce results whose target population has silently changed.

“Garbage in, garbage out” understates the danger. In statistics, the risk is sometimes “garbage in, gospel out”: poor inputs transformed into polished, precise, authoritative-looking conclusions. The more sophisticated the model, the more tempting it can be to trust the output. That is why the earlier questions about measurement, sampling, protocols, metadata, and cleaning remain central even when the analysis becomes mathematically advanced.

## Trust, Context, and Looking Ahead

Knowing where data came from is not a side issue. It is statistical. Provenance and metadata tell us how to interpret uncertainty, bias, scope, and evidence.

Provenance describes the origin and history of data: who collected them, under what conditions, using which instruments, from which sampling frame, according to what protocol, and through what transformations. Metadata describe the structure and meaning of the data: variable definitions, units, coding schemes, thresholds, missing value conventions, cleaning steps, linkage procedures, and version histories.

These details matter because uncertainty is not attached only to final estimates. It is embedded throughout the path from world to measurement to dataset to analysis. A confidence interval may quantify sampling variability under a model, but it does not by itself tell us whether the sampling frame excluded key groups. A p-value may summarize incompatibility with a null model under the specified testing procedure, but it does not tell us whether the outcome was misclassified. A model coefficient may look precise, but it does not reveal undocumented cleaning choices.

Trustworthy statistical reasoning therefore begins by asking where the data came from. What population was accessible? What sample was observed? What measurements were taken? What protocols governed them? What coding decisions were made? What values are missing, and why? What transformations occurred between collection and analysis? What assumptions connect the observed data to the claim being made?

This prepares us for the next stage: treating data not only as tables but as documented, contextualized, historically produced objects. Metadata, provenance, and modeling are not separate concerns. They are different parts of the same problem: how to reason responsibly from partial, constructed evidence about a variable world.