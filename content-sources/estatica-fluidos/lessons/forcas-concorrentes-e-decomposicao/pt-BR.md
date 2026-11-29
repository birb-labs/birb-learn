---
title: Forças Concorrentes e Decomposição de Forças
---

:::text
## Força é um vetor

Uma **força** é uma interação capaz de acelerar ou deformar um corpo. Para descrevê-la por completo não basta dizer "quanto": é preciso dizer também **para onde**. Por isso a força é uma **grandeza vetorial**, com três características:

- **módulo** (ou intensidade): o valor numérico, medido em **newtons** (N);
- **direção**: a reta ao longo da qual ela atua (horizontal, vertical, inclinada);
- **sentido**: para qual lado da reta ela aponta (para a direita, para cima etc.).

Um newton é a força que dá a um corpo de $1\ \text{kg}$ uma aceleração de $1\ \text{m/s}^2$:

$$1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$$

Neste capítulo da Estática, o corpo estudado é um **ponto material**: um corpo cujas dimensões podem ser desprezadas, de modo que todas as forças atuam no mesmo ponto. Forças que atuam sobre o mesmo ponto, ou cujas linhas de ação se cruzam em um único ponto, são chamadas de **forças concorrentes**.

Quando várias forças atuam ao mesmo tempo, podemos substituí-las por uma única força que produz o mesmo efeito: a **força resultante** $\vec F_R$.
:::

:::text
## Somando forças: a resultante

Como forças são vetores, a soma não é aritmética comum: depende dos ângulos entre elas. Os casos mais importantes:

**Mesma direção e mesmo sentido.** Os módulos se somam:

$$F_R = F_1 + F_2$$

**Mesma direção e sentidos opostos.** Os módulos se subtraem, e a resultante aponta para o lado da força maior:

$$F_R = |F_1 - F_2|$$

**Direções perpendiculares ($90^\circ$).** Vale o teorema de Pitágoras:

$$F_R = \sqrt{F_1^2 + F_2^2}$$

**Ângulo qualquer $\theta$ entre as forças.** Vale a **regra do paralelogramo**, que leva à lei dos cossenos:

$$F_R^2 = F_1^2 + F_2^2 + 2\,F_1\,F_2\cos\theta$$

Repare que, para $\theta = 0^\circ$, a fórmula dá $F_R = F_1 + F_2$; para $\theta = 180^\circ$, dá $F_R = |F_1 - F_2|$; e para $\theta = 90^\circ$, o termo do cosseno some e sobra Pitágoras. A fórmula geral contém todos os casos anteriores.
:::

:::solved_exercise Exercício resolvido 1: forças perpendiculares
Duas forças perpendiculares, de $6\ \text{N}$ e $8\ \text{N}$, atuam sobre um ponto material. Qual é o módulo da resultante?
---resolution---
Como as direções são perpendiculares, usamos Pitágoras:

$$F_R = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10\ \text{N}$$

**Resposta:** $10\ \text{N}$.
:::

:::solved_exercise Exercício resolvido 2: ângulo de 60 graus
Duas forças de $10\ \text{N}$ cada formam entre si um ângulo de $60^\circ$. Determine o módulo da resultante.
---resolution---
Usamos a lei dos cossenos, com $\cos 60^\circ = 0{,}5$:

$$F_R^2 = 10^2 + 10^2 + 2\cdot 10\cdot 10\cdot 0{,}5 = 100 + 100 + 100 = 300$$

$$F_R = \sqrt{300} = 10\sqrt{3} \approx 17{,}3\ \text{N}$$

**Resposta:** aproximadamente $17{,}3\ \text{N}$.
:::

:::text
## Decomposição de uma força

Somar forças com ângulos quaisquer pode ficar trabalhoso. O método mais confiável é fazer o caminho inverso: **decompor** cada força em duas componentes perpendiculares, uma ao longo do eixo $x$ e outra ao longo do eixo $y$.

Se uma força $F$ forma um ângulo $\theta$ com o eixo $x$:

$$F_x = F\cos\theta \qquad\qquad F_y = F\sin\theta$$

Os valores de seno e cosseno dos ângulos mais usados nos exercícios:

| Ângulo | $\sin$ | $\cos$ |
|---|---|---|
| $30^\circ$ | $0{,}5$ | $0{,}87$ |
| $37^\circ$ | $0{,}6$ | $0{,}8$ |
| $45^\circ$ | $0{,}71$ | $0{,}71$ |
| $53^\circ$ | $0{,}8$ | $0{,}6$ |
| $60^\circ$ | $0{,}87$ | $0{,}5$ |

Os ângulos de $37^\circ$ e $53^\circ$ aparecem muito porque formam o triângulo retângulo de lados $3$, $4$ e $5$: o cateto oposto a $37^\circ$ vale $3$, o adjacente vale $4$ e a hipotenusa vale $5$.
:::

:::solved_exercise Exercício resolvido 3: componentes de uma força
Uma força de $50\ \text{N}$ forma $37^\circ$ com a horizontal. Determine suas componentes horizontal e vertical. Dados: $\sin 37^\circ = 0{,}6$ e $\cos 37^\circ = 0{,}8$.
---resolution---
$$F_x = F\cos 37^\circ = 50\cdot 0{,}8 = 40\ \text{N}$$

$$F_y = F\sin 37^\circ = 50\cdot 0{,}6 = 30\ \text{N}$$

Conferência com Pitágoras: $\sqrt{40^2 + 30^2} = \sqrt{2500} = 50\ \text{N}$.

**Resposta:** $F_x = 40\ \text{N}$ e $F_y = 30\ \text{N}$.
:::

:::text
## Método geral para achar a resultante

1. Escolha dois eixos perpendiculares, $x$ e $y$, de forma que o maior número possível de forças fique sobre eles.
2. Decomponha cada força inclinada em $F_x$ e $F_y$, com os sinais corretos (positivo para a direita e para cima, negativo para a esquerda e para baixo).
3. Some as componentes de cada eixo:

$$R_x = \sum F_x \qquad\qquad R_y = \sum F_y$$

4. Calcule o módulo da resultante e o ângulo que ela forma com o eixo $x$:

$$F_R = \sqrt{R_x^2 + R_y^2} \qquad\qquad \tan\alpha = \frac{R_y}{R_x}$$
:::

:::simulator equilibrium-point {"forces":[{"magnitude":10,"angle":0},{"magnitude":10,"angle":120},{"magnitude":10,"angle":240}]}
Três forças concorrentes em um ponto
Mude a intensidade e o ângulo de cada força e observe a resultante, desenhada tracejada. Com três forças iguais separadas por 120 graus a resultante é nula. Tente deixar uma delas mais forte e veja a resultante aparecer.
:::

:::solved_exercise Exercício resolvido 4: três forças em um ponto
Sobre um ponto material atuam três forças: $F_1 = 10\ \text{N}$ para a direita, $F_2 = 10\ \text{N}$ para cima e $F_3 = 20\ \text{N}$ para a esquerda. Determine o módulo da resultante.
---resolution---
Tomando como positivo o sentido para a direita e para cima:

$$R_x = 10 - 20 = -10\ \text{N} \qquad\qquad R_y = 10\ \text{N}$$

$$F_R = \sqrt{(-10)^2 + 10^2} = \sqrt{200} = 10\sqrt{2} \approx 14{,}1\ \text{N}$$

O sinal negativo de $R_x$ indica que a resultante aponta para a esquerda e para cima, a $45^\circ$ com a horizontal, pois $|R_x| = |R_y|$.

**Resposta:** aproximadamente $14{,}1\ \text{N}$.
:::

:::real_world_application Rebocadores e o cabo de guerra
Para manobrar um navio enorme dentro de um porto, dois rebocadores puxam por cabos que formam um ângulo entre si. O que importa para o navio é a **resultante** das duas trações: quanto maior o ângulo entre os cabos, menor a parte útil da força, porque as componentes laterais se anulam parcialmente e só a componente na direção desejada realiza o trabalho. É a mesma ideia do cabo de guerra: duas equipes puxando em sentidos opostos produzem uma resultante pequena, mesmo que cada uma faça muita força.
:::

:::curiosity O paralelogramo de forças é antigo
A regra do paralelogramo para somar forças foi usada pelo matemático e engenheiro flamengo **Simon Stevin** no fim do século XVI, bem antes de Newton publicar suas leis. O mesmo Stevin também deu nome à lei da pressão nos líquidos que você vai estudar mais adiante, na Hidrostática.
:::
