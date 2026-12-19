:::question pas-72 numeric easy hidro-pascal answer=1000 lessons=principio-de-pascal
Em uma prensa hidráulica ideal, uma força de $50\ \text{N}$ atua no êmbolo menor, de área $10\ \text{cm}^2$. Qual é a força, em newtons, no êmbolo maior, de área $200\ \text{cm}^2$?
---hints---
- Em uma prensa ideal, a pressão é a mesma nos dois êmbolos.
- $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$. As duas áreas estão na mesma unidade, então não precisam ser convertidas.
- $F_2 = 50\cdot\dfrac{200}{10}$.
---resolution---
$$F_2 = F_1\,\frac{A_2}{A_1} = 50\cdot\frac{200}{10} = 1000\ \text{N}$$

**Resposta:** $1000\ \text{N}$.
---check---
50 * 200 / 10
:::

:::question pas-73 numeric easy hidro-pascal answer=1000 lessons=principio-de-pascal
A área do êmbolo maior de uma prensa hidráulica é $25$ vezes a do menor. Se a força aplicada no menor é $40\ \text{N}$, qual é a força no maior, em newtons?
---hints---
- A razão entre as forças é igual à razão entre as áreas.
- $F_2 = F_1\cdot\dfrac{A_2}{A_1}$.
- A razão entre as áreas é $25$.
---resolution---
$$F_2 = 40\cdot 25 = 1000\ \text{N}$$

**Resposta:** $1000\ \text{N}$.
---check---
40 * 25
:::

:::question pas-74 numeric medium hidro-pascal answer=750 lessons=principio-de-pascal
Os êmbolos circulares de uma prensa hidráulica têm diâmetros de $2\ \text{cm}$ e $10\ \text{cm}$. Uma força de $30\ \text{N}$ é aplicada no êmbolo menor. Qual é a força, em newtons, no êmbolo maior?
---hints---
- A área de um círculo é proporcional ao quadrado do diâmetro.
- A razão entre as áreas é $\left(\dfrac{10}{2}\right)^2$.
- $F_2 = 30\cdot 25$.
---resolution---
$$\frac{A_2}{A_1} = \left(\frac{d_2}{d_1}\right)^2 = \left(\frac{10}{2}\right)^2 = 25 \quad\Rightarrow\quad F_2 = 30\cdot 25 = 750\ \text{N}$$

**Resposta:** $750\ \text{N}$.
---check---
30 * (10 / 2) ** 2
:::

:::question pas-75 numeric medium hidro-pascal answer=600 lessons=principio-de-pascal
Um elevador hidráulico ergue um carro de peso $12\,000\ \text{N}$ apoiado em um êmbolo de área $0{,}60\ \text{m}^2$. O êmbolo menor tem área $0{,}030\ \text{m}^2$. Qual é a força mínima, em newtons, que deve ser aplicada no êmbolo menor?
---hints---
- Para erguer a carga em equilíbrio, a força no êmbolo maior deve igualar o peso.
- $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$, com $F_2 = 12\,000\ \text{N}$.
- $F_1 = 12\,000\cdot\dfrac{0{,}030}{0{,}60}$.
---resolution---
$$F_1 = F_2\,\frac{A_1}{A_2} = 12\,000\cdot\frac{0{,}030}{0{,}60} = 600\ \text{N}$$

**Resposta:** $600\ \text{N}$.
---check---
12000 * 0.030 / 0.60
:::

:::question pas-76 numeric medium hidro-pascal answer=1 lessons=principio-de-pascal
O êmbolo menor de uma prensa hidráulica, de área $4\ \text{cm}^2$, desce $20\ \text{cm}$. O êmbolo maior tem área $80\ \text{cm}^2$. Quanto sobe o êmbolo maior, em centímetros?
---hints---
- O líquido é incompressível: o volume que sai de um lado entra do outro.
- $A_1\,d_1 = A_2\,d_2$.
- $d_2 = 20\cdot\dfrac{4}{80}$.
---resolution---
$$A_1 d_1 = A_2 d_2 \quad\Rightarrow\quad d_2 = \frac{4\cdot 20}{80} = 1\ \text{cm}$$

