:::question rdt-01 numeric easy rad-decaimento-meia-vida answer=30 lessons=decaimento-radioativo-e-meia-vida
Uma amostra de $240\ \text{g}$ de um radioisótopo tem meia-vida de $4$ dias. Que massa, em gramas, resta depois de $12$ dias?
---hints---
- Divida o tempo decorrido pela meia-vida para obter o número de meias-vidas.
- Em cada meia-vida a massa cai pela metade: $m = m_0/2^n$.
- $n = 3$, então divida $240$ por $2^3 = 8$.
---resolution---
$n = \dfrac{12}{4} = 3$ meias-vidas.

$$m = \frac{240}{2^3} = \frac{240}{8} = 30\ \text{g}$$

Conferindo passo a passo: $240 \to 120 \to 60 \to 30$.

**Resposta:** $30\ \text{g}$.
---check---
240 / 2 ** (12 / 4)
:::

:::question rdt-02 multiple_choice easy rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida
Que fração de uma amostra radioativa ainda **não decaiu** depois de quatro meias-vidas?
---options---
- [ ] $\dfrac{1}{4}$
- [ ] $\dfrac{1}{8}$
- [x] $\dfrac{1}{16}$
- [ ] $\dfrac{1}{32}$
---hints---
- A cada meia-vida, a fração restante é dividida por $2$.
- Calcule $2^4$.
- $2^4 = 16$, então a fração que resta é $1/2^4$.
---resolution---
Depois de $n$ meias-vidas, resta a fração $\dfrac{1}{2^n}$. Para $n = 4$:

$$\frac{1}{2^4} = \frac{1}{16}$$

Sequência: $1 \to \tfrac{1}{2} \to \tfrac{1}{4} \to \tfrac{1}{8} \to \tfrac{1}{16}$.

**Resposta:** $\dfrac{1}{16}$.
:::

:::question rdt-03 numeric easy rad-decaimento-meia-vida answer=60 lessons=decaimento-radioativo-e-meia-vida
A atividade de uma fonte radioativa é $480\ \text{Bq}$ e sua meia-vida é de $3\ \text{h}$. Qual será a atividade, em Bq, depois de $9\ \text{h}$?
---hints---
- A atividade também cai pela metade a cada meia-vida.
- Quantas meias-vidas cabem em $9\ \text{h}$?
- $n = 3$, então $A = 480/2^3$.
---resolution---
$n = \dfrac{9}{3} = 3$ meias-vidas.

$$A = \frac{A_0}{2^n} = \frac{480}{8} = 60\ \text{Bq}$$

**Resposta:** $60\ \text{Bq}$.
---check---
480 / 2 ** (9 / 3)
:::

:::question rdt-04 numeric medium rad-decaimento-meia-vida answer=93.75 lessons=decaimento-radioativo-e-meia-vida
Que porcentagem de uma amostra radioativa **já decaiu** depois de quatro meias-vidas?
---hints---
- Primeiro calcule a porcentagem que resta: $100/2^4$.
- O que decaiu é o complemento do que restou.
- Restam $6{,}25\,\%$.
---resolution---
Restam $\dfrac{100}{2^4} = \dfrac{100}{16} = 6{,}25\,\%$ da amostra.

Já decaiu o complemento:

$$100 - 6{,}25 = 93{,}75\,\%$$

**Resposta:** $93{,}75\,\%$.
---check---
100 - 100 / 2 ** 4
:::

:::question rdt-05 numeric medium rad-decaimento-meia-vida answer=30 lessons=decaimento-radioativo-e-meia-vida
De uma amostra de $160\ \text{g}$ de um isótopo de meia-vida $6$ anos restam apenas $5\ \text{g}$. Quantos anos se passaram?
---hints---
- Calcule a razão $m_0/m$ e escreva-a como uma potência de $2$.
- $160/5 = 32 = 2^n$.
- $n = 5$ meias-vidas; multiplique por $6$ anos.
---resolution---
$\dfrac{m_0}{m} = \dfrac{160}{5} = 32 = 2^5$, logo $n = 5$ meias-vidas.

