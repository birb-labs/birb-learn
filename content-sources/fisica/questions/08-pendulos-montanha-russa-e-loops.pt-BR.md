:::question ecm-21 numeric easy energia-mecanica answer=2 lessons=energia-mecanica,energia-estrategias-de-resolucao
Uma esfera presa a um fio é abandonada do repouso em um ponto $20\ \text{cm}$ acima do ponto mais baixo da trajetória. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a velocidade da esfera, em m/s, ao passar pelo ponto mais baixo?
---hints---
- A tração do fio é perpendicular à velocidade e não realiza trabalho. Só o peso importa.
- Conserve a energia entre o ponto de partida e o ponto mais baixo, com a referência no ponto mais baixo.
- Converta $20\ \text{cm}$ para metros e calcule $v = \sqrt{2\,g\,h}$.
---resolution---
Só o peso realiza trabalho. Com referência no ponto mais baixo e $h = 0{,}2\ \text{m}$:

$$m g h = \frac{m v^2}{2} \quad\Rightarrow\quad v = \sqrt{2 g h} = \sqrt{2 \times 10 \times 0{,}2} = \sqrt{4} = 2\ \text{m/s}$$

**Resposta:** $2\ \text{m/s}$.
---check---
Math.sqrt(2 * 10 * 0.2)
:::

:::question ecm-22 multiple_choice easy energia-mecanica lessons=energia-mecanica
No ponto mais baixo da trajetória de um pêndulo ideal (sem atrito e sem resistência do ar), a esfera tem:
---options---
- [ ] energia cinética mínima e energia potencial máxima.
- [x] energia cinética máxima e energia potencial mínima.
- [ ] energia cinética e energia potencial nulas.
- [ ] energia mecânica máxima, maior que nos outros pontos.
---hints---
- No ponto mais baixo, a altura é a menor da trajetória. O que isso diz sobre a energia potencial?
- A energia mecânica é constante e igual à soma das duas parcelas.
- Se a potencial é mínima, a cinética precisa ser máxima para a soma não mudar.
---resolution---
Em um pêndulo ideal, $E_m = E_c + E_p$ é constante. No ponto mais baixo a altura é mínima, então $E_p$ é mínima e, para a soma se manter, $E_c$ é **máxima**: é onde a esfera é mais rápida.

A energia mecânica é a mesma em todos os pontos.

**Resposta:** energia cinética máxima e energia potencial mínima.
:::

:::question ecm-23 numeric easy energia-mecanica answer=8 lessons=energia-mecanica,energia-estrategias-de-resolucao
Uma esfera presa a um fio de $3{,}2\ \text{m}$ de comprimento é solta do repouso com o fio na **horizontal**. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a velocidade da esfera, em m/s, quando o fio passa pela vertical?
---hints---
- Com o fio na horizontal, a esfera está à mesma altura do ponto de suspensão.
- Quando o fio fica na vertical, a esfera desceu uma altura igual ao comprimento do fio.
- Use $v = \sqrt{2\,g\,L}$.
---resolution---
A esfera desce uma altura igual ao comprimento do fio, $h = L = 3{,}2\ \text{m}$. A tração não realiza trabalho:

$$v = \sqrt{2 g L} = \sqrt{2 \times 10 \times 3{,}2} = \sqrt{64} = 8\ \text{m/s}$$

**Resposta:** $8\ \text{m/s}$.
---check---
Math.sqrt(2 * 10 * 3.2)
:::

:::question ecm-24 numeric medium energia-mecanica answer=6 lessons=energia-mecanica,energia-estrategias-de-resolucao
Um pêndulo de comprimento $L = 3{,}6\ \text{m}$ é abandonado do repouso quando o fio forma $60^\circ$ com a vertical ($\cos 60^\circ = 0{,}5$). Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a velocidade da esfera, em m/s, ao passar pelo ponto mais baixo?
---hints---
- Faça um desenho: a altura da esfera acima do ponto mais baixo é $L - L\cos 60^\circ$.
- Calcule o desnível $h = L\,(1 - \cos 60^\circ)$.
- Com o desnível, use $v = \sqrt{2\,g\,h}$.
---resolution---
Desnível entre a posição inicial e o ponto mais baixo:

