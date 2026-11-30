:::question gr-01
Un astronauta va de la Tierra a la Luna. Respecto de su masa y su peso, es correcto afirmar:
---options---
- La masa y el peso disminuyen.
- La masa permanece igual y el peso disminuye.
- La masa disminuye y el peso permanece igual.
- La masa y el peso permanecen iguales.
---hints---
- Distingue masa de peso: una es una cantidad de materia, la otra es una fuerza.
- La masa no depende del lugar. El peso es $P = m\,g$, y $g$ varía de un astro a otro.
- La gravedad en la Luna es menor que en la Tierra. ¿Qué causa eso en el peso, manteniendo la masa?
---resolution---
- La **masa** es la cantidad de materia (y la medida de la inercia): **no cambia** de un lugar a otro.
- El **peso** es la fuerza gravitatoria, $P = m\,g$. Como $g$ en la Luna (unos $1{,}6\ \text{m/s}^2$) es mucho menor que en la Tierra (unos $9{,}8\ \text{m/s}^2$), el peso **disminuye** (a cerca de una sexta parte).

**Respuesta:** La masa permanece igual y el peso disminuye.
:::

:::question gr-02
¿Cuál es el peso, en newtons, de un astronauta de $70\ \text{kg}$ en la superficie de la Luna, donde $g = 1{,}6\ \text{m/s}^2$?
---hints---
- El peso es la fuerza gravitatoria sobre el cuerpo.
- Usa $P = m\,g$ con el $g$ de la Luna.
- Multiplica $70$ por $1{,}6$.
---resolution---
$$P = m\,g = 70 \times 1{,}6 = 112\ \text{N}$$

En la Tierra (con $g = 10\ \text{m/s}^2$), el peso sería $700\ \text{N}$. La masa sigue siendo $70\ \text{kg}$ en los dos lugares.

**Respuesta:** $112\ \text{N}$.
:::

:::question gr-03
En la superficie de la Tierra, $g = 10\ \text{m/s}^2$. ¿Cuál es el valor de $g$, en m/s², a una **altitud** igual al radio de la Tierra?
---hints---
- La gravedad disminuye con la distancia al centro de la Tierra.
- Usa $g_h = \dfrac{G M}{(R + h)^2}$ y compara con el valor en la superficie.
- Una altitud $h = R$ hace que la distancia al centro se duplique. ¿Por qué factor se divide $g$?
---resolution---
$$g_h = \frac{G M}{(R + h)^2}$$

Con $h = R$, la distancia al centro es $2R$:

$$g_h = \frac{G M}{(2R)^2} = \frac{1}{4} \cdot \frac{G M}{R^2} = \frac{g_0}{4} = \frac{10}{4} = 2{,}5\ \text{m/s}^2$$

**Respuesta:** $2{,}5\ \text{m/s}^2$.
:::

:::question gr-04
Un planeta tiene el doble de la masa de la Tierra y el doble del radio de la Tierra. La aceleración de la gravedad en la superficie de ese planeta, comparada con la de la Tierra ($g$), es:
---options---
- $2g$
- $g$
- $g/2$
- $g/4$
---hints---
- Usa $g = \dfrac{G M}{R^2}$ y compara el planeta con la Tierra.
- La masa duplicada multiplica $g$ por un factor; el radio duplicado lo divide entre el cuadrado de otro.
- Combina los dos factores: $2 \times \dfrac{1}{2^2}$.
---resolution---
$$g = \frac{G M}{R^2} \quad\Rightarrow\quad \frac{g_P}{g_T} = \frac{M_P}{M_T} \cdot \left(\frac{R_T}{R_P}\right)^2 = 2 \times \frac{1}{4} = \frac{1}{2}$$

La masa duplicada multiplica $g$ por 2, pero el radio duplicado lo divide entre 4.

**Respuesta:** $g/2$.
:::

