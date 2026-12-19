:::question ecm-01 numeric easy energia-mecanica answer=20 lessons=energia-mecanica,energia-potencial-gravitacional
Um vaso cai, a partir do repouso, de uma sacada situada a $20\ \text{m}$ do solo. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, com que velocidade, em m/s, ele atinge o solo?
---hints---
- Durante a queda só o peso realiza trabalho, então a energia mecânica se conserva.
- Toda a energia potencial gravitacional perdida vira energia cinética: $m\,g\,h = \dfrac{m v^2}{2}$.
- A massa se cancela. Calcule $v = \sqrt{2\,g\,h}$ com $h = 20\ \text{m}$.
---resolution---
Com referência no solo, a energia mecânica inicial é só potencial e a final é só cinética:

$$m\,g\,h = \frac{m v^2}{2} \quad\Rightarrow\quad v = \sqrt{2 g h} = \sqrt{2 \times 10 \times 20} = \sqrt{400} = 20\ \text{m/s}$$

**Resposta:** $20\ \text{m/s}$.
---check---
Math.sqrt(2 * 10 * 20)
:::

:::question ecm-02 numeric easy energia-mecanica answer=5 lessons=energia-mecanica,energia-potencial-gravitacional
Uma bola é lançada verticalmente para cima com velocidade de $10\ \text{m/s}$. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a altura máxima, em metros, atingida em relação ao ponto de lançamento?
---hints---
- No ponto mais alto a bola para por um instante. O que acontece com a energia cinética nesse ponto?
- Toda a energia cinética inicial vira energia potencial gravitacional: $\dfrac{m v_0^2}{2} = m\,g\,h$.
- Isole $h = \dfrac{v_0^2}{2\,g}$ e substitua os valores.
---resolution---
No ponto mais alto, a velocidade é nula e a energia cinética inicial foi toda convertida em potencial:

$$\frac{m v_0^2}{2} = m g h \quad\Rightarrow\quad h = \frac{v_0^2}{2 g} = \frac{10^2}{2 \times 10} = 5\ \text{m}$$

**Resposta:** $5\ \text{m}$.
---check---
10 ** 2 / (2 * 10)
:::

:::question ecm-03 multiple_choice easy energia-mecanica lessons=energia-mecanica
Duas esferas, uma de $1\ \text{kg}$ e outra de $4\ \text{kg}$, são soltas do repouso da mesma altura, no vácuo. Ao chegarem ao solo:
---options---
- [ ] a esfera de $4\ \text{kg}$ tem velocidade maior, pois tem mais energia.
- [x] as duas têm a mesma velocidade, mas a esfera de $4\ \text{kg}$ tem maior energia cinética.
- [ ] a esfera de $1\ \text{kg}$ tem velocidade maior, pois é mais leve.
- [ ] as duas têm a mesma velocidade e a mesma energia cinética.
---hints---
- Escreva a conservação da energia entre o alto e o solo para uma esfera de massa $m$ qualquer.
- Em $m\,g\,h = \dfrac{m v^2}{2}$ a massa aparece dos dois lados. O que acontece com ela?
- A velocidade não depende da massa, mas a energia cinética $\dfrac{m v^2}{2}$ depende.
---resolution---
Da conservação da energia, $m\,g\,h = \dfrac{m v^2}{2}$, a massa se cancela e $v = \sqrt{2 g h}$ é a mesma para as duas esferas.

Já a energia cinética final é $E_c = m\,g\,h$, proporcional à massa: a esfera de $4\ \text{kg}$ chega com quatro vezes mais energia cinética.

**Resposta:** as duas têm a mesma velocidade, mas a esfera de $4\ \text{kg}$ tem maior energia cinética.
:::

:::question ecm-04 true_false easy energia-mecanica answer=true lessons=energia-mecanica,energia-potencial-gravitacional
Na queda livre de um corpo (sem resistência do ar), a energia potencial gravitacional perdida é igual à energia cinética ganha.
---hints---
- Na queda livre só o peso realiza trabalho. O que isso significa para a energia mecânica?
- Se $E_m = E_c + E_p$ é constante, quando uma parcela sobe a outra desce.
- Em $\Delta E_c + \Delta E_p = 0$, compare $\Delta E_c$ com $-\Delta E_p$.
---resolution---
**Verdadeiro.** Só o peso (força conservativa) realiza trabalho, então $\Delta E_m = 0$:

