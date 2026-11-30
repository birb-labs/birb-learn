---
title: Concurrent Forces and Resolution of Forces
---

:::text
## Force is a vector

A **force** is an interaction capable of accelerating or deforming a body. To describe it completely, it is not enough to say "how much": we also have to say **where to**. That is why force is a **vector quantity**, with three characteristics:

- **magnitude** (or intensity): the numerical value, measured in **newtons** (N);
- **direction**: the line along which it acts (horizontal, vertical, inclined);
- **sense**: which way along the line it points (to the right, upward etc.).

One newton is the force that gives a body of $1\ \text{kg}$ an acceleration of $1\ \text{m/s}^2$:

$$1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$$

In this chapter of Statics, the body studied is a **particle** (point mass): a body whose dimensions can be neglected, so that all forces act at the same point. Forces that act on the same point, or whose lines of action cross at a single point, are called **concurrent forces**.

When several forces act at the same time, we can replace them with a single force that produces the same effect: the **resultant force** $\vec F_R$.
:::

:::text
## Adding forces: the resultant

Since forces are vectors, the sum is not ordinary arithmetic: it depends on the angles between them. The most important cases:

**Same direction and same sense.** The magnitudes add:

$$F_R = F_1 + F_2$$

**Same direction and opposite senses.** The magnitudes subtract, and the resultant points toward the side of the larger force:

$$F_R = |F_1 - F_2|$$

**Perpendicular directions ($90^\circ$).** The Pythagorean theorem applies:

$$F_R = \sqrt{F_1^2 + F_2^2}$$

**Any angle $\theta$ between the forces.** The **parallelogram rule** applies, which leads to the law of cosines:

$$F_R^2 = F_1^2 + F_2^2 + 2\,F_1\,F_2\cos\theta$$

Notice that, for $\theta = 0^\circ$, the formula gives $F_R = F_1 + F_2$; for $\theta = 180^\circ$, it gives $F_R = |F_1 - F_2|$; and for $\theta = 90^\circ$, the cosine term vanishes and Pythagoras is left. The general formula contains all the previous cases.
:::

:::solved_exercise Solved exercise 1: perpendicular forces
Two perpendicular forces, of $6\ \text{N}$ and $8\ \text{N}$, act on a particle. What is the magnitude of the resultant?
---resolution---
Since the directions are perpendicular, we use Pythagoras:

$$F_R = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10\ \text{N}$$

**Answer:** $10\ \text{N}$.
:::

:::solved_exercise Solved exercise 2: a 60 degree angle
Two forces of $10\ \text{N}$ each form an angle of $60^\circ$ between them. Determine the magnitude of the resultant.
---resolution---
We use the law of cosines, with $\cos 60^\circ = 0.5$:

$$F_R^2 = 10^2 + 10^2 + 2\cdot 10\cdot 10\cdot 0.5 = 100 + 100 + 100 = 300$$

$$F_R = \sqrt{300} = 10\sqrt{3} \approx 17.3\ \text{N}$$

**Answer:** approximately $17.3\ \text{N}$.
:::

:::text
## Resolution of a force

Adding forces at arbitrary angles can become laborious. The most reliable method is to do the reverse: **resolve** each force into two perpendicular components, one along the $x$ axis and another along the $y$ axis.

If a force $F$ forms an angle $\theta$ with the $x$ axis:

$$F_x = F\cos\theta \qquad\qquad F_y = F\sin\theta$$

The sine and cosine values of the angles most used in exercises:

| Angle | $\sin$ | $\cos$ |
|---|---|---|
| $30^\circ$ | $0.5$ | $0.87$ |
| $37^\circ$ | $0.6$ | $0.8$ |
| $45^\circ$ | $0.71$ | $0.71$ |
| $53^\circ$ | $0.8$ | $0.6$ |
| $60^\circ$ | $0.87$ | $0.5$ |

The angles $37^\circ$ and $53^\circ$ appear a lot because they form the right triangle with sides $3$, $4$ and $5$: the leg opposite $37^\circ$ is $3$, the adjacent one is $4$ and the hypotenuse is $5$.
:::

:::solved_exercise Solved exercise 3: components of a force
A force of $50\ \text{N}$ forms $37^\circ$ with the horizontal. Determine its horizontal and vertical components. Given: $\sin 37^\circ = 0.6$ and $\cos 37^\circ = 0.8$.
---resolution---
$$F_x = F\cos 37^\circ = 50\cdot 0.8 = 40\ \text{N}$$

$$F_y = F\sin 37^\circ = 50\cdot 0.6 = 30\ \text{N}$$

Check with Pythagoras: $\sqrt{40^2 + 30^2} = \sqrt{2500} = 50\ \text{N}$.

**Answer:** $F_x = 40\ \text{N}$ and $F_y = 30\ \text{N}$.
:::

:::text
## General method for finding the resultant

1. Choose two perpendicular axes, $x$ and $y$, so that as many forces as possible lie on them.
2. Resolve each inclined force into $F_x$ and $F_y$, with the correct signs (positive to the right and upward, negative to the left and downward).
3. Add the components along each axis:

$$R_x = \sum F_x \qquad\qquad R_y = \sum F_y$$

4. Calculate the magnitude of the resultant and the angle it forms with the $x$ axis:

$$F_R = \sqrt{R_x^2 + R_y^2} \qquad\qquad \tan\alpha = \frac{R_y}{R_x}$$
:::

:::simulator
Three concurrent forces at a point
Change the intensity and angle of each force and watch the resultant, drawn dashed. With three equal forces separated by 120 degrees the resultant is zero. Try making one of them stronger and watch the resultant appear.
:::

:::solved_exercise Solved exercise 4: three forces at a point
Three forces act on a particle: $F_1 = 10\ \text{N}$ to the right, $F_2 = 10\ \text{N}$ upward and $F_3 = 20\ \text{N}$ to the left. Determine the magnitude of the resultant.
---resolution---
Taking right and up as positive:

$$R_x = 10 - 20 = -10\ \text{N} \qquad\qquad R_y = 10\ \text{N}$$

$$F_R = \sqrt{(-10)^2 + 10^2} = \sqrt{200} = 10\sqrt{2} \approx 14.1\ \text{N}$$

The negative sign of $R_x$ indicates that the resultant points left and up, at $45^\circ$ with the horizontal, since $|R_x| = |R_y|$.

**Answer:** approximately $14.1\ \text{N}$.
:::

:::real_world_application Tugboats and tug of war
To maneuver a huge ship inside a port, two tugboats pull on cables that form an angle between them. What matters for the ship is the **resultant** of the two tensions: the larger the angle between the cables, the smaller the useful part of the force, because the lateral components partially cancel and only the component in the desired direction does the work. It is the same idea as tug of war: two teams pulling in opposite senses produce a small resultant, even if each one exerts a lot of force.
:::

:::curiosity The parallelogram of forces is old
The parallelogram rule for adding forces was used by the Flemish mathematician and engineer **Simon Stevin** at the end of the 16th century, well before Newton published his laws. The same Stevin also gave his name to the law of pressure in liquids that you will study later, in Hydrostatics.
:::
