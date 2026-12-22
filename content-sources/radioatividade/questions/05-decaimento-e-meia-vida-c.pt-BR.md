:::question rdt-14 ordering easy rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida
Ordene os nuclídeos abaixo da **menor** para a **maior** meia-vida.
---options---
- Tecnécio-99m ($6\ \text{horas}$)
- Iodo-131 ($8\ \text{dias}$)
- Césio-137 ($30\ \text{anos}$)
- Carbono-14 ($5730\ \text{anos}$)
---hints---
- Converta mentalmente tudo para a mesma unidade, por exemplo, horas.
- Horas, dias, dezenas de anos e milhares de anos formam uma escala crescente.
- Comece pelo tecnécio, que dura horas, e termine pelo carbono-14.
---resolution---
As meias-vidas, da menor para a maior, são: tecnécio-99m ($6\ \text{h}$), iodo-131 ($8$ dias), césio-137 ($30$ anos) e carbono-14 ($5730$ anos). Meias-vidas curtas servem a diagnósticos médicos; as longas exigem cuidados com rejeitos e permitem datação.
:::

:::question rdt-15 matching medium rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida
Associe o número de meias-vidas decorridas à fração da amostra que ainda **não decaiu**.
---pairs---
- $1$ meia-vida ||| $\dfrac{1}{2}$
- $3$ meias-vidas ||| $\dfrac{1}{8}$
- $5$ meias-vidas ||| $\dfrac{1}{32}$
---hints---
- A fração que resta é $1/2^n$.
- Calcule $2^1$, $2^3$ e $2^5$.
- $2^1 = 2$, $2^3 = 8$ e $2^5 = 32$.
---resolution---
Depois de $n$ meias-vidas resta $\dfrac{1}{2^n}$: para $n = 1$, $\dfrac{1}{2}$; para $n = 3$, $\dfrac{1}{8}$; para $n = 5$, $\dfrac{1}{32}$.
:::

:::question rdt-16 numeric hard rad-decaimento-meia-vida answer=17190 lessons=aplicacoes-da-radioatividade,decaimento-radioativo-e-meia-vida
Um fóssil contém apenas $12{,}5\,\%$ do carbono-14 encontrado em um organismo vivo. Sendo a meia-vida do $^{14}\text{C}$ igual a $5730$ anos, qual é a idade do fóssil, em anos?
---hints---
- A fração $12{,}5\,\%$ equivale a $1/8$.
- $1/8 = 1/2^3$, então passaram-se $3$ meias-vidas.
- Multiplique $3$ por $5730$.
---resolution---
$12{,}5\,\% = \dfrac{1}{8} = \dfrac{1}{2^3}$, logo $n = 3$ meias-vidas.

$$t = n\cdot T = 3\cdot 5730 = 17\,190\ \text{anos}$$

**Resposta:** $17\,190$ anos.
---check---
3 * 5730
:::

:::question rdt-17 numeric medium rad-decaimento-meia-vida answer=22920 lessons=aplicacoes-da-radioatividade,decaimento-radioativo-e-meia-vida
Uma peça de madeira de uma embarcação antiga tem $6{,}25\,\%$ do carbono-14 de uma árvore viva. Com $T = 5730$ anos, qual é a idade da madeira, em anos?
---hints---
- Converta $6{,}25\,\%$ em fração: $1/16$.
- $16 = 2^4$.
- Multiplique $4$ meias-vidas por $5730$.
---resolution---
$6{,}25\,\% = \dfrac{1}{16} = \dfrac{1}{2^4}$, então $n = 4$.

$$t = 4\cdot 5730 = 22\,920\ \text{anos}$$

**Resposta:** $22\,920$ anos.
---check---
4 * 5730
:::