$$\Delta E_c + \Delta E_p = 0 \quad\Rightarrow\quad \Delta E_c = -\Delta E_p$$

A energia potencial perdida aparece integralmente como energia cinética.
:::

:::question ecm-05 numeric easy energia-mecanica answer=100 lessons=energia-mecanica,energia-potencial-gravitacional
Uma bola de $2\ \text{kg}$ é solta do repouso a $5\ \text{m}$ do solo. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a energia cinética, em joules, da bola ao chegar ao solo?
---hints---
- Em que forma está toda a energia mecânica da bola no instante em que ela é solta?
- Sem perdas, a energia potencial inicial se transforma integralmente em energia cinética.
- Calcule $E_c = m\,g\,h$.
---resolution---
Com referência no solo, a energia mecânica inicial é $E_p = m g h$. Sem perdas, ela vira energia cinética na chegada:

$$E_c = m g h = 2 \times 10 \times 5 = 100\ \text{J}$$

**Resposta:** $100\ \text{J}$.
---check---
2 * 10 * 5
:::

:::question ecm-06 numeric easy energia-mecanica answer=31.25 lessons=energia-mecanica,energia-estrategias-de-resolucao
Um objeto abandonado do alto de uma torre chega ao solo com velocidade de $90\ \text{km/h}$. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a altura da torre, em metros?
---hints---
- Converta a velocidade para m/s dividindo por $3{,}6$.
- A energia potencial inicial é toda convertida em energia cinética: $m\,g\,h = \dfrac{m v^2}{2}$.
- Isole $h = \dfrac{v^2}{2\,g}$ usando a velocidade em m/s.
---resolution---
Conversão: $v = \dfrac{90}{3{,}6} = 25\ \text{m/s}$.

Conservação da energia entre o alto e o solo:

$$m g h = \frac{m v^2}{2} \quad\Rightarrow\quad h = \frac{v^2}{2 g} = \frac{25^2}{2 \times 10} = \frac{625}{20} = 31{,}25\ \text{m}$$

**Resposta:** $31{,}25\ \text{m}$.
---check---
(90 / 3.6) ** 2 / (2 * 10)
:::

:::question ecm-07 multiple_choice easy energia-mecanica lessons=energia-mecanica
Um corpo solto do repouso de uma altura $h$ chega ao solo com velocidade $v$. Se ele for solto, no mesmo local e sem resistência do ar, de uma altura $4h$, chegará ao solo com velocidade:
---options---
- [ ] $v$
- [x] $2v$
- [ ] $4v$
- [ ] $16v$
---hints---
- Para queda sem resistência do ar, a velocidade final é $v = \sqrt{2\,g\,h}$.
- A velocidade depende da raiz quadrada da altura, não da altura diretamente.
- Troque $h$ por $4h$ e simplifique a raiz.
---resolution---
Com altura $4h$:

$$v' = \sqrt{2 g (4h)} = \sqrt{4}\,\sqrt{2 g h} = 2v$$

Quadruplicar a altura apenas **dobra** a velocidade final.

**Resposta:** $2v$.
:::

:::question ecm-08 numeric easy energia-mecanica answer=20 lessons=energia-mecanica,energia-estrategias-de-resolucao
Do alto de um prédio de $15\ \text{m}$, uma bola é lançada verticalmente **para baixo** com velocidade de $10\ \text{m/s}$. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, com que velocidade, em m/s, ela atinge o solo?
---hints---
- No lançamento a bola já tem energia cinética e também energia potencial.
- Conserve a energia entre o lançamento e o solo: $\dfrac{m v_0^2}{2} + m\,g\,h = \dfrac{m v^2}{2}$.
- Isole $v^2 = v_0^2 + 2\,g\,h$ e calcule a raiz quadrada.
---resolution---
Com referência no solo:

$$\frac{m v_0^2}{2} + m g h = \frac{m v^2}{2} \quad\Rightarrow\quad v^2 = v_0^2 + 2 g h = 100 + 2 \times 10 \times 15 = 400$$

