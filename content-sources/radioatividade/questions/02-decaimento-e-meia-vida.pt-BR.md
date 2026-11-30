:::question rad-19 multiple_choice easy rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida
A **meia-vida** de um nuclídeo radioativo é:
---options---
- [ ] o tempo necessário para que todos os núcleos de uma amostra decaiam.
- [x] o tempo necessário para que metade dos núcleos de uma amostra decaia.
- [ ] a metade do tempo de vida de um átomo individual.
- [ ] o tempo que a amostra leva para esfriar.
---hints---
- O nome diz tudo: é o tempo em que algo cai pela metade.
- Ela se refere ao conjunto de núcleos da amostra, não a um núcleo individual, cujo decaimento é imprevisível.
- Depois de uma meia-vida, resta metade; depois de duas, resta um quarto; e assim por diante.
---resolution---
Meia-vida é o intervalo de tempo em que **metade** dos núcleos radioativos de uma amostra decai. Não é possível prever quando um núcleo individual decairá, mas o comportamento coletivo é regular.

**Resposta:** o tempo necessário para que metade dos núcleos decaia.
:::

:::question rad-20 numeric easy rad-decaimento-meia-vida answer=20 lessons=decaimento-radioativo-e-meia-vida
Uma amostra de $80\ \text{g}$ de um isótopo radioativo tem meia-vida de $5$ dias. Que massa, em gramas, resta depois de $10$ dias?
---hints---
- Primeiro, descubra quantas meias-vidas se passaram em $10$ dias.
- Depois de $n$ meias-vidas, a massa restante é $m_0/2^n$.
- $n = 2$. Divida $80$ por $2^2$.
---resolution---
$n = \dfrac{10}{5} = 2$.

$$m = \frac{80}{2^2} = \frac{80}{4} = 20\ \text{g}$$

**Resposta:** $20\ \text{g}$.
---check---
80 / 2 ** (10 / 5)
:::

:::question rad-21 numeric easy rad-decaimento-meia-vida answer=8 lessons=decaimento-radioativo-e-meia-vida
Uma amostra de $64\ \text{g}$ tem meia-vida de $2\ \text{h}$. Que massa, em gramas, resta depois de $6\ \text{h}$?
---hints---
- Conte as meias-vidas: $6\ \text{h}$ divididas pela meia-vida de $2\ \text{h}$.
- Em cada meia-vida, a massa cai pela metade.
- $64 \to 32 \to 16 \to 8$.
---resolution---
$n = \dfrac{6}{2} = 3$ meias-vidas.

$$m = \frac{64}{2^3} = \frac{64}{8} = 8\ \text{g}$$

**Resposta:** $8\ \text{g}$.
---check---
64 / 2 ** (6 / 2)
:::

:::question rad-22 numeric medium rad-decaimento-meia-vida answer=12 lessons=decaimento-radioativo-e-meia-vida
Um isótopo tem meia-vida de $3$ anos. Em quanto tempo, em anos, uma amostra se reduz a $1/16$ da quantidade inicial?
---hints---
- Descubra quantas meias-vidas são necessárias para a quantidade cair a $1/16$.
- $2^n = 16$.
- $n = 4$. Multiplique pelo valor da meia-vida.
---resolution---
$\dfrac{1}{2^n} = \dfrac{1}{16} \Rightarrow n = 4$ meias-vidas.

$$t = n\cdot T = 4\cdot 3 = 12\ \text{anos}$$

**Resposta:** $12$ anos.
---check---
4 * 3
:::

:::question rad-23 numeric medium rad-decaimento-meia-vida answer=5 lessons=decaimento-radioativo-e-meia-vida
De uma amostra de $200\ \text{g}$ restam $12{,}5\ \text{g}$ depois de $20$ dias. Qual é a meia-vida, em dias?
---hints---
- Calcule a fração que resta: $12{,}5/200$.
- Escreva essa fração como $1/2^n$ para achar $n$.
- A fração é $1/16$, logo $n = 4$. A meia-vida é $t/n$.
---resolution---
$\dfrac{12{,}5}{200} = \dfrac{1}{16} = \dfrac{1}{2^4}$, então $n = 4$ meias-vidas.

$$T = \frac{t}{n} = \frac{20}{4} = 5\ \text{dias}$$

**Resposta:** $5$ dias.
---check---
20 / 4
:::

:::question rad-24 numeric medium rad-decaimento-meia-vida answer=87.5 lessons=decaimento-radioativo-e-meia-vida
Que porcentagem de uma amostra radioativa já decaiu depois de três meias-vidas?
---hints---
- Primeiro calcule a fração que ainda resta depois de três meias-vidas.
- A fração restante é $1/2^3$.
- A porcentagem que decaiu é $100\,\%$ menos a que resta.
---resolution---
Resta $\dfrac{1}{2^3} = \dfrac{1}{8} = 12{,}5\,\%$. Portanto, decaiu:

$$100\,\% - 12{,}5\,\% = 87{,}5\,\%$$

**Resposta:** $87{,}5\,\%$.
---check---
100 - 100 / 2 ** 3
:::

:::question rad-25 numeric medium rad-decaimento-meia-vida answer=100 lessons=decaimento-radioativo-e-meia-vida
A atividade de uma fonte é $1600\ \text{Bq}$ e a meia-vida do material é $2\ \text{h}$. Qual será a atividade, em becquerels, depois de $8\ \text{h}$?
---hints---
- A atividade também cai pela metade a cada meia-vida.
- $n = t/T$ e $A = A_0/2^n$.
- $n = 4$. Divida $1600$ por $2^4$.
---resolution---
$$n = \frac{8}{2} = 4 \quad\Rightarrow\quad A = \frac{1600}{2^4} = \frac{1600}{16} = 100\ \text{Bq}$$

