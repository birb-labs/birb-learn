---
title: The Laws of Radioactivity
---

:::text
## What happens to the nucleus when it emits radiation

In 1913, the chemists **Frederick Soddy** and **Kasimir Fajans** (independently) stated the two laws that describe how the nucleus changes when it emits particles. They follow from a simple idea: in every nuclear reaction, the sum of the mass numbers $A$ and the sum of the atomic numbers $Z$ are **conserved**.

## First law of radioactivity (Soddy)

When a nucleus emits an **alpha** particle ($^{4}_{2}\alpha$), the mass number **decreases by $4$ units** and the atomic number **decreases by $2$ units**:

$$^{A}_{Z}\text{X} \;\to\; ^{A-4}_{Z-2}\text{Y} + ^{4}_{2}\alpha$$

## Second law of radioactivity (Soddy-Fajans)

When a nucleus emits a **beta** particle ($^{0}_{-1}\beta$), the mass number **does not change** and the atomic number **increases by $1$ unit**:

$$^{A}_{Z}\text{X} \;\to\; ^{A}_{Z+1}\text{Y} + ^{0}_{-1}\beta$$

## And gamma radiation?

Gamma emission ($^{0}_{0}\gamma$) changes neither $A$ nor $Z$. The nucleus remains the same element, only with less energy.

## Writing and checking nuclear equations

To check whether a nuclear equation is correct:

- add the **mass numbers** (superscripts) on each side: they must be equal;
- add the **atomic numbers** (subscripts) on each side: they must be equal.

To find the unknown product, calculate the missing $A$ and $Z$ and use the periodic table to identify the element by the value of $Z$.
:::

:::solved_exercise Solved exercise 1: alpha decay of uranium-238
$^{238}_{92}\text{U}$ emits an alpha particle. Write the equation and identify the product.
---resolution---
By the first law: $A = 238 - 4 = 234$ and $Z = 92 - 2 = 90$. The element with $Z = 90$ is thorium (Th).

$$^{238}_{92}\text{U} \;\to\; ^{234}_{90}\text{Th} + ^{4}_{2}\alpha$$

Check: $238 = 234 + 4$ and $92 = 90 + 2$.

**Answer:** $^{234}_{90}\text{Th}$.
:::

:::solved_exercise Solved exercise 2: beta decay of thorium-234
$^{234}_{90}\text{Th}$ emits a beta particle. What nucleus is formed?
---resolution---
By the second law: $A$ does not change ($234$) and $Z = 90 + 1 = 91$. The element with $Z = 91$ is protactinium (Pa).

$$^{234}_{90}\text{Th} \;\to\; ^{234}_{91}\text{Pa} + ^{0}_{-1}\beta$$

Check: $234 = 234 + 0$ and $90 = 91 + (-1)$.

**Answer:** $^{234}_{91}\text{Pa}$.
:::

:::solved_exercise Solved exercise 3: how many alphas and betas
$^{238}_{92}\text{U}$ decays, through a series of emissions, to $^{206}_{82}\text{Pb}$, which is stable. How many alpha and beta particles are emitted?
---resolution---
Each alpha decreases $A$ by $4$ and beta does not change $A$. The total decrease in $A$ is $238 - 206 = 32$, so the number of alphas is:

$$x = \frac{32}{4} = 8$$

The $8$ alphas decrease $Z$ by $8\cdot 2 = 16$: from $92$ it would go to $76$. Since the final $Z$ is $82$, the betas must have increased $Z$ by $82 - 76 = 6$ units:

$$y = 6$$

**Answer:** $8$ alpha particles and $6$ beta particles.
:::

:::solved_exercise Solved exercise 4: radium-226
$^{226}_{88}\text{Ra}$ emits an alpha particle. What element is formed and what are its $A$ and $Z$?
---resolution---
$A = 226 - 4 = 222$ and $Z = 88 - 2 = 86$. The element with $Z = 86$ is radon (Rn), a gas.

$$^{226}_{88}\text{Ra} \;\to\; ^{222}_{86}\text{Rn} + ^{4}_{2}\alpha$$

**Answer:** $^{222}_{86}\text{Rn}$.
:::

:::solved_exercise Solved exercise 5: thorium-232
How many alpha and beta particles are emitted in the transformation of $^{232}_{90}\text{Th}$ into $^{208}_{82}\text{Pb}$?
---resolution---
Decrease of $A$: $232 - 208 = 24$, so $\dfrac{24}{4} = 6$ alpha particles.

The $6$ alphas decrease $Z$ by $12$: $90 - 12 = 78$. The final $Z$ is $82$, so the betas increased $Z$ by $82 - 78 = 4$ units.

**Answer:** $6$ alpha particles and $4$ beta particles.
:::

:::simulator
Reproduce the uranium series
Try to take uranium-238 to lead-206 with 8 alpha and 6 beta emissions, in any order. Check that the final result is always the same, with A equal to 206 and Z equal to 82.
:::

:::real_world_application Natural radioactive series
$^{238}\text{U}$ does not decay in a single step. It goes through a **radioactive series** of $14$ steps, passing through thorium, protactinium, radium, radon, polonium and other elements, until it reaches stable lead-206. There are three natural series (those of uranium-238, uranium-235 and thorium-232), and that is why radioactive elements such as radium and radon exist in nature despite their short half-lives: they are continuously replenished by the decay of long-lived "parents".
:::

:::curiosity Radon in basements
Radon-222, a product of the decay of radium-226, is a noble, radioactive gas that seeps in from soil and rocks, and can accumulate in basements and poorly ventilated houses. Since it is an alpha emitter, the greatest danger is breathing it in, because the products of its decay settle in the lungs. In many countries, measuring radon in homes is recommended by health authorities.
:::