**Resposta:** $1\ \text{cm}$.
---check---
4 * 20 / 80
:::

:::question pas-77 numeric medium hidro-pascal answer=50 lessons=principio-de-pascal,trabalho
Em uma prensa hidráulica ideal, uma força de $100\ \text{N}$ desloca o êmbolo menor por $0{,}50\ \text{m}$. Qual é o trabalho, em joules, realizado sobre a carga pelo êmbolo maior?
---hints---
- Em uma prensa ideal não há perdas de energia.
- O trabalho realizado sobre o êmbolo menor é igual ao realizado pelo maior.
- $W = F_1\,d_1$.
---resolution---
$$W_2 = W_1 = F_1\,d_1 = 100\cdot 0{,}50 = 50\ \text{J}$$

**Resposta:** $50\ \text{J}$.
---check---
100 * 0.50
:::

:::question pas-78 numeric medium hidro-pascal answer=800 lessons=principio-de-pascal,rendimento
Uma prensa hidráulica tem êmbolo maior com área $10$ vezes a do menor e rendimento de $80\%$. Se a força no êmbolo menor é $100\ \text{N}$, qual é a força efetivamente exercida no êmbolo maior, em newtons?
---hints---
- Primeiro calcule a força que haveria em uma prensa ideal.
- A prensa ideal daria $F_2 = 100\cdot 10$.
- Com perdas, apenas $80\%$ desse valor chega ao êmbolo maior.
---resolution---
Caso ideal: $F_2 = 100\cdot 10 = 1000\ \text{N}$. Com rendimento de $80\%$:

$$F_2' = 0{,}80\cdot 1000 = 800\ \text{N}$$

**Resposta:** $800\ \text{N}$.
---check---
100 * 10 * 0.80
:::

:::question pas-79 numeric hard hidro-pascal answer=40000 lessons=principio-de-pascal,lei-de-stevin
Um recipiente cheio de água ($\rho = 1000\ \text{kg/m}^3$) é fechado por um êmbolo de área $0{,}010\ \text{m}^2$, sobre o qual atua uma força de $200\ \text{N}$. Desprezando a pressão atmosférica e o peso do êmbolo, qual é a pressão, em pascais, em um ponto $2{,}0\ \text{m}$ abaixo do êmbolo? Use $g = 10\ \text{m/s}^2$.
---hints---
- A pressão total é a soma de duas contribuições: a do êmbolo, transmitida pelo princípio de Pascal, e a da coluna de líquido.
- Pressão do êmbolo: $F/A$. Pressão da coluna: $\rho\,g\,h$.
- $\dfrac{200}{0{,}010} + 1000\cdot 10\cdot 2{,}0$.
---resolution---
$$p = \frac{F}{A} + \rho\,g\,h = \frac{200}{0{,}010} + 1000\cdot 10\cdot 2{,}0 = 20\,000 + 20\,000 = 40\,000\ \text{Pa}$$

**Resposta:** $40\,000\ \text{Pa}$.
---check---
200 / 0.010 + 1000 * 10 * 2.0
:::

:::question pas-80 true_false easy hidro-pascal answer=false lessons=principio-de-pascal
Verdadeiro ou falso: em uma prensa hidráulica ideal em equilíbrio, a pressão no êmbolo maior é maior que a pressão no êmbolo menor.
---hints---
- O princípio de Pascal diz como a pressão se transmite.
- O acréscimo de pressão é transmitido integralmente.
- O que difere de um êmbolo para outro é a força, não a pressão.
---resolution---
O acréscimo de pressão é transmitido integralmente, de modo que a pressão é a mesma nos dois êmbolos (à mesma altura). O que cresce no êmbolo maior é a **força**, pois $F = p\,A$.

**Resposta:** falso.
:::

