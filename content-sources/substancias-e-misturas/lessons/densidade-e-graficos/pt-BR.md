---
title: Densidade e gráficos
---

:::text
## Definição de densidade

A **densidade** (ou massa específica) relaciona a massa de uma amostra ao volume que ela ocupa:

$$d = \frac{m}{V}$$

Unidades usuais: $\text{g/cm}^3$ (ou $\text{g/mL}$) e $\text{kg/m}^3$. A conversão é $1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$. A água líquida tem densidade $1{,}0\ \text{g/cm}^3$ (a cerca de $4\ {}^\circ\text{C}$ ela é máxima).

Como $m$ e $V$ são propriedades gerais mas a razão $m/V$ é **específica**, a densidade identifica a substância: uma barra de $5\ \text{cm}^3$ e outra de $500\ \text{cm}^3$ do mesmo metal têm a mesma densidade. A densidade depende da temperatura e, para gases, da pressão.

| Material | $d$ ($\text{g/cm}^3$) |
|---|---|
| Ar (a $25\ {}^\circ\text{C}$) | $0{,}0012$ |
| Etanol | $0{,}79$ |
| Gelo | $0{,}92$ |
| Água | $1{,}0$ |
| Alumínio | $2{,}7$ |
| Ferro | $7{,}9$ |
| Chumbo | $11{,}3$ |
| Ouro | $19{,}3$ |
:::

:::text
## O gráfico massa x volume

Para amostras de uma **mesma substância**, $m = d\cdot V$: o gráfico de massa em função do volume é uma **reta que passa pela origem**, e o **coeficiente angular** (inclinação) é a **densidade**:

$$d = \frac{\Delta m}{\Delta V}$$

Em um gráfico com várias retas (várias substâncias), a de **maior inclinação** é a de **maior densidade**. Se os pontos de amostras diferentes caem sobre a mesma reta, são do mesmo material. Uma amostra cujo ponto cai fora da reta de uma substância não é dessa substância pura.

Para uma **mistura homogênea**, a densidade fica entre as densidades dos componentes e depende da composição. Para uma liga ou solução de composição conhecida, $d = \dfrac{m_{total}}{V_{total}}$ (supondo volumes aditivos, o que vale para soluções diluídas e líquidos semelhantes).
:::

:::text
## Flutuação e afundamento

Um objeto maciço **flutua** em um líquido quando sua densidade é **menor** que a do líquido, e **afunda** quando é maior:

| Comparação | Resultado |
|---|---|
| $d_{objeto} < d_{líquido}$ | flutua |
| $d_{objeto} = d_{líquido}$ | fica em equilíbrio, totalmente imerso, em qualquer profundidade |
| $d_{objeto} > d_{líquido}$ | afunda |

Isso explica por que o gelo ($0{,}92$) flutua na água ($1{,}0$), o óleo flutua na água e o ferro afunda na água, mas flutua no mercúrio ($13{,}6\ \text{g/cm}^3$). Um navio de aço flutua porque o casco é oco: a densidade **média** do conjunto é menor que a da água.

Em um recipiente com líquidos imiscíveis, eles se dispõem em camadas, com o **mais denso embaixo**.
:::

:::solved_exercise Exercício resolvido 1: identificando um metal
Uma peça metálica tem massa de $54\ \text{g}$ e, ao ser mergulhada em uma proveta com água, o nível sobe de $30\ \text{mL}$ para $50\ \text{mL}$. De qual metal da tabela ela pode ser feita?
---resolution---
O volume da peça é o volume de água deslocado:

$$V = 50 - 30 = 20\ \text{mL} = 20\ \text{cm}^3$$

$$d = \frac{m}{V} = \frac{54}{20} = 2{,}7\ \text{g/cm}^3$$

Esse valor corresponde ao **alumínio**.

**Resposta:** alumínio ($2{,}7\ \text{g/cm}^3$).
:::

:::solved_exercise Exercício resolvido 2: gráfico massa x volume
Duas amostras, A e B, têm os seguintes dados: A: $10\ \text{cm}^3$ e $20\ \text{g}$; $30\ \text{cm}^3$ e $60\ \text{g}$. B: $10\ \text{cm}^3$ e $80\ \text{g}$; $30\ \text{cm}^3$ e $240\ \text{g}$. Calcule a densidade de cada uma e diga qual afunda na outra se fossem líquidos imiscíveis.
---resolution---
Para A, a inclinação é

$$d_A = \frac{60 - 20}{30 - 10} = \frac{40}{20} = 2\ \text{g/cm}^3$$

(o ponto $10\ \text{cm}^3$, $20\ \text{g}$ também dá $20/10 = 2$, e a reta passa pela origem).

Para B:

$$d_B = \frac{240 - 80}{30 - 10} = \frac{160}{20} = 8\ \text{g/cm}^3$$

B é mais denso, então B ficaria **embaixo** (afundaria em A).

**Resposta:** $d_A = 2\ \text{g/cm}^3$, $d_B = 8\ \text{g/cm}^3$; B afunda.
:::

:::solved_exercise Exercício resolvido 3: sistema com três camadas
Em uma proveta são colocados mercúrio ($13{,}6\ \text{g/cm}^3$), água ($1{,}0\ \text{g/cm}^3$) e óleo ($0{,}9\ \text{g/cm}^3$), todos imiscíveis. Um pedaço de gelo ($0{,}92\ \text{g/cm}^3$) é adicionado. Descreva a disposição.
---resolution---
Em ordem decrescente de densidade, de baixo para cima: mercúrio, água, óleo.

O gelo ($0{,}92$) é menos denso que a água ($1{,}0$), então não afunda nela. Também é mais denso que o óleo ($0{,}9$), então não flutua sobre o óleo. O gelo fica **na interface entre a água e o óleo**.

**Resposta:** mercúrio, água, gelo na interface, óleo por cima.
:::
