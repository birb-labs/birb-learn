:::question ecm-40 numeric easy energia-mecanica answer=2 lessons=energia-mecanica,energia-potencial-elastica
Uma mola de constante $k = 100\ \text{N/m}$ é comprimida $20\ \text{cm}$ contra um bloco de $1\ \text{kg}$, em uma superfície horizontal sem atrito. Ao ser liberado, o bloco se separa da mola. Qual é a sua velocidade, em m/s, nesse instante?
---hints---
- Sem atrito, toda a energia elástica armazenada vira energia cinética do bloco.
- Calcule $E_{pel} = \dfrac{k\,x^2}{2}$ com $x$ em metros.
- Iguale $E_{pel}$ a $\dfrac{m v^2}{2}$ e isole $v$.
---resolution---
**Energia elástica:**

$$E_{pel} = \frac{k x^2}{2} = \frac{100 \times 0{,}2^2}{2} = 2\ \text{J}$$

**Conversão em energia cinética:**

$$\frac{m v^2}{2} = 2 \quad\Rightarrow\quad v^2 = \frac{2 \times 2}{1} = 4 \quad\Rightarrow\quad v = 2\ \text{m/s}$$

**Resposta:** $2\ \text{m/s}$.
---check---
Math.sqrt(100 * 0.2 ** 2 / 1)
:::

:::question ecm-41 numeric easy energia-mecanica answer=8 lessons=energia-mecanica,energia-potencial-elastica
Uma mola comprimida armazena $16\ \text{J}$ de energia elástica. Ao ser liberada, ela lança um bloco de $0{,}5\ \text{kg}$ sobre uma superfície horizontal lisa. Qual é a velocidade do bloco, em m/s, ao se separar da mola?
---hints---
- Em uma superfície lisa, a energia elástica se converte integralmente em energia cinética.
- Escreva $\dfrac{m v^2}{2} = 16$.
- Isole $v = \sqrt{\dfrac{2 \times 16}{m}}$.
---resolution---
Toda a energia elástica vira cinética:

$$\frac{m v^2}{2} = 16 \quad\Rightarrow\quad v = \sqrt{\frac{2 \times 16}{0{,}5}} = \sqrt{64} = 8\ \text{m/s}$$

**Resposta:** $8\ \text{m/s}$.
---check---
Math.sqrt(2 * 16 / 0.5)
:::

:::question ecm-42 multiple_choice easy energia-mecanica lessons=energia-mecanica,energia-potencial-elastica
Um bloco desliza sobre um piso liso e atinge uma mola ideal fixa em uma parede. No instante da compressão máxima da mola:
---options---
- [ ] a energia cinética do bloco é máxima.
- [x] a velocidade do bloco é nula e a energia elástica é máxima.
- [ ] a energia mecânica do sistema é nula.
- [ ] a energia elástica é nula.
---hints---
- No instante de compressão máxima, o bloco inverte o sentido do movimento. O que isso diz sobre a sua velocidade?
- Sem atrito, a energia mecânica do sistema bloco-mola se conserva.
- Se $E_c = 0$ e a soma é constante, em que forma está toda a energia?
---resolution---
Na compressão máxima o bloco para por um instante antes de ser empurrado de volta, então $v = 0$ e $E_c = 0$. Como o sistema é conservativo, toda a energia mecânica está armazenada na mola:

$$E_{pel} = \frac{k x_{\max}^2}{2} = E_m$$

**Resposta:** a velocidade do bloco é nula e a energia elástica é máxima.
:::

:::question ecm-43 numeric medium energia-mecanica answer=0.3 lessons=energia-mecanica,energia-potencial-elastica
Um bloco de $2\ \text{kg}$ desliza sobre um piso liso com velocidade de $3\ \text{m/s}$ e atinge uma mola ideal de constante $k = 200\ \text{N/m}$. Qual é a compressão máxima da mola, em metros?
---hints---
- Na compressão máxima o bloco está parado: toda a energia cinética virou energia elástica.
- Calcule a energia cinética do bloco: $\dfrac{m v^2}{2}$.
- Iguale a $\dfrac{k\,x^2}{2}$ e isole $x$.
---resolution---
**Energia cinética inicial:**

$$E_c = \frac{2 \times 3^2}{2} = 9\ \text{J}$$

