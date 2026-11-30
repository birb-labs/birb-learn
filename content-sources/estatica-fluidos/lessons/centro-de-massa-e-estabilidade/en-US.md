---
title: Center of Mass and Stability
---

:::text
## Where the "balance point" of a body is

In an extended body, the weight is the sum of the weights of all its parts. For equilibrium purposes, we can replace it with **a single force** $\vec P$ applied at a special point: the **center of gravity** (CG). In uniform gravitational fields, such as at the surface of the Earth for bodies of ordinary size, the center of gravity coincides with the **center of mass** (CM), the point where we can imagine all the mass concentrated.

Some useful facts:

- in a **homogeneous** and **symmetric** body, the center of mass is at the geometric center (the midpoint of a bar, the center of a disk or of a sphere);
- the center of mass **can be outside the body** (in a ring or a horseshoe, for example);
- when a body is supported at a single point, it is only in equilibrium if that point is on the same vertical as the center of gravity.
:::

:::text
## Calculating the center of mass

For a set of particles of masses $m_1, m_2, m_3, \dots$ located at positions $x_1, x_2, x_3, \dots$ along a line, the center of mass is at:

$$x_{CM} = \frac{m_1x_1 + m_2x_2 + m_3x_3 + \dots}{m_1 + m_2 + m_3 + \dots}$$

It is a **weighted average** of the positions, with the masses as weights. The result always falls between the extreme positions and is closer to the particle of larger mass. For positions in a plane, we apply the same formula separately for $x$ and for $y$.
:::

:::solved_exercise Solved exercise 1: two masses
A mass of $2\ \text{kg}$ is at position $x = 0$ and another, of $6\ \text{kg}$, at $x = 4\ \text{m}$. Where is the center of mass of the set?
---resolution---
$$x_{CM} = \frac{2\cdot 0 + 6\cdot 4}{2 + 6} = \frac{24}{8} = 3\ \text{m}$$

The center of mass is $3\ \text{m}$ from the origin, closer to the larger mass, as expected.

**Answer:** $3\ \text{m}$.
:::

:::solved_exercise Solved exercise 2: three particles
Three particles of $1\ \text{kg}$, $2\ \text{kg}$ and $3\ \text{kg}$ are at $x = 0$, $x = 3\ \text{m}$ and $x = 6\ \text{m}$, respectively. Determine the position of the center of mass.
---resolution---
$$x_{CM} = \frac{1\cdot 0 + 2\cdot 3 + 3\cdot 6}{1 + 2 + 3} = \frac{0 + 6 + 18}{6} = 4\ \text{m}$$

**Answer:** $4\ \text{m}$.
:::

:::text
## Types of equilibrium

A body in equilibrium can react in three different ways to a small displacement:

- **Stable equilibrium:** when moved away, the body **returns** to the initial position. The center of gravity **rises** when the body is displaced. Example: a marble at the bottom of a bowl.
- **Unstable equilibrium:** when moved away, the body **moves even farther**. The center of gravity **drops** when the body is displaced. Example: a marble on top of a hill.
- **Neutral equilibrium:** when moved away, the body **stays** in the new position. The center of gravity keeps the same height. Example: a marble on a flat table or a wheel spinning about its axis.

For a **suspended** body, the equilibrium is stable if the suspension point is **above** the center of gravity, unstable if it is below and neutral if it coincides with it.
:::

:::text
## Supported bodies and tipping

For a body resting on a surface, stability depends on the **base of support**: the region bounded by the points of contact. The rule is:

> The body is in equilibrium as long as the **vertical through the center of gravity** falls **inside** the base of support. When this vertical leaves the base, the body **tips over**.

Hence two practical rules for gaining stability: **increase the base of support** and **lower the center of gravity**. That is why sports cars are low and wide, and why a person spreads their legs when carrying a load.
:::

:::solved_exercise Solved exercise 3: when the box tips over
A homogeneous box with a base $0.40\ \text{m}$ wide and $1.00\ \text{m}$ tall sits on a rough inclined plane, which prevents sliding. What is the maximum inclination of the plane for the box not to tip over?
---resolution---
The center of gravity of the box is at its center: $0.50\ \text{m}$ high and $0.20\ \text{m}$ from each side edge of the base. The box is about to tip over when the vertical through the CG passes exactly through the lower supporting edge. At that moment, the angle $\theta$ of the plane with the horizontal satisfies:

$$\tan\theta = \frac{\text{half the width}}{\text{height of the CG}} = \frac{0.20}{0.50} = 0.4$$

$$\theta = \arctan(0.4) \approx 22^\circ$$

**Answer:** the box tips over for inclinations greater than approximately $22^\circ$. A shorter or wider box would withstand larger inclinations.
:::

:::real_world_application Cars, trucks and tightrope walkers
A truck loaded with a very tall cargo has a high center of gravity, and so it can tip over on curves or on inclined roads that a truck with a low load would handle. The tightrope walker crossing a rope holds a long pole for the same reason: the heavy ends of the pole lower the center of gravity of the whole and make it more stable, besides increasing the rotational inertia, which gives more time to correct the balance.
:::

:::curiosity The Tower of Pisa is still standing
The Tower of Pisa, in Italy, has leaned since its construction, because of soft soil that gave way on one side. Even leaning about $4^\circ$, it **does not tip over** because the vertical through the center of gravity of the tower still falls inside its base. Engineers reduced the lean at the end of the 20th century and the beginning of the 21st precisely to keep this condition with room to spare.
:::
