---
title: Vasos Comunicantes
---

:::text
## Recipientes conectados entre sí

Llamamos **vasos comunicantes** a dos o más recipientes conectados por un tubo o por la base, de modo que el líquido pueda pasar libremente de uno a otro. Al verter un líquido en ellos, observamos algo notable:

> En equilibrio, un **mismo líquido** alcanza la **misma altura** en todos los vasos, independientemente de la forma y del tamaño de cada uno.

Esto es una consecuencia directa de la ley de Stevin. Todos los puntos del líquido a la misma altura tienen la misma presión, y la presión en la superficie de cada vaso es $p_0$, la presión atmosférica. Si una de las superficies estuviera más alta que las otras, la presión en la base de esa columna sería mayor, y el líquido fluiría hacia los otros vasos hasta nivelarse.
:::

:::text
## Líquidos diferentes: alturas inversamente proporcionales a las densidades

Cuando los vasos comunicantes contienen **líquidos que no se mezclan** (un tubo en U con agua y aceite, por ejemplo), las alturas de las columnas medidas desde la superficie de separación son **inversamente proporcionales** a las densidades:

$$\mu_1\,h_1 = \mu_2\,h_2$$

Fue la relación que usamos para el tubo en U en la lección anterior. El líquido menos denso forma una columna más alta que la del más denso.

## Aplicaciones

- **Nivel de albañil:** una manguera transparente con agua sirve para marcar puntos a la misma altura en paredes distantes: las superficies del agua en cada extremo siempre tienen el mismo nivel.
- **Abastecimiento de agua:** el tanque de agua de un barrio queda en un punto alto, y el agua llega a las casas por las cañerías, subiendo hasta el nivel del tanque, pero no más allá.
- **Pozos artesianos:** el agua sube sola cuando la napa subterránea está en un nivel más alto que la superficie donde se perfora.
- **Teteras y pavas:** el pico y el cuerpo son vasos comunicantes, así que el agua en el pico nunca queda por debajo del nivel interno.
- **Esclusas:** permiten que los barcos suban y bajen entre niveles de ríos al conectar los tramos de niveles diferentes.
:::

:::solved_exercise Ejercicio resuelto 1: mercurio y agua
En un tubo en U abierto, la superficie de separación entre mercurio ($\mu = 13\,600\ \text{kg/m}^3$) y agua ($\mu = 1000\ \text{kg/m}^3$) es tal que la columna de mercurio, por encima de ese nivel en la otra rama, tiene $2{,}0\ \text{cm}$. ¿Cuál es la altura de la columna de agua sobre la superficie de separación?
---resolution---
Igualando las presiones al nivel de la superficie de separación:

$$\mu_{Hg}\,h_{Hg} = \mu_{agua}\,h_{agua} \quad\Rightarrow\quad 13\,600\cdot 2{,}0 = 1000\cdot h_{agua}$$

$$h_{agua} = \frac{27\,200}{1000} = 27{,}2\ \text{cm}$$

**Respuesta:** $27{,}2\ \text{cm}$: la columna de agua es $13{,}6$ veces más alta que la de mercurio.
:::

:::solved_exercise Ejercicio resuelto 2: la forma no importa
Dos vasos comunicantes, uno estrecho (área $10\ \text{cm}^2$) y otro ancho (área $100\ \text{cm}^2$), contienen agua. Se vierte agua en el vaso ancho hasta $30\ \text{cm}$ de altura. Tras el equilibrio, ¿cuál es la altura del agua en el vaso estrecho? ¿Y la presión en el fondo de cada vaso? Usa $g = 10\ \text{m/s}^2$ y $\mu = 1000\ \text{kg/m}^3$ (considera solo la presión del agua).
---resolution---
Los dos vasos están en comunicación y contienen el mismo líquido. En equilibrio, el nivel es el mismo en los dos, independientemente de las áreas: **la altura es la misma**, $30\ \text{cm}$ por encima del fondo (suponiendo los fondos al mismo nivel).

La presión en el fondo de cada uno es:

$$p = \mu\,g\,h = 1000\cdot 10\cdot 0{,}30 = 3000\ \text{Pa}$$

La presión es igual en los dos fondos, aunque el vaso ancho tenga $10$ veces más agua: en él la **fuerza** sobre el fondo es $10$ veces mayor, pues $F = p\,A$.

**Respuesta:** $30\ \text{cm}$ en los dos vasos y $3000\ \text{Pa}$ en el fondo de cada uno.
:::

:::solved_exercise Ejercicio resuelto 3: la manguera de nivel
Un albañil usa una manguera llena de agua para nivelar dos puntos. En uno de los extremos, el nivel del agua está marcado en una pared, a $1{,}20\ \text{m}$ del suelo. En el otro extremo, en otra pared, acerca la manguera hasta que el nivel del agua coincide con la marca de ese lado, a $1{,}35\ \text{m}$ del suelo local. ¿Qué se concluye sobre los dos puntos de referencia del suelo?
---resolution---
Los dos niveles de agua están **a la misma altura** (vasos comunicantes). Por lo tanto, la marca de un lado está a la misma altura absoluta que la del otro. Como la marca de un lado está a $1{,}20\ \text{m}$ del suelo local y la otra a $1{,}35\ \text{m}$ del suelo local, el suelo del segundo punto está $0{,}15\ \text{m}$ **más bajo** que el del primero:

$$1{,}35 - 1{,}20 = 0{,}15\ \text{m}$$

**Respuesta:** el suelo del segundo punto está $15\ \text{cm}$ por debajo del suelo del primero.
:::

:::real_world_application El tanque de agua y la calle
El agua solo llega a los grifos de una casa por gravedad si el tanque de agua está **por encima** de ellos. Cuanto mayor el desnivel entre el tanque y el grifo, mayor la presión. Por eso el tanque se instala en el punto más alto del techo, y por eso, en calles altas de una ciudad, a veces falta agua cuando el depósito del barrio está bajo: el nivel del depósito no consigue empujarla hasta allá arriba.
:::

:::curiosity El "error" de los acueductos romanos que no era un error
Los romanos construyeron acueductos con arcos altos y largos, y mucha gente cree que no sabían usar tubos bajo presión. En realidad, conocían los **sifones invertidos**: en valles profundos, usaban tuberías de plomo o piedra que bajaban y subían, aprovechando el principio de los vasos comunicantes. El agua sube del otro lado del valle hasta casi el nivel desde el que partió, y la presión es grande en el fondo, por eso las tuberías se reforzaban.
:::
