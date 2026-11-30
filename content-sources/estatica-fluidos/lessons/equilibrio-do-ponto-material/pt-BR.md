---
title: Equilíbrio do Ponto Material
---

:::text
## O que é equilíbrio

Um ponto material está em **equilíbrio** quando a **resultante** de todas as forças que atuam sobre ele é nula:

$$\vec F_R = \vec 0$$

Pela 1ª lei de Newton, isso significa que o ponto não muda sua velocidade. Existem dois casos:

- **equilíbrio estático**: o ponto está em **repouso** ($v = 0$);
- **equilíbrio dinâmico**: o ponto se move em **movimento retilíneo uniforme** (velocidade constante e diferente de zero).

Em Estática, o foco é o equilíbrio estático. A condição vetorial $\vec F_R = \vec 0$ se traduz, em componentes, em duas equações escalares:

$$\sum F_x = 0 \qquad\qquad \sum F_y = 0$$

Em outras palavras: as forças para a direita equilibram as forças para a esquerda, e as forças para cima equilibram as forças para baixo.
:::

:::text
## As forças que costumam aparecer

- **Peso** ($\vec P$): atração da Terra, vertical para baixo, $P = m\,g$. Neste curso, usamos $g = 10\ \text{m/s}^2$.
- **Normal** ($\vec N$): força de contato de uma superfície, sempre **perpendicular** a ela.
- **Tração** ($\vec T$): força exercida por um fio, corda ou cabo esticado. Em um fio ideal (massa desprezível e inextensível), a tração tem o mesmo valor em toda a extensão do fio, e o fio só **puxa**, nunca empurra.
- **Força elástica** ($\vec F_{el}$): força de uma mola, $F_{el} = k\,x$.
- **Atrito** ($\vec F_{at}$): força de contato paralela à superfície, que se opõe ao deslizamento.

## Roteiro para resolver problemas de equilíbrio

1. Isole o ponto (o nó, o corpo) e desenhe **todas** as forças que atuam nele: o chamado **diagrama de corpo livre**.
2. Escolha os eixos $x$ e $y$ e decomponha as forças inclinadas.
3. Escreva $\sum F_x = 0$ e $\sum F_y = 0$.
4. Resolva o sistema para as incógnitas.
:::

:::solved_exercise Exercício resolvido 1: corpo pendurado por um fio
Um corpo de $5\ \text{kg}$ está em repouso, pendurado por um fio vertical. Adotando $g = 10\ \text{m/s}^2$, qual é a tração no fio?
---resolution---
O corpo está em equilíbrio, e as únicas forças são o peso (para baixo) e a tração (para cima):

$$T - P = 0 \quad\Rightarrow\quad T = P = m\,g = 5\cdot 10 = 50\ \text{N}$$

**Resposta:** $50\ \text{N}$.
:::

:::text
## Corpo em um plano inclinado

Em um plano inclinado de ângulo $\theta$, é conveniente escolher um eixo **paralelo** ao plano e outro **perpendicular** a ele. O peso é então decomposto em:

$$P_x = P\sin\theta \quad\text{(paralela ao plano)} \qquad\qquad P_y = P\cos\theta \quad\text{(perpendicular ao plano)}$$

A normal equilibra $P_y$, ou seja, $N = P\cos\theta$. Se o corpo é mantido em repouso por um fio paralelo ao plano (sem atrito), a tração equilibra $P_x$:

$$T = P\sin\theta$$
:::

:::solved_exercise Exercício resolvido 2: plano inclinado sem atrito
Um bloco de $10\ \text{kg}$ é mantido em repouso sobre um plano inclinado liso de $30^\circ$, preso por um fio paralelo ao plano. Determine a tração no fio e a normal. Dados: $g = 10\ \text{m/s}^2$, $\sin 30^\circ = 0{,}5$ e $\cos 30^\circ \approx 0{,}87$.
---resolution---
O peso vale $P = 10\cdot 10 = 100\ \text{N}$.

Eixo paralelo ao plano:

$$T = P\sin 30^\circ = 100\cdot 0{,}5 = 50\ \text{N}$$

Eixo perpendicular ao plano:

$$N = P\cos 30^\circ \approx 100\cdot 0{,}87 = 87\ \text{N}$$

**Resposta:** $T = 50\ \text{N}$ e $N \approx 87\ \text{N}$.
:::