$$v = 20\ \text{m/s}$$

**Resposta:** $20\ \text{m/s}$.
---check---
Math.sqrt(10 ** 2 + 2 * 10 * 15)
:::

:::question ecm-09 multiple_choice medium energia-mecanica lessons=energia-mecanica,energia-estrategias-de-resolucao
Uma pedra é lançada verticalmente **para cima**, com velocidade de $15\ \text{m/s}$, do alto de um prédio de $20\ \text{m}$ de altura. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, a velocidade com que ela atinge o solo, ao pé do prédio, é:
---options---
- [ ] $15\ \text{m/s}$
- [ ] $20\ \text{m/s}$
- [x] $25\ \text{m/s}$
- [ ] $35\ \text{m/s}$
---hints---
- A energia cinética é escalar: o sentido do lançamento não altera a energia mecânica inicial.
- Conserve a energia entre o lançamento e o solo, com referência no solo.
- Use $v^2 = v_0^2 + 2\,g\,h$ com $v_0 = 15\ \text{m/s}$ e $h = 20\ \text{m}$. Cuidado: não se somam velocidades.
---resolution---
A energia cinética não depende do sentido da velocidade, então a pedra volta a passar pelo ponto de lançamento com $15\ \text{m/s}$ (para baixo) e a conservação da energia entre o lançamento e o solo dá:

$$v^2 = v_0^2 + 2 g h = 15^2 + 2 \times 10 \times 20 = 225 + 400 = 625 \quad\Rightarrow\quad v = 25\ \text{m/s}$$

O valor $35\ \text{m/s}$ viria de somar as velocidades, o que é incorreto; o valor $20\ \text{m/s}$ ignoraria a velocidade inicial.

**Resposta:** $25\ \text{m/s}$.
:::

:::question ecm-10 numeric easy energia-mecanica answer=10 lessons=energia-mecanica,energia-estrategias-de-resolucao
Em cima de uma plataforma de $5\ \text{m}$ de altura, um atleta lança uma bola verticalmente para cima com velocidade de $10\ \text{m/s}$. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a altura máxima, em metros, atingida pela bola **em relação ao solo**?
---hints---
- Primeiro descubra quanto a bola sobe acima do ponto de lançamento.
- No ponto mais alto, $\dfrac{m v_0^2}{2} = m\,g\,\Delta h$.
- A altura em relação ao solo é a altura da plataforma mais a subida $\Delta h$.
---resolution---
Subida acima do ponto de lançamento:

$$\Delta h = \frac{v_0^2}{2 g} = \frac{10^2}{2 \times 10} = 5\ \text{m}$$

Em relação ao solo:

$$h_{\max} = 5 + 5 = 10\ \text{m}$$

**Resposta:** $10\ \text{m}$.
---check---
5 + 10 ** 2 / (2 * 10)
:::

:::question ecm-11 multiple_choice medium energia-mecanica lessons=energia-mecanica,energia-estrategias-de-resolucao
Do mesmo ponto, a $30\ \text{m}$ do solo, três pedras são lançadas com a mesma velocidade inicial de $10\ \text{m/s}$: a primeira verticalmente para cima, a segunda horizontalmente e a terceira verticalmente para baixo. Desprezando a resistência do ar, os módulos das velocidades com que elas atingem o solo são:
---options---
- [ ] maior para a que foi lançada para cima.
- [ ] maior para a que foi lançada horizontalmente.
- [ ] maior para a que foi lançada para baixo.
- [x] iguais para as três pedras.
---hints---
- A energia cinética é uma grandeza escalar: ela não depende da direção da velocidade.
- As três pedras têm a mesma energia mecânica inicial. O que muda entre elas?
- Todas terminam na mesma altura (o solo). O que a conservação da energia diz sobre $E_c$ no final?
---resolution---
As três pedras partem da mesma altura e com a mesma energia cinética inicial, logo têm a mesma energia mecânica inicial. Só o peso realiza trabalho, então a energia mecânica se conserva e, chegando ao solo (mesma altura final), a energia cinética final é igual para todas:

$$v = \sqrt{v_0^2 + 2 g h} = \sqrt{100 + 600} = \sqrt{700} \approx 26{,}5\ \text{m/s}$$

