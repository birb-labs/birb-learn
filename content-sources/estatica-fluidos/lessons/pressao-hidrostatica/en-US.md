---
title: Hydrostatic Pressure
---

:::text
## The pressure a liquid exerts because of its own weight

A liquid at rest inside a container exerts force on the walls and on any body immersed in it. Part of this pressure is due to the **weight of the liquid itself**, and it increases with depth: the deeper you go, the more liquid there is above. This is the **hydrostatic pressure**, and it is what you felt in your ears when diving to the bottom of a pool.

## Deriving the formula

Imagine a column of liquid of height $h$ over an area $A$ of the bottom of a container. The volume of the column is $V = A\,h$, and its mass is $m = \mu\,V = \mu\,A\,h$, where $\mu$ is the density of the liquid. The weight of the column is the force on the bottom:

$$F = m\,g = \mu\,A\,h\,g$$

Dividing by the area:

$$\boxed{p_{hid} = \mu\,g\,h}$$

where $p_{hid}$ is the hydrostatic pressure (Pa), $\mu$ is the density of the liquid ($\text{kg/m}^3$), $g$ is the acceleration of gravity ($\text{m/s}^2$) and $h$ is the depth (m), measured from the **free surface** of the liquid.
:::

:::text
## What the formula tells us

- The pressure **increases linearly with depth**: doubling the depth doubles the pressure.
- It **depends on the density** of the liquid: in mercury, which is $13.6$ times denser than water, the pressure is $13.6$ times greater at the same depth.
- It **does not depend on the area** of the bottom, nor on the **shape** of the container: only on the depth, the density of the liquid and $g$. This result, which is surprising at first, is sometimes called the **hydrostatic paradox**: containers of very different shapes, but filled with the same liquid to the same height, have the same pressure at the bottom.
- At points **at the same depth** within the same liquid, the pressure is the same.

Note: the force on the bottom is the pressure **times the area** ($F = p\,A$). The pressure is the same, but the force is greater on a bottom of larger area.
:::

:::solved_exercise Solved exercise 1: pressure in water
What is the hydrostatic pressure at $5\ \text{m}$ depth in water ($\mu = 1000\ \text{kg/m}^3$)? Given: $g = 10\ \text{m/s}^2$.
---resolution---
$$p_{hid} = \mu\,g\,h = 1000\cdot 10\cdot 5 = 50\,000\ \text{Pa}$$

This is equivalent to about half an atmosphere.

**Answer:** $5.0\cdot 10^4\ \text{Pa}$.
:::

:::solved_exercise Solved exercise 2: the mercury column
Calculate the hydrostatic pressure exerted by a column of mercury ($\mu = 13\,600\ \text{kg/m}^3$) $76\ \text{cm}$ high. Use $g = 10\ \text{m/s}^2$.
---resolution---
Converting the height: $h = 76\ \text{cm} = 0.76\ \text{m}$.

$$p_{hid} = 13\,600\cdot 10\cdot 0.76 = 103\,360\ \text{Pa} \approx 1.03\cdot 10^5\ \text{Pa}$$

This value is very close to $1$ atmosphere, which is no coincidence: we will see in the lesson on atmospheric pressure that $76\ \text{cmHg}$ is exactly the atmospheric pressure at sea level.

**Answer:** approximately $1.03\cdot 10^5\ \text{Pa}$.
:::

:::simulator
Pressure at a given depth
Change the depth and the density of the liquid to see the pressure of the liquid column. With the pressure at the surface equal to zero, the value shown is the pure hydrostatic pressure, $\mu\,g\,h$. Swap the liquid for mercury (density 13 600) and compare.
:::

:::solved_exercise Solved exercise 3: the force on the bottom of a pool
The bottom of a pool is $2\ \text{m}$ deep and has an area of $50\ \text{m}^2$. What is the force exerted by the water on the bottom? Consider only the pressure of the water ($\mu = 1000\ \text{kg/m}^3$; $g = 10\ \text{m/s}^2$).
---resolution---
Pressure at the bottom:

$$p = \mu\,g\,h = 1000\cdot 10\cdot 2 = 20\,000\ \text{Pa}$$

Force on the bottom:

$$F = p\,A = 20\,000\cdot 50 = 1\,000\,000\ \text{N} = 10^6\ \text{N}$$

This force is equivalent to the weight of $100$ tonnes, which is exactly the weight of the water in the pool ($V = 100\ \text{m}^3$), since the bottom is flat and the walls are vertical.

**Answer:** $10^6\ \text{N}$.
:::

:::real_world_application Dams and diving
The walls of a dam are wider at the base than at the top because pressure increases with depth: the base suffers the greatest pressure and the greatest force. For the same reason, submarines and professional divers have depth limits: for every $10\ \text{m}$ of water, the pressure increases by about $1$ atmosphere, and at $100\ \text{m}$ the pressure of the liquid is already about $10$ atmospheres.
:::

:::curiosity The hydrostatic paradox
Imagine three containers of very different shapes (a cylinder, a funnel and a vase with a mouth wider than the bottom), all with the same liquid to the same height and with bottoms of the same area. The pressure at the bottom is the same in all three, and so is the force on the bottom. What changes is the total weight of the liquid: in the funnel open upward, the liquid weighs more than the force on the bottom, because the inclined walls support part of the weight. The phenomenon has been known since the 17th century and is a good test of intuition: the pressure at the bottom depends on the height of the liquid, not on the amount of it.
:::
