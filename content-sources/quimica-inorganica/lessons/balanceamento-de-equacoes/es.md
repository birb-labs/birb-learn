---
title: Balanceo de Ecuaciones Químicas
---

:::text
## Ecuación química y conservación de la masa

Una **reacción química** es una transformación en la que sustancias (los **reactivos**) se convierten en otras (los **productos**). Representamos la reacción mediante una **ecuación química**:

$$\text{reactivos} \;\to\; \text{productos}$$

En 1789, **Antoine Lavoisier** estableció la **ley de conservación de la masa**: en un sistema cerrado, la masa total de los reactivos es igual a la masa total de los productos. La explicación moderna es que, en la reacción, los átomos **se reordenan**, pero **ningún átomo se crea ni se destruye**. Por eso, la ecuación debe tener el **mismo número de átomos de cada elemento** en ambos lados. Cuando eso ocurre, decimos que la ecuación está **balanceada**.

Para balancear, usamos **coeficientes** (números enteros colocados antes de las fórmulas), y **nunca** alteramos los subíndices de las fórmulas, pues eso cambiaría la sustancia. Por ejemplo:

$$2\,\text{H}_2 + \text{O}_2 \;\to\; 2\,\text{H}_2\text{O}$$

El coeficiente $2$ delante del $\text{H}_2\text{O}$ multiplica **todos** los átomos de la fórmula: son $4$ átomos de H y $2$ de O. El coeficiente $1$ se omite.
:::

:::text
## Método de tanteo

El método más usado en reacciones simples es el de **tanteo**. Una guía que ayuda es la regla **MACHO** (del acrónimo en portugués), que sugiere un orden para balancear los elementos:

1. **M**etales;
2. **N**o metales (excepto C, H y O), llamados "**A**metais" en el acrónimo original;
3. **C**arbono;
4. **H**idrógeno;
5. **O**xígeno (casi siempre al final, porque aparece en varias sustancias).

Paso a paso:

1. Escribe la ecuación con las fórmulas correctas.
2. Cuenta los átomos de cada elemento en cada lado.
3. Empieza por el elemento que aparece en **menos sustancias** de cada lado, o sigue el orden MACHO.
4. Ajusta los coeficientes, recontando después de cada cambio.
5. Verifica al final: **todos** los elementos deben estar equilibrados, y los coeficientes deben ser los menores números enteros posibles.

Para ecuaciones con grupos repetidos (como $\text{SO}_4$ o $\text{PO}_4$), es práctico tratar el grupo como una unidad, si aparece sin cambios en ambos lados.
:::

:::solved_exercise Ejercicio resuelto 1: la síntesis del agua
Balancea: $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}$.
---resolution---
Conteo inicial: lado izquierdo, $\text{H} = 2$ y $\text{O} = 2$; lado derecho, $\text{H} = 2$ y $\text{O} = 1$. El oxígeno está desbalanceado.

Colocando el coeficiente $2$ en el $\text{H}_2\text{O}$: $\text{O} = 2$ (equilibrado), pero ahora $\text{H} = 4$ a la derecha. Colocando $2$ en el $\text{H}_2$: $\text{H} = 4$ a la izquierda.

$$2\,\text{H}_2 + \text{O}_2 \;\to\; 2\,\text{H}_2\text{O}$$

Comprobación: $\text{H}$: $4 = 4$; $\text{O}$: $2 = 2$.

**Respuesta:** coeficientes $2$, $1$ y $2$.
:::

:::solved_exercise Ejercicio resuelto 2: formación del óxido
Balancea: $\text{Fe} + \text{O}_2 \to \text{Fe}_2\text{O}_3$.
---resolution---
El oxígeno es el elemento que pide más atención: a la izquierda viene en grupos de $2$ (en el $\text{O}_2$), y a la derecha en grupos de $3$ (en el $\text{Fe}_2\text{O}_3$). El mínimo común múltiplo de $2$ y $3$ es $6$, entonces necesitamos $6$ átomos de oxígeno de cada lado: $3\,\text{O}_2$ a la izquierda y $2\,\text{Fe}_2\text{O}_3$ a la derecha.

Con $2\,\text{Fe}_2\text{O}_3$, hay $4$ átomos de hierro a la derecha, luego se necesitan $4\,\text{Fe}$ a la izquierda:

$$4\,\text{Fe} + 3\,\text{O}_2 \;\to\; 2\,\text{Fe}_2\text{O}_3$$

Comprobación: $\text{Fe}$: $4 = 4$; $\text{O}$: $6 = 6$.