:::question gr-05
Los astronautas flotan dentro de la Estación Espacial Internacional porque, a la altitud en la que orbita, no existe gravedad.
---hints---
- Piensa en lo que mantiene a la ISS en órbita alrededor de la Tierra.
- A la altitud de la ISS, la gravedad sigue siendo grande, casi igual a la de la superficie.
- Los astronautas flotan porque están en caída libre junto con la estación. Eso es distinto de la ausencia de gravedad.
---resolution---
**Falso.** A la altitud de la EEI (unos 400 km), la aceleración de la gravedad es de aproximadamente $8{,}7\ \text{m/s}^2$, cerca del 90% del valor en la superficie. Los astronautas flotan porque ellos y la estación están **en caída libre** juntos alrededor de la Tierra: todos caen con la misma aceleración, así que nada los presiona contra el "suelo". Este estado se llama **ingravidez** (o microgravedad).
:::

:::question gr-06
Considera el radio de la Tierra igual a $6\,400\ \text{km}$. ¿A qué **altitud**, en kilómetros, la aceleración de la gravedad vale $\frac{1}{16}$ de su valor en la superficie?
---hints---
- Compara $g$ en la altitud con $g$ en la superficie mediante la razón de distancias al centro.
- $\dfrac{g_h}{g_0} = \left(\dfrac{R}{R + h}\right)^2$. Iguálala a $\dfrac{1}{16}$.
- Extrae la raíz cuadrada de ambos lados y halla cuántos radios vale $R + h$. Luego resta $R$.
---resolution---
$$\frac{g_h}{g_0} = \left(\frac{R}{R + h}\right)^2 = \frac{1}{16} \quad\Rightarrow\quad \frac{R}{R + h} = \frac{1}{4} \quad\Rightarrow\quad R + h = 4R$$

$$h = 3R = 3 \times 6\,400 = 19\,200\ \text{km}$$

Error común: responder $4R = 25\,600\ \text{km}$, que es la distancia al **centro**, no la altitud.

**Respuesta:** $19\,200\ \text{km}$.
:::

:::question gr-07
En la superficie de la Luna, donde no hay atmósfera, se sueltan al mismo tiempo y desde la misma altura un martillo y una pluma. Es correcto afirmar que:
---options---
- el martillo llega primero, porque es más pesado.
- la pluma llega primero, porque es más ligera.
- los dos llegan al mismo tiempo.
- los dos flotan, porque en la Luna no hay gravedad.
---hints---
- Sin atmósfera, no hay resistencia del aire sobre los objetos.
- Todos los cuerpos en caída libre tienen la misma aceleración, que depende del astro, no del objeto.
- $g = \dfrac{G M}{R^2}$ no contiene la masa del objeto que cae. ¿Qué significa eso para el tiempo de caída?
---resolution---
Sin resistencia del aire, todos los cuerpos caen con la **misma aceleración** $g = \dfrac{G M}{R^2}$, que no depende de la masa del cuerpo que cae. Por eso llegan juntos. Este experimento lo hizo realmente el astronauta David Scott, en la misión Apolo 15, en 1971.

**Respuesta:** los dos llegan al mismo tiempo.
:::

:::question gr-08
Un planeta tiene una masa 8 veces mayor que la de la Tierra y un radio 2 veces mayor. En la Tierra, $g = 10\ \text{m/s}^2$. ¿Cuál sería el peso, en newtons, de una persona de $50\ \text{kg}$ en la superficie de ese planeta?
---hints---
- Primero halla la gravedad en el planeta, comparándola con la de la Tierra.
- $\dfrac{g_P}{g_T} = \dfrac{M_P}{M_T}\cdot\left(\dfrac{R_T}{R_P}\right)^2$ con masa $8$ veces mayor y radio $2$ veces mayor.
- Con $g_P$ en mano, usa $P = m\,g_P$ para los $50\ \text{kg}$.
---resolution---
**1. Gravedad en el planeta:**

$$\frac{g_P}{g_T} = \frac{M_P}{M_T} \cdot \left(\frac{R_T}{R_P}\right)^2 = 8 \times \frac{1}{4} = 2 \quad\Rightarrow\quad g_P = 2 \times 10 = 20\ \text{m/s}^2$$

**2. Peso:**

$$P = m\,g_P = 50 \times 20 = 1\,000\ \text{N}$$

**Respuesta:** $1\,000\ \text{N}$ (el doble del peso en la Tierra).
:::