:::question pas-81 numeric medium hidro-pascal answer=400 lessons=principio-de-pascal
No sistema de freios de um carro, o pedal aciona um êmbolo de área $2\ \text{cm}^2$ com uma força de $80\ \text{N}$. O êmbolo que atua na pastilha tem área $10\ \text{cm}^2$. Qual é a força, em newtons, sobre a pastilha, supondo o sistema ideal?
---hints---
- O freio hidráulico é uma aplicação direta do princípio de Pascal.
- $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$.
- $F_2 = 80\cdot\dfrac{10}{2}$.
---resolution---
$$F_2 = F_1\,\frac{A_2}{A_1} = 80\cdot\frac{10}{2} = 400\ \text{N}$$

**Resposta:** $400\ \text{N}$.
---check---
80 * 10 / 2
:::

:::question pas-82 numeric medium hidro-pascal answer=150 lessons=principio-de-pascal
Um elevador hidráulico de oficina tem êmbolo maior com área $100$ vezes a do menor e deve sustentar um carro de $1500\ \text{kg}$. Qual é a força mínima, em newtons, no êmbolo menor? Use $g = 10\ \text{m/s}^2$.
---hints---
- Calcule primeiro o peso do carro.
- $P = m\,g = 1500\cdot 10$.
- A força no menor é $100$ vezes menor que a do maior.
---resolution---
$$P = 1500\cdot 10 = 15\,000\ \text{N} \qquad F_1 = \frac{15\,000}{100} = 150\ \text{N}$$

**Resposta:** $150\ \text{N}$.
---check---
1500 * 10 / 100
:::

:::question pas-83 numeric medium hidro-pascal answer=3 lessons=principio-de-pascal
O êmbolo menor de uma prensa hidráulica ideal desce $30\ \text{cm}$. A área do êmbolo maior é $10$ vezes a do menor. Quanto sobe o êmbolo maior, em centímetros?
---hints---
- O volume deslocado é o mesmo nos dois lados.
- $A_1\,d_1 = A_2\,d_2$.
- $d_2 = d_1\cdot\dfrac{A_1}{A_2}$.
---resolution---
$$d_2 = d_1\,\frac{A_1}{A_2} = \frac{30}{10} = 3\ \text{cm}$$

**Resposta:** $3\ \text{cm}$.
---check---
30 / 10
:::

:::question pas-84 numeric hard hidro-pascal answer=500 lessons=principio-de-pascal,rendimento
Uma prensa hidráulica deve sustentar uma carga de $8000\ \text{N}$ no êmbolo maior, de área $100\ \text{cm}^2$. O êmbolo menor tem área $5\ \text{cm}^2$ e o rendimento da prensa é $80\%$. Qual é a força, em newtons, que deve ser aplicada no êmbolo menor?
---hints---
- Calcule a força necessária em uma prensa ideal.
- Ideal: $F_1 = 8000\cdot\dfrac{5}{100} = 400\ \text{N}$.
- Com rendimento de $80\%$, é preciso aplicar mais força: divida por $0{,}80$.
---resolution---
Ideal: $F_1 = 8000\cdot\dfrac{5}{100} = 400\ \text{N}$. Com perdas:

$$F_1' = \frac{400}{0{,}80} = 500\ \text{N}$$

**Resposta:** $500\ \text{N}$.
---check---
8000 * 5 / 100 / 0.80
:::

:::question pas-85 multiple_choice medium hidro-pascal lessons=principio-de-pascal
Em uma prensa hidráulica ideal, a força $F_1$ e a área $A_1$ do êmbolo menor são mantidas. Se a área $A_2$ do êmbolo maior for dobrada, a força $F_2$ no êmbolo maior:
---options---
- [ ] permanece a mesma.
- [x] dobra.
- [ ] cai à metade.
- [ ] quadruplica.
---hints---
- Escreva a relação entre as forças e as áreas.
- $F_2 = F_1\,\dfrac{A_2}{A_1}$.
- $F_2$ é diretamente proporcional a $A_2$.
---resolution---
Como $F_2 = F_1\,A_2/A_1$, a força no êmbolo maior é proporcional à sua área. Dobrando $A_2$, dobra $F_2$.