$$t = n\cdot T = 5\cdot 6 = 30\ \text{anos}$$

**Resposta:** $30$ anos.
---check---
5 * 6
:::

:::question rdt-06 numeric medium rad-decaimento-meia-vida answer=3 lessons=decaimento-radioativo-e-meia-vida
Uma amostra de $100\ \text{mg}$ de um radioisótopo é reduzida a $12{,}5\ \text{mg}$ em $9\ \text{h}$. Qual é a meia-vida, em horas?
---hints---
- Calcule a fração que resta: $12{,}5/100$.
- $12{,}5/100 = 1/8 = 1/2^3$.
- Com $n = 3$, a meia-vida é $t/n$.
---resolution---
$\dfrac{12{,}5}{100} = \dfrac{1}{8} = \dfrac{1}{2^3}$, então $n = 3$.

$$T = \frac{t}{n} = \frac{9}{3} = 3\ \text{h}$$

**Resposta:** $3\ \text{h}$.
---check---
9 / 3
:::

:::question rdt-07 multiple_choice medium rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida
Um contador registrou a atividade de uma fonte radioativa ao longo do tempo:

| Tempo (min) | $0$ | $10$ | $20$ | $30$ |
|---|---|---|---|---|
| Atividade (Bq) | $800$ | $400$ | $200$ | $100$ |

A meia-vida dessa fonte é:
---options---
- [ ] $5\ \text{min}$
- [x] $10\ \text{min}$
- [ ] $20\ \text{min}$
- [ ] $30\ \text{min}$
---hints---
- Procure quanto tempo leva para a atividade cair pela metade a partir do início.
- De $800$ para $400\ \text{Bq}$ passaram-se quantos minutos?
- O intervalo é constante: cada $10\ \text{min}$ a atividade cai pela metade.
---resolution---
A atividade cai de $800$ para $400\ \text{Bq}$ em $10\ \text{min}$. O mesmo ocorre de $400$ para $200$ e de $200$ para $100$, sempre em $10\ \text{min}$. O gráfico correspondente é uma exponencial decrescente, e o intervalo constante para cair à metade é a meia-vida.

**Resposta:** $10\ \text{min}$.
:::

:::question rdt-08 true_false medium rad-decaimento-meia-vida answer=false lessons=decaimento-radioativo-e-meia-vida
Verdadeiro ou falso: depois de duas meias-vidas, toda a amostra radioativa já decaiu.
---hints---
- Calcule a fração que resta depois de duas meias-vidas.
- Em cada meia-vida, decai a metade do que **ainda existe**, e não a metade da amostra original.
- Depois de duas meias-vidas resta $1/4$.
---resolution---
Na primeira meia-vida decai metade da amostra e resta $\dfrac{1}{2}$. Na segunda, decai metade do que restava, e sobra $\dfrac{1}{4}$. Logo, depois de duas meias-vidas ainda resta $25\,\%$ da amostra, e a quantidade nunca chega exatamente a zero.

**Resposta:** falso.
:::

:::question rdt-09 numeric hard rad-decaimento-meia-vida answer=3 lessons=decaimento-radioativo-e-meia-vida
De $128\ \text{g}$ de um isótopo radioativo restam $2\ \text{g}$ depois de $18$ dias. Qual é a meia-vida, em dias?
---hints---
- Calcule $m_0/m$ e escreva como potência de $2$.
- $128/2 = 64$.
- $64 = 2^6$, então $n = 6$; divida $18$ por $6$.
---resolution---
$\dfrac{m_0}{m} = \dfrac{128}{2} = 64 = 2^6$, logo $n = 6$ meias-vidas.

$$T = \frac{t}{n} = \frac{18}{6} = 3\ \text{dias}$$

**Resposta:** $3$ dias.
---check---
18 / 6
:::

