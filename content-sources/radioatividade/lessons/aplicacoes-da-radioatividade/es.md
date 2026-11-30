---
title: Aplicaciones de la Radiactividad
---

:::text
## Una herramienta y un riesgo

La radiactividad es, al mismo tiempo, una poderosa herramienta y un peligro, y la diferencia está en cómo y en qué dosis se usa. La radiación **ionizante** (alfa, beta, gamma y rayos X) tiene energía suficiente para arrancar electrones de los átomos que atraviesa, lo que puede dañar moléculas de las células, incluido el ADN. En dosis altas, causa quemaduras, enfermedad por radiación y cáncer. En dosis controladas, se usa para **ver el interior** de objetos y del cuerpo, **tratar enfermedades**, **datar** materiales antiguos y **generar energía**.

Hay tres reglas clásicas de protección radiológica: reducir el **tiempo** de exposición, aumentar la **distancia** de la fuente y usar **blindaje** adecuado.
:::

:::text
## Principales aplicaciones

**Medicina**

- **Radioterapia:** haces de radiación gamma (del cobalto-60, por ejemplo) o de aceleradores se dirigen para destruir células de tumores.
- **Medicina nuclear:** pequeñas dosis de **trazadores radiactivos** ayudan a visualizar órganos. El **tecnecio-99m** ($T \approx 6\ \text{h}$) es el más usado en diagnósticos. El **yodo-131** ($T \approx 8\ \text{días}$) se acumula en la tiroides y se usa en el diagnóstico y el tratamiento de enfermedades de esa glándula.
- **PET (tomografía por emisión de positrones):** usa flúor-18 unido a una molécula de glucosa para mapear el consumo de energía de los tejidos, como los tumores.
- **Esterilización:** la radiación gamma esteriliza jeringas, vendas e instrumentos quirúrgicos sin el calor que los dañaría.

**Datación**

- **Carbono-14** ($T = 5730\ \text{años}$): los seres vivos absorben carbono, incluida una proporción constante de $^{14}\text{C}$. Al morir, dejan de absorber, y el $^{14}\text{C}$ decae. Midiendo la fracción restante, se determina la edad de fósiles, madera y tejidos de hasta unos $50\,000$ años.
- Para edades geológicas se usan isótopos de semivida mucho mayor, como el uranio-238, lo que permite datar rocas y estimar la edad de la Tierra (unos $4{,}5$ mil millones de años).

**Industria y agricultura**

- **Radiografía industrial** de soldaduras, tuberías y piezas de aviones, para encontrar fallas sin destruir el material.
- **Medidores** de espesor de láminas, de nivel de líquidos y de humedad del suelo.
- **Conservación de alimentos:** la irradiación elimina bacterias y retrasa la maduración de frutas.
- **Control de plagas:** se liberan machos de insectos esterilizados por radiación para reducir la población.

**Energía**

- **Centrales nucleares** (fisión del uranio-235) y **generadores termoeléctricos** de sondas espaciales, que usan el calor de la desintegración del plutonio-238.
:::

:::solved_exercise Ejercicio resuelto 1: datación por carbono-14
En un fósil, la cantidad de $^{14}\text{C}$ es el $25\,\%$ de la existente en un ser vivo. Siendo la semivida del $^{14}\text{C}$ igual a $5730\ \text{años}$, ¿cuál es la edad aproximada del fósil?
---resolution---
$25\,\% = \dfrac{1}{4} = \dfrac{1}{2^2}$, luego pasaron $n = 2$ semividas.

$$t = n\cdot T = 2\cdot 5730 = 11\,460\ \text{años}$$

**Respuesta:** unos $11\,460$ años.
:::

:::solved_exercise Ejercicio resuelto 2: yodo-131 en el organismo
Un paciente recibe una dosis de yodo-131, de semivida $8\ \text{días}$. ¿Qué fracción del yodo-131 aún no habrá decaído después de $24$ días? (Ignora la eliminación biológica por el cuerpo.)
---resolution---
$$n = \frac{24}{8} = 3 \qquad\Rightarrow\qquad \text{fracción} = \frac{1}{2^3} = \frac{1}{8} = 12{,}5\,\%$$

**Respuesta:** $12{,}5\,\%$.
:::

:::solved_exercise Ejercicio resuelto 3: tecnecio-99m en un examen
En un examen se usa tecnecio-99m, de semivida $6\ \text{h}$. Después de un día ($24\ \text{h}$), ¿qué porcentaje de la actividad inicial queda?
---resolution---
$$n = \frac{24}{6} = 4 \qquad\Rightarrow\qquad \text{fracción} = \frac{1}{2^4} = \frac{1}{16} = 6{,}25\,\%$$

La semivida corta es una ventaja para el paciente: la radiactividad desaparece rápido, exponiendo el cuerpo por poco tiempo.

**Respuesta:** $6{,}25\,\%$.
:::

:::simulator
Cuánto queda del trazador
Usa el simulador con una semivida de 8 días, como la del yodo-131, y sigue la cantidad que queda a lo largo del tiempo. En tres semividas queda el 12,5% del material.
:::

:::real_world_application El accidente de Goiania
En septiembre de 1987, en Goiania, Brasil, una cápsula de **cesio-137** de un aparato de radioterapia abandonado fue abierta por recolectores de chatarra. El polvo azulado y brillante atrajo a curiosos, que lo esparcieron por las casas y por el cuerpo. Cuatro personas murieron en pocas semanas y cientos fueron contaminadas. Fue el mayor accidente radiológico del mundo fuera de centrales nucleares, y dejó lecciones sobre la necesidad de un control riguroso de las fuentes radiactivas y de informar a la población.
:::

:::curiosity Cuánta radiación recibimos de forma natural
Todos recibimos radiación natural: de los rayos cósmicos, del suelo y de las rocas (uranio, torio, radón) e incluso de nuestro propio cuerpo (potasio-40 y carbono-14). La dosis media anual es de unos $2$ a $3\ \text{mSv}$ (milisieverts, la unidad que mide el efecto biológico de la radiación). Una radiografía de tórax equivale a unos $0{,}1\ \text{mSv}$, es decir, unos pocos días de radiación natural.
:::