O que muda entre as três é o **tempo** de voo e a trajetória, não a rapidez final.

**Resposta:** iguais para as três pedras.
:::

:::question ecm-12 multiple_choice medium energia-mecanica lessons=energia-mecanica,energia-estrategias-de-resolucao
No ponto mais alto da trajetória de um projétil lançado obliquamente (sem resistência do ar), é correto afirmar que:
---options---
- [ ] a energia cinética é nula, pois o projétil para por um instante.
- [x] a energia cinética não é nula, pois a componente horizontal da velocidade se mantém.
- [ ] a energia mecânica é nula, pois a energia potencial é máxima.
- [ ] a energia potencial é igual à energia mecânica total do projétil.
---hints---
- No lançamento oblíquo, qual componente da velocidade se anula no ponto mais alto?
- Sem resistência do ar, nenhuma força horizontal atua sobre o projétil.
- A velocidade no ponto mais alto é horizontal e diferente de zero. O que isso diz sobre $E_c = \dfrac{m v^2}{2}$?
---resolution---
No ponto mais alto, só a componente **vertical** da velocidade é nula. A componente horizontal permanece constante, pois não há força horizontal, e $v = v_0 \cos\theta \neq 0$.

Portanto $E_c = \dfrac{m (v_0\cos\theta)^2}{2} > 0$ nesse ponto. A energia mecânica se conserva e é a soma de uma parcela cinética (não nula) com uma potencial.

**Resposta:** a energia cinética não é nula, pois a componente horizontal da velocidade se mantém.
:::

:::question ecm-13 numeric medium energia-mecanica answer=15 lessons=energia-mecanica,energia-estrategias-de-resolucao
Um projétil é lançado do solo com velocidade de $20\ \text{m/s}$, formando $60^\circ$ com a horizontal ($\cos 60^\circ = 0{,}5$). Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a altura máxima, em metros, que ele atinge?
---hints---
- No ponto mais alto só resta a componente horizontal da velocidade: $v_x = v_0\cos 60^\circ$.
- Conserve a energia entre o lançamento e o ponto mais alto: $\dfrac{m v_0^2}{2} = \dfrac{m v_x^2}{2} + m\,g\,h$.
- Calcule $v_x = 10\ \text{m/s}$ e isole $h = \dfrac{v_0^2 - v_x^2}{2\,g}$.
---resolution---
No ponto mais alto: $v_x = v_0 \cos 60^\circ = 20 \times 0{,}5 = 10\ \text{m/s}$.

Conservação da energia entre o solo e o ponto mais alto:

$$\frac{m v_0^2}{2} = \frac{m v_x^2}{2} + m g h \quad\Rightarrow\quad h = \frac{v_0^2 - v_x^2}{2 g} = \frac{400 - 100}{20} = 15\ \text{m}$$

**Resposta:** $15\ \text{m}$.
---check---
(20 ** 2 - 10 ** 2) / (2 * 10)
:::

:::question ecm-14 numeric hard energia-mecanica answer=80 lessons=energia-mecanica,energia-estrategias-de-resolucao
Um projétil é lançado do solo com velocidade de $50\ \text{m/s}$, em uma direção oblíqua. Sabe-se que, no ponto mais alto da trajetória, sua energia cinética vale $36\%$ da energia cinética do lançamento. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a altura máxima, em metros?
---hints---
- A energia mecânica se conserva. Entre o lançamento e o ponto mais alto, a energia cinética que desaparece vira energia potencial.
- A energia cinética perdida é $100\% - 36\% = 64\%$ da inicial, e ela é igual a $m\,g\,h$.
- Escreva $m\,g\,h = 0{,}64 \times \dfrac{m v_0^2}{2}$ e isole $h$.
---resolution---
Entre o solo e o ponto mais alto:

$$m g h = E_{c,i} - E_{c,topo} = (1 - 0{,}36)\,\frac{m v_0^2}{2} = 0{,}64\,\frac{m v_0^2}{2}$$

A massa se cancela:

$$h = \frac{0{,}64\,v_0^2}{2 g} = \frac{0{,}64 \times 2\,500}{20} = \frac{1\,600}{20} = 80\ \text{m}$$