**Na compressão máxima:**

$$\frac{k x^2}{2} = 9 \quad\Rightarrow\quad x^2 = \frac{2 \times 9}{200} = 0{,}09 \quad\Rightarrow\quad x = 0{,}3\ \text{m}$$

**Resposta:** $0{,}3\ \text{m}$ ($30\ \text{cm}$).
---check---
Math.sqrt(2 * (0.5 * 2 * 3 ** 2) / 200)
:::

:::question ecm-44 numeric medium energia-mecanica answer=0.5 lessons=energia-mecanica,energia-potencial-elastica,energia-estrategias-de-resolucao
Um bloco de $2\ \text{kg}$ é solto do repouso do alto de uma rampa lisa, a $1\ \text{m}$ de altura em relação a um piso horizontal liso. No piso, ele atinge uma mola de constante $k = 160\ \text{N/m}$. Adotando $g = 10\ \text{m/s}^2$, qual é a compressão máxima da mola, em metros?
---hints---
- A energia potencial gravitacional inicial é toda convertida em energia elástica na compressão máxima.
- Calcule $m\,g\,h$ e iguale a $\dfrac{k\,x^2}{2}$.
- Isole $x = \sqrt{\dfrac{2\,m\,g\,h}{k}}$.
---resolution---
**Energia inicial** (só gravitacional):

$$E_p = m g h = 2 \times 10 \times 1 = 20\ \text{J}$$

**Na compressão máxima** o bloco está parado e toda a energia está na mola:

$$\frac{k x^2}{2} = 20 \quad\Rightarrow\quad x^2 = \frac{2 \times 20}{160} = 0{,}25 \quad\Rightarrow\quad x = 0{,}5\ \text{m}$$

**Resposta:** $0{,}5\ \text{m}$.
---check---
Math.sqrt(2 * (2 * 10 * 1) / 160)
:::

:::question ecm-45 numeric medium energia-mecanica answer=5 lessons=energia-mecanica,energia-potencial-elastica
Um bloco de $0{,}2\ \text{kg}$ repousa sobre uma mola vertical de constante $k = 2\,000\ \text{N/m}$, comprimida $10\ \text{cm}$ e mantida presa. Ao ser liberada, a mola lança o bloco para cima. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a altura máxima, em metros, atingida pelo bloco em relação ao ponto onde ele foi liberado?
---hints---
- Compare dois estados de repouso: o bloco preso à mola comprimida e o bloco no ponto mais alto.
- A energia elástica inicial vira energia potencial gravitacional no ponto mais alto: $\dfrac{k\,x^2}{2} = m\,g\,h$.
- Calcule a energia elástica com $x = 0{,}1\ \text{m}$ e divida por $m\,g$.
---resolution---
**Energia elástica inicial:**

$$E_{pel} = \frac{2\,000 \times 0{,}1^2}{2} = 10\ \text{J}$$

**No ponto mais alto** (velocidade nula) toda ela é potencial gravitacional:

$$m g h = 10 \quad\Rightarrow\quad h = \frac{10}{0{,}2 \times 10} = 5\ \text{m}$$

**Resposta:** $5\ \text{m}$.
---check---
(2000 * 0.1 ** 2 / 2) / (0.2 * 10)
:::

:::question ecm-46 numeric hard energia-mecanica answer=10 lessons=energia-mecanica,energia-potencial-elastica,energia-estrategias-de-resolucao
Um praticante de bungee jump de $80\ \text{kg}$ salta de uma plataforma, preso a uma corda elástica de comprimento natural $20\ \text{m}$ e constante elástica $k = 480\ \text{N/m}$. Desprezando a resistência do ar, a massa da corda e o tamanho da pessoa, e adotando $g = 10\ \text{m/s}^2$, qual é o alongamento máximo da corda, em metros?
---hints---
- No ponto mais baixo a velocidade é nula. Compare esse estado com o do salto, também em repouso.
- A queda total é $20 + x$, e a energia potencial gravitacional perdida vira energia elástica: $m\,g\,(20 + x) = \dfrac{k\,x^2}{2}$.
- Substitua os valores: $800\,(20 + x) = 240\,x^2$, uma equação do segundo grau. Fique com a raiz positiva.
---resolution---
Entre o salto (repouso) e o ponto mais baixo (repouso), a energia potencial perdida é toda armazenada na corda. O praticante cai $20 + x$:

$$m g (20 + x) = \frac{k x^2}{2} \quad\Rightarrow\quad 800\,(20 + x) = 240\,x^2$$

$$3x^2 - 10x - 200 = 0$$

**Fórmula de Bhaskara:**

$$x = \frac{10 \pm \sqrt{100 + 2\,400}}{6} = \frac{10 \pm 50}{6}$$

A raiz positiva é $x = \dfrac{60}{6} = 10\ \text{m}$.

**Conferindo:** perda de $E_p$: $800 \times 30 = 24\,000\ \text{J}$; energia elástica: $\dfrac{480 \times 100}{2} = 24\,000\ \text{J}$.

**Resposta:** $10\ \text{m}$.
---check---
(10 + Math.sqrt(100 + 4 * 3 * 200)) / 6
:::

:::question ecm-47 numeric easy energia-mecanica answer=30 lessons=energia-mecanica,energia-estrategias-de-resolucao
Um praticante de bungee jump salta, a partir do repouso, de uma plataforma presa a uma corda elástica de comprimento natural $45\ \text{m}$. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a sua velocidade, em m/s, no instante em que a corda começa a ser esticada?
---hints---
- Enquanto a corda não estica, ela não exerce força: só o peso atua.
- Nessa fase a energia mecânica se conserva como em uma queda livre.
- Use $v = \sqrt{2\,g\,h}$ com $h = 45\ \text{m}$.
---resolution---
Até a corda ficar esticada, só o peso realiza trabalho. A queda é de $45\ \text{m}$:

$$v = \sqrt{2 g h} = \sqrt{2 \times 10 \times 45} = \sqrt{900} = 30\ \text{m/s}$$

**Resposta:** $30\ \text{m/s}$.
---check---
Math.sqrt(2 * 10 * 45)
:::

:::question ecm-48 multiple_choice medium energia-mecanica lessons=energia-mecanica,energia-potencial-elastica,energia-estrategias-de-resolucao
Durante a queda de um praticante de bungee jump, depois que a corda elástica começa a esticar, a velocidade dele é máxima:
---options---
- [ ] no instante em que a corda começa a esticar.
- [ ] no ponto mais baixo, quando a corda está com o maior alongamento.
- [x] no ponto em que a força elástica da corda equilibra o peso.
- [ ] no ponto em que a energia elástica é máxima.
---hints---
- A velocidade aumenta enquanto a resultante aponta para baixo e diminui quando ela aponta para cima.
- Quando a corda começa a esticar, a força elástica ainda é menor que o peso.
- A velocidade é máxima no ponto em que a resultante se anula: $k\,x = m\,g$.
---resolution---
Ao começar a esticar, a força elástica é pequena e o peso ainda é maior: a resultante aponta para baixo e o praticante continua acelerando. À medida que a corda estica, $F_{el} = k x$ aumenta até igualar o peso, em $x = \dfrac{m g}{k}$. A partir daí a resultante aponta para cima e ele desacelera.

Portanto a velocidade é máxima no ponto em que a força elástica equilibra o peso, antes do ponto mais baixo (onde $v = 0$).

**Resposta:** no ponto em que a força elástica da corda equilibra o peso.
:::

:::question ecm-49 numeric hard energia-mecanica answer=0.5 lessons=energia-mecanica,energia-potencial-elastica,plano-inclinado
Um bloco de $1\ \text{kg}$ é solto do repouso sobre um plano inclinado liso, a $30^\circ$ com a horizontal ($\text{sen}\,30^\circ = 0{,}5$), a $2\ \text{m}$ (medidos ao longo do plano) da extremidade livre de uma mola de constante $k = 100\ \text{N/m}$, fixa na base e paralela ao plano. Adotando $g = 10\ \text{m/s}^2$, qual é a compressão máxima da mola, em metros?
---hints---
- O bloco desce, ao longo do plano, $2 + x$ até parar. A altura perdida é $(2 + x)\,\text{sen}\,30^\circ$.
- Na compressão máxima toda a energia potencial perdida está na mola: $m\,g\,(2 + x)\,\text{sen}\,30^\circ = \dfrac{k\,x^2}{2}$.
- Substitua os valores e obtenha $10x^2 - x - 2 = 0$. Fique com a raiz positiva.
---resolution---
O bloco percorre $2 + x$ ao longo do plano, descendo $(2 + x)\,\text{sen}\,30^\circ$ na vertical. Comparando os dois estados de repouso:

