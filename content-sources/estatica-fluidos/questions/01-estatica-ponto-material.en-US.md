:::question est-pm-01
Which of the quantities below is a **vector**?
---options---
- The mass of a body.
- The force applied to a body.
- The fall time of a stone.
- The temperature of a room.
---hints---
- Think about what is needed to describe a quantity completely: just a number with a unit, or also a direction and a sense?
- Vector quantities have magnitude, direction and sense. Pushing a box to the right is different from pushing it to the left.
- Mass, time and temperature are completely described by a number and a unit (they are scalars). One of them, however, needs direction and sense.
---resolution---
A vector quantity is only completely determined when **magnitude, direction and sense** are given. Force is like this: pushing to the right and pushing to the left, with the same value, produce opposite effects. Mass, time and temperature are scalars.

**Answer:** the force.
:::

:::question est-pm-02
Two perpendicular forces, of $3\ \text{N}$ and $4\ \text{N}$, act on a particle. What is the magnitude of the resultant force, in newtons?
---hints---
- The resultant of two perpendicular forces is the diagonal of a rectangle whose sides are the two forces.
- Use the Pythagorean theorem: $F_R = \sqrt{F_1^2 + F_2^2}$.
- Calculate $3^2 + 4^2$ and then take the square root of the result.
---resolution---
Since the forces are perpendicular, Pythagoras applies:

$$F_R = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5\ \text{N}$$

**Answer:** $5\ \text{N}$.
:::

:::question est-pm-03
Two forces of the same direction and opposite senses, of $9\ \text{N}$ and $4\ \text{N}$, act on a particle. What is the magnitude of the resultant, in newtons?
---hints---
- When the forces have opposite senses, one tries to offset the other.
- In this case, the magnitude of the resultant is the difference between the magnitudes of the forces.
- Subtract the smaller from the larger: $9 - 4$. The resultant points toward the side of the larger force.
---resolution---
With opposite senses, the magnitudes subtract:

$$F_R = |9 - 4| = 5\ \text{N}$$

The resultant has the sense of the $9\ \text{N}$ force.

**Answer:** $5\ \text{N}$.
:::

:::question est-pm-04
Two perpendicular forces, of $12\ \text{N}$ and $16\ \text{N}$, act on a point. What is the magnitude of the resultant, in newtons?
---hints---
- Perpendicular: the resultant is the hypotenuse of a right triangle.
- $F_R = \sqrt{F_1^2 + F_2^2}$. Try to simplify: $12$ and $16$ are multiples of $4$.
- The values $12$ and $16$ are $4\cdot 3$ and $4\cdot 4$. Think of the triangle with sides $3$, $4$ and $5$, multiplied by $4$.
---resolution---
$$F_R = \sqrt{12^2 + 16^2} = \sqrt{144 + 256} = \sqrt{400} = 20\ \text{N}$$

Shortcut: it is the $3$, $4$, $5$ triangle multiplied by $4$.

**Answer:** $20\ \text{N}$.
:::

:::question est-pm-05
Two forces of $10\ \text{N}$ each form an angle of $120^\circ$ between them. What is the magnitude of the resultant, in newtons? Given: $\cos 120^\circ = -0.5$.
---hints---
- For any angle between the forces, use the law of cosines for the resultant.
- $F_R^2 = F_1^2 + F_2^2 + 2\,F_1F_2\cos\theta$. Note that the cosine is negative.
- Substitute: $100 + 100 + 2\cdot 10\cdot 10\cdot(-0.5)$. The terms combine to give a simple value, whose root is immediate.
---resolution---
$$F_R^2 = 10^2 + 10^2 + 2\cdot 10\cdot 10\cdot(-0.5) = 100 + 100 - 100 = 100$$

$$F_R = 10\ \text{N}$$

With $120^\circ$ between two equal forces, the resultant has the same magnitude as each one.

**Answer:** $10\ \text{N}$.
:::

:::question est-pm-06
A force of $100\ \text{N}$ forms $53^\circ$ with the horizontal. What is the value, in newtons, of its **vertical** component? Given: $\sin 53^\circ = 0.8$ and $\cos 53^\circ = 0.6$.
---hints---
- Resolving a force is projecting it onto the axes. The vertical component uses one of the trigonometric functions of the angle with the horizontal.
- With the angle measured from the horizontal, $F_y = F\sin\theta$ and $F_x = F\cos\theta$.
- Use the given sine: multiply $100$ by $0.8$.
---resolution---
The angle is measured from the horizontal, so the vertical component is:

$$F_y = F\sin 53^\circ = 100\cdot 0.8 = 80\ \text{N}$$

(The horizontal component would be $100\cdot 0.6 = 60\ \text{N}$.)

**Answer:** $80\ \text{N}$.
:::

:::question est-pm-07
For a **particle** to be in equilibrium, which conditions must be satisfied? Mark all the correct ones.
---options---
- The sum of the horizontal components of the forces must be zero.
- The sum of the vertical components of the forces must be zero.
- The particle must necessarily be at rest.
- The sum of the torques must be zero about any axis, otherwise the particle rotates.
---hints---
- Equilibrium means the resultant of the forces is zero. In two dimensions, this is written as two equations.
- The vector condition $\vec F_R = \vec 0$ holds component by component. Also remember that dynamic equilibrium exists: constant, nonzero velocity.
- A particle has no dimensions, so it does not "rotate": torque only makes sense for extended bodies. And equilibrium does not require rest, only zero acceleration.
---resolution---
In equilibrium, $\vec F_R = \vec 0$, which is equivalent to $\sum F_x = 0$ and $\sum F_y = 0$.