$$h = L\,(1 - \cos 60^\circ) = 3{,}6 \times (1 - 0{,}5) = 1{,}8\ \text{m}$$

Conservação da energia (a tração não realiza trabalho):

$$v = \sqrt{2 g h} = \sqrt{2 \times 10 \times 1{,}8} = \sqrt{36} = 6\ \text{m/s}$$

**Resposta:** $6\ \text{m/s}$.
---check---
Math.sqrt(2 * 10 * 3.6 * (1 - 0.5))
:::

:::question ecm-25 numeric hard energia-mecanica answer=15 lessons=energia-mecanica,energia-estrategias-de-resolucao,dinamica-do-movimento-circular
Uma esfera de $0{,}5\ \text{kg}$ presa a um fio de $0{,}8\ \text{m}$ é abandonada do repouso com o fio na horizontal. Desprezando a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a tração no fio, em newtons, quando a esfera passa pelo ponto mais baixo?
---hints---
- Primeiro use a energia para achar a velocidade no ponto mais baixo: $m\,g\,L = \dfrac{m v^2}{2}$.
- No ponto mais baixo, a resultante centrípeta aponta para cima: $T - m\,g = \dfrac{m v^2}{L}$.
- Substitua $v^2 = 2\,g\,L$ e isole $T$.
---resolution---
**Energia:** a esfera desce $L$, então

$$v^2 = 2 g L = 2 \times 10 \times 0{,}8 = 16\ \text{m}^2/\text{s}^2$$

**Segunda lei no ponto mais baixo** (centro da trajetória acima da esfera):

$$T - m g = \frac{m v^2}{L} \quad\Rightarrow\quad T = 0{,}5 \times 10 + \frac{0{,}5 \times 16}{0{,}8} = 5 + 10 = 15\ \text{N}$$

Note que $T = 3\,m\,g$ para qualquer comprimento de fio, quando o pêndulo parte da horizontal.

**Resposta:** $15\ \text{N}$.
---check---
0.5 * 10 + 0.5 * (2 * 10 * 0.8) / 0.8
:::

:::question ecm-26 multiple_choice medium energia-mecanica lessons=energia-mecanica
Um pêndulo ideal é solto do repouso de uma altura $h_0$ acima do ponto mais baixo. Quando a esfera passa por um ponto situado a $\dfrac{h_0}{2}$ acima do ponto mais baixo, sua energia cinética é:
---options---
- [ ] igual a $\dfrac{1}{4}$ da energia cinética máxima.
- [x] igual a $\dfrac{1}{2}$ da energia cinética máxima.
- [ ] igual a $\dfrac{3}{4}$ da energia cinética máxima.
- [ ] igual à energia cinética máxima.
---hints---
- A energia cinética máxima é a do ponto mais baixo e vale $m\,g\,h_0$.
- Em um ponto de altura $h$, $E_c = m\,g\,(h_0 - h)$.
- Substitua $h = \dfrac{h_0}{2}$ e compare com $m\,g\,h_0$.
---resolution---
Com referência no ponto mais baixo, $E_m = m g h_0$ e a energia cinética máxima é $E_{c,\max} = m g h_0$.

Na altura $h = \dfrac{h_0}{2}$:

$$E_c = E_m - m g h = m g h_0 - \frac{m g h_0}{2} = \frac{m g h_0}{2} = \frac{E_{c,\max}}{2}$$

Nesse ponto, $E_c = E_p$.

**Resposta:** igual a $\dfrac{1}{2}$ da energia cinética máxima.
:::

:::question ecm-27 numeric hard energia-mecanica answer=0.6 lessons=energia-mecanica,energia-estrategias-de-resolucao,dinamica-do-movimento-circular
Uma esfera presa a um fio de $1\ \text{m}$ é solta do repouso com o fio na horizontal. Quando o fio chega à vertical, ele encontra um prego situado a uma distância $d$ abaixo do ponto de suspensão, e a esfera passa a descrever uma circunferência em torno do prego. Qual é o menor valor de $d$, em metros, para que a esfera complete essa circunferência com o fio sempre esticado?
---hints---
- O raio da circunferência em torno do prego é $r = L - d$. No ponto mais alto dela, o fio fica esticado se $v^2 \geq g\,r$.
- O ponto mais alto da pequena circunferência está $L - 2d$ abaixo do ponto de suspensão. Conserve a energia entre a partida e esse ponto.
- Escreva $v^2 = 2\,g\,(2d - L)$ e imponha $v^2 \geq g\,(L - d)$.
---resolution---
O raio em torno do prego é $r = L - d$. O prego está a uma profundidade $d$ abaixo da suspensão, e o ponto mais alto da pequena circunferência está $r$ acima do prego, ou seja, a uma profundidade $d - r = 2d - L$. Como a esfera partiu à altura da suspensão, ela desceu $2d - L$ até esse ponto.

