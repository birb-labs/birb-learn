---
title: Nuclear Reactions
---

:::text
## When the nucleus really changes

In a **chemical reaction**, atoms rearrange, but their **nuclei do not change**, and the energy involved comes from the outermost electrons. In a **nuclear reaction**, it is the **nuclei** that transform: one element can turn into another. The energies involved are **millions of times larger** than those of chemical reactions.

We have already seen radioactive decay, the **spontaneous** nuclear reaction. There are also **induced** nuclear reactions, in which a nucleus is bombarded with particles. The same conservation rules hold in all of them:

- conservation of the mass number $A$ (sum of the superscripts);
- conservation of charge, or of the atomic number $Z$ (sum of the subscripts);
- conservation of energy and momentum (including the energy that is equivalent to mass, through Einstein's relation).
:::

:::text
## Artificial transmutation

In 1919, **Rutherford** bombarded nitrogen with alpha particles and obtained oxygen and a proton, the first artificial transmutation of an element:

$$^{14}_{7}\text{N} + ^{4}_{2}\alpha \;\to\; ^{17}_{8}\text{O} + ^{1}_{1}\text{p}$$

Since then, physicists have produced in the laboratory dozens of elements that do not exist naturally (the transuranic elements, with $Z > 92$).

## Nuclear fission

In **fission**, a heavy nucleus, on capturing a **neutron**, splits into **two smaller nuclei**, releasing a few neutrons and a large amount of energy. A classic example is that of uranium-235:

$$^{235}_{92}\text{U} + ^{1}_{0}\text{n} \;\to\; ^{141}_{56}\text{Ba} + ^{92}_{36}\text{Kr} + 3\,^{1}_{0}\text{n} + \text{energy}$$

The neutrons released can cause new fissions in other nuclei, in a **chain reaction**. If the chain is controlled, the energy is released gradually, as in a **nuclear power plant**. If it is not controlled, the energy is released in fractions of a second, as in an **atomic bomb**. For the chain to sustain itself, a minimum amount of fissile material is needed, the **critical mass**.

## Nuclear fusion

In **fusion**, two **light** nuclei join and form a heavier nucleus, releasing even more energy per unit mass than fission. An example is the fusion of two isotopes of hydrogen:

$$^{2}_{1}\text{H} + ^{3}_{1}\text{H} \;\to\; ^{4}_{2}\text{He} + ^{1}_{0}\text{n} + \text{energy}$$

It is the reaction that powers the **Sun** and the other stars. It only occurs at temperatures of millions of degrees, at which the nuclei have enough energy to overcome electric repulsion. Controlled fusion has not yet been achieved in an economically viable way on Earth, despite decades of research.
:::

:::text
## Where the energy comes from

In nuclear reactions, the total mass of the products is slightly **smaller** than that of the reactants. The "missing mass", the **mass defect** $\Delta m$, turns into energy, through Einstein's famous equation:

$$E = \Delta m\cdot c^2$$

where $c \approx 3\cdot 10^8\ \text{m/s}$ is the speed of light. Since $c^2$ is an enormous number ($9\cdot 10^{16}\ \text{m}^2/\text{s}^2$), a small amount of mass turns into a lot of energy.
:::

:::solved_exercise Solved exercise 1: completing the fission
In the reaction $^{235}_{92}\text{U} + ^{1}_{0}\text{n} \to ^{141}_{56}\text{Ba} + ^{92}_{36}\text{Kr} + x\,^{1}_{0}\text{n}$, what is the value of $x$?
---resolution---
Conservation of the mass number:

$$235 + 1 = 141 + 92 + x\cdot 1 \quad\Rightarrow\quad 236 = 233 + x \quad\Rightarrow\quad x = 3$$

Check of the atomic number: $92 + 0 = 56 + 36 + 0$.

**Answer:** $x = 3$ neutrons.
:::

:::solved_exercise Solved exercise 2: the fusion of deuterium with tritium
In the reaction $^{2}_{1}\text{H} + ^{3}_{1}\text{H} \to ^{4}_{2}\text{He} + \text{X}$, what particle is X?
---resolution---
Mass number: $2 + 3 = 4 + A_X \Rightarrow A_X = 1$.

Atomic number: $1 + 1 = 2 + Z_X \Rightarrow Z_X = 0$.

A particle with $A = 1$ and $Z = 0$ is a **neutron**, $^{1}_{0}\text{n}$.

**Answer:** a neutron.
:::

:::solved_exercise Solved exercise 3: Rutherford's transmutation
In the reaction $^{14}_{7}\text{N} + ^{4}_{2}\alpha \to ^{17}_{8}\text{O} + \text{X}$, determine X.
---resolution---
Mass number: $14 + 4 = 17 + A_X \Rightarrow A_X = 1$.

Atomic number: $7 + 2 = 8 + Z_X \Rightarrow Z_X = 1$.

A particle with $A = 1$ and $Z = 1$ is a **proton**, $^{1}_{1}\text{p}$.

**Answer:** a proton.
:::

:::solved_exercise Solved exercise 4: the energy of one gram of mass
What energy is equivalent to the complete conversion of $1\ \text{g}$ of mass? Use $c = 3\cdot 10^8\ \text{m/s}$.
---resolution---
Converting to kilograms: $\Delta m = 1\ \text{g} = 1\cdot 10^{-3}\ \text{kg}$.

$$E = \Delta m\cdot c^2 = 1\cdot 10^{-3}\cdot (3\cdot 10^8)^2 = 1\cdot 10^{-3}\cdot 9\cdot 10^{16} = 9\cdot 10^{13}\ \text{J}$$

That is equivalent to about $21$ kilotons of TNT, the energy released by the Nagasaki bomb, which converted roughly $1\ \text{g}$ of mass into energy.

**Answer:** $9\cdot 10^{13}\ \text{J}$.
:::

:::real_world_application Angra dos Reis
Brazil has two nuclear plants in operation, Angra 1 and Angra 2, in Angra dos Reis, Rio de Janeiro, which use the **fission** of uranium-235 to heat water and drive turbines, as in an ordinary thermal plant, but without burning fuels and without emitting greenhouse gases during operation. They account for a small but important fraction of the country's electricity. The main difficulty is the storage of radioactive waste and the safety of the reactor.
:::

:::curiosity The Sun is a fusion plant
In the Sun's core, about $600$ million tons of hydrogen turn into helium every second. In that process, roughly $4$ million tons of mass are converted into energy per second, and it is that energy that reaches the Earth as light and heat. The Sun has been doing this for about $4.6$ billion years and still has fuel for another $5$ billion.
:::