**Conferindo:** $E_c$ no topo é $36\%$ de $E_{c,i}$, logo $v_x = 0{,}6 \times 50 = 30\ \text{m/s}$ (ângulo de lançamento $53^\circ$) e $h = \dfrac{50^2 - 30^2}{20} = 80\ \text{m}$.

**Resposta:** $80\ \text{m}$.
---check---
0.64 * 50 ** 2 / (2 * 10)
:::

:::question ecm-15 numeric easy energia-mecanica answer=6 lessons=energia-mecanica,energia-potencial-gravitacional
Um bloco é abandonado do repouso no alto de uma rampa lisa cujo topo está $1{,}8\ \text{m}$ acima da base. Adotando $g = 10\ \text{m/s}^2$, qual é a velocidade do bloco, em m/s, ao chegar à base?
---hints---
- A rampa é lisa: a normal não realiza trabalho e não há atrito.
- Só o peso realiza trabalho, então toda a energia potencial perdida vira energia cinética.
- Calcule $v = \sqrt{2\,g\,h}$ com $h = 1{,}8\ \text{m}$.
---resolution---
Sem atrito, a energia mecânica se conserva:

$$m g h = \frac{m v^2}{2} \quad\Rightarrow\quad v = \sqrt{2 g h} = \sqrt{2 \times 10 \times 1{,}8} = \sqrt{36} = 6\ \text{m/s}$$

**Resposta:** $6\ \text{m/s}$.
---check---
Math.sqrt(2 * 10 * 1.8)
:::

:::question ecm-16 numeric easy energia-mecanica answer=10 lessons=energia-mecanica,plano-inclinado
Um bloco é abandonado do repouso no topo de uma rampa lisa de $10\ \text{m}$ de comprimento, inclinada $30^\circ$ em relação à horizontal ($\text{sen}\,30^\circ = 0{,}5$). Adotando $g = 10\ \text{m/s}^2$, qual é a velocidade do bloco, em m/s, ao chegar à base?
---hints---
- Na conservação da energia, o que importa é o desnível, não o comprimento da rampa.
- Calcule a altura do topo: $h = L\,\text{sen}\,30^\circ$.
- Com $h$ em mãos, use $v = \sqrt{2\,g\,h}$.
---resolution---
Altura do topo da rampa:

$$h = L\,\text{sen}\,30^\circ = 10 \times 0{,}5 = 5\ \text{m}$$

Conservação da energia (rampa lisa):

$$v = \sqrt{2 g h} = \sqrt{2 \times 10 \times 5} = \sqrt{100} = 10\ \text{m/s}$$

**Resposta:** $10\ \text{m/s}$.
---check---
Math.sqrt(2 * 10 * (10 * 0.5))
:::

:::question ecm-17 multiple_choice medium energia-mecanica lessons=energia-mecanica,plano-inclinado
Um bloco é lançado da base de uma rampa lisa, inclinada $30^\circ$ ($\text{sen}\,30^\circ = 0{,}5$), com velocidade de $8\ \text{m/s}$ rampa acima. Adotando $g = 10\ \text{m/s}^2$, a distância máxima percorrida ao longo da rampa até o bloco parar é:
---options---
- [ ] $3{,}2\ \text{m}$
- [x] $6{,}4\ \text{m}$
- [ ] $8{,}0\ \text{m}$
- [ ] $12{,}8\ \text{m}$
---hints---
- Quando o bloco para, toda a energia cinética inicial virou energia potencial.
- Primeiro ache a altura máxima atingida: $h = \dfrac{v_0^2}{2\,g}$.
- A distância percorrida na rampa é o comprimento $s$ tal que $h = s\,\text{sen}\,30^\circ$.
---resolution---
Altura máxima atingida:

$$h = \frac{v_0^2}{2 g} = \frac{64}{20} = 3{,}2\ \text{m}$$

Distância ao longo da rampa:

$$s = \frac{h}{\text{sen}\,30^\circ} = \frac{3{,}2}{0{,}5} = 6{,}4\ \text{m}$$

O valor $3{,}2\ \text{m}$ é a altura, não a distância percorrida na rampa.

**Resposta:** $6{,}4\ \text{m}$.
:::