- The particle **does not need** to be at rest: it can be in uniform rectilinear motion (dynamic equilibrium).
- The torque condition is for the **extended body**: a particle has no dimensions, so it does not rotate.

**Answer:** the first two statements.
:::

:::question est-pm-08
A $8\ \text{kg}$ body is at rest, hanging from a vertical string. What is the tension in the string, in newtons? Use $g = 10\ \text{m/s}^2$.
---hints---
- If the body is at rest, the resultant is zero: what the string pulls upward offsets what the Earth pulls downward.
- The tension balances the weight: $T = P = m\,g$.
- Calculate the weight: $8\cdot 10$.
---resolution---
In equilibrium, $T - P = 0$:

$$T = P = m\,g = 8\cdot 10 = 80\ \text{N}$$

**Answer:** $80\ \text{N}$.
:::

:::question est-pm-09
A $20\ \text{kg}$ block is held at rest on a smooth $30^\circ$ inclined plane by a string parallel to the plane. What is the tension in the string, in newtons? Given: $g = 10\ \text{m/s}^2$ and $\sin 30^\circ = 0.5$.
---hints---
- Resolve the weight into a part parallel and another perpendicular to the plane. The string is parallel to the plane.
- The component of the weight parallel to the plane is $P\sin\theta$, and the tension balances it.
- Calculate $P = 20\cdot 10$ and then multiply by $\sin 30^\circ$.
---resolution---
The weight is $P = 20\cdot 10 = 200\ \text{N}$. Along the plane, the tension balances the component of the weight:

$$T = P\sin 30^\circ = 200\cdot 0.5 = 100\ \text{N}$$

**Answer:** $100\ \text{N}$.
:::

:::question est-pm-10
A $10\ \text{kg}$ lamp is supported by two identical strings, each forming $30^\circ$ with the horizontal. What is the tension in each string, in newtons? Given: $g = 10\ \text{m/s}^2$ and $\sin 30^\circ = 0.5$.
---hints---
- By symmetry, the horizontal components of the tensions cancel. Only the vertical ones support the weight.
- Write the equilibrium in the vertical direction: two vertical components, $2\,T\sin\theta$, equal the weight.
- $P = 100\ \text{N}$ and $\sin 30^\circ = 0.5$. Then $2\cdot T\cdot 0.5$ equals $100$.
---resolution---
The weight is $P = 10\cdot 10 = 100\ \text{N}$. In the vertical direction:

$$2\,T\sin 30^\circ = P \quad\Rightarrow\quad 2\cdot T\cdot 0.5 = 100 \quad\Rightarrow\quad T = 100\ \text{N}$$

**Answer:** $100\ \text{N}$ in each string.
:::

:::question est-pm-11
A $3\ \text{kg}$ body hangs from a knot, to which are attached an inclined string ($37^\circ$ with the horizontal, attached to the ceiling) and a horizontal string (attached to the wall). What is the tension, in newtons, in the horizontal string? Given: $g = 10\ \text{m/s}^2$, $\sin 37^\circ = 0.6$ and $\cos 37^\circ = 0.8$.
---hints---
- Draw the three forces on the knot: the weight (downward), the tension of the inclined string and the tension of the horizontal string. Start with the vertical.
- In the vertical direction, only the inclined string has a component: $T_1\sin 37^\circ = P$. Then, in the horizontal direction, $T_2 = T_1\cos 37^\circ$.
- With $P = 30\ \text{N}$, obtain $T_1$ by dividing by $0.6$. The value of $T_1$ is a round number; then multiply by $0.8$.
---resolution---
The weight is $P = 3\cdot 10 = 30\ \text{N}$. In the vertical direction (only the inclined string, $T_1$, supports the weight):

$$T_1\sin 37^\circ = 30 \quad\Rightarrow\quad T_1 = \frac{30}{0.6} = 50\ \text{N}$$

In the horizontal direction, the horizontal string ($T_2$) balances the horizontal component of $T_1$:

$$T_2 = T_1\cos 37^\circ = 50\cdot 0.8 = 40\ \text{N}$$

**Answer:** $40\ \text{N}$.
:::

:::question est-pm-12
True or false: an ideal string can be stretched completely horizontal and still support a heavy body attached at its midpoint.
---hints---
- Think of the clothesline: it always makes a small curve when there is clothing hanging.
- To support the weight, the vertical component of the tensions must equal the weight: $2\,T\sin\theta = P$.
- If the string were perfectly horizontal, the angle would be zero and so would the sine. What tension would be needed?
---resolution---
At the point where the body is attached, $2\,T\sin\theta = P$. If the string were perfectly horizontal ($\theta = 0$), we would have $\sin\theta = 0$ and an **infinite** tension would be needed. That is why, in practice, the string always sags and forms an angle with the horizontal.

**Answer:** false.
:::
