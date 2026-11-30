---
title: Principio de Arquímedes
---

:::text
## Por qué flotan las cosas

Una piedra se hunde en el agua, y un trozo de madera flota. Un enorme barco de acero flota, y una moneda de acero se hunde. Al entrar a una piscina, te sientes más liviano. La explicación de todos estos fenómenos es una fuerza: el **empuje**.

Sumergido en un líquido, un cuerpo sufre presiones en toda su superficie. Como la presión aumenta con la profundidad (ley de Stevin), la presión en la parte de abajo del cuerpo es **mayor** que en la parte de arriba. La suma de esas fuerzas de presión tiene una resultante **vertical, hacia arriba**: el empuje $\vec E$.

## El principio

> Todo cuerpo sumergido total o parcialmente en un fluido en equilibrio sufre una fuerza vertical, hacia arriba, cuyo módulo es igual al **peso del fluido que desplaza**.

$$\boxed{E = \mu_{L}\,V_{desp}\,g}$$

donde $\mu_L$ es la densidad del **líquido** (¡no del cuerpo!), $V_{desp}$ es el volumen de líquido desplazado, que es el volumen de la **parte sumergida** del cuerpo, y $g$ la aceleración de la gravedad. El empuje se aplica en el centro de gravedad del volumen de líquido desplazado.
:::

:::text
## ¿Flota o se hunde?

Comparamos el empuje máximo (con el cuerpo totalmente sumergido, $V_{desp} = V_{cuerpo}$) con el peso $P = \mu_c\,V\,g$. Esto se reduce a comparar las **densidades**:

| Situación | Condición | Qué ocurre |
|---|---|---|
| Cuerpo **menos denso** que el líquido | $\mu_c < \mu_L$ | Flota parcialmente sumergido, en equilibrio: $E = P$ |
| Cuerpo **tan denso como** el líquido | $\mu_c = \mu_L$ | Queda en equilibrio a cualquier profundidad (suspendido) |
| Cuerpo **más denso** que el líquido | $\mu_c > \mu_L$ | Se hunde, pues $E < P$ |

**Cuerpo que flota.** En equilibrio, $E = P$:

$$\mu_L\,V_{sum}\,g = \mu_c\,V\,g \quad\Rightarrow\quad \frac{V_{sum}}{V} = \frac{\mu_c}{\mu_L}$$

La fracción del volumen que queda sumergida es igual a la razón entre las densidades.

**Cuerpo que se hunde o se sostiene sumergido.** El **peso aparente** es el peso menos el empuje:

$$P_{ap} = P - E$$

Es la fuerza que sentimos al sostener el cuerpo dentro del agua: parece "más liviano".
:::

:::solved_exercise Ejercicio resuelto 1: empuje sobre una esfera sumergida
Una esfera de volumen $2{,}0\ \text{L}$ está totalmente sumergida en agua ($\mu = 1000\ \text{kg/m}^3$). ¿Cuál es el empuje sobre ella? Usa $g = 10\ \text{m/s}^2$.
---resolution---
El volumen desplazado es el de la esfera, $V = 2{,}0\ \text{L} = 2{,}0\cdot 10^{-3}\ \text{m}^3$.

$$E = \mu_L\,V\,g = 1000\cdot 2{,}0\cdot 10^{-3}\cdot 10 = 20\ \text{N}$$

Observa que el empuje **no depende** del material de la esfera: una esfera de telgopor y una de plomo, con el mismo volumen, reciben el mismo empuje.

**Respuesta:** $20\ \text{N}$.
:::

:::solved_exercise Ejercicio resuelto 2: el bloque de hielo
Un bloque de hielo ($\mu = 920\ \text{kg/m}^3$) flota en agua ($\mu = 1000\ \text{kg/m}^3$). ¿Qué fracción de su volumen queda sumergida?
---resolution---
En equilibrio, $E = P$, y la fracción sumergida es la razón de las densidades:

$$\frac{V_{sum}}{V} = \frac{\mu_{hielo}}{\mu_{agua}} = \frac{920}{1000} = 0{,}92 = 92\,\%$$