:::question rdt-18 multiple_choice medium rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida,aplicacoes-da-radioatividade
O tecnécio-99m, muito usado em cintilografia, tem meia-vida de $6\ \text{h}$. Que fração da atividade inicial resta $24\ \text{h}$ depois da aplicação?
---options---
- [ ] $\dfrac{1}{4}$
- [ ] $\dfrac{1}{8}$
- [x] $\dfrac{1}{16}$
- [ ] $\dfrac{1}{24}$
---hints---
- Quantas meias-vidas cabem em $24\ \text{h}$?
- $24/6 = 4$.
- A fração que resta é $1/2^4$.
---resolution---
$n = \dfrac{24}{6} = 4$ meias-vidas, então resta $\dfrac{1}{2^4} = \dfrac{1}{16}$ da atividade inicial. É essa decaída rápida que torna o tecnécio-99m seguro para diagnóstico: o paciente fica pouco tempo radioativo.

**Resposta:** $\dfrac{1}{16}$.
:::

:::question rdt-19 numeric hard rad-decaimento-meia-vida answer=9 lessons=aplicacoes-da-radioatividade,decaimento-radioativo-e-meia-vida
Em uma rocha, a razão entre átomos de $^{206}\text{Pb}$ (produto final estável) e de $^{238}\text{U}$ é $3:1$. Supondo que todo o chumbo veio do urânio e que a rocha não tinha chumbo ao se formar, qual é a idade da rocha, em bilhões de anos? Meia-vida do $^{238}\text{U}$: $4{,}5$ bilhões de anos.
---hints---
- Cada átomo de chumbo corresponde a um átomo de urânio que decaiu.
- Se há $3$ de chumbo para $1$ de urânio, a fração de urânio restante é $1/4$.
- $1/4 = 1/2^2$: duas meias-vidas.
---resolution---
Para cada $1$ átomo de urânio restante há $3$ que decaíram, totalizando $4$ átomos originais. A fração de urânio que resta é $\dfrac{1}{4} = \dfrac{1}{2^2}$, então $n = 2$.

$$t = 2\cdot 4{,}5 = 9\ \text{bilhões de anos}$$

**Resposta:** $9$ bilhões de anos.
---check---
2 * 4.5
:::

:::question rdt-20 numeric medium rad-decaimento-meia-vida answer=200 lessons=decaimento-radioativo-e-meia-vida,aplicacoes-da-radioatividade
Uma fonte de iodo-131 ($T = 8$ dias), usada no tratamento da tireoide, tem atividade inicial de $6400\ \text{Bq}$ em uma amostra. Qual é a atividade, em Bq, depois de $40$ dias?
---hints---
- Calcule o número de meias-vidas em $40$ dias.
- $n = 40/8 = 5$.
- $A = 6400/2^5$.
---resolution---
$n = \dfrac{40}{8} = 5$ meias-vidas.

$$A = \frac{6400}{2^5} = \frac{6400}{32} = 200\ \text{Bq}$$

**Resposta:** $200\ \text{Bq}$.
---check---
6400 / 2 ** (40 / 8)
:::

:::question rdt-21 numeric hard rad-decaimento-meia-vida answer=60 lessons=decaimento-radioativo-e-meia-vida
Um gráfico de atividade em função do tempo de uma fonte fornece os pontos:

| Tempo (min) | $0$ | $5$ | $10$ |
|---|---|---|---|
| Atividade (Bq) | $960$ | $480$ | $240$ |

Qual será a atividade, em Bq, em $t = 20\ \text{min}$?
---hints---
- Descubra a meia-vida pelos dados da tabela.
- De $960$ para $480\ \text{Bq}$ passam-se $5\ \text{min}$: $T = 5\ \text{min}$.
- Em $20\ \text{min}$ há $n = 4$ meias-vidas.
---resolution---
A atividade cai pela metade a cada $5\ \text{min}$, logo $T = 5\ \text{min}$. Em $t = 20\ \text{min}$:

$$n = \frac{20}{5} = 4 \qquad A = \frac{960}{2^4} = \frac{960}{16} = 60\ \text{Bq}$$

**Resposta:** $60\ \text{Bq}$.
---check---
960 / 2 ** (20 / 5)
:::