:::question ecm-18 multiple_choice medium energia-mecanica lessons=energia-mecanica
Duas esferas partem do repouso do ponto $A$ e chegam ao ponto $B$, situado $5\ \text{m}$ abaixo de $A$, por trilhos lisos diferentes. O trilho 1 desce diretamente de $A$ até $B$. O trilho 2 desce $8\ \text{m}$ até um vale e depois sobe $3\ \text{m}$ até $B$. Sendo $v_1$ e $v_2$ as velocidades das esferas em $B$, a razão $v_1/v_2$ vale:
---options---
- [ ] $\dfrac{5}{8}$
- [x] $1$
- [ ] $\dfrac{8}{5}$
- [ ] $\sqrt{\dfrac{5}{8}}$
---hints---
- Em trilhos lisos a energia mecânica se conserva nos dois caminhos.
- A velocidade em um ponto depende só do desnível entre esse ponto e o ponto de partida.
- Os dois trilhos ligam os mesmos pontos $A$ e $B$. Compare os desníveis.
---resolution---
A energia mecânica se conserva nos dois trilhos, e o desnível entre $A$ e $B$ é o mesmo ($5\ \text{m}$) nos dois casos:

$$v_1 = v_2 = \sqrt{2 g h} = \sqrt{2 \times 10 \times 5} = 10\ \text{m/s}$$

Na parte mais baixa do trilho 2 a esfera chega a ser mais rápida ($\sqrt{2 \times 10 \times 8} \approx 12{,}6\ \text{m/s}$), mas perde essa velocidade na subida de volta a $B$.

**Resposta:** $1$.
:::

:::question ecm-19 numeric hard energia-mecanica answer=4.8 lessons=energia-mecanica,energia-estrategias-de-resolucao,lancamento-horizontal
Um bloco parte do repouso do alto de uma rampa lisa situado a $5\ \text{m}$ do solo. A rampa termina em uma borda horizontal localizada a $1{,}8\ \text{m}$ do solo, de onde o bloco é projetado. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é o alcance horizontal, em metros, medido a partir da borda, até o ponto em que o bloco toca o solo?
---hints---
- Primeiro use a energia para achar a velocidade na borda: o desnível entre o topo e a borda é $5 - 1{,}8$.
- Depois, a partir da borda, o movimento é um lançamento horizontal: calcule o tempo de queda de $1{,}8\ \text{m}$ com $h = \dfrac{g\,t^2}{2}$.
- O alcance é $x = v\,t$.
---resolution---
**Velocidade na borda** (energia, desnível de $5 - 1{,}8 = 3{,}2\ \text{m}$):

$$v = \sqrt{2 g \Delta h} = \sqrt{2 \times 10 \times 3{,}2} = \sqrt{64} = 8\ \text{m/s}$$

**Tempo de queda** a partir da borda ($1{,}8\ \text{m}$, sem velocidade vertical inicial):

$$1{,}8 = \frac{10\,t^2}{2} \quad\Rightarrow\quad t^2 = 0{,}36 \quad\Rightarrow\quad t = 0{,}6\ \text{s}$$

**Alcance:**

$$x = v\,t = 8 \times 0{,}6 = 4{,}8\ \text{m}$$

**Resposta:** $4{,}8\ \text{m}$.
---check---
Math.sqrt(2 * 10 * (5 - 1.8)) * Math.sqrt(2 * 1.8 / 10)
:::

:::question ecm-20 true_false easy energia-mecanica answer=false lessons=energia-mecanica,sistemas-conservativos-e-nao-conservativos
Em uma rampa lisa, a força normal realiza trabalho negativo sobre o bloco que desce, e por isso a energia mecânica do bloco diminui.
---hints---
- O trabalho de uma força depende do ângulo entre a força e o deslocamento.
- Na rampa, qual é o ângulo entre a normal e o deslocamento do bloco?
- Se a força é perpendicular ao deslocamento, quanto vale $W = F\,d\cos 90^\circ$?
---resolution---
**Falso.** A normal é sempre perpendicular à superfície e, portanto, ao deslocamento do bloco ao longo da rampa. Seu trabalho é $W = N\,d\cos 90^\circ = 0$.

Como só o peso realiza trabalho, a energia mecânica do bloco se conserva: a energia potencial perdida vira energia cinética.
:::
