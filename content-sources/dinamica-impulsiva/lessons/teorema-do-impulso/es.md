---
title: Teorema del Impulso
---

:::text
## El vínculo entre fuerza y movimiento

En la lección de cantidad de movimiento vimos que $\vec F_R = \Delta\vec Q/\Delta t$. Multiplicando ambos lados por $\Delta t$ aparece una relación directa entre el impulso y la variación del movimiento:

$$\boxed{\vec I_R = \Delta\vec Q = \vec Q_f - \vec Q_i}$$

> El **impulso de la fuerza resultante** sobre un cuerpo es igual a la **variación de la cantidad de movimiento** de ese cuerpo.

Este es el **teorema del impulso**. Para una masa constante:

$$\vec F_R\cdot\Delta t = m\,\vec v_f - m\,\vec v_i = m\,(\vec v_f - \vec v_i)$$

Es el análogo del teorema del trabajo y la energía ($W_R = \Delta E_c$), pero para el **tiempo**: aquel relaciona la fuerza, la distancia y la energía, y este relaciona la fuerza, el tiempo y la cantidad de movimiento.

**Atención a los signos.** La variación $\Delta\vec Q$ es la diferencia entre vectores. En una dimensión, elige un sentido positivo antes de empezar: si la pelota llega a $10\ \text{m/s}$ hacia la izquierda y sale a $20\ \text{m/s}$ hacia la derecha, y la derecha es positiva, entonces $v_i = -10$ y $v_f = +20$, y $\Delta v = 30\ \text{m/s}$, no $10$.
:::

:::solved_exercise Ejercicio resuelto 1: el pateo a la pelota
Una pelota de $0{,}50\ \text{kg}$ llega a un jugador a $10\ \text{m/s}$ y es pateada de vuelta, saliendo a $20\ \text{m/s}$ en sentido opuesto. El contacto dura $0{,}020\ \text{s}$. Determina el impulso y la fuerza media sobre la pelota.
---resolution---
Adoptando el sentido de salida como positivo, $v_i = -10\ \text{m/s}$ y $v_f = +20\ \text{m/s}$.

$$I = \Delta Q = m\,(v_f - v_i) = 0{,}50\cdot\big(20 - (-10)\big) = 0{,}50\cdot 30 = 15\ \text{N}\cdot\text{s}$$

La fuerza media:

$$F_m = \frac{I}{\Delta t} = \frac{15}{0{,}020} = 750\ \text{N}$$

**Respuesta:** $I = 15\ \text{N}\cdot\text{s}$ y $F_m = 750\ \text{N}$.
:::

:::solved_exercise Ejercicio resuelto 2: frenando un auto
Un auto de $1000\ \text{kg}$ a $20\ \text{m/s}$ es frenado hasta detenerse en $2{,}0\ \text{s}$. ¿Cuál es la fuerza resultante media sobre él?
---resolution---
$$I = \Delta Q = m\,(v_f - v_i) = 1000\cdot(0 - 20) = -20\,000\ \text{N}\cdot\text{s}$$

$$F_m = \frac{I}{\Delta t} = \frac{-20\,000}{2{,}0} = -10\,000\ \text{N}$$

El signo negativo indica que la fuerza es opuesta al movimiento. Su módulo es $10\,000\ \text{N}$, equivalente al peso de una masa de una tonelada.

**Respuesta:** $10\,000\ \text{N}$ contra el movimiento.
:::

:::solved_exercise Ejercicio resuelto 3: la gráfica de la fuerza
Una fuerza actúa sobre un cuerpo de $2{,}0\ \text{kg}$, inicialmente en reposo, según la gráfica $F \times t$: constante e igual a $8\ \text{N}$ de $0$ a $3\ \text{s}$, y nula después. ¿Cuál es la velocidad del cuerpo después de $3\ \text{s}$?
---resolution---
El impulso es el área del rectángulo bajo la gráfica:

$$I = 8\cdot 3 = 24\ \text{N}\cdot\text{s}$$

Por el teorema del impulso, con $v_i = 0$:

$$I = m\,(v_f - 0) \quad\Rightarrow\quad v_f = \frac{I}{m} = \frac{24}{2{,}0} = 12\ \text{m/s}$$

Comprobación con la segunda ley: $a = F/m = 8/2 = 4\ \text{m/s}^2$ y $v = a\,t = 4\cdot 3 = 12\ \text{m/s}$.

**Respuesta:** $12\ \text{m/s}$.
:::

:::text
## Por qué el airbag y el cinturón de seguridad salvan vidas

El teorema del impulso explica un principio fundamental de seguridad. En una colisión, el cuerpo del ocupante debe pasar de la velocidad del auto a cero. La variación de la cantidad de movimiento $\Delta Q$ es fija. Como $F_m = \Delta Q/\Delta t$, la fuerza media es **inversamente proporcional** al tiempo de detención.

- Sin protección, el cuerpo golpea el tablero y se detiene en milésimas de segundo: $\Delta t$ minúsculo, fuerza enorme.
- Con el **airbag** y el **cinturón**, la desaceleración ocurre a lo largo de un intervalo mayor: el mismo $\Delta Q$ con un $\Delta t$ mayor significa una fuerza media mucho menor.

La regla general es: para un mismo $\Delta Q$, **aumentar el tiempo de contacto reduce la fuerza**.
:::

:::solved_exercise Ejercicio resuelto 4: el efecto del airbag
Un ocupante de $70\ \text{kg}$ viaja a $15\ \text{m/s}$ y se detiene en una colisión. Compara la fuerza media si se detiene en $0{,}010\ \text{s}$ (contra el tablero) y en $0{,}10\ \text{s}$ (con airbag).
---resolution---
La variación de la cantidad de movimiento es la misma en los dos casos:

$$|\Delta Q| = m\,v = 70\cdot 15 = 1050\ \text{kg}\cdot\text{m/s}$$

Contra el tablero:

$$F_m = \frac{1050}{0{,}010} = 105\,000\ \text{N}$$

Con airbag:

$$F_m = \frac{1050}{0{,}10} = 10\,500\ \text{N}$$

**Respuesta:** $1{,}05\cdot 10^5\ \text{N}$ contra el tablero y $1{,}05\cdot 10^4\ \text{N}$ con el airbag, una fuerza $10$ veces menor, porque el tiempo de detención es $10$ veces mayor.
:::

:::real_world_application Doblar las rodillas al caer
Al saltar desde una pequeña altura, doblamos las rodillas al tocar el suelo. El cuerpo debe perder una cantidad de movimiento fija (la que ganó en la caída). Al doblar las rodillas, aumentamos el tiempo de detención y reducimos la fuerza media en las articulaciones y en los huesos. Por el mismo motivo funcionan los colchones de caída, las redes de protección de los acróbatas y el piso de goma de los parques infantiles: aumentan $\Delta t$ para disminuir $F$.
:::

:::curiosity Por qué un huevo crudo no se rompe en una sábana
Si lanzas un huevo crudo contra una pared, se rompe. Pero si lo lanzas contra una sábana tensa y floja, puede detenerse sin romperse. El huevo pierde la misma cantidad de movimiento en los dos casos, pero la sábana cede y alarga el tiempo de detención, reduciendo la fuerza media sobre la cáscara. Es el airbag de la cocina.
:::
