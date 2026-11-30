---
title: Basic Concepts of Hydrostatics
---

:::text
## What a fluid is

A **fluid** is any substance that **flows** and takes the shape of the container that holds it: **liquids** and **gases**. **Hydrostatics** studies fluids **at rest**, mainly liquids: how pressure is distributed inside them, why some objects float and how we transmit forces through a liquid.

Two quantities are the basis of the whole chapter: **density** (mass per unit volume) and **pressure**.
:::

:::text
## Density

The **density** of a substance (also called **absolute density**) is the ratio between the mass of a sample and the volume it occupies:

$$\mu = \frac{m}{V}$$

The SI unit is $\text{kg/m}^3$. A widely used unit is $\text{g/cm}^3$, and the conversion is:

$$1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$$

Other useful volume equivalences: $1\ \text{L} = 1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$ and $1\ \text{mL} = 1\ \text{cm}^3$.

| Substance | Density ($\text{kg/m}^3$) |
|---|---|
| Air (at sea level) | $1.2$ |
| Ice | $920$ |
| Ethyl alcohol | $800$ |
| Water | $1000$ |
| Aluminum | $2700$ |
| Iron | $7800$ |
| Lead | $11300$ |
| Mercury | $13600$ |

**Relative density.** It is the ratio between the density of a substance and that of water: it has no unit. A material of relative density $0.8$ has $800\ \text{kg/m}^3$. In general, in exams, "density" is used for both ideas, and the context tells whether there is a unit.

**Note:** density is a property of the **substance** (under given conditions). The **density of an object**, however, can be lower than that of the material it is made of, if the object is hollow, like a steel ship.
:::

:::solved_exercise Solved exercise 1: density of a block
A block has a mass of $200\ \text{g}$ and a volume of $250\ \text{cm}^3$. Calculate its density in $\text{g/cm}^3$ and in $\text{kg/m}^3$. Would it float in water?
---resolution---
$$\mu = \frac{m}{V} = \frac{200}{250} = 0.8\ \text{g/cm}^3$$

Converting: $0.8\ \text{g/cm}^3 = 0.8\cdot 1000 = 800\ \text{kg/m}^3$.

Since $800 < 1000\ \text{kg/m}^3$ (water), the block is less dense than water and **would float**.

**Answer:** $0.8\ \text{g/cm}^3 = 800\ \text{kg/m}^3$; it floats.
:::

:::solved_exercise Solved exercise 2: the mass of water in a pool
A pool is $5\ \text{m}$ long, $2\ \text{m}$ wide and $1\ \text{m}$ deep, completely full of water ($\mu = 1000\ \text{kg/m}^3$). What is the mass of the water?
---resolution---
The volume is $V = 5\cdot 2\cdot 1 = 10\ \text{m}^3$. Then:

$$m = \mu\,V = 1000\cdot 10 = 10\,000\ \text{kg}$$

**Answer:** $10\,000\ \text{kg}$, or $10$ tonnes.
:::

:::text
## Pressure

When a force $F$ acts **perpendicularly** on a surface of area $A$, the average **pressure** on it is:

$$P = \frac{F}{A}$$

Pressure measures **how the force is distributed** over the area. The same force produces very different effects depending on the contact area: a sharp knife cuts because it concentrates the force on a tiny area; a snowshoe keeps a person from sinking because it spreads the weight over a large area.

The SI unit is the **pascal** (Pa):

$$1\ \text{Pa} = 1\ \text{N/m}^2$$

Other common units and their approximate relations:

- $1\ \text{atm} \approx 1.0\cdot 10^5\ \text{Pa}$ (exact value: $1.013\cdot 10^5\ \text{Pa}$);
- $1\ \text{atm} = 760\ \text{mmHg} = 76\ \text{cmHg}$;
- $1\ \text{bar} = 10^5\ \text{Pa}$.

In fluids, the pressure at a point acts in **all directions** and always **perpendicular** to the walls that bound it. It is a **scalar** quantity.
:::

:::solved_exercise Solved exercise 3: standing on one foot and on two feet
A $60\ \text{kg}$ person is standing. The total contact area of their two feet with the floor is $0.03\ \text{m}^2$. What pressure do they exert on the floor? And if they stand on only one foot? Given: $g = 10\ \text{m/s}^2$.
---resolution---
The weight is $P = m\,g = 60\cdot 10 = 600\ \text{N}$, and the force is perpendicular to the floor.

Two feet ($A = 0.03\ \text{m}^2$):

$$p = \frac{F}{A} = \frac{600}{0.03} = 20\,000\ \text{Pa}$$

One foot (half the area, $A = 0.015\ \text{m}^2$):

$$p = \frac{600}{0.015} = 40\,000\ \text{Pa}$$

**Answer:** $20\,000\ \text{Pa}$ with two feet and $40\,000\ \text{Pa}$ with one foot: the pressure doubles when the area is halved.
:::

:::solved_exercise Solved exercise 4: the tip of a thumbtack
A person pushes a thumbtack with a force of $20\ \text{N}$. The tip has an area of $0.25\ \text{mm}^2$. What is the pressure at the tip? Given: $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$.
---resolution---
The area of the tip is $A = 0.25\cdot 10^{-6} = 2.5\cdot 10^{-7}\ \text{m}^2$.

$$p = \frac{F}{A} = \frac{20}{2.5\cdot 10^{-7}} = 8\cdot 10^{7}\ \text{Pa}$$

The pressure is equivalent to $800$ times atmospheric pressure, which explains why the tip penetrates the wood.

**Answer:** $8\cdot 10^{7}\ \text{Pa}$.
:::

:::real_world_application High heels, sneakers and tires
A person in stiletto heels can do more damage to a wooden floor than an elephant with wide feet: the area of the heel is tiny, and the pressure on the floor is enormous. For the same reason, tractors use wide tracks so as not to sink into soft ground, and knives and needles have sharp points. In all cases, to change the pressure, what changes is the **contact area**.
:::

:::curiosity The bed of nails
Lying on a bed of nails does not hurt because the weight of the body is distributed over **hundreds** of points. The total force is the same, but, divided over a large total contact area, the pressure at each point is below what is needed to pierce the skin. On a single nail, the result would be different: it is the same situation as the thumbtack in Exercise 4.
:::
