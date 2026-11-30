---
title: Alpha, Beta and Gamma Emissions
---

:::text
## Three kinds of radiation

While studying the radiation emitted by radioactive materials, **Ernest Rutherford** showed, around 1899, that it was made up of at least two kinds of rays with different behaviors, which he called **alpha** ($\alpha$) and **beta** ($\beta$). In 1900, **Paul Villard** identified a third kind, more penetrating, called **gamma** ($\gamma$). The three have very different natures.

## Alpha radiation ($\alpha$)

They are **helium** nuclei: two positively charged particles and two neutrons, $^{4}_{2}\text{He}$.

- charge $+2$ (in units of the elementary charge), mass $4\ \text{u}$;
- speed of about $5\,\%$ of the speed of light;
- **weakly penetrating**: stopped by a sheet of paper or by the outer layer of skin;
- **highly ionizing**: it tears electrons from the atoms it meets, transferring a lot of energy over a short distance.

## Beta radiation ($\beta$)

In negative beta emission ($\beta^-$), the nucleus emits an **electron**, $^{0}_{-1}\text{e}$. The electron does not exist ready-made inside the nucleus: it is **created** when a **neutron turns into a proton**, also emitting an almost massless particle, the antineutrino:

$$n \;\to\; p + e^- + \bar\nu$$

- charge $-1$, negligible mass ($\approx 1/1836$ of $1\ \text{u}$);
- speed can exceed $90\,\%$ of the speed of light;
- **medium penetration**: it passes through paper, but is stopped by a thin aluminum sheet (a few millimeters) or by thick clothing;
- lower ionization than alpha.

There is also $\beta^+$ emission (of a **positron**, the "positive" electron), in which a proton turns into a neutron. It is used in PET imaging exams.

## Gamma radiation ($\gamma$)

It is an **electromagnetic wave** of very high frequency (very high energy), like light and X-rays.

- **no charge and no mass**, and it travels at the speed of light;
- **highly penetrating**: it goes through the human body, and is attenuated only by large thicknesses of **lead** or **concrete**;
- small ionization per distance traveled, but it can cause damage in depth.

Gamma radiation usually accompanies alpha or beta emission: after the emission, the "residual" nucleus is left with excess energy and releases it as a gamma ray.
:::

:::text
## Comparative summary

| | Alpha ($\alpha$) | Beta ($\beta^-$) | Gamma ($\gamma$) |
|---|---|---|---|
| Nature | He nucleus ($2$ p and $2$ n) | electron | electromagnetic wave |
| Charge | $+2$ | $-1$ | $0$ |
| Mass (u) | $4$ | $\approx 0$ | $0$ |
| Penetrating power | low (paper) | medium (thin aluminum) | high (lead, concrete) |
| Ionizing power | high | medium | low |
| Deflection in an electric field | small, toward the **negative** pole | large, toward the **positive** pole | **none** |

In an electric or magnetic field, charged particles are deflected and the neutral gamma radiation goes straight. Since alpha is heavier, it deflects less than beta, and since they have charges of opposite signs, they deflect to opposite sides.
:::

:::solved_exercise Solved exercise 1: three beams in an electric field
A radioactive material emits radiation that goes through a uniform electric field between two plates, one positive and one negative. Three beams are observed: beam $X$ deflects slightly toward the negative plate, beam $Y$ does not deflect, and beam $Z$ deflects a lot toward the positive plate. Identify each beam.
---resolution---
- The beam that **does not deflect** is neutral: $Y$ is **gamma** radiation.
- The beam attracted by the **positive** plate has negative charge: $Z$ is **beta** radiation (electrons), which deflects a lot because it is very light.
- The beam attracted by the **negative** plate has positive charge: $X$ is **alpha** radiation, which deflects little because it is much heavier.

**Answer:** $X$ = alpha, $Y$ = gamma, $Z$ = beta.
:::

:::solved_exercise Solved exercise 2: shielding
A source emits alpha, beta and gamma. Which radiations are stopped by (a) a sheet of paper; (b) a few-millimeter aluminum sheet; (c) a thick lead plate?
---resolution---
**(a)** Paper stops only **alpha** radiation.

**(b)** Aluminum stops **alpha** and **beta**, but not gamma.

**(c)** The thick lead plate stops **all three**, or at least greatly reduces gamma (gamma is never fully blocked, only attenuated exponentially with thickness).

**Answer:** (a) alpha; (b) alpha and beta; (c) alpha, beta and (almost all) gamma.
:::

:::solved_exercise Solved exercise 3: where the beta electron comes from
Explain why the emission of an electron by the nucleus makes the atomic number $Z$ increase by $1$, without changing the mass number $A$.
---resolution---
In negative beta emission, a **neutron** of the nucleus turns into a **proton**, an **electron** and an antineutrino:

$$n \;\to\; p + e^- + \bar\nu$$

The proton formed remains in the nucleus, and the electron is expelled. Thus:

- the number of protons increases by $1$: $Z \to Z + 1$;
- the number of neutrons decreases by $1$, but the total number of nucleons (protons plus neutrons) is the same: $A$ does not change.

**Answer:** the nucleus gains a proton (at the cost of a neutron), so $Z$ increases by $1$ and $A$ stays the same.
:::

:::simulator
What each emission does to the nucleus
Start from uranium-238 and emit particles: alpha reduces A by 4 and Z by 2, beta keeps A and increases Z by 1, and gamma changes neither. Watch how the element changes name with each change in Z.
:::

:::real_world_application Why alpha is dangerous inside and harmless outside
An alpha source in the hand poses no risk, because the dead layer of the skin stops the particles. But if an alpha-emitting substance is **inhaled or swallowed**, the internal cells are in direct contact with it, and the high ionization causes serious damage. This is what makes radon, an alpha emitter, a concern in poorly ventilated houses. Gamma radiation, on the other hand, is dangerous **from outside**: it goes through the body, which is why thick shielding is used.
:::

:::curiosity The gold foil experiment
Rutherford used alpha particles in one of the most important experiments in history: he bombarded a very thin gold foil and observed that most went straight through, but some bounced back. This showed that the atom has a tiny, dense, positive nucleus surrounded by empty space, and it was the basis of the nuclear atomic model.
:::
