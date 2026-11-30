---
title: Radioactive Decay and Half-Life
---

:::text
## A random process with a surprising regularity

A radioactive nucleus emits its radiation and turns into another, and we say it has **decayed**. There is no way to predict **when** a specific nucleus will decay: it is a **random** process, which does not depend on temperature, pressure or chemical reactions the atom takes part in. But in a sample with **many** nuclei, the collective behavior is very regular: in each fixed time interval, **the same fraction** of the nuclei present decays.

That interval is the **half-life** (or half-decay period), $T$:

> The **half-life** of a radioactive nuclide is the time needed for **half** of the nuclei in a sample to decay.

Each nuclide has its own half-life, which can range from fractions of a second to billions of years:

| Nuclide | Approximate half-life |
|---|---|
| Technetium-99m | $6\ \text{hours}$ |
| Iodine-131 | $8\ \text{days}$ |
| Cobalt-60 | $5.3\ \text{years}$ |
| Cesium-137 | $30\ \text{years}$ |
| Carbon-14 | $5730\ \text{years}$ |
| Uranium-238 | $4.5\ \text{billion years}$ |
:::

:::text
## The law of decay

After $n$ half-lives, what remains of the sample is:

$$N = \frac{N_0}{2^{\,n}} \qquad\text{or}\qquad m = \frac{m_0}{2^{\,n}} \qquad\text{with}\qquad n = \frac{t}{T}$$

where $N_0$ (or $m_0$) is the initial amount, $t$ the elapsed time and $T$ the half-life. It can be read as a sequence:

| Time | $0$ | $T$ | $2T$ | $3T$ | $4T$ | $5T$ |
|---|---|---|---|---|---|---|
| Fraction remaining | $1$ | $\tfrac{1}{2}$ | $\tfrac{1}{4}$ | $\tfrac{1}{8}$ | $\tfrac{1}{16}$ | $\tfrac{1}{32}$ |
| Fraction already decayed | $0$ | $50\,\%$ | $75\,\%$ | $87.5\,\%$ | $93.75\,\%$ | $96.9\,\%$ |

The graph of the remaining amount versus time is a **decreasing exponential curve**: it falls fast at first and then ever more slowly, approaching zero, **without ever reaching** it.

## Activity

The **activity** of a sample is the number of decays per second. Its SI unit is the **becquerel** (Bq), equal to $1$ decay per second. Activity also **halves every half-life**, since it is proportional to the number of nuclei that have not yet decayed:

$$A = \frac{A_0}{2^{\,n}}$$
:::

:::solved_exercise Solved exercise 1: three half-lives
An $80\ \text{g}$ sample of a radioactive isotope has a half-life of $5$ days. How much remains after $15$ days?
---resolution---
The number of half-lives is $n = \dfrac{t}{T} = \dfrac{15}{5} = 3$.

$$m = \frac{m_0}{2^n} = \frac{80}{2^3} = \frac{80}{8} = 10\ \text{g}$$

Step by step: $80 \to 40 \to 20 \to 10$.

**Answer:** $10\ \text{g}$.
:::

:::solved_exercise Solved exercise 2: how long until a fraction remains
An isotope has a half-life of $3\ \text{h}$. How long does it take for a sample to be reduced to $\dfrac{1}{32}$ of the initial amount?
---resolution---
We need $\dfrac{1}{2^n} = \dfrac{1}{32}$, so $2^n = 32$ and $n = 5$ half-lives.

$$t = n\cdot T = 5\cdot 3 = 15\ \text{h}$$

**Answer:** $15\ \text{h}$.
:::

:::solved_exercise Solved exercise 3: finding the half-life
From an initial sample of $100\ \text{g}$, $6.25\ \text{g}$ remain after $20$ days. What is the half-life?
---resolution---
The fraction remaining is $\dfrac{6.25}{100} = \dfrac{1}{16}$, so $2^n = 16$ and $n = 4$ half-lives.

$$T = \frac{t}{n} = \frac{20}{4} = 5\ \text{days}$$

**Answer:** $5$ days.
:::

:::simulator
The decay curve
Change the initial mass, the half-life and the elapsed time. Watch the remaining mass fall by half every half-life and the curve approach zero without touching it. With 80 g and a half-life of 5 days, after 15 days 10 g remain.
:::

:::solved_exercise Solved exercise 4: activity of a source
The activity of a radioactive source is $1600\ \text{Bq}$ at a certain instant. Given that the half-life is $2\ \text{h}$, what will the activity be after $8\ \text{h}$?
---resolution---
$$n = \frac{8}{2} = 4 \qquad\Rightarrow\qquad A = \frac{1600}{2^4} = \frac{1600}{16} = 100\ \text{Bq}$$

**Answer:** $100\ \text{Bq}$.
:::

:::real_world_application Why radioactive waste demands centuries of care
Cesium-137, a common residue of reactors and of some medical procedures, has a half-life of about $30$ years. After $300$ years ($10$ half-lives), about $0.1\,\%$ of the original activity remains. For long-lived elements, such as plutonium-239 ($24\,000$ years), storage must last hundreds of thousands of years. That is why the safe disposal of radioactive waste is one of the great challenges of nuclear energy.
:::

:::curiosity The radioactive banana
The banana contains **potassium-40**, a natural radioactive isotope with a half-life of about $1.25$ billion years. Each banana emits the radiation of roughly $15$ decays per second. This is not dangerous: your body also contains potassium-40, and the level of natural radiation we live in is small. Physicists even use the "banana dose" as an informal unit to compare very small doses.
:::