**Energia** entre a partida e o ponto mais alto:

$$\frac{v^2}{2} = g\,(2d - L) \quad\Rightarrow\quad v^2 = 2 g (2d - L)$$

**Condição para o fio ficar esticado** no ponto mais alto (a tração pode se anular no limite):

$$v^2 \geq g\,r = g\,(L - d)$$

Combinando: $2(2d - L) \geq L - d \Rightarrow 5d \geq 3L \Rightarrow d \geq 0{,}6\,L$.

Com $L = 1\ \text{m}$: $d_{\min} = 0{,}6\ \text{m}$.

**Resposta:** $0{,}6\ \text{m}$.
---check---
3 * 1 / 5
:::

:::question ecm-28 numeric easy energia-mecanica answer=30 lessons=energia-mecanica,energia-estrategias-de-resolucao
Um carrinho de montanha-russa parte do repouso do alto da primeira elevação, a $50\ \text{m}$ do solo. Desprezando os atritos e adotando $g = 10\ \text{m/s}^2$, qual é a velocidade do carrinho, em m/s, ao passar por um ponto situado a $5\ \text{m}$ do solo?
---hints---
- Sem atrito, a energia mecânica se conserva ao longo de toda a pista.
- A energia potencial perdida na descida vira energia cinética.
- O desnível é $50 - 5$ metros. Use $v^2 = 2\,g\,\Delta h$.
---resolution---
O desnível entre os dois pontos é $\Delta h = 50 - 5 = 45\ \text{m}$. Pela conservação da energia:

$$v = \sqrt{2 g \Delta h} = \sqrt{2 \times 10 \times 45} = \sqrt{900} = 30\ \text{m/s}$$

O formato da pista entre os dois pontos é irrelevante.

**Resposta:** $30\ \text{m/s}$.
---check---
Math.sqrt(2 * 10 * (50 - 5))
:::

:::question ecm-29 multiple_choice easy energia-mecanica lessons=energia-mecanica,sistemas-conservativos-e-nao-conservativos
Em uma montanha-russa real, cada elevação, depois da primeira, costuma ser mais baixa que a anterior. A razão principal é que:
---options---
- [ ] o peso do carrinho diminui ao longo do percurso.
- [x] parte da energia mecânica é dissipada pelo atrito e pela resistência do ar.
- [ ] a energia cinética nunca pode ser convertida em energia potencial.
- [ ] a gravidade é menor nas partes mais altas da pista.
---hints---
- Pense no que acontece com a energia mecânica do carrinho quando há atrito.
- A altura máxima que o carrinho alcança depende da energia mecânica que lhe resta.
- Se a energia mecânica diminui, a altura máxima atingível também diminui.
---resolution---
O carrinho só sobe até onde sua energia permite: a altura máxima atingível é $h = \dfrac{E_m}{m g}$. Atrito e resistência do ar realizam trabalho negativo e reduzem $E_m$ a cada trecho, de modo que as elevações seguintes precisam ser mais baixas.

**Resposta:** parte da energia mecânica é dissipada pelo atrito e pela resistência do ar.
:::

:::question ecm-30 numeric medium energia-mecanica answer=25 lessons=energia-mecanica,energia-estrategias-de-resolucao
Um carrinho de montanha-russa passa pelo alto de uma elevação, a $30\ \text{m}$ do solo, com velocidade de $5\ \text{m/s}$. Desprezando os atritos e adotando $g = 10\ \text{m/s}^2$, qual é a sua velocidade, em m/s, ao passar pelo ponto mais baixo da pista, ao nível do solo?
---hints---
- No alto o carrinho já tem energia cinética e energia potencial.
- Conserve a energia entre o alto e o solo: $\dfrac{m v_0^2}{2} + m\,g\,h = \dfrac{m v^2}{2}$.
- Isole $v^2 = v_0^2 + 2\,g\,h$.
---resolution---
Conservação da energia, com referência no solo:

