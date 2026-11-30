---
title: Decaimento Radioativo e Meia-Vida
---

:::text
## Um processo aleatório com uma regularidade surpreendente

Um núcleo radioativo emite sua radiação e se transforma em outro, e dizemos que ele **decaiu**. Não há como prever **quando** um núcleo específico vai decair: é um processo **aleatório**, que não depende da temperatura, da pressão nem de reações químicas em que o átomo esteja envolvido. Mas, em uma amostra com **muitos** núcleos, o comportamento coletivo é muito regular: a cada intervalo de tempo fixo, **a mesma fração** dos núcleos presentes decai.

Esse intervalo é a **meia-vida** (ou período de semidesintegração), $T$:

> A **meia-vida** de um nuclídeo radioativo é o tempo necessário para que **metade** dos núcleos de uma amostra decaia.

Cada nuclídeo tem a sua meia-vida, que pode variar de frações de segundo a bilhões de anos:

| Nuclídeo | Meia-vida aproximada |
|---|---|
| Tecnécio-99m | $6\ \text{horas}$ |
| Iodo-131 | $8\ \text{dias}$ |
| Cobalto-60 | $5{,}3\ \text{anos}$ |
| Césio-137 | $30\ \text{anos}$ |
| Carbono-14 | $5730\ \text{anos}$ |
| Urânio-238 | $4{,}5\ \text{bilhões de anos}$ |
:::

:::text
## A lei do decaimento

Depois de $n$ meias-vidas, o que resta da amostra é:

$$N = \frac{N_0}{2^{\,n}} \qquad\text{ou}\qquad m = \frac{m_0}{2^{\,n}} \qquad\text{com}\qquad n = \frac{t}{T}$$

em que $N_0$ (ou $m_0$) é a quantidade inicial, $t$ o tempo decorrido e $T$ a meia-vida. Pode ser lida como uma sequência:

| Tempo | $0$ | $T$ | $2T$ | $3T$ | $4T$ | $5T$ |
|---|---|---|---|---|---|---|
| Fração que resta | $1$ | $\tfrac{1}{2}$ | $\tfrac{1}{4}$ | $\tfrac{1}{8}$ | $\tfrac{1}{16}$ | $\tfrac{1}{32}$ |
| Fração que já decaiu | $0$ | $50\,\%$ | $75\,\%$ | $87{,}5\,\%$ | $93{,}75\,\%$ | $96{,}9\,\%$ |

O gráfico da quantidade restante em função do tempo é uma **curva exponencial decrescente**: ela cai rápido no início e depois cada vez mais devagar, aproximando-se de zero, **sem nunca chegar** a ele.

## Atividade

A **atividade** de uma amostra é o número de decaimentos por segundo. Sua unidade no SI é o **becquerel** (Bq), que equivale a $1$ decaimento por segundo. A atividade também **cai pela metade a cada meia-vida**, pois é proporcional ao número de núcleos que ainda não decaíram:

$$A = \frac{A_0}{2^{\,n}}$$
:::

:::solved_exercise Exercício resolvido 1: três meias-vidas
Uma amostra de $80\ \text{g}$ de um isótopo radioativo tem meia-vida de $5\ \text{dias}$. Quanto resta depois de $15$ dias?
---resolution---
O número de meias-vidas é $n = \dfrac{t}{T} = \dfrac{15}{5} = 3$.

$$m = \frac{m_0}{2^n} = \frac{80}{2^3} = \frac{80}{8} = 10\ \text{g}$$

Passo a passo: $80 \to 40 \to 20 \to 10$.

**Resposta:** $10\ \text{g}$.
:::

:::solved_exercise Exercício resolvido 2: quanto tempo até restar uma fração
Um isótopo tem meia-vida de $3\ \text{h}$. Em quanto tempo uma amostra se reduz a $\dfrac{1}{32}$ da quantidade inicial?
---resolution---
Precisamos de $\dfrac{1}{2^n} = \dfrac{1}{32}$, logo $2^n = 32$ e $n = 5$ meias-vidas.

$$t = n\cdot T = 5\cdot 3 = 15\ \text{h}$$

**Resposta:** $15\ \text{h}$.
:::

:::solved_exercise Exercício resolvido 3: descobrindo a meia-vida
De uma amostra inicial de $100\ \text{g}$ restam $6{,}25\ \text{g}$ após $20$ dias. Qual é a meia-vida?
---resolution---
A fração que resta é $\dfrac{6{,}25}{100} = \dfrac{1}{16}$, logo $2^n = 16$ e $n = 4$ meias-vidas.

$$T = \frac{t}{n} = \frac{20}{4} = 5\ \text{dias}$$

**Resposta:** $5$ dias.
:::

:::simulator radioactive-decay {"mass":80,"halfLife":5,"time":15}
A curva de decaimento
Mude a massa inicial, a meia-vida e o tempo decorrido. Observe a massa restante cair pela metade a cada meia-vida e a curva se aproximar de zero sem tocá-lo. Com 80 g e meia-vida de 5 dias, depois de 15 dias restam 10 g.
:::

:::solved_exercise Exercício resolvido 4: atividade de uma fonte
A atividade de uma fonte radioativa é $1600\ \text{Bq}$ em certo instante. Sabendo que a meia-vida é de $2\ \text{h}$, qual será a atividade depois de $8\ \text{h}$?
---resolution---
$$n = \frac{8}{2} = 4 \qquad\Rightarrow\qquad A = \frac{1600}{2^4} = \frac{1600}{16} = 100\ \text{Bq}$$

**Resposta:** $100\ \text{Bq}$.
:::

:::real_world_application Por que o lixo radioativo exige séculos de cuidado
O césio-137, resíduo comum de reatores e de alguns procedimentos médicos, tem meia-vida de cerca de $30$ anos. Depois de $300$ anos ($10$ meias-vidas), restam cerca de $0{,}1\,\%$ da atividade original. Para elementos de meia-vida longa, como o plutônio-239 ($24\,000$ anos), o armazenamento precisa durar centenas de milhares de anos. Por isso o descarte seguro de resíduos radioativos é um dos grandes desafios da energia nuclear.
:::

:::curiosity A banana radioativa
A banana contém **potássio-40**, um isótopo radioativo natural, com meia-vida de cerca de $1{,}25$ bilhão de anos. Cada banana emite a radiação de aproximadamente $15$ decaimentos por segundo. Isso não é perigoso: seu corpo também contém potássio-40, e o nível de radiação natural em que vivemos é pequeno. Os físicos chegam a usar a "dose-banana" como unidade informal para comparar doses muito pequenas.
:::
