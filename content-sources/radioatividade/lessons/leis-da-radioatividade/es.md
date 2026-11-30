---
title: Las Leyes de la Radiactividad
---

:::text
## Lo que le ocurre al núcleo cuando emite radiación

En 1913, los químicos **Frederick Soddy** y **Kasimir Fajans** (de forma independiente) enunciaron las dos leyes que describen cómo cambia el núcleo al emitir partículas. Se derivan de una idea simple: en toda reacción nuclear, la suma de los números másicos $A$ y la suma de los números atómicos $Z$ se **conservan**.

## Primera ley de la radiactividad (Soddy)

Cuando un núcleo emite una partícula **alfa** ($^{4}_{2}\alpha$), el número másico **disminuye $4$ unidades** y el número atómico **disminuye $2$ unidades**:

$$^{A}_{Z}\text{X} \;\to\; ^{A-4}_{Z-2}\text{Y} + ^{4}_{2}\alpha$$

## Segunda ley de la radiactividad (Soddy-Fajans)

Cuando un núcleo emite una partícula **beta** ($^{0}_{-1}\beta$), el número másico **no cambia** y el número atómico **aumenta $1$ unidad**:

$$^{A}_{Z}\text{X} \;\to\; ^{A}_{Z+1}\text{Y} + ^{0}_{-1}\beta$$

## ¿Y la radiación gamma?

La emisión gamma ($^{0}_{0}\gamma$) no altera $A$ ni $Z$. El núcleo sigue siendo el mismo elemento, solo con menos energía.

## Escribir y comprobar ecuaciones nucleares

Para comprobar si una ecuación nuclear es correcta:

- suma los **números másicos** (índices superiores) de cada lado: deben ser iguales;
- suma los **números atómicos** (índices inferiores) de cada lado: deben ser iguales.

Para hallar el producto desconocido, calcula el $A$ y el $Z$ que faltan y usa la tabla periódica para identificar el elemento por el valor de $Z$.
:::

:::solved_exercise Ejercicio resuelto 1: desintegración alfa del uranio-238
El $^{238}_{92}\text{U}$ emite una partícula alfa. Escribe la ecuación e identifica el producto.
---resolution---
Por la primera ley: $A = 238 - 4 = 234$ y $Z = 92 - 2 = 90$. El elemento con $Z = 90$ es el torio (Th).

$$^{238}_{92}\text{U} \;\to\; ^{234}_{90}\text{Th} + ^{4}_{2}\alpha$$

Comprobación: $238 = 234 + 4$ y $92 = 90 + 2$.

**Respuesta:** $^{234}_{90}\text{Th}$.
:::

:::solved_exercise Ejercicio resuelto 2: desintegración beta del torio-234
El $^{234}_{90}\text{Th}$ emite una partícula beta. ¿Cuál es el núcleo formado?
---resolution---
Por la segunda ley: $A$ no cambia ($234$) y $Z = 90 + 1 = 91$. El elemento con $Z = 91$ es el protactinio (Pa).

$$^{234}_{90}\text{Th} \;\to\; ^{234}_{91}\text{Pa} + ^{0}_{-1}\beta$$

Comprobación: $234 = 234 + 0$ y $90 = 91 + (-1)$.

**Respuesta:** $^{234}_{91}\text{Pa}$.
:::

:::solved_exercise Ejercicio resuelto 3: cuántas alfas y betas
El $^{238}_{92}\text{U}$ decae, en una serie de emisiones, hasta el $^{206}_{82}\text{Pb}$, que es estable. ¿Cuántas partículas alfa y beta se emiten?
---resolution---
Cada alfa disminuye $A$ en $4$ y la beta no altera $A$. La disminución total de $A$ es $238 - 206 = 32$, luego el número de alfas es:

$$x = \frac{32}{4} = 8$$

Las $8$ alfas disminuyen $Z$ en $8\cdot 2 = 16$: de $92$ pasaría a $76$. Como el $Z$ final es $82$, las betas deben haber aumentado $Z$ en $82 - 76 = 6$ unidades:

$$y = 6$$

**Respuesta:** $8$ partículas alfa y $6$ partículas beta.
:::

:::solved_exercise Ejercicio resuelto 4: el radio-226
El $^{226}_{88}\text{Ra}$ emite una partícula alfa. ¿Cuál es el elemento formado y cuáles son su $A$ y su $Z$?
---resolution---
$A = 226 - 4 = 222$ y $Z = 88 - 2 = 86$. El elemento con $Z = 86$ es el radón (Rn), un gas.

$$^{226}_{88}\text{Ra} \;\to\; ^{222}_{86}\text{Rn} + ^{4}_{2}\alpha$$

**Respuesta:** $^{222}_{86}\text{Rn}$.
:::

:::solved_exercise Ejercicio resuelto 5: el torio-232
¿Cuántas partículas alfa y beta se emiten en la transformación del $^{232}_{90}\text{Th}$ en $^{208}_{82}\text{Pb}$?
---resolution---
Disminución de $A$: $232 - 208 = 24$, entonces $\dfrac{24}{4} = 6$ partículas alfa.

Las $6$ alfas disminuyen $Z$ en $12$: $90 - 12 = 78$. El $Z$ final es $82$, entonces las betas aumentaron $Z$ en $82 - 78 = 4$ unidades.

**Respuesta:** $6$ partículas alfa y $4$ partículas beta.
:::

:::simulator
Reproduce la serie del uranio
Intenta llevar el uranio-238 hasta el plomo-206 con 8 emisiones alfa y 6 emisiones beta, en cualquier orden. Comprueba que el resultado final es siempre el mismo, con A igual a 206 y Z igual a 82.
:::

:::real_world_application Series radiactivas en la naturaleza
El $^{238}\text{U}$ no decae en un solo paso. Recorre una **serie radiactiva** de $14$ etapas, pasando por torio, protactinio, radio, radón, polonio y otros elementos, hasta llegar al plomo-206 estable. Existen tres series naturales (la del uranio-238, la del uranio-235 y la del torio-232), y por eso elementos radiactivos como el radio y el radón existen en la naturaleza, a pesar de sus semividas cortas: son reabastecidos continuamente por la desintegración de "padres" de vida larga.
:::

:::curiosity El radón en los sótanos
El radón-222, producto de la desintegración del radio-226, es un gas noble y radiactivo que se infiltra desde el suelo y las rocas, y puede acumularse en sótanos y casas mal ventiladas. Como es un emisor alfa, el mayor peligro es inhalarlo, porque los productos de su desintegración se depositan en los pulmones. En muchos países, medir el radón en las casas es una recomendación de las autoridades de salud.
:::