$$\frac{m v_0^2}{2} + m g h = \frac{m v^2}{2} \quad\Rightarrow\quad v^2 = v_0^2 + 2 g h = 25 + 2 \times 10 \times 30 = 625$$

$$v = 25\ \text{m/s}$$

**Resposta:** $25\ \text{m/s}$.
---check---
Math.sqrt(5 ** 2 + 2 * 10 * 30)
:::

:::question ecm-31 numeric medium energia-mecanica answer=3 lessons=energia-mecanica,dinamica-do-movimento-circular
Um carrinho percorre um loop vertical circular de raio $R = 0{,}9\ \text{m}$. Adotando $g = 10\ \text{m/s}^2$, qual é a menor velocidade, em m/s, que ele pode ter no ponto mais alto do loop para não perder contato com o trilho?
---hints---
- No limite do contato, a normal no ponto mais alto é nula.
- Nesse caso, só o peso fornece a força centrípeta: $m\,g = \dfrac{m v^2}{R}$.
- Isole $v = \sqrt{g\,R}$.
---resolution---
No ponto mais alto, o peso e a normal apontam para o centro. No limite, $N = 0$ e o peso é a resultante centrípeta:

$$m g = \frac{m v^2}{R} \quad\Rightarrow\quad v = \sqrt{g R} = \sqrt{10 \times 0{,}9} = \sqrt{9} = 3\ \text{m/s}$$

**Resposta:** $3\ \text{m/s}$.
---check---
Math.sqrt(10 * 0.9)
:::

:::question ecm-32 numeric hard energia-mecanica answer=15 lessons=energia-mecanica,energia-estrategias-de-resolucao,dinamica-do-movimento-circular
Um pequeno carro entra na base de um loop vertical liso de raio $R = 4{,}5\ \text{m}$. Adotando $g = 10\ \text{m/s}^2$, qual é a menor velocidade, em m/s, que ele precisa ter na base do loop para completar a volta sem perder contato com o trilho?
---hints---
- No ponto mais alto, a menor velocidade possível satisfaz $v_t^2 = g\,R$.
- Conserve a energia entre a base e o topo, que está $2R$ acima da base.
- $\dfrac{v_b^2}{2} = \dfrac{v_t^2}{2} + g\,(2R)$. Substitua $v_t^2 = g\,R$.
---resolution---
**No topo**, no limite: $v_t^2 = g R$.

**Energia entre a base e o topo** (altura $2R$):

$$\frac{v_b^2}{2} = \frac{v_t^2}{2} + 2 g R = \frac{g R}{2} + 2 g R \quad\Rightarrow\quad v_b^2 = 5 g R$$

$$v_b = \sqrt{5 \times 10 \times 4{,}5} = \sqrt{225} = 15\ \text{m/s}$$

**Resposta:** $15\ \text{m/s}$.
---check---
Math.sqrt(5 * 10 * 4.5)
:::

:::question ecm-33 numeric hard energia-mecanica answer=5000 lessons=energia-mecanica,energia-estrategias-de-resolucao,dinamica-do-movimento-circular
Um carrinho de $500\ \text{kg}$ parte do repouso de uma altura de $30\ \text{m}$ acima da base de um loop circular liso de raio $R = 10\ \text{m}$. Adotando $g = 10\ \text{m/s}^2$, qual é a força normal, em newtons, que o trilho exerce sobre o carrinho no ponto mais alto do loop?
---hints---
- O ponto mais alto do loop está a $2R = 20\ \text{m}$ da base. Use a energia para achar a velocidade nele.
- No ponto mais alto, peso e normal apontam para o centro: $N + m\,g = \dfrac{m v^2}{R}$.
- Calcule $v^2 = 2\,g\,(30 - 20)$ e depois isole $N$.
---resolution---
**Velocidade no topo** (desnível de $30 - 20 = 10\ \text{m}$):

