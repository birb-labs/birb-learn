---
title: Lei de Stevin
---

:::text
## A diferença de pressão entre dois pontos

A lição anterior mostrou que a pressão causada pelo peso de um líquido é $\mu\,g\,h$. Mas a pressão em um ponto no interior de um líquido não depende apenas do líquido: se o recipiente é aberto, o ar da atmosfera também empurra a superfície do líquido, e essa pressão se **transmite** a todos os pontos do líquido.

A **lei de Stevin** (ou lei fundamental da hidrostática) relaciona a pressão em dois pontos quaisquer de um líquido **homogêneo** em **equilíbrio**:

> A diferença de pressão entre dois pontos de um líquido em equilíbrio é igual ao produto da massa específica do líquido pela aceleração da gravidade e pela diferença de profundidade entre eles.

$$\Delta p = p_B - p_A = \mu\,g\,\Delta h$$

em que $\Delta h$ é a diferença de **profundidade** (medida na vertical) entre os pontos.
:::

:::text
## Pressão absoluta em um ponto

Tomando o ponto $A$ na superfície livre do líquido, onde a pressão é $p_0$ (a pressão que atua sobre a superfície, normalmente a pressão atmosférica), a pressão em um ponto $B$ a uma profundidade $h$ é:

$$\boxed{p = p_0 + \mu\,g\,h}$$

Chamamos $p$ de **pressão absoluta** (ou total). A parte $\mu\,g\,h$ é a **pressão efetiva**, **manométrica** ou hidrostática: é o quanto a pressão está acima da pressão da superfície.

## Consequências importantes

1. **Pontos de um mesmo líquido na mesma horizontal têm a mesma pressão.** Se $\Delta h = 0$, então $\Delta p = 0$. Por isso a superfície de um líquido em repouso é **horizontal**: ela é uma superfície de pressão constante (uma superfície isobárica).
2. **O gráfico da pressão em função da profundidade é uma reta** que começa em $p_0$ (em $h = 0$) e tem inclinação $\mu\,g$.
3. **A pressão aplicada à superfície se transmite a todo o líquido** (o que será generalizado pelo princípio de Pascal).
4. A lei de Stevin vale para **um único líquido contínuo** em equilíbrio. Se houver dois líquidos que não se misturam, aplicamos a lei separadamente em cada um.
:::

:::solved_exercise Exercício resolvido 1: pressão em um lago
Um lago está exposto à atmosfera, com $p_0 = 1{,}0\cdot 10^5\ \text{Pa}$. Qual é a pressão absoluta em um ponto a $20\ \text{m}$ de profundidade? Dados: $\mu = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$.
---resolution---
Pela lei de Stevin:

$$p = p_0 + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 20 = 1{,}0\cdot 10^5 + 2{,}0\cdot 10^5 = 3{,}0\cdot 10^5\ \text{Pa}$$

Em atmosferas ($1\ \text{atm} \approx 10^5\ \text{Pa}$), são $3\ \text{atm}$: $1\ \text{atm}$ da atmosfera mais $2\ \text{atm}$ da água.

**Resposta:** $3{,}0\cdot 10^5\ \text{Pa}$.
:::

:::solved_exercise Exercício resolvido 2: um mergulhador desce
Um mergulhador desce de $10\ \text{m}$ para $30\ \text{m}$ de profundidade na água do mar (use $\mu = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$). De quanto aumenta a pressão sobre ele?
---resolution---
A diferença de profundidade é $\Delta h = 30 - 10 = 20\ \text{m}$. Pela lei de Stevin:

$$\Delta p = \mu\,g\,\Delta h = 1000\cdot 10\cdot 20 = 2{,}0\cdot 10^5\ \text{Pa}$$

Note que não precisamos conhecer a pressão na superfície: a lei de Stevin dá diretamente a **diferença**.

**Resposta:** a pressão aumenta $2{,}0\cdot 10^5\ \text{Pa}$, cerca de $2\ \text{atm}$.
:::

:::solved_exercise Exercício resolvido 3: dois pontos no óleo
Em um tanque com óleo de massa específica $800\ \text{kg/m}^3$, um ponto $B$ está $5\ \text{m}$ abaixo de um ponto $A$. Qual é a diferença de pressão $p_B - p_A$? Use $g = 10\ \text{m/s}^2$.
---resolution---
$$p_B - p_A = \mu\,g\,\Delta h = 800\cdot 10\cdot 5 = 40\,000\ \text{Pa} = 4{,}0\cdot 10^4\ \text{Pa}$$

**Resposta:** $4{,}0\cdot 10^4\ \text{Pa}$ (o ponto mais fundo tem a maior pressão).
:::

:::simulator hydrostatic-pressure {"depth":20,"density":1000,"surface":100000}
A lei de Stevin em ação
Com a pressão na superfície em $10^5$ Pa (a atmosfera), arraste a profundidade e veja a pressão absoluta crescer linearmente. A cada 10 m de água, a pressão sobe cerca de $10^5$ Pa, ou seja, uma atmosfera.
:::

:::solved_exercise Exercício resolvido 4: pressão absoluta e pressão manométrica
Um submarino está a $100\ \text{m}$ de profundidade no mar ($\mu = 1000\ \text{kg/m}^3$; $p_0 = 1{,}0\cdot 10^5\ \text{Pa}$; $g = 10\ \text{m/s}^2$). Determine a pressão manométrica (efetiva) e a pressão absoluta no casco, em pascals e em atmosferas.
---resolution---
**Pressão manométrica** (só a coluna de água):

$$p_{man} = \mu\,g\,h = 1000\cdot 10\cdot 100 = 1{,}0\cdot 10^6\ \text{Pa} \quad(10\ \text{atm})$$

**Pressão absoluta** (soma a atmosfera):

$$p = p_0 + p_{man} = 1{,}0\cdot 10^5 + 1{,}0\cdot 10^6 = 1{,}1\cdot 10^6\ \text{Pa} \quad(11\ \text{atm})$$

**Resposta:** $p_{man} = 1{,}0\cdot 10^6\ \text{Pa}$ ($10\ \text{atm}$) e $p = 1{,}1\cdot 10^6\ \text{Pa}$ ($11\ \text{atm}$).
:::

:::real_world_application Por que os ouvidos doem ao mergulhar
Ao descer em uma piscina funda, a pressão da água sobre o tímpano aumenta e empurra o tímpano para dentro, até que a pressão do ar no ouvido médio se iguale à de fora. Por isso sentimos dor e, ao "desentupir" o ouvido, equilibramos as pressões. Para o corpo, o que importa é a **diferença** de pressão entre os dois lados do tímpano, que é exatamente o que a lei de Stevin calcula.
:::

:::curiosity Simon Stevin, o engenheiro das muitas ideias
O nome da lei homenageia **Simon Stevin** (1548 a 1620), matemático e engenheiro flamengo. Além de contribuir para a hidrostática, ele introduziu o uso dos **números decimais** na Europa e, a partir de um raciocínio com uma corrente sobre um plano inclinado, chegou à regra do paralelogramo de forças, o mesmo conceito que você viu na primeira lição de Estática.
:::
