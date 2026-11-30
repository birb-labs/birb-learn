---
title: Stevin's Law
---

:::text
## The pressure difference between two points

The previous lesson showed that the pressure caused by the weight of a liquid is $\mu\,g\,h$. But the pressure at a point inside a liquid does not depend only on the liquid: if the container is open, the air of the atmosphere also pushes on the surface of the liquid, and this pressure is **transmitted** to all points of the liquid.

**Stevin's law** (or the fundamental law of hydrostatics) relates the pressure at any two points of a **homogeneous** liquid in **equilibrium**:

> The pressure difference between two points of a liquid in equilibrium is equal to the product of the density of the liquid, the acceleration of gravity and the difference in depth between them.

$$\Delta p = p_B - p_A = \mu\,g\,\Delta h$$

where $\Delta h$ is the difference in **depth** (measured vertically) between the points.
:::

:::text
## Absolute pressure at a point

Taking point $A$ on the free surface of the liquid, where the pressure is $p_0$ (the pressure acting on the surface, usually atmospheric pressure), the pressure at a point $B$ at depth $h$ is:

$$\boxed{p = p_0 + \mu\,g\,h}$$

We call $p$ the **absolute** (or total) **pressure**. The part $\mu\,g\,h$ is the **gauge** or hydrostatic pressure: how much the pressure is above the pressure at the surface.

## Important consequences

1. **Points of the same liquid on the same horizontal have the same pressure.** If $\Delta h = 0$, then $\Delta p = 0$. That is why the surface of a liquid at rest is **horizontal**: it is a surface of constant pressure (an isobaric surface).
2. **The graph of pressure versus depth is a straight line** that starts at $p_0$ (at $h = 0$) and has slope $\mu\,g$.
3. **The pressure applied to the surface is transmitted to the whole liquid** (which will be generalized by Pascal's principle).
4. Stevin's law holds for **a single continuous liquid** in equilibrium. If there are two liquids that do not mix, we apply the law separately in each one.
:::

:::solved_exercise Solved exercise 1: pressure in a lake
A lake is exposed to the atmosphere, with $p_0 = 1.0\cdot 10^5\ \text{Pa}$. What is the absolute pressure at a point $20\ \text{m}$ deep? Given: $\mu = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$.
---resolution---
By Stevin's law:

$$p = p_0 + \mu\,g\,h = 1.0\cdot 10^5 + 1000\cdot 10\cdot 20 = 1.0\cdot 10^5 + 2.0\cdot 10^5 = 3.0\cdot 10^5\ \text{Pa}$$

In atmospheres ($1\ \text{atm} \approx 10^5\ \text{Pa}$), that is $3\ \text{atm}$: $1\ \text{atm}$ from the atmosphere plus $2\ \text{atm}$ from the water.

**Answer:** $3.0\cdot 10^5\ \text{Pa}$.
:::

:::solved_exercise Solved exercise 2: a diver descends
A diver descends from $10\ \text{m}$ to $30\ \text{m}$ depth in sea water (use $\mu = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$). By how much does the pressure on them increase?
---resolution---
The difference in depth is $\Delta h = 30 - 10 = 20\ \text{m}$. By Stevin's law:

$$\Delta p = \mu\,g\,\Delta h = 1000\cdot 10\cdot 20 = 2.0\cdot 10^5\ \text{Pa}$$

Note that we do not need to know the pressure at the surface: Stevin's law gives the **difference** directly.

**Answer:** the pressure increases by $2.0\cdot 10^5\ \text{Pa}$, about $2\ \text{atm}$.
:::

:::solved_exercise Solved exercise 3: two points in oil
In a tank with oil of density $800\ \text{kg/m}^3$, a point $B$ is $5\ \text{m}$ below a point $A$. What is the pressure difference $p_B - p_A$? Use $g = 10\ \text{m/s}^2$.
---resolution---
$$p_B - p_A = \mu\,g\,\Delta h = 800\cdot 10\cdot 5 = 40\,000\ \text{Pa} = 4.0\cdot 10^4\ \text{Pa}$$

**Answer:** $4.0\cdot 10^4\ \text{Pa}$ (the deeper point has the greater pressure).
:::

:::simulator
Stevin's law in action
With the pressure at the surface at $10^5$ Pa (the atmosphere), drag the depth and watch the absolute pressure grow linearly. For every 10 m of water, the pressure rises by about $10^5$ Pa, that is, one atmosphere.
:::

:::solved_exercise Solved exercise 4: absolute pressure and gauge pressure
A submarine is $100\ \text{m}$ deep in the sea ($\mu = 1000\ \text{kg/m}^3$; $p_0 = 1.0\cdot 10^5\ \text{Pa}$; $g = 10\ \text{m/s}^2$). Determine the gauge (effective) pressure and the absolute pressure on the hull, in pascals and in atmospheres.
---resolution---
**Gauge pressure** (only the water column):

$$p_{gauge} = \mu\,g\,h = 1000\cdot 10\cdot 100 = 1.0\cdot 10^6\ \text{Pa} \quad(10\ \text{atm})$$

**Absolute pressure** (adds the atmosphere):

$$p = p_0 + p_{gauge} = 1.0\cdot 10^5 + 1.0\cdot 10^6 = 1.1\cdot 10^6\ \text{Pa} \quad(11\ \text{atm})$$

**Answer:** $p_{gauge} = 1.0\cdot 10^6\ \text{Pa}$ ($10\ \text{atm}$) and $p = 1.1\cdot 10^6\ \text{Pa}$ ($11\ \text{atm}$).
:::

:::real_world_application Why your ears hurt when diving
When descending in a deep pool, the pressure of the water on the eardrum increases and pushes the eardrum inward, until the air pressure in the middle ear equals the outside pressure. That is why we feel pain and, by "clearing" the ear, we equalize the pressures. For the body, what matters is the **difference** in pressure between the two sides of the eardrum, which is exactly what Stevin's law calculates.
:::

:::curiosity Simon Stevin, the engineer of many ideas
The law is named in honor of **Simon Stevin** (1548 to 1620), a Flemish mathematician and engineer. Besides contributing to hydrostatics, he introduced the use of **decimal numbers** in Europe and, from reasoning with a chain on an inclined plane, arrived at the parallelogram rule for forces, the same concept you saw in the first Statics lesson.
:::