$$v^2 = 2 g \,(30 - 20) = 200\ \text{m}^2/\text{s}^2$$

**Segunda lei no topo** (centro abaixo do carrinho):

$$N + m g = \frac{m v^2}{R} \quad\Rightarrow\quad N = \frac{500 \times 200}{10} - 500 \times 10 = 10\,000 - 5\,000 = 5\,000\ \text{N}$$

**Resposta:** $5\,000\ \text{N}$.
---check---
500 * (2 * 10 * (30 - 20)) / 10 - 500 * 10
:::

:::question ecm-34 numeric easy energia-mecanica answer=7 lessons=energia-mecanica,energia-potencial-gravitacional
Um skatista parte do repouso da borda de uma pista em forma de U, situada $2{,}45\ \text{m}$ acima do fundo. Desprezando o atrito e a resistência do ar e adotando $g = 10\ \text{m/s}^2$, qual é a sua velocidade, em m/s, ao passar pelo fundo da pista?
---hints---
- Sem atrito, a energia mecânica do skatista se conserva.
- A energia potencial da borda se transforma em energia cinética no fundo.
- Calcule $v = \sqrt{2\,g\,h}$ com $h = 2{,}45\ \text{m}$.
---resolution---
Com referência no fundo da pista:

$$m g h = \frac{m v^2}{2} \quad\Rightarrow\quad v = \sqrt{2 g h} = \sqrt{2 \times 10 \times 2{,}45} = \sqrt{49} = 7\ \text{m/s}$$

**Resposta:** $7\ \text{m/s}$.
---check---
Math.sqrt(2 * 10 * 2.45)
:::

:::question ecm-35 numeric hard energia-mecanica answer=5 lessons=energia-mecanica,energia-estrategias-de-resolucao
Um skatista passa pelo fundo de uma pista em U com velocidade de $10\ \text{m/s}$ e sobe pela parede oposta, até a borda, situada $3{,}75\ \text{m}$ acima do fundo. Desprezando atritos e adotando $g = 10\ \text{m/s}^2$, qual é a sua velocidade, em m/s, ao passar pela borda?
---hints---
- No fundo ele só tem energia cinética; na borda tem cinética e potencial.
- Conserve a energia entre o fundo e a borda: $\dfrac{v_0^2}{2} = \dfrac{v^2}{2} + g\,h$.
- Isole $v^2 = v_0^2 - 2\,g\,h$ e calcule.
---resolution---
Com referência no fundo:

$$\frac{m v_0^2}{2} = \frac{m v^2}{2} + m g h \quad\Rightarrow\quad v^2 = v_0^2 - 2 g h = 100 - 2 \times 10 \times 3{,}75 = 25$$

$$v = 5\ \text{m/s}$$

Como $v > 0$, ele realmente chega à borda. A altura máxima que ele alcançaria seria $\dfrac{v_0^2}{2g} = 5\ \text{m}$.

**Resposta:** $5\ \text{m/s}$.
---check---
Math.sqrt(10 ** 2 - 2 * 10 * 3.75)
:::

:::question ecm-36 true_false easy energia-mecanica answer=true lessons=energia-mecanica,sistemas-conservativos-e-nao-conservativos
Em uma pista em U com atrito, um skatista que parte do repouso de uma borda chega à borda oposta a uma altura menor que a da partida.
---hints---
- Compare a energia mecânica do skatista na partida e na chegada à outra borda.
- O atrito realiza trabalho negativo e dissipa energia mecânica.
- Se na outra borda ele ainda tem alguma energia cinética ou está em repouso, a energia potencial dele ficou menor que no início.
---resolution---
**Verdadeiro.** O atrito realiza trabalho negativo, então $E_{m,f} < E_{m,i}$. Na altura máxima do outro lado a velocidade é nula e a energia mecânica é só potencial, logo:

$$m g h_f < m g h_i \quad\Rightarrow\quad h_f < h_i$$

Sem atrito, ele alcançaria exatamente a mesma altura.
:::