$$m g\,(2 + x)\,\text{sen}\,30^\circ = \frac{k x^2}{2} \quad\Rightarrow\quad 5\,(2 + x) = 50\,x^2$$

$$10x^2 - x - 2 = 0$$

**Bhaskara:**

$$x = \frac{1 \pm \sqrt{1 + 80}}{20} = \frac{1 \pm 9}{20}$$

A raiz positiva é $x = \dfrac{10}{20} = 0{,}5\ \text{m}$.

**Conferindo:** perda de $E_p$: $1 \times 10 \times 2{,}5 \times 0{,}5 = 12{,}5\ \text{J}$; energia elástica: $\dfrac{100 \times 0{,}25}{2} = 12{,}5\ \text{J}$.

**Resposta:** $0{,}5\ \text{m}$.
---check---
(1 + Math.sqrt(1 + 40 * 2)) / 20
:::

:::question ecm-50 numeric hard energia-mecanica answer=4.8 lessons=energia-mecanica,energia-potencial-elastica
Um bloco de $1\ \text{kg}$ preso a uma mola de constante $k = 400\ \text{N/m}$ oscila sobre um piso horizontal liso, com amplitude de $30\ \text{cm}$. Qual é a velocidade do bloco, em m/s, quando ele passa pela posição de elongação $18\ \text{cm}$?
---hints---
- A energia mecânica do sistema bloco-mola é a energia elástica na posição de amplitude máxima, onde $v = 0$.
- Em uma elongação $x$ qualquer: $\dfrac{k\,A^2}{2} = \dfrac{m v^2}{2} + \dfrac{k\,x^2}{2}$.
- Isole $v^2 = \dfrac{k}{m}\,(A^2 - x^2)$ com as distâncias em metros.
---resolution---
Na amplitude máxima $A = 0{,}3\ \text{m}$ a velocidade é nula, e a energia mecânica é só elástica. Na elongação $x = 0{,}18\ \text{m}$:

$$\frac{k A^2}{2} = \frac{m v^2}{2} + \frac{k x^2}{2} \quad\Rightarrow\quad v^2 = \frac{k}{m}\,(A^2 - x^2) = 400\,(0{,}09 - 0{,}0324) = 400 \times 0{,}0576 = 23{,}04$$

$$v = 4{,}8\ \text{m/s}$$

**Resposta:** $4{,}8\ \text{m/s}$.
---check---
Math.sqrt(400 / 1 * (0.3 ** 2 - 0.18 ** 2))
:::

:::question ecm-51 multiple_choice easy energia-mecanica lessons=energia-mecanica
Para um corpo em queda livre, sem resistência do ar, o gráfico da energia mecânica em função da altura é:
---options---
- [ ] uma reta crescente que passa pela origem.
- [ ] uma reta decrescente que chega a zero no solo.
- [x] uma reta horizontal.
- [ ] uma parábola.
---hints---
- Na queda livre só o peso realiza trabalho. O que acontece com a energia mecânica?
- Se a energia mecânica é constante, qual é o aspecto do gráfico dela contra qualquer outra grandeza?
- Uma grandeza constante é representada por uma reta paralela ao eixo horizontal.
---resolution---
Sem resistência do ar, só o peso realiza trabalho e $E_m = E_c + E_p$ é constante. Seu gráfico contra a altura (ou contra o tempo) é uma **reta horizontal**. As curvas de $E_c$ e $E_p$ variam em sentidos opostos, somando sempre o mesmo valor.

**Resposta:** uma reta horizontal.
:::

