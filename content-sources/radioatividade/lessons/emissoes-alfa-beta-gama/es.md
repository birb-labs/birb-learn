---
title: Emisiones Alfa, Beta y Gamma
---

:::text
## Tres tipos de radiación

Al estudiar la radiación emitida por materiales radiactivos, **Ernest Rutherford** demostró, hacia 1899, que estaba formada por al menos dos tipos de rayos con comportamientos diferentes, que llamó **alfa** ($\alpha$) y **beta** ($\beta$). En 1900, **Paul Villard** identificó un tercer tipo, más penetrante, llamado **gamma** ($\gamma$). Los tres tienen naturalezas muy diferentes.

## Radiación alfa ($\alpha$)

Son núcleos de **helio**: dos partículas de carga positiva y dos neutrones, $^{4}_{2}\text{He}$.

- carga $+2$ (en unidades de la carga elemental), masa $4\ \text{u}$;
- velocidad del orden del $5\,\%$ de la velocidad de la luz;
- **poco penetrante**: la detiene una hoja de papel o la capa externa de la piel;
- **muy ionizante**: arranca electrones de los átomos que encuentra, transfiriendo mucha energía en corta distancia.

## Radiación beta ($\beta$)

En la emisión beta negativa ($\beta^-$), el núcleo emite un **electrón**, $^{0}_{-1}\text{e}$. El electrón no existe ya hecho dentro del núcleo: se **crea** cuando un **neutrón se transforma en un protón**, emitiendo también una partícula casi sin masa, el antineutrino:

$$n \;\to\; p + e^- + \bar\nu$$

- carga $-1$, masa despreciable ($\approx 1/1836$ de $1\ \text{u}$);
- la velocidad puede superar el $90\,\%$ de la velocidad de la luz;
- **penetración media**: atraviesa el papel, pero la detiene una lámina fina de aluminio (unos milímetros) o ropa gruesa;
- ionización menor que la de la alfa.

También existe la emisión $\beta^+$ (de un **positrón**, el electrón "positivo"), en la que un protón se transforma en neutrón. Se usa en exámenes de imagen del tipo PET.

## Radiación gamma ($\gamma$)

Es una **onda electromagnética** de frecuencia muy alta (de energía muy alta), como la luz y los rayos X.

- **sin carga y sin masa**, y se propaga a la velocidad de la luz;
- **muy penetrante**: atraviesa el cuerpo humano, y solo es atenuada por grandes espesores de **plomo** u **hormigón**;
- ionización pequeña por distancia recorrida, pero puede causar daños en profundidad.

La radiación gamma normalmente acompaña a la emisión alfa o beta: después de la emisión, el núcleo "residual" queda con energía en exceso y la libera como un rayo gamma.
:::

:::text
## Resumen comparativo

| | Alfa ($\alpha$) | Beta ($\beta^-$) | Gamma ($\gamma$) |
|---|---|---|---|
| Naturaleza | núcleo de He ($2$ p y $2$ n) | electrón | onda electromagnética |
| Carga | $+2$ | $-1$ | $0$ |
| Masa (u) | $4$ | $\approx 0$ | $0$ |
| Poder de penetración | bajo (papel) | medio (aluminio fino) | alto (plomo, hormigón) |
| Poder de ionización | alto | medio | bajo |
| Desviación en un campo eléctrico | pequeña, hacia el polo **negativo** | grande, hacia el polo **positivo** | **no** se desvía |

En un campo eléctrico o magnético, las partículas cargadas se desvían y la radiación gamma, neutra, sigue en línea recta. Como la alfa es más pesada, se desvía menos que la beta, y como tienen cargas de signos opuestos, se desvían hacia lados opuestos.
:::

:::solved_exercise Ejercicio resuelto 1: tres haces en un campo eléctrico
Un material radiactivo emite radiación que atraviesa un campo eléctrico uniforme entre dos placas, una positiva y otra negativa. Se observan tres haces: el haz $X$ se desvía levemente hacia la placa negativa, el haz $Y$ no se desvía, y el haz $Z$ se desvía mucho hacia la placa positiva. Identifica cada haz.
---resolution---
- El haz que **no se desvía** es neutro: $Y$ es la radiación **gamma**.
- El haz atraído por la placa **positiva** tiene carga negativa: $Z$ es la radiación **beta** (electrones), que se desvía mucho por ser muy liviana.
- El haz atraído por la placa **negativa** tiene carga positiva: $X$ es la radiación **alfa**, que se desvía poco por ser mucho más pesada.

**Respuesta:** $X$ = alfa, $Y$ = gamma, $Z$ = beta.
:::

:::solved_exercise Ejercicio resuelto 2: blindaje
Una fuente emite alfa, beta y gamma. ¿Qué radiaciones detienen (a) una hoja de papel; (b) una lámina de aluminio de unos milímetros; (c) una placa gruesa de plomo?
---resolution---
**(a)** El papel detiene solo la radiación **alfa**.

**(b)** El aluminio detiene la **alfa** y la **beta**, pero no la gamma.

**(c)** La placa gruesa de plomo detiene **las tres**, o al menos reduce mucho la gamma (la gamma nunca se bloquea del todo, solo se atenúa de forma exponencial con el espesor).

**Respuesta:** (a) alfa; (b) alfa y beta; (c) alfa, beta y (casi toda) la gamma.
:::

:::solved_exercise Ejercicio resuelto 3: de dónde viene el electrón de la radiación beta
Explica por qué la emisión de un electrón por el núcleo hace que el número atómico $Z$ aumente en $1$, sin cambiar el número másico $A$.
---resolution---
En la emisión beta negativa, un **neutrón** del núcleo se transforma en un **protón**, un **electrón** y un antineutrino:

$$n \;\to\; p + e^- + \bar\nu$$

El protón formado permanece en el núcleo, y el electrón es expulsado. Así:

- el número de protones aumenta en $1$: $Z \to Z + 1$;
- el número de neutrones disminuye en $1$, pero el total de nucleones (protones más neutrones) es el mismo: $A$ no cambia.

**Respuesta:** el núcleo gana un protón (a costa de un neutrón), entonces $Z$ aumenta en $1$ y $A$ permanece igual.
:::

:::simulator
Qué hace cada emisión con el núcleo
Parte del uranio-238 y emite partículas: la alfa reduce A en 4 y Z en 2, la beta mantiene A y aumenta Z en 1, y la gamma no altera ninguno de los dos. Observa cómo el elemento cambia de nombre con cada cambio de Z.
:::

:::real_world_application Por qué la alfa es peligrosa por dentro e inofensiva por fuera
Una fuente alfa en la mano no ofrece riesgo, porque la capa muerta de la piel detiene las partículas. Pero si una sustancia emisora alfa es **inhalada o ingerida**, las células internas quedan en contacto directo con ella, y la alta ionización causa daños serios. Eso hace que el gas radón, emisor alfa, sea una preocupación en casas mal ventiladas. La radiación gamma, en cambio, es peligrosa **desde fuera**: atraviesa el cuerpo, y por eso se usa blindaje grueso.
:::

:::curiosity El experimento de la lámina de oro
Rutherford usó partículas alfa en uno de los experimentos más importantes de la historia: bombardeó una lámina finísima de oro y observó que la mayoría pasaba de largo, pero algunas rebotaban. Esto mostró que el átomo tiene un núcleo minúsculo, denso y positivo, rodeado de espacio vacío, y fue la base del modelo atómico nuclear.
:::