**Resposta:** dobra.
:::

:::question pas-86 numeric medium hidro-pascal answer=200 lessons=principio-de-pascal,conceitos-iniciais-de-hidrostatica
Uma força de $300\ \text{N}$ atua perpendicularmente sobre um êmbolo de área $15\ \text{cm}^2$. Qual é a pressão transmitida ao fluido, em quilopascais? (Lembre que $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$.)
---hints---
- Converta a área para $\text{m}^2$.
- $15\ \text{cm}^2 = 15\cdot 10^{-4}\ \text{m}^2$.
- $p = F/A$ em pascais, depois divida por $1000$.
---resolution---
$$p = \frac{300}{15\cdot 10^{-4}} = 2\cdot 10^{5}\ \text{Pa} = 200\ \text{kPa}$$

**Resposta:** $200\ \text{kPa}$.
---check---
300 / (15 * 1e-4) / 1000
:::

:::question pas-87 numeric hard hidro-pascal answer=32000 lessons=principio-de-pascal,lei-de-stevin
Um recipiente fechado contém óleo de densidade $800\ \text{kg/m}^3$ e é vedado por um êmbolo de área $0{,}020\ \text{m}^2$, que recebe uma força de $400\ \text{N}$. Desprezando a pressão atmosférica, qual é a pressão, em pascais, no fundo, $1{,}5\ \text{m}$ abaixo do êmbolo? Use $g = 10\ \text{m/s}^2$.
---hints---
- Some a pressão transmitida pelo êmbolo e a pressão da coluna de óleo.
- Êmbolo: $F/A = 400/0{,}020$. Coluna: $\rho\,g\,h$.
- $20\,000 + 800\cdot 10\cdot 1{,}5$.
---resolution---
$$p = \frac{400}{0{,}020} + 800\cdot 10\cdot 1{,}5 = 20\,000 + 12\,000 = 32\,000\ \text{Pa}$$

**Resposta:** $32\,000\ \text{Pa}$.
---check---
400 / 0.020 + 800 * 10 * 1.5
:::

:::question pas-88 numeric medium hidro-pascal answer=200 lessons=principio-de-pascal
Duas prensas hidráulicas ideais são ligadas em série: o êmbolo maior da primeira empurra o êmbolo menor da segunda. A primeira multiplica a força por $5$ e a segunda, por $4$. Se a força aplicada na entrada é $10\ \text{N}$, qual é a força de saída, em newtons?
---hints---
- A saída da primeira prensa é a entrada da segunda.
- Primeira prensa: $10\cdot 5 = 50\ \text{N}$.
- Segunda prensa: multiplique esse valor por $4$.
---resolution---
$$F = 10\cdot 5\cdot 4 = 200\ \text{N}$$

**Resposta:** $200\ \text{N}$.
---check---
10 * 5 * 4
:::

:::question pas-89 numeric easy hidro-pascal answer=2000 lessons=principio-de-pascal,conceitos-iniciais-de-hidrostatica
Um líquido transmite uma pressão de $5000\ \text{Pa}$ a um êmbolo de área $0{,}40\ \text{m}^2$. Qual é a força, em newtons, exercida sobre esse êmbolo?
---hints---
- Reescreva a definição de pressão para isolar a força.
- $F = p\,A$.
- $5000\cdot 0{,}40$.
---resolution---
$$F = p\,A = 5000\cdot 0{,}40 = 2000\ \text{N}$$

**Resposta:** $2000\ \text{N}$.
---check---
5000 * 0.40
:::

