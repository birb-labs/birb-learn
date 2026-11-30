---
title: Archimedes' Principle
---

:::text
## Why things float

A stone sinks in water, and a piece of wood floats. A gigantic steel ship floats, and a steel coin sinks. When you get into a pool, you feel lighter. The explanation for all these phenomena is a force: the **buoyant force** (buoyancy).

Immersed in a liquid, a body experiences pressures over its whole surface. Since pressure increases with depth (Stevin's law), the pressure on the lower part of the body is **greater** than on the upper part. The sum of these pressure forces has a **vertical, upward** resultant: the buoyant force $\vec E$.

## The principle

> Every body totally or partially immersed in a fluid in equilibrium experiences a vertical, upward force whose magnitude is equal to the **weight of the fluid it displaces**.

$$\boxed{E = \mu_{L}\,V_{disp}\,g}$$

where $\mu_L$ is the density of the **liquid** (not of the body!), $V_{disp}$ is the volume of liquid displaced, which is the volume of the **submerged part** of the body, and $g$ the acceleration of gravity. The buoyant force is applied at the center of gravity of the volume of displaced liquid.
:::

:::text
## Does it float or sink?

We compare the maximum buoyant force (with the body totally submerged, $V_{disp} = V_{body}$) with the weight $P = \mu_c\,V\,g$. This reduces to comparing the **densities**:

| Situation | Condition | What happens |
|---|---|---|
| Body **less dense** than the liquid | $\mu_c < \mu_L$ | Floats partially submerged, in equilibrium: $E = P$ |
| Body **as dense as** the liquid | $\mu_c = \mu_L$ | Stays in equilibrium at any depth (suspended) |
| Body **denser** than the liquid | $\mu_c > \mu_L$ | Sinks, since $E < P$ |

**A body that floats.** In equilibrium, $E = P$:

$$\mu_L\,V_{sub}\,g = \mu_c\,V\,g \quad\Rightarrow\quad \frac{V_{sub}}{V} = \frac{\mu_c}{\mu_L}$$

The fraction of the volume that is submerged equals the ratio of the densities.

**A body that sinks or is held submerged.** The **apparent weight** is the weight minus the buoyant force:

$$P_{app} = P - E$$

It is the force we feel when holding the body inside the water: it seems "lighter".
:::

:::solved_exercise Solved exercise 1: buoyant force on a submerged sphere
A sphere of volume $2.0\ \text{L}$ is totally immersed in water ($\mu = 1000\ \text{kg/m}^3$). What is the buoyant force on it? Use $g = 10\ \text{m/s}^2$.
---resolution---
The displaced volume is that of the sphere, $V = 2.0\ \text{L} = 2.0\cdot 10^{-3}\ \text{m}^3$.

$$E = \mu_L\,V\,g = 1000\cdot 2.0\cdot 10^{-3}\cdot 10 = 20\ \text{N}$$

Note that the buoyant force **does not depend** on the material of the sphere: a Styrofoam sphere and a lead one, with the same volume, receive the same buoyant force.

**Answer:** $20\ \text{N}$.
:::

:::solved_exercise Solved exercise 2: the block of ice
A block of ice ($\mu = 920\ \text{kg/m}^3$) floats in water ($\mu = 1000\ \text{kg/m}^3$). What fraction of its volume is submerged?
---resolution---
In equilibrium, $E = P$, and the submerged fraction is the ratio of the densities:

$$\frac{V_{sub}}{V} = \frac{\mu_{ice}}{\mu_{water}} = \frac{920}{1000} = 0.92 = 92\,\%$$

Only $8\,\%$ of the block is above the surface. In sea water ($\mu \approx 1025\ \text{kg/m}^3$), the submerged fraction would be $920/1025 \approx 90\,\%$, which explains why only the "tip" of an iceberg is visible.

**Answer:** $92\,\%$.
:::

:::solved_exercise Solved exercise 3: apparent weight of an aluminum block
An aluminum block ($\mu = 2700\ \text{kg/m}^3$) of volume $1.0\ \text{L}$ is held totally submerged in water. What is its apparent weight? Use $g = 10\ \text{m/s}^2$.
---resolution---
Volume: $V = 1.0\cdot 10^{-3}\ \text{m}^3$.

Real weight: $P = \mu_c\,V\,g = 2700\cdot 1.0\cdot 10^{-3}\cdot 10 = 27\ \text{N}$.

Buoyant force: $E = \mu_L\,V\,g = 1000\cdot 1.0\cdot 10^{-3}\cdot 10 = 10\ \text{N}$.

$$P_{app} = P - E = 27 - 10 = 17\ \text{N}$$

**Answer:** $17\ \text{N}$: the block "weighs" $17\ \text{N}$ inside the water.
:::

:::simulator
Does it float or sink?
Change the density of the body and of the liquid. When the body is less dense, it floats with the submerged fraction equal to the ratio of the densities. When it is denser, it sinks and the apparent weight appears. Test the case of equal densities: the body is suspended.
:::

:::solved_exercise Solved exercise 4: a body that floats
A wooden block of volume $0.50\ \text{m}^3$ and density $600\ \text{kg/m}^3$ floats in water. Determine the buoyant force and the submerged volume. Use $g = 10\ \text{m/s}^2$.
---resolution---
The weight of the block is:

$$P = \mu_c\,V\,g = 600\cdot 0.50\cdot 10 = 3000\ \text{N}$$

Since the block floats in equilibrium, $E = P = 3000\ \text{N}$. The submerged volume is the volume of displaced water:

$$V_{sub} = \frac{E}{\mu_L\,g} = \frac{3000}{1000\cdot 10} = 0.30\ \text{m}^3$$

Check with the fraction: $0.30/0.50 = 0.60 = 600/1000$.

**Answer:** $E = 3000\ \text{N}$ and $V_{sub} = 0.30\ \text{m}^3$.
:::

:::real_world_application Ships, submarines and hydrometers
A steel ship floats because its hull is **hollow**: the average density of the whole (steel plus air plus cargo) is lower than that of water. It displaces a volume of water whose weight equals the weight of the ship, and if it is loaded too much it sinks deeper, increasing the displaced volume, up to the limit. The submarine controls buoyancy by filling or emptying ballast tanks with water and air, regulating its average density: denser, it sinks; less dense, it rises. The **hydrometer** uses the same principle to measure the density of liquids by the height at which a float is submerged.
:::

:::curiosity Eureka
According to tradition, King Hiero of Syracuse suspected that the goldsmith had mixed silver into the gold crown he had ordered, and asked the scholar **Archimedes** to find out without damaging the piece. It is said that the idea came when he noticed the water overflowing from the bath as he got in: the volume of displaced water was the volume of his body. By comparing the buoyant force on the crown and on a gold block of the same weight, he could find out whether the crown had the same density. The story of him running through the streets shouting "Eureka!" is probably a legend, but the principle that bears his name is real.
:::