**Respuesta:** coeficientes $4$, $3$ y $2$.
:::

:::solved_exercise Ejercicio resuelto 3: el aluminio y el ácido clorhídrico
Balancea: $\text{Al} + \text{HCl} \to \text{AlCl}_3 + \text{H}_2$.
---resolution---
Cloro: el $\text{AlCl}_3$ tiene $3\ \text{Cl}$, luego necesitamos $3\ \text{HCl}$ por cada $\text{AlCl}_3$. Hidrógeno: $3\ \text{H}$ del $\text{HCl}$ no forman un número entero de $\text{H}_2$, así que duplicamos: $2\,\text{AlCl}_3$ (6 Cl) pide $6\,\text{HCl}$ (6 H), que forman $3\,\text{H}_2$. Aluminio: $2\,\text{Al}$.

$$2\,\text{Al} + 6\,\text{HCl} \;\to\; 2\,\text{AlCl}_3 + 3\,\text{H}_2$$

Comprobación: $\text{Al}$: $2 = 2$; $\text{H}$: $6 = 6$; $\text{Cl}$: $6 = 6$.

**Respuesta:** coeficientes $2$, $6$, $2$ y $3$.
:::

:::simulator
Balancea la ecuación tú mismo
Ajusta los coeficientes con los botones de más y de menos y sigue el conteo de átomos de cada elemento. La ecuación queda balanceada cuando todas las filas de la tabla tienen el mismo valor en ambos lados. El simulador avisa qué elemento sigue en desacuerdo.
:::

:::solved_exercise Ejercicio resuelto 4: neutralización con fosfato
Balancea: $\text{Ca(OH)}_2 + \text{H}_3\text{PO}_4 \to \text{Ca}_3(\text{PO}_4)_2 + \text{H}_2\text{O}$.
---resolution---
Metal: $\text{Ca}$: $3$ a la derecha, entonces $3\,\text{Ca(OH)}_2$. Grupo fosfato: $2$ a la derecha ($\text{PO}_4$ en el $\text{Ca}_3(\text{PO}_4)_2$), entonces $2\,\text{H}_3\text{PO}_4$.

Contando $\text{H}$ a la izquierda: $3\cdot 2$ (de los $\text{OH}$) $+ 2\cdot 3$ (de los ácidos) $= 6 + 6 = 12$. A la derecha solo hay $\text{H}_2\text{O}$: $6\,\text{H}_2\text{O}$ tienen $12$ H.

$$3\,\text{Ca(OH)}_2 + 2\,\text{H}_3\text{PO}_4 \;\to\; \text{Ca}_3(\text{PO}_4)_2 + 6\,\text{H}_2\text{O}$$

Comprobación del oxígeno: izquierda $3\cdot 2 + 2\cdot 4 = 14$; derecha $8 + 6 = 14$.

**Respuesta:** coeficientes $3$, $2$, $1$ y $6$.
:::

:::solved_exercise Ejercicio resuelto 5: la combustión del propano
Balancea: $\text{C}_3\text{H}_8 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$.
---resolution---
Por la regla MACHO: carbono primero: $3\ \text{C}$ a la izquierda, entonces $3\,\text{CO}_2$. Hidrógeno: $8\ \text{H}$ a la izquierda, entonces $4\,\text{H}_2\text{O}$. Oxígeno al final: a la derecha, $3\cdot 2 + 4 = 10$ átomos de O, entonces $5\,\text{O}_2$.

$$\text{C}_3\text{H}_8 + 5\,\text{O}_2 \;\to\; 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$$

**Respuesta:** coeficientes $1$, $5$, $3$ y $4$.
:::

:::real_world_application Recetas y rendimientos
Balancear una ecuación es el primer paso de los **cálculos estequiométricos**: los coeficientes dan la proporción, en moles, entre reactivos y productos, como en una receta ("2 de hidrógeno por 1 de oxígeno hacen 2 de agua"). Las industrias usan esa proporción para calcular cuánto comprar de cada materia prima, y los ingenieros químicos la usan para dimensionar reactores.
:::

:::curiosity El padre de la Química moderna
**Antoine Lavoisier** (1743 a 1794) fue uno de los primeros en usar la balanza con rigor en experimentos químicos, pesando todo lo que entraba y salía de una reacción. Eso lo llevó a enunciar la conservación de la masa, a mostrar que la combustión es una reacción con el oxígeno y a nombrar el hidrógeno y el oxígeno. La frase "en la naturaleza nada se crea, nada se pierde, todo se transforma" es una síntesis popular de sus ideas, pero no palabras suyas.
:::
