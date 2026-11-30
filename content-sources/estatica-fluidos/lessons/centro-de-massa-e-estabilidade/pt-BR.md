---
title: Centro de Massa e Estabilidade
---

:::text
## Onde está o "ponto de equilíbrio" de um corpo

Em um corpo extenso, o peso é a soma dos pesos de todas as suas partes. Para fins de equilíbrio, podemos substituí-lo por **uma única força** $\vec P$ aplicada em um ponto especial: o **centro de gravidade** (CG). Em campos gravitacionais uniformes, como na superfície da Terra para corpos de tamanho comum, o centro de gravidade coincide com o **centro de massa** (CM), o ponto onde podemos imaginar toda a massa concentrada.

Alguns fatos úteis:

- em um corpo **homogêneo** e **simétrico**, o centro de massa fica no centro geométrico (o ponto médio de uma barra, o centro de um disco ou de uma esfera);
- o centro de massa **pode estar fora do corpo** (em um anel ou em uma ferradura, por exemplo);
- ao apoiar um corpo em um único ponto, ele só fica em equilíbrio se esse ponto estiver na mesma vertical do centro de gravidade.
:::

:::text
## Calculando o centro de massa

Para um conjunto de partículas de massas $m_1, m_2, m_3, \dots$ localizadas nas posições $x_1, x_2, x_3, \dots$ sobre uma reta, o centro de massa fica em:

$$x_{CM} = \frac{m_1x_1 + m_2x_2 + m_3x_3 + \dots}{m_1 + m_2 + m_3 + \dots}$$

É uma **média ponderada** das posições, com as massas como pesos. O resultado sempre cai entre as posições extremas e fica mais perto da partícula de maior massa. Para posições em um plano, aplicamos a mesma fórmula separadamente para $x$ e para $y$.
:::

:::solved_exercise Exercício resolvido 1: duas massas
Uma massa de $2\ \text{kg}$ está na posição $x = 0$ e outra, de $6\ \text{kg}$, em $x = 4\ \text{m}$. Onde fica o centro de massa do conjunto?
---resolution---
$$x_{CM} = \frac{2\cdot 0 + 6\cdot 4}{2 + 6} = \frac{24}{8} = 3\ \text{m}$$

O centro de massa fica a $3\ \text{m}$ da origem, mais perto da massa maior, como esperado.

**Resposta:** $3\ \text{m}$.
:::

:::solved_exercise Exercício resolvido 2: três partículas
Três partículas de $1\ \text{kg}$, $2\ \text{kg}$ e $3\ \text{kg}$ estão em $x = 0$, $x = 3\ \text{m}$ e $x = 6\ \text{m}$, respectivamente. Determine a posição do centro de massa.
---resolution---
$$x_{CM} = \frac{1\cdot 0 + 2\cdot 3 + 3\cdot 6}{1 + 2 + 3} = \frac{0 + 6 + 18}{6} = 4\ \text{m}$$

**Resposta:** $4\ \text{m}$.
:::

:::text
## Tipos de equilíbrio

Um corpo em equilíbrio pode reagir de três maneiras diferentes a um pequeno deslocamento:

- **Equilíbrio estável:** ao ser afastado, o corpo **volta** à posição inicial. O centro de gravidade **sobe** quando o corpo é deslocado. Exemplo: uma bolinha no fundo de uma tigela.
- **Equilíbrio instável:** ao ser afastado, o corpo se **afasta ainda mais**. O centro de gravidade **desce** quando o corpo é deslocado. Exemplo: uma bolinha no topo de uma colina.
- **Equilíbrio indiferente:** ao ser afastado, o corpo **permanece** na nova posição. O centro de gravidade mantém a mesma altura. Exemplo: uma bolinha sobre uma mesa plana ou uma roda girando em torno do seu eixo.

Para um corpo **suspenso**, o equilíbrio é estável se o ponto de suspensão estiver **acima** do centro de gravidade, instável se estiver abaixo e indiferente se coincidir com ele.
:::

:::text
## Corpos apoiados e tombamento

Para um corpo apoiado em uma superfície, a estabilidade depende da **base de apoio**: a região delimitada pelos pontos de contato. A regra é:

> O corpo está em equilíbrio enquanto a **vertical que passa pelo centro de gravidade** cair **dentro** da base de apoio. Quando essa vertical sai da base, o corpo **tomba**.

Daí duas regras práticas para ganhar estabilidade: **aumentar a base de apoio** e **baixar o centro de gravidade**. É por isso que carros esportivos são baixos e largos, e que uma pessoa abre as pernas ao carregar um peso.
:::

:::solved_exercise Exercício resolvido 3: quando a caixa tomba
Uma caixa homogênea de base $0{,}40\ \text{m}$ de largura e $1{,}00\ \text{m}$ de altura está sobre um plano inclinado áspero, que impede o deslizamento. Qual é a inclinação máxima do plano para que a caixa não tombe?
---resolution---
O centro de gravidade da caixa fica no seu centro: a $0{,}50\ \text{m}$ de altura e a $0{,}20\ \text{m}$ de cada borda lateral da base. A caixa está na iminência de tombar quando a vertical pelo CG passa exatamente pela aresta inferior de apoio. Nesse momento, o ângulo $\theta$ do plano com a horizontal satisfaz:

$$\tan\theta = \frac{\text{metade da largura}}{\text{altura do CG}} = \frac{0{,}20}{0{,}50} = 0{,}4$$

$$\theta = \arctan(0{,}4) \approx 22^\circ$$

**Resposta:** a caixa tomba para inclinações maiores que aproximadamente $22^\circ$. Uma caixa mais baixa ou mais larga suportaria inclinações maiores.
:::

:::real_world_application Carros, caminhões e equilibristas
Um caminhão carregado com a carga muito alta tem o centro de gravidade elevado, e por isso pode tombar em curvas ou em pistas inclinadas que um caminhão com carga baixa suportaria. O equilibrista que atravessa uma corda bamba segura uma longa vara pelo mesmo motivo: as extremidades pesadas da vara abaixam o centro de gravidade do conjunto e o tornam mais estável, além de aumentar a inércia de rotação, o que dá mais tempo para corrigir o equilíbrio.
:::

:::curiosity A Torre de Pisa continua em pé
A Torre de Pisa, na Itália, é inclinada desde a construção, em razão do solo mole que cedeu de um lado. Mesmo inclinada cerca de $4^\circ$, ela **não tomba** porque a vertical que passa pelo centro de gravidade da torre ainda cai dentro da sua base. Engenheiros reduziram a inclinação no fim do século XX e no início do XXI justamente para manter essa condição com folga.
:::