:::question ecm-37 multiple_response hard energia-mecanica lessons=energia-mecanica,dinamica-do-movimento-circular
Uma esfera oscila como um pêndulo ideal (sem atrito e sem resistência do ar). Considerando o instante em que ela passa pelo ponto mais baixo, marque **todas** as afirmações corretas.
---options---
- [x] A energia cinética é máxima.
- [x] A energia potencial gravitacional é mínima.
- [ ] A tração no fio é igual ao peso da esfera.
- [x] A resultante das forças aponta para o centro da trajetória.
- [ ] A energia mecânica é menor que no ponto de amplitude máxima.
---hints---
- Analise separadamente energia, forças e movimento circular no ponto mais baixo.
- Nesse ponto a esfera descreve um arco de circunferência: a resultante deve ter componente centrípeta.
- Para ter resultante apontando ao centro, a tração precisa ser maior que o peso. E a energia mecânica de um pêndulo ideal é a mesma em todos os pontos.
---resolution---
- A altura é mínima, logo $E_p$ é mínima e $E_c$ é máxima. **Corretas.**
- No ponto mais baixo, a esfera está em movimento circular: $T - m g = \dfrac{m v^2}{L} > 0$, então $T > m g$. A afirmação "$T = P$" é **falsa**.
- A resultante $T - P$ aponta para cima, isto é, para o centro da trajetória (a força é puramente centrípeta nesse instante). **Correta.**
- A energia mecânica de um pêndulo ideal é constante: **falsa**.
:::

:::question ecm-38 ordering medium energia-mecanica lessons=energia-mecanica
Ordene as etapas do movimento de um carrinho de montanha-russa (sem atrito) segundo a forma de energia que predomina, do início ao fim do trecho descrito.
---options---
- A corrente puxa o carrinho até o alto da primeira elevação, e a energia potencial gravitacional aumenta.
- No alto da primeira elevação, a energia potencial é máxima e a velocidade é pequena.
- Na descida, a energia potencial diminui e a energia cinética aumenta.
- No ponto mais baixo da pista, a energia cinética é máxima.
- Na subida da elevação seguinte, a energia cinética volta a ser convertida em potencial.
---hints---
- Siga o carrinho do começo ao fim do trecho, de elevação em elevação.
- Primeiro ele é elevado, depois cai e só depois sobe de novo.
- A ordem é: ganho de altura, topo, descida, ponto mais baixo, nova subida.
---resolution---
1. Puxado pela corrente, o carrinho **ganha altura**: a energia potencial aumenta (o trabalho vem da corrente).
2. No **alto** da primeira elevação, $E_p$ é máxima e $E_c$ é pequena.
3. Na **descida**, $E_p$ diminui e $E_c$ aumenta.
4. No **ponto mais baixo**, $E_c$ é máxima e $E_p$ é mínima.
5. Na **subida seguinte**, $E_c$ volta a ser convertida em $E_p$.
:::

:::question ecm-39 matching medium energia-mecanica lessons=energia-mecanica,sistemas-conservativos-e-nao-conservativos
Associe cada ponto da oscilação de um pêndulo ao que ocorre com as energias.
---pairs---
- Ponto de amplitude máxima (esfera parada por um instante) ||| Energia cinética nula e energia potencial máxima
- Ponto mais baixo da trajetória ||| Energia cinética máxima e energia potencial mínima
- Ponto à metade da altura máxima ||| Energia cinética igual à energia potencial
- Pêndulo real, com atrito no ponto de suspensão ||| A energia mecânica diminui a cada oscilação
---hints---
- Em um pêndulo ideal, $E_m$ é constante e as parcelas $E_c$ e $E_p$ se trocam.
- Em cada ponto, compare a altura com a altura máxima.
- Em $h = h_0/2$, $E_p = \dfrac{m g h_0}{2}$ e $E_c = m g h_0 - E_p$. Com atrito, a energia mecânica não se conserva.
---resolution---
- **Amplitude máxima:** $v = 0$, então $E_c = 0$ e $E_p = E_m$ é máxima.
- **Ponto mais baixo:** altura mínima, $E_p$ mínima e $E_c = E_m$ máxima.
- **Metade da altura máxima:** $E_p = \dfrac{m g h_0}{2}$ e $E_c = m g h_0 - \dfrac{m g h_0}{2}$, ou seja, $E_c = E_p$.
- **Pêndulo real:** o atrito realiza trabalho negativo, $\Delta E_m < 0$, e a amplitude diminui a cada ciclo.
:::