:::question pas-90 true_false medium hidro-pascal answer=true lessons=principio-de-pascal,trabalho
Verdadeiro ou falso: em uma prensa hidráulica ideal, o trabalho realizado sobre o êmbolo menor é igual ao trabalho realizado pelo êmbolo maior, embora as forças sejam diferentes.
---hints---
- Pense na conservação da energia em uma máquina sem perdas.
- A força no êmbolo maior é maior, mas o deslocamento dele é menor.
- $F_1 d_1 = F_2 d_2$.
---resolution---
Em uma prensa ideal não há dissipação. A força maior no êmbolo grande é compensada por um deslocamento menor, de modo que $F_1 d_1 = F_2 d_2$: a prensa multiplica a força, mas **não** multiplica o trabalho.

**Resposta:** verdadeiro.
:::

:::question pas-91 numeric hard hidro-pascal answer=200 lessons=principio-de-pascal
Os êmbolos circulares de um elevador hidráulico têm raios de $1\ \text{cm}$ e $5\ \text{cm}$. Para sustentar uma carga de $5000\ \text{N}$ no êmbolo maior, qual é a força, em newtons, necessária no êmbolo menor, supondo o sistema ideal?
---hints---
- A razão entre as áreas vale o quadrado da razão entre os raios.
- $\dfrac{A_2}{A_1} = \left(\dfrac{5}{1}\right)^2 = 25$.
- $F_1 = \dfrac{5000}{25}$.
---resolution---
$$\frac{A_2}{A_1} = \left(\frac{r_2}{r_1}\right)^2 = 25 \quad\Rightarrow\quad F_1 = \frac{5000}{25} = 200\ \text{N}$$

**Resposta:** $200\ \text{N}$.
---check---
5000 / (5 / 1) ** 2
:::

:::question pas-92 multiple_choice easy hidro-pascal lessons=principio-de-pascal
Qual destes dispositivos tem seu funcionamento baseado no princípio de Pascal?
---options---
- [ ] Barômetro de mercúrio.
- [ ] Dinamômetro de mola.
- [x] Freio hidráulico de automóvel.
- [ ] Termômetro de álcool.
---hints---
- O princípio de Pascal envolve a transmissão de pressão em um fluido confinado.
- Procure um dispositivo em que uma pequena força em um êmbolo gera uma grande força em outro.
- Esse dispositivo usa óleo em tubos para acionar as pastilhas.
---resolution---
O freio hidráulico transmite a pressão do óleo, aplicada pelo pedal, até os êmbolos das pastilhas, onde a força é ampliada. O barômetro se baseia na pressão atmosférica, o dinamômetro na lei de Hooke e o termômetro na dilatação.

**Resposta:** freio hidráulico de automóvel.
:::

:::question pas-93 numeric hard hidro-pascal answer=30 lessons=principio-de-pascal
Em um elevador hidráulico ideal, a área do êmbolo maior é $15$ vezes a do menor. Para erguer a carga em $2{,}0\ \text{cm}$, quanto deve descer o êmbolo menor, em centímetros?
---hints---
- O volume de líquido que sai do cilindro menor entra no maior.
- $A_1\,d_1 = A_2\,d_2$.
- $d_1 = d_2\cdot\dfrac{A_2}{A_1}$.
---resolution---
$$d_1 = d_2\,\frac{A_2}{A_1} = 2{,}0\cdot 15 = 30\ \text{cm}$$

**Resposta:** $30\ \text{cm}$.
---check---
2.0 * 15
:::

:::question pas-94 numeric medium hidro-pascal answer=3000 lessons=principio-de-pascal
Em uma prensa hidráulica ideal, os êmbolos têm áreas $0{,}50\ \text{cm}^2$ e $150\ \text{cm}^2$. Uma força de $10\ \text{N}$ é aplicada no menor. Qual é a força, em newtons, no êmbolo maior?
---hints---
- A razão entre as áreas é a razão entre as forças.
- $\dfrac{A_2}{A_1} = \dfrac{150}{0{,}50} = 300$.
- $F_2 = 10\cdot 300$.
---resolution---
$$F_2 = F_1\,\frac{A_2}{A_1} = 10\cdot\frac{150}{0{,}50} = 3000\ \text{N}$$

**Resposta:** $3000\ \text{N}$.
---check---
10 * 150 / 0.50
:::