**Resposta:** $100\ \text{Bq}$.
---check---
1600 / 2 ** (8 / 2)
:::

:::question rad-26 true_false medium rad-decaimento-meia-vida answer=false lessons=decaimento-radioativo-e-meia-vida
Verdadeiro ou falso: aquecer uma amostra radioativa reduz a sua meia-vida.
---hints---
- O decaimento radioativo é um processo que ocorre no núcleo do átomo.
- Temperatura, pressão e reações químicas mudam o que acontece com os elétrons, mas não com o núcleo.
- A meia-vida é uma característica de cada nuclídeo.
---resolution---
O decaimento radioativo é um processo **nuclear**, aleatório e independente de temperatura, pressão e reações químicas. A meia-vida é uma propriedade de cada nuclídeo, e aquecer a amostra **não** a altera.

**Resposta:** falso.
:::

:::question rad-27 numeric medium rad-decaimento-meia-vida answer=100 lessons=decaimento-radioativo-e-meia-vida
Depois de duas meias-vidas, restam $25\ \text{g}$ de um isótopo radioativo. Qual era a massa inicial, em gramas?
---hints---
- Em duas meias-vidas, a massa cai a um quarto da inicial.
- $m = m_0/2^2$. Isole $m_0$.
- $m_0 = 25\cdot 4$.
---resolution---
$$m = \frac{m_0}{2^2} \quad\Rightarrow\quad m_0 = 25\cdot 4 = 100\ \text{g}$$

**Resposta:** $100\ \text{g}$.
---check---
25 * 2 ** 2
:::

:::question rad-28 numeric hard rad-decaimento-meia-vida answer=25 lessons=decaimento-radioativo-e-meia-vida
Uma amostra de $200\ \text{g}$ de um isótopo com meia-vida de $10$ anos é guardada por $30$ anos. Que massa, em gramas, resta ao final?
---hints---
- Calcule quantas meias-vidas correspondem a $30$ anos.
- $n = t/T = 3$. A massa restante é $m_0/2^n$.
- Divida $200$ por $2^3 = 8$.
---resolution---
$$n = \frac{30}{10} = 3 \quad\Rightarrow\quad m = \frac{200}{2^3} = \frac{200}{8} = 25\ \text{g}$$

**Resposta:** $25\ \text{g}$.
---check---
200 / 2 ** (30 / 10)
:::

:::question rad-29 numeric hard rad-decaimento-meia-vida answer=20 lessons=decaimento-radioativo-e-meia-vida
A atividade de uma amostra cai de $800\ \text{Bq}$ para $25\ \text{Bq}$. Sendo a meia-vida de $4\ \text{h}$, quanto tempo, em horas, durou esse decaimento?
---hints---
- Calcule a razão entre a atividade inicial e a final.
- Se essa razão é $2^n$, então passaram-se $n$ meias-vidas.
- $800/25 = 32 = 2^5$. Multiplique $n$ pela meia-vida.
---resolution---
$$\frac{800}{25} = 32 = 2^5 \quad\Rightarrow\quad n = 5$$

$$t = n\cdot T = 5\cdot 4 = 20\ \text{h}$$

**Resposta:** $20\ \text{h}$.
---check---
Math.log2(800 / 25) * 4
:::

:::question rad-30 multiple_choice medium rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida
O gráfico da massa de uma amostra radioativa em função do tempo é:
---options---
- [ ] uma reta decrescente que chega a zero na meia-vida.
- [x] uma curva exponencial decrescente que se aproxima de zero sem nunca chegar a ele.
- [ ] uma reta horizontal.
- [ ] uma curva que cresce com o tempo.
---hints---
- A cada meia-vida, a massa cai pela metade, e não por uma quantidade fixa.
- A queda é rápida no início e cada vez mais lenta.
- Dividir por dois, repetidamente, nunca chega a zero.
---resolution---
A cada meia-vida, a massa é dividida por $2$, o que gera uma **curva exponencial decrescente**: cai rápido no início e depois cada vez mais devagar, aproximando-se de zero sem nunca alcançá-lo.

**Resposta:** uma curva exponencial decrescente que se aproxima de zero sem nunca chegar a ele.
:::

:::question rad-31 numeric hard rad-decaimento-meia-vida answer=0.125 lessons=decaimento-radioativo-e-meia-vida
O césio-137 tem meia-vida de $30$ anos. Que fração (entre $0$ e $1$) de uma amostra ainda não terá decaído depois de $90$ anos?
---hints---
- Calcule o número de meias-vidas em $90$ anos.
- A fração restante é $1/2^n$.
- $n = 3$, logo a fração é $1/8$. Escreva-a como número decimal.
---resolution---
$$n = \frac{90}{30} = 3 \quad\Rightarrow\quad \text{fração} = \frac{1}{2^3} = \frac{1}{8} = 0{,}125$$

**Resposta:** $0{,}125$.
---check---
1 / 2 ** (90 / 30)
:::

:::question rad-32 ordering medium rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida
Ordene as frações de uma amostra que ainda **não decaíram**, da situação inicial até depois de três meias-vidas.
---options---
- $1$ (tempo zero)
- $\dfrac{1}{2}$ (uma meia-vida)
- $\dfrac{1}{4}$ (duas meias-vidas)
- $\dfrac{1}{8}$ (três meias-vidas)
---hints---
- Em cada meia-vida, a quantidade restante é dividida por dois.
- Comece com a amostra inteira e divida por dois três vezes.
- A sequência é decrescente: cada termo é metade do anterior.
---resolution---
Em $t = 0$, resta tudo ($1$). Depois de cada meia-vida, a quantidade cai pela metade: $\dfrac{1}{2}$, depois $\dfrac{1}{4}$, depois $\dfrac{1}{8}$.
:::