:::question ecm-52 multiple_choice medium energia-mecanica lessons=energia-mecanica,energia-potencial-gravitacional
Um corpo de massa $m$ é solto do repouso de uma altura $H$ e cai sem resistência do ar. O gráfico da sua energia cinética em função da altura $h$ em relação ao solo é:
---options---
- [ ] uma reta crescente, que vale zero em $h = 0$.
- [x] uma reta decrescente, que vale $m\,g\,H$ em $h = 0$ e zero em $h = H$.
- [ ] uma parábola com concavidade para cima, que vale zero em $h = 0$.
- [ ] uma reta horizontal de valor $m\,g\,H$.
---hints---
- Escreva a energia cinética em função de $h$ usando a conservação da energia.
- $E_c = E_m - E_p = m\,g\,H - m\,g\,h$.
- Essa é uma função do primeiro grau em $h$. Qual é o valor dela em $h = H$ e em $h = 0$?
---resolution---
Com referência no solo, $E_m = m g H$ e

$$E_c = E_m - E_p = m g H - m g h = m g\,(H - h)$$

Em função de $h$ é uma **reta decrescente**: em $h = H$ vale zero (o corpo está parado) e em $h = 0$ vale $m g H$ (energia máxima, na chegada ao solo).

**Resposta:** uma reta decrescente, que vale $m\,g\,H$ em $h = 0$ e zero em $h = H$.
:::

:::question ecm-53 numeric medium energia-mecanica answer=60 lessons=energia-mecanica,energia-potencial-gravitacional
A energia potencial gravitacional de um corpo, em joules, varia com a altura $h$ (em metros) segundo $E_p = 20\,h$. O corpo é solto do repouso a $4\ \text{m}$ de altura e cai sem resistência do ar. Qual é a sua energia cinética, em joules, quando ele passa pela altura $h = 1\ \text{m}$?
---hints---
- Calcule a energia mecânica inicial: no repouso, ela é só a potencial de $h = 4\ \text{m}$.
- A energia mecânica se conserva: $E_c = E_m - E_p$ na altura considerada.
- Calcule $E_p$ em $h = 1\ \text{m}$ e subtraia da energia mecânica.
---resolution---
**Energia mecânica inicial:** $E_m = 20 \times 4 = 80\ \text{J}$ (a energia cinética inicial é zero).

**Em $h = 1\ \text{m}$:** $E_p = 20 \times 1 = 20\ \text{J}$. Como $E_m$ se conserva:

$$E_c = E_m - E_p = 80 - 20 = 60\ \text{J}$$

**Resposta:** $60\ \text{J}$.
---check---
20 * 4 - 20 * 1
:::

:::question ecm-54 numeric hard energia-mecanica answer=800 lessons=energia-mecanica,energia-cinetica
Um corpo de $2\ \text{kg}$ é solto do repouso e cai livremente, sem resistência do ar. Adotando $g = 10\ \text{m/s}^2$, qual é a energia potencial gravitacional, em joules, que ele perde entre os instantes $t = 1\ \text{s}$ e $t = 3\ \text{s}$ após ser solto?
---hints---
- Em queda livre a velocidade é $v = g\,t$.
- A energia potencial perdida em um intervalo é igual à energia cinética ganha nele.
- Calcule as energias cinéticas em $t = 1\ \text{s}$ e $t = 3\ \text{s}$ e subtraia.
---resolution---
As velocidades são $v_1 = 10\ \text{m/s}$ e $v_3 = 30\ \text{m/s}$. Como a energia mecânica se conserva, a energia potencial perdida é igual à energia cinética ganha:

$$\Delta E_c = \frac{2\,(30^2 - 10^2)}{2} = 900 - 100 = 800\ \text{J}$$

**Conferindo pela altura:** em $1\ \text{s}$ caiu $5\ \text{m}$; em $3\ \text{s}$ caiu $45\ \text{m}$. A queda no intervalo foi de $40\ \text{m}$, e $m\,g\,\Delta h = 2 \times 10 \times 40 = 800\ \text{J}$.

**Resposta:** $800\ \text{J}$.
---check---
0.5 * 2 * (30 ** 2 - 10 ** 2)
:::

:::question ecm-55 true_false medium energia-mecanica answer=false lessons=energia-mecanica,energia-potencial-gravitacional
Na queda livre de um corpo solto do repouso, o gráfico da energia potencial gravitacional em função do **tempo** é uma reta decrescente.
---hints---
- Escreva a altura em função do tempo: $h = H - \dfrac{g\,t^2}{2}$.
- A energia potencial é proporcional à altura: $E_p = m\,g\,h$.
- Qual é o grau de $t$ na expressão de $E_p$? Isso define se o gráfico é reta ou curva.
---resolution---
**Falso.** Como $h = H - \dfrac{g t^2}{2}$,