:::question rdt-10 numeric hard rad-decaimento-meia-vida answer=0.25 lessons=decaimento-radioativo-e-meia-vida
Duas amostras, A e B, têm massas iniciais iguais. A meia-vida de A é $2$ dias e a de B é $4$ dias. Depois de $8$ dias, qual é a razão $m_A/m_B$ entre as massas restantes?
---hints---
- Calcule separadamente o número de meias-vidas de cada amostra em $8$ dias.
- A: $n_A = 8/2 = 4$. B: $n_B = 8/4 = 2$.
- $m_A = m_0/2^4$ e $m_B = m_0/2^2$; divida uma pela outra.
---resolution---
Para A: $n_A = \dfrac{8}{2} = 4$, logo $m_A = \dfrac{m_0}{16}$.

Para B: $n_B = \dfrac{8}{4} = 2$, logo $m_B = \dfrac{m_0}{4}$.

$$\frac{m_A}{m_B} = \frac{m_0/16}{m_0/4} = \frac{4}{16} = \frac{1}{4} = 0{,}25$$

**Resposta:** $0{,}25$.
---check---
(1 / 2 ** (8 / 2)) / (1 / 2 ** (8 / 4))
:::

:::question rdt-11 numeric hard rad-decaimento-meia-vida answer=150 lessons=decaimento-radioativo-e-meia-vida,aplicacoes-da-radioatividade
O césio-137, que causou o acidente de Goiânia em 1987, tem meia-vida de $30$ anos. Em quantos anos a quantidade de uma amostra cai a $3{,}125\,\%$ da inicial?
---hints---
- Converta a porcentagem em fração: $3{,}125\,\% = 3{,}125/100$.
- $3{,}125/100 = 1/32$.
- $32 = 2^5$; multiplique $5$ pela meia-vida.
---resolution---
$\dfrac{3{,}125}{100} = \dfrac{1}{32} = \dfrac{1}{2^5}$, então $n = 5$ meias-vidas.

$$t = n\cdot T = 5\cdot 30 = 150\ \text{anos}$$

Isso mostra por que áreas contaminadas por césio-137 exigem décadas de controle.

**Resposta:** $150$ anos.
---check---
5 * 30
:::

:::question rdt-12 numeric medium rad-decaimento-meia-vida answer=24 lessons=decaimento-radioativo-e-meia-vida
Um radioisótopo tem meia-vida de $8$ dias. Em quantos dias $87{,}5\,\%$ de uma amostra terá decaído?
---hints---
- Se $87{,}5\,\%$ decaiu, que porcentagem resta?
- Restam $12{,}5\,\% = 1/8$.
- $1/8 = 1/2^3$, logo $n = 3$.
---resolution---
Se $87{,}5\,\%$ decaiu, restam $100 - 87{,}5 = 12{,}5\,\% = \dfrac{1}{8} = \dfrac{1}{2^3}$, então $n = 3$.

$$t = 3\cdot 8 = 24\ \text{dias}$$

**Resposta:** $24$ dias.
---check---
3 * 8
:::

:::question rdt-13 multiple_response medium rad-decaimento-meia-vida lessons=decaimento-radioativo-e-meia-vida
Sobre a meia-vida de um radioisótopo, marque todas as afirmações **corretas**.
---options---
- [x] É uma característica de cada nuclídeo.
- [ ] Diminui quando a amostra é aquecida.
- [x] Depois de uma meia-vida, a atividade da amostra cai pela metade.
- [ ] Depois de duas meias-vidas, não resta nenhum núcleo radioativo.
---hints---
- O decaimento é um fenômeno nuclear, e não químico nem térmico.
- A atividade é proporcional ao número de núcleos que ainda não decaíram.
- Duas meias-vidas deixam $1/4$ da amostra, e não zero.
---resolution---
A meia-vida depende apenas do nuclídeo e não muda com temperatura, pressão ou combinação química. Como a atividade é proporcional ao número de núcleos radioativos presentes, ela também cai pela metade a cada meia-vida. Depois de duas meias-vidas resta $25\,\%$ da amostra, e não nada.

**Resposta:** a primeira e a terceira afirmações.
:::