:::question gr-09
Dos satélites describen órbitas circulares alrededor de la Tierra: el satélite A, de radio $r$, y el satélite B, de radio $4r$. Sabiendo que $v = \sqrt{GM/r}$, la rapidez orbital de B, respecto de la de A ($v_A$), es:
---options---
- $4\,v_A$
- $2\,v_A$
- $v_A / 2$
- $v_A / 4$
---hints---
- En órbita circular, $v = \sqrt{\dfrac{G M}{r}}$: la velocidad depende del radio.
- Compara $v_B$ con $v_A$ cambiando $r$ por $4r$ en la fórmula.
- La razón involucra la raíz de $\dfrac{1}{4}$. ¿Las órbitas más altas son más rápidas o más lentas?
---resolution---
$$\frac{v_B}{v_A} = \sqrt{\frac{G M / (4r)}{G M / r}} = \sqrt{\frac{1}{4}} = \frac{1}{2}$$

Las órbitas más altas son **más lentas**.

**Respuesta:** $v_A / 2$.
:::

:::question gr-10
¿De qué factores depende la aceleración de la gravedad en un punto situado por encima de la superficie de un planeta? Marca **todos** los correctos.
---options---
- De la masa del planeta.
- De la distancia del punto al centro del planeta.
- De la masa del cuerpo que cae.
- De la altitud del punto.
---hints---
- Escribe la fórmula de $g$ en un punto sobre la superficie y mira qué magnitudes aparecen.
- $g = \dfrac{G M}{(R + h)^2}$: examina cada símbolo.
- $G$ es constante. Aparecen la masa del planeta, la distancia al centro y la altitud; la masa del objeto que cae, no.
---resolution---
$$g = \frac{G M}{(R + h)^2}$$

- **Masa del planeta ($M$):** sí.
- **Distancia al centro ($R + h$):** sí.
- **Altitud ($h$):** sí, porque cambia la distancia al centro.
- **Masa del cuerpo que cae:** no. Se cancela al igualar $m g$ con $\dfrac{G M m}{d^2}$.
:::

:::question gr-11
En la superficie de la Tierra, el valor de $g$ en el ecuador es ligeramente menor que en los polos.
---hints---
- Piensa en dos efectos que hacen variar $g$ con la latitud.
- Uno es la forma de la Tierra, que no es una esfera perfecta; el otro es la rotación.
- En el ecuador, la distancia al centro es algo mayor y la rotación reduce el peso aparente. ¿Eso hace $g$ mayor o menor?
---resolution---
**Verdadero.** $g$ vale unos $9{,}78\ \text{m/s}^2$ en el ecuador y unos $9{,}83\ \text{m/s}^2$ en los polos. Contribuyen dos factores: la Tierra está ligeramente achatada (en el ecuador la superficie está más lejos del centro) y la rotación de la Tierra reduce el peso aparente, un efecto que es máximo en el ecuador.
:::

:::question gr-12
Un satélite geoestacionario permanece siempre sobre el mismo punto del ecuador. Para ello, su periodo orbital debe ser:
---options---
- de unos 90 minutos, como el de la Estación Espacial Internacional.
- de unas 12 horas, como el de los satélites de GPS.
- igual al periodo de rotación de la Tierra (unas 24 horas).
- de unos 27 días, como el de la Luna.
---hints---
- Para quedar sobre un punto del suelo, el satélite debe acompañar el movimiento de la Tierra.
- Piensa en lo que significa estar siempre sobre el mismo punto del ecuador.
- El satélite y el punto en el suelo deben completar una vuelta en el mismo intervalo de tiempo.
---resolution---
Para quedarse fijo respecto del suelo, el satélite tiene que girar **junto con la Tierra**: el mismo periodo que la rotación terrestre (un día sidéreo, unas 23 h 56 min), en el plano del ecuador y en el mismo sentido. Por la 3.ª ley de Kepler, ese periodo corresponde a una órbita de unos $42\,000\ \text{km}$ de radio (altitud de aproximadamente $36\,000\ \text{km}$).

**Respuesta:** igual al periodo de rotación de la Tierra (unas 24 horas).
:::
