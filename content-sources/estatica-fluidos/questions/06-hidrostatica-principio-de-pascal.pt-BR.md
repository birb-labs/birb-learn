:::question hid-29 multiple_choice easy hidro-pascal lessons=principio-de-pascal
O princípio de Pascal afirma que, em um líquido em equilíbrio:
---options---
- [ ] a pressão diminui com a altura.
- [x] o acréscimo de pressão em um ponto se transmite integralmente a todos os pontos do líquido.
- [ ] todo corpo mergulhado sofre um empuxo igual ao seu peso.
- [ ] a pressão atmosférica é nula no interior do líquido.
---hints---
- Pense em como funciona um macaco hidráulico: o que se transmite por dentro do líquido?
- Pense no que acontece com uma pressão extra aplicada em um ponto do líquido.
- Uma das outras alternativas descreve o princípio de Arquimedes, e outra, a lei de Stevin.
---resolution---
**Princípio de Pascal:** o acréscimo de pressão exercido em um ponto de um líquido em equilíbrio se transmite integralmente a todos os pontos do líquido e às paredes do recipiente. É a base das prensas e dos freios hidráulicos.

**Resposta:** o acréscimo de pressão em um ponto se transmite integralmente a todos os pontos do líquido.
:::

:::question hid-30 numeric easy hidro-pascal answer=100 lessons=principio-de-pascal
Em uma prensa hidráulica, uma força de $10\ \text{N}$ atua no êmbolo menor, de área $20\ \text{cm}^2$. O êmbolo maior tem área de $200\ \text{cm}^2$. Que força, em newtons, atua no êmbolo maior?
---hints---
- A pressão é a mesma nos dois êmbolos, pelo princípio de Pascal.
- $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$. As áreas podem ficar em $\text{cm}^2$, pois só importa a razão.
- A razão entre as áreas é $200/20$. Multiplique a força por essa razão.
---resolution---
$$F_2 = F_1\cdot\frac{A_2}{A_1} = 10\cdot\frac{200}{20} = 100\ \text{N}$$

**Resposta:** $100\ \text{N}$.
---check---
10 * 200 / 20
:::

:::question hid-31 numeric medium hidro-pascal answer=200 lessons=principio-de-pascal
Um elevador hidráulico sustenta um carro de $1000\ \text{kg}$ sobre um êmbolo de $0{,}50\ \text{m}^2$. O êmbolo menor tem $0{,}010\ \text{m}^2$. Que força, em newtons, deve ser aplicada ao êmbolo menor para sustentar o carro? Use $g = 10\ \text{m/s}^2$.
---hints---
- Primeiro calcule a força no êmbolo maior: o peso do carro.
- $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$. Isole $F_1$.
- $F_2 = 10\,000\ \text{N}$. Multiplique por $A_1/A_2 = 0{,}010/0{,}50$.
---resolution---
O peso do carro é $F_2 = 1000\cdot 10 = 10\,000\ \text{N}$.

$$F_1 = F_2\cdot\frac{A_1}{A_2} = 10\,000\cdot\frac{0{,}010}{0{,}50} = 200\ \text{N}$$

**Resposta:** $200\ \text{N}$.
---check---
1000 * 10 * 0.010 / 0.50
:::

:::question hid-32 numeric medium hidro-pascal answer=125 lessons=principio-de-pascal
Em uma prensa hidráulica, a área do êmbolo maior é $25$ vezes a do êmbolo menor. Para o êmbolo maior subir $5\ \text{cm}$, quanto, em centímetros, deve descer o êmbolo menor?
---hints---
- O líquido é incompressível: o volume que sai de um lado entra no outro.
- $A_1\,d_1 = A_2\,d_2$.
- $d_1 = d_2\cdot A_2/A_1 = 5\cdot 25$.
---resolution---
O volume deslocado é o mesmo nos dois êmbolos: $A_1\,d_1 = A_2\,d_2$.

$$d_1 = d_2\cdot\frac{A_2}{A_1} = 5\cdot 25 = 125\ \text{cm}$$

O ganho de força é pago com deslocamento.

**Resposta:** $125\ \text{cm}$.
---check---
5 * 25
:::

:::question hid-33 numeric medium hidro-pascal answer=400 lessons=principio-de-pascal
No sistema de freios de um carro, o pedal aplica $80\ \text{N}$ a um êmbolo de $2\ \text{cm}^2$. O êmbolo que atua sobre a pastilha tem $10\ \text{cm}^2$. Qual é a força, em newtons, sobre a pastilha?
---hints---
- É uma aplicação direta do princípio de Pascal.
- $F_2 = F_1\cdot A_2/A_1$.
- A razão das áreas é $10/2 = 5$.
---resolution---
$$F_2 = F_1\cdot\frac{A_2}{A_1} = 80\cdot\frac{10}{2} = 400\ \text{N}$$

**Resposta:** $400\ \text{N}$.
---check---
80 * 10 / 2
:::

:::question hid-34 true_false medium hidro-pascal answer=true lessons=principio-de-pascal
Verdadeiro ou falso: em uma prensa hidráulica ideal, o trabalho realizado pela força no êmbolo menor é igual ao trabalho realizado sobre o êmbolo maior.
---hints---
- Compare a força multiplicada pelo deslocamento nos dois êmbolos.
- A força é maior no êmbolo maior, mas o deslocamento é menor.
- Pela conservação do volume, $F_1\,d_1 = F_2\,d_2$.
---resolution---
No êmbolo maior a força é multiplicada pela razão das áreas, e o deslocamento é dividido pela mesma razão. O produto $F\,d$ se mantém: $F_1\,d_1 = F_2\,d_2$. A prensa multiplica a força, mas não o trabalho.

**Resposta:** verdadeiro.
:::