$$E_p = m g h = m g H - \frac{m g^2 t^2}{2}$$

é uma função do segundo grau em $t$: o gráfico é um **arco de parábola** decrescente. Só em função da **altura** a energia potencial é uma reta.
:::

:::question ecm-56 multiple_response hard energia-mecanica lessons=energia-mecanica,energia-potencial-gravitacional
Uma bola é lançada verticalmente para cima e sobe sem resistência do ar. Considerando os gráficos das energias em função da **altura** $h$ durante a subida, marque **todas** as afirmações corretas.
---options---
- [x] O gráfico da energia cinética é uma reta decrescente.
- [x] O gráfico da energia potencial gravitacional é uma reta crescente.
- [x] O gráfico da energia mecânica é uma reta horizontal.
- [ ] No ponto mais alto, a energia potencial é nula.
- [ ] As retas de $E_c$ e $E_p$ são paralelas.
---hints---
- Escreva $E_c$ e $E_p$ como funções de $h$ usando a conservação da energia.
- $E_p = m\,g\,h$ e $E_c = E_m - m\,g\,h$.
- Compare os coeficientes angulares das duas retas e o valor de cada energia na altura máxima.
---resolution---
Com referência no ponto de lançamento, $E_m = \dfrac{m v_0^2}{2}$ é constante e:

$$E_p = m g h \quad\text{(reta crescente)} \qquad E_c = E_m - m g h \quad\text{(reta decrescente)}$$

- As três primeiras afirmações são **corretas**.
- No ponto mais alto, $E_p = E_m$ é **máxima**, não nula.
- As retas têm coeficientes angulares $+m g$ e $-m g$: são simétricas (espelhadas), **não paralelas**.
:::

:::question ecm-57 numeric easy energia-mecanica answer=35 lessons=energia-mecanica
Em um diagrama de barras de energia de um sistema conservativo, no ponto A as barras mostram $E_c = 10\ \text{J}$ e $E_p = 30\ \text{J}$. No ponto B, a barra de energia potencial mostra $5\ \text{J}$. Qual é, em joules, a energia cinética no ponto B?
---hints---
- Em um sistema conservativo, a soma das barras é a mesma em todos os pontos.
- Calcule a energia mecânica no ponto A.
- No ponto B, $E_c = E_m - E_p$.
---resolution---
**Energia mecânica em A:** $E_m = 10 + 30 = 40\ \text{J}$.

Como o sistema é conservativo, $E_m = 40\ \text{J}$ também em B:

$$E_{c,B} = E_m - E_{p,B} = 40 - 5 = 35\ \text{J}$$

**Resposta:** $35\ \text{J}$.
---check---
(10 + 30) - 5
:::

:::question ecm-58 matching medium energia-mecanica lessons=energia-mecanica
Para um corpo solto do repouso em queda livre (sem resistência do ar), associe cada grandeza ao aspecto do seu gráfico em função do tempo.
---pairs---
- Velocidade ||| Reta inclinada crescente que parte da origem
- Energia cinética ||| Parábola crescente que parte da origem
- Energia potencial gravitacional ||| Arco de parábola decrescente
- Energia mecânica ||| Reta horizontal
---hints---
- Em queda livre, $v = g\,t$ e a altura cai com $t^2$.
- $E_c = \dfrac{m v^2}{2}$ e $E_p = m\,g\,h$. Veja o grau de $t$ em cada uma.
- A soma $E_c + E_p$ se conserva, então os termos em $t^2$ das duas parcelas se compensam.
---resolution---
- **Velocidade:** $v = g\,t$ é do primeiro grau e passa pela origem: reta crescente.
- **Energia cinética:** $E_c = \dfrac{m g^2 t^2}{2}$, do segundo grau e nula em $t = 0$: parábola crescente.
- **Energia potencial:** $E_p = m g H - \dfrac{m g^2 t^2}{2}$, do segundo grau com coeficiente negativo: arco de parábola decrescente.
- **Energia mecânica:** $E_c + E_p = m g H$, constante: reta horizontal.
:::