:::text
## Fios inclinados e o nó

O caso clássico é o de um corpo pendurado por **dois fios** que formam ângulos com a horizontal. Para cada fio inclinado, a tração se decompõe:

$$T_x = T\cos\theta \qquad\qquad T_y = T\sin\theta$$

As componentes verticais das trações sustentam o peso, e as componentes horizontais se equilibram entre si. Um detalhe importante: quanto **menor** o ângulo do fio com a horizontal, **maior** a tração necessária para sustentar o mesmo peso, porque cada fio contribui com menos para a sustentação vertical.
:::

:::solved_exercise Exercício resolvido 3: lustre pendurado por dois fios
Um lustre de $20\ \text{kg}$ é sustentado por dois fios iguais, cada um formando $30^\circ$ com a horizontal. Determine a tração em cada fio. Dado: $g = 10\ \text{m/s}^2$.
---resolution---
O peso do lustre é $P = 20\cdot 10 = 200\ \text{N}$. Por simetria, as trações são iguais ($T$), e as componentes horizontais se anulam.

Na vertical, as duas componentes verticais sustentam o peso:

$$2\,T\sin 30^\circ = P \quad\Rightarrow\quad 2\,T\cdot 0{,}5 = 200 \quad\Rightarrow\quad T = 200\ \text{N}$$

Cada fio sustenta uma tração igual ao peso total do lustre, embora cada um só sustente metade dele na vertical: o ângulo pequeno "desperdiça" força na horizontal.

**Resposta:** $200\ \text{N}$ em cada fio.
:::

:::solved_exercise Exercício resolvido 4: o nó com três fios
Um corpo de $6\ \text{kg}$ pende de um nó, onde se ligam um fio preso ao teto, que forma $37^\circ$ com a horizontal, e um fio horizontal preso à parede. Calcule a tração em cada fio. Dados: $g = 10\ \text{m/s}^2$, $\sin 37^\circ = 0{,}6$ e $\cos 37^\circ = 0{,}8$.
---resolution---
O peso vale $P = 6\cdot 10 = 60\ \text{N}$. Chamemos de $T_1$ a tração no fio inclinado e de $T_2$ a do fio horizontal. O fio que sustenta o corpo tem tração $P$, que puxa o nó para baixo.

Vertical (apenas $T_1$ tem componente vertical para cima):

$$T_1\sin 37^\circ = P \quad\Rightarrow\quad T_1\cdot 0{,}6 = 60 \quad\Rightarrow\quad T_1 = 100\ \text{N}$$

Horizontal (a componente horizontal de $T_1$ é equilibrada por $T_2$):

$$T_2 = T_1\cos 37^\circ = 100\cdot 0{,}8 = 80\ \text{N}$$

**Resposta:** $T_1 = 100\ \text{N}$ e $T_2 = 80\ \text{N}$.
:::

:::simulator equilibrium-point {"forces":[{"magnitude":15,"angle":37},{"magnitude":12,"angle":180},{"magnitude":9,"angle":270}]}
O equilíbrio de um nó
Três forças atuam sobre um nó. Ajuste as intensidades e os ângulos até que a resultante se anule e o ponto fique em equilíbrio. Compare com o Exercício 4: as componentes verticais e horizontais precisam se equilibrar separadamente.
:::

:::curiosity Por que um varal nunca fica totalmente reto
Se você esticar um fio com uma roupa pendurada no meio, ele sempre forma um pequeno "V". Isso não é falta de força: é física. Para que o fio sustente o peso, a componente vertical da tração precisa valer metade do peso, ou seja, $T\sin\theta = P/2$. Quando o fio fica quase horizontal ($\theta \to 0$), $\sin\theta \to 0$ e a tração necessária cresce sem limite. Por isso nenhum fio, por mais forte que seja, consegue ficar perfeitamente horizontal sustentando um peso.
:::

:::real_world_application Semáforos e luminárias suspensas
Um semáforo pendurado no meio de um cabo entre dois postes é um problema de equilíbrio de ponto material. O engenheiro calcula a tração no cabo a partir do peso do semáforo e do ângulo que o cabo faz com a horizontal, e escolhe um cabo resistente o bastante para suportá-la com folga. Quanto mais esticado o cabo, maior a tração, o que explica por que cabos de sustentação usam uma flecha (curvatura) calculada.
:::