Solo el $8\,\%$ del bloque queda por encima de la superficie. En agua de mar ($\mu \approx 1025\ \text{kg/m}^3$), la fracción sumergida sería $920/1025 \approx 90\,\%$, lo que explica por qué solo la "punta" de un iceberg es visible.

**Respuesta:** $92\,\%$.
:::

:::solved_exercise Ejercicio resuelto 3: peso aparente de un bloque de aluminio
Un bloque de aluminio ($\mu = 2700\ \text{kg/m}^3$) de volumen $1{,}0\ \text{L}$ se sostiene totalmente sumergido en agua. ¿Cuál es su peso aparente? Usa $g = 10\ \text{m/s}^2$.
---resolution---
Volumen: $V = 1{,}0\cdot 10^{-3}\ \text{m}^3$.

Peso real: $P = \mu_c\,V\,g = 2700\cdot 1{,}0\cdot 10^{-3}\cdot 10 = 27\ \text{N}$.

Empuje: $E = \mu_L\,V\,g = 1000\cdot 1{,}0\cdot 10^{-3}\cdot 10 = 10\ \text{N}$.

$$P_{ap} = P - E = 27 - 10 = 17\ \text{N}$$

**Respuesta:** $17\ \text{N}$: el bloque "pesa" $17\ \text{N}$ dentro del agua.
:::

:::simulator
¿Flota o se hunde?
Cambia la densidad del cuerpo y la del líquido. Cuando el cuerpo es menos denso, flota con la fracción sumergida igual a la razón de las densidades. Cuando es más denso, se hunde y aparece el peso aparente. Prueba el caso de densidades iguales: el cuerpo queda suspendido.
:::

:::solved_exercise Ejercicio resuelto 4: un cuerpo que flota
Un bloque de madera de volumen $0{,}50\ \text{m}^3$ y densidad $600\ \text{kg/m}^3$ flota en agua. Determina el empuje y el volumen sumergido. Usa $g = 10\ \text{m/s}^2$.
---resolution---
El peso del bloque es:

$$P = \mu_c\,V\,g = 600\cdot 0{,}50\cdot 10 = 3000\ \text{N}$$

Como el bloque flota en equilibrio, $E = P = 3000\ \text{N}$. El volumen sumergido es el volumen de agua desplazada:

$$V_{sum} = \frac{E}{\mu_L\,g} = \frac{3000}{1000\cdot 10} = 0{,}30\ \text{m}^3$$

Comprobación con la fracción: $0{,}30/0{,}50 = 0{,}60 = 600/1000$.

**Respuesta:** $E = 3000\ \text{N}$ y $V_{sum} = 0{,}30\ \text{m}^3$.
:::

:::real_world_application Barcos, submarinos y densímetros
Un barco de acero flota porque su casco es **hueco**: la densidad media del conjunto (acero más aire más carga) es menor que la del agua. Desplaza un volumen de agua cuyo peso iguala el peso del barco, y si se carga demasiado se hunde más, aumentando el volumen desplazado, hasta el límite. El submarino controla la flotación llenando o vaciando tanques de lastre con agua y aire, regulando su densidad media: más densa, se hunde; menos densa, sube. El **densímetro** usa el mismo principio para medir la densidad de líquidos por la altura a la que un flotador queda sumergido.
:::

:::curiosity Eureka
Según la tradición, el rey Hierón de Siracusa sospechó que el orfebre había mezclado plata en la corona de oro que encargó, y pidió al sabio **Arquímedes** que lo descubriera sin dañar la pieza. Se dice que la idea le vino al notar que el agua se desbordaba de la bañera al entrar en ella: el volumen de agua desplazada era el volumen del cuerpo. Comparando el empuje sobre la corona y sobre un bloque de oro del mismo peso, podría descubrir si la corona tenía la misma densidad. La historia de que salió gritando "¡Eureka!" por las calles es probablemente una leyenda, pero el principio que lleva su nombre es real.
:::