:::question rdt-22 true_false easy rad-decaimento-meia-vida answer=true lessons=decaimento-radioativo-e-meia-vida
Verdadeiro ou falso: a atividade de uma amostra radioativa, medida em becquerel, também cai pela metade a cada meia-vida.
---hints---
- Atividade é o número de decaimentos por segundo.
- Ela é proporcional ao número de núcleos radioativos presentes.
- Se os núcleos caem pela metade, a atividade também cai.
---resolution---
A atividade ($1\ \text{Bq} = 1$ decaimento por segundo) é proporcional ao número de núcleos que ainda não decaíram. Como esse número cai pela metade a cada meia-vida, a atividade acompanha: $A = A_0/2^n$.

**Resposta:** verdadeiro.
:::

:::question rdt-23 multiple_choice medium rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida,aplicacoes-da-radioatividade
Rejeitos radioativos que contêm nuclídeos de meia-vida muito longa exigem armazenamento seguro por tempo extremamente longo porque:
---options---
- [ ] sua atividade cresce com o tempo.
- [x] sua atividade diminui muito lentamente, e eles permanecem perigosos por muitas meias-vidas.
- [ ] a meia-vida diminui quando o rejeito é enterrado.
- [ ] a radiação deles é sempre do tipo gama.
---hints---
- Pense em quanto tempo leva para a atividade cair a valores seguros.
- A atividade cai pela metade a cada meia-vida.
- Quanto maior a meia-vida, mais lenta é a queda.
---resolution---
A atividade cai pela metade a cada meia-vida. Se a meia-vida é de milhares de anos, a atividade cai muito lentamente e o rejeito continua perigoso por dezenas de meias-vidas. A meia-vida não depende do local de armazenamento, e o tipo de radiação não é o fator em questão.

**Resposta:** sua atividade diminui muito lentamente.
:::

:::question rdt-24 numeric hard rad-decaimento-meia-vida answer=35 lessons=decaimento-radioativo-e-meia-vida
Uma amostra de $40\ \text{g}$ de um radioisótopo tem meia-vida de $2\ \text{h}$. Que massa, em gramas, **já decaiu** depois de $6\ \text{h}$?
---hints---
- Calcule antes quanto resta depois de $6\ \text{h}$.
- $n = 3$, então restam $40/8 = 5\ \text{g}$.
- O que decaiu é a diferença entre a massa inicial e a restante.
---resolution---
$n = \dfrac{6}{2} = 3$, então restam $\dfrac{40}{2^3} = 5\ \text{g}$.

$$m_{\text{decaída}} = 40 - 5 = 35\ \text{g}$$

**Resposta:** $35\ \text{g}$.
---check---
40 - 40 / 2 ** (6 / 2)
:::

:::question rdt-25 numeric hard rad-decaimento-meia-vida answer=5 lessons=decaimento-radioativo-e-meia-vida
Em uma amostra de $16\ \text{g}$ de um radioisótopo, $15\ \text{g}$ decaíram em $20\ \text{h}$. Qual é a meia-vida, em horas?
---hints---
- Se $15\ \text{g}$ decaíram, quanto restou?
- Restou $1\ \text{g}$, ou seja, $1/16$ da amostra.
- $16 = 2^4$, então $n = 4$.
---resolution---
Restou $16 - 15 = 1\ \text{g}$, isto é, $\dfrac{1}{16} = \dfrac{1}{2^4}$ da massa inicial, então $n = 4$.

$$T = \frac{t}{n} = \frac{20}{4} = 5\ \text{h}$$

**Resposta:** $5\ \text{h}$.
---check---
20 / 4
:::

:::question rdt-26 short_text easy rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida
Qual é o nome da unidade do Sistema Internacional que mede a atividade de uma amostra radioativa (um decaimento por segundo)?
---hints---
- A unidade homenageia um físico francês que descobriu a radioatividade em 1896.
- O símbolo da unidade é Bq.
- O nome do cientista é Henri Becquerel.
---answers---
- becquerel
- Becquerel
- becquerel
- Becquerel
---resolution---
A atividade é medida em **becquerel** (Bq), em que $1\ \text{Bq} = 1$ decaimento por segundo. A unidade antiga é o curie ($1\ \text{Ci} = 3{,}7\cdot 10^{10}\ \text{Bq}$).

**Resposta:** becquerel.
:::
