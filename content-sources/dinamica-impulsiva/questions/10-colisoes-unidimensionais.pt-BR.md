:::question col-01 multiple_choice easy colisoes lessons=colisoes
O coeficiente de restituição $e$ de uma colisão frontal é definido como a razão entre:
---options---
- [ ] a massa do corpo mais leve e a do mais pesado.
- [ ] a energia cinética depois e a energia cinética antes do choque.
- [x] a velocidade relativa de afastamento e a velocidade relativa de aproximação.
- [ ] a quantidade de movimento depois e a quantidade de movimento antes do choque.
---hints---
- O coeficiente $e$ compara o que acontece depois do choque com o que acontecia antes dele.
- Ele envolve velocidades **relativas**, isto é, a diferença entre as velocidades dos dois corpos.
- $e = \dfrac{|v_2' - v_1'|}{|v_1 - v_2|}$: o numerador é o afastamento (depois) e o denominador é a aproximação (antes).
---resolution---
Por definição, $e = \dfrac{v_{afastamento}}{v_{aproximacao}} = \dfrac{|v_2' - v_1'|}{|v_1 - v_2|}$. A razão entre as quantidades de movimento vale sempre $1$ em um sistema isolado, e a razão entre as energias cinéticas é $e^2$ apenas em casos particulares, não em geral.

**Resposta:** a velocidade relativa de afastamento e a velocidade relativa de aproximação.
:::

:::question col-02 true_false easy colisoes answer=false lessons=colisoes
Verdadeiro ou falso: em um sistema isolado, o coeficiente de restituição de uma colisão entre dois corpos pode ser maior que $1$.
---hints---
- Se $e > 1$, os corpos se afastariam mais depressa do que se aproximaram.
- Isso exigiria que a energia cinética **aumentasse** durante o choque.
- Em um sistema isolado, sem fontes de energia, a energia cinética total não pode crescer em uma colisão.
---resolution---
Com $e > 1$, a energia cinética depois do choque seria maior que antes, o que exigiria uma fonte de energia dentro do sistema (como uma explosão). Em colisões comuns, $0 \le e \le 1$.

**Resposta:** falso.
:::

:::question col-03 numeric easy colisoes answer=0.4 lessons=colisoes
Dois corpos se aproximam com velocidade relativa de $10\ \text{m/s}$ e, depois do choque frontal, se afastam com velocidade relativa de $4\ \text{m/s}$. Qual é o coeficiente de restituição?
---hints---
- Use a definição: $e$ é a razão entre a velocidade de afastamento e a de aproximação.
- A velocidade de aproximação vale $10\ \text{m/s}$ e a de afastamento vale $4\ \text{m/s}$.
- $e = \dfrac{4}{10}$.
---resolution---
$$e = \frac{v_{afastamento}}{v_{aproximacao}} = \frac{4}{10} = 0{,}4$$

Como $0 < e < 1$, a colisão é parcialmente elástica.

**Resposta:** $0{,}4$.
---check---
4 / 10
:::

:::question col-04 multiple_choice easy colisoes lessons=colisoes
Uma bola de bilhar em movimento atinge frontalmente outra, idêntica e em repouso, em uma colisão perfeitamente elástica. Depois do choque:
---options---
- [ ] as duas bolas seguem juntas com metade da velocidade inicial.
- [ ] a primeira volta com a velocidade inicial e a segunda fica parada.
- [x] a primeira para e a segunda sai com a velocidade que a primeira tinha.
- [ ] as duas bolas saem com a mesma velocidade, no mesmo sentido.
---hints---
- As massas são iguais e a colisão é elástica ($e = 1$).
- Escreva as duas equações: conservação da quantidade de movimento e conservação da velocidade relativa.
- Com massas iguais e $e = 1$, os corpos **trocam de velocidade**.
---resolution---
Com $m_1 = m_2$: $v_1' + v_2' = v_1$ e $v_2' - v_1' = v_1$ (pois $e = 1$ e $v_2 = 0$). Somando, $v_2' = v_1$ e $v_1' = 0$. A primeira bola para e a segunda sai com a velocidade da primeira.

**Resposta:** a primeira para e a segunda sai com a velocidade que a primeira tinha.
:::

:::question col-05 numeric easy colisoes answer=9 lessons=colisoes
Um carrinho de $2\ \text{kg}$ a $3\ \text{m/s}$ colide elasticamente com outro carrinho de $2\ \text{kg}$, em repouso. Qual é a energia cinética total do sistema depois do choque, em joules?
---hints---
- Em uma colisão perfeitamente elástica, a energia cinética total se conserva.
- Basta calcular a energia cinética antes do choque, quando só o primeiro carrinho se move.
- $E_c = \dfrac{m\,v^2}{2} = \dfrac{2\cdot 3^2}{2}$.
---resolution---
Na colisão elástica, $E_{c,depois} = E_{c,antes}$:

$$E_{c,antes} = \frac{2\cdot 3^2}{2} = 9\ \text{J}$$

(Na prática, o primeiro carrinho para e o segundo sai com $3\ \text{m/s}$, o que também dá $9\ \text{J}$.)

**Resposta:** $9\ \text{J}$.
---check---
(2 * 3 ** 2) / 2
:::

:::question col-06 true_false easy colisoes answer=false lessons=colisoes
Verdadeiro ou falso: em toda colisão perfeitamente inelástica, a energia cinética total depois do choque é nula.
---hints---
- Na colisão perfeitamente inelástica, os corpos seguem **juntos**, com a mesma velocidade.
- A energia cinética depois é $\dfrac{(m_1 + m_2)\,v'^2}{2}$.
- Ela só é nula se o conjunto ficar parado, o que exige quantidade de movimento total nula.
---resolution---
Depois do choque, os corpos têm velocidade comum $v' = \dfrac{Q}{m_1 + m_2}$. Se a quantidade de movimento total $Q$ não é nula, o conjunto continua em movimento e a energia cinética não é nula. A perda é a máxima possível, mas não é necessariamente total.

**Resposta:** falso.
:::

:::question col-07 numeric easy colisoes answer=0.5 lessons=colisoes
Dois corpos se movem no mesmo sentido: o de trás, a $6\ \text{m/s}$, alcança o da frente, a $2\ \text{m/s}$. Depois do choque, o de trás tem $3\ \text{m/s}$ e o da frente tem $5\ \text{m/s}$. Qual é o coeficiente de restituição?
---hints---
- Calcule a velocidade relativa de aproximação (antes) e a de afastamento (depois).
- Antes: $6 - 2$. Depois: $5 - 3$.
- $e = \dfrac{5 - 3}{6 - 2}$.
---resolution---
$$e = \frac{v_2' - v_1'}{v_1 - v_2} = \frac{5 - 3}{6 - 2} = \frac{2}{4} = 0{,}5$$

**Resposta:** $0{,}5$.
---check---
(5 - 3) / (6 - 2)
:::

:::question col-08 matching easy colisoes lessons=colisoes
Associe cada tipo de colisão à sua característica.
---pairs---
- Perfeitamente elástica ||| a energia cinética total se conserva
- Parcialmente elástica ||| os corpos se afastam, mas há perda de energia cinética
- Perfeitamente inelástica ||| os corpos seguem juntos, com a mesma velocidade, depois do choque
---hints---
- Pense no que acontece com a energia cinética em cada caso.
- Em um dos extremos nada se perde, no outro os corpos não se separam mais.
- A colisão parcialmente elástica está entre os dois extremos: os corpos se separam, mas com velocidade relativa menor.
---resolution---
- **Perfeitamente elástica** ($e = 1$): a energia cinética total se conserva.
- **Parcialmente elástica** ($0 < e < 1$): os corpos se separam depois do choque, mas parte da energia cinética é dissipada.
- **Perfeitamente inelástica** ($e = 0$): os corpos não se afastam um do outro e seguem com a mesma velocidade.
:::

:::question col-09 numeric easy colisoes answer=-4 lessons=colisoes
Um corpo de $1\ \text{kg}$ a $8\ \text{m/s}$ colide frontalmente, de forma perfeitamente elástica, com outro de $3\ \text{kg}$ em repouso. Qual é a velocidade do corpo de $1\ \text{kg}$ depois do choque, em $\text{m/s}$? Adote como positivo o sentido do movimento inicial.
---hints---
- Colisão elástica: conserva-se a quantidade de movimento e $e = 1$.
- $v_1' + 3\,v_2' = 8$ e $v_2' - v_1' = 8$.
- Da segunda, $v_2' = v_1' + 8$. Substitua na primeira.
---resolution---
Quantidade de movimento: $v_1' + 3\,v_2' = 8$. Restituição: $v_2' - v_1' = 8 \Rightarrow v_2' = v_1' + 8$.

$$v_1' + 3\,v_1' + 24 = 8 \quad\Rightarrow\quad 4\,v_1' = -16 \quad\Rightarrow\quad v_1' = -4\ \text{m/s}$$

O sinal negativo indica que o corpo leve volta. (E $v_2' = 4\ \text{m/s}$.)

**Resposta:** $-4\ \text{m/s}$.
---check---
(1 - 3) / (1 + 3) * 8
:::

:::question col-10 numeric medium colisoes answer=12 lessons=colisoes
Um corpo de $3\ \text{kg}$ a $8\ \text{m/s}$ colide frontalmente, de forma perfeitamente elástica, com outro de $1\ \text{kg}$ em repouso. Qual é a velocidade do corpo de $1\ \text{kg}$ depois do choque, em $\text{m/s}$?
---hints---
- Colisão elástica: conserva-se a quantidade de movimento e $e = 1$.
- $3\,v_1' + v_2' = 24$ e $v_2' - v_1' = 8$.
- Da segunda, $v_1' = v_2' - 8$. Substitua na primeira e isole $v_2'$.
---resolution---
Quantidade de movimento: $3\cdot 8 = 3\,v_1' + v_2'$. Restituição: $v_2' - v_1' = 8$, logo $v_1' = v_2' - 8$.

$$3\,(v_2' - 8) + v_2' = 24 \quad\Rightarrow\quad 4\,v_2' = 48 \quad\Rightarrow\quad v_2' = 12\ \text{m/s}$$

O corpo leve sai mais rápido que o pesado: $v_1' = 4\ \text{m/s}$.

**Resposta:** $12\ \text{m/s}$.
---check---
2 * 3 * 8 / (3 + 1)
:::

:::question col-11 numeric hard colisoes answer=3.6 lessons=colisoes
Um corpo de $2\ \text{kg}$ a $5\ \text{m/s}$ se move ao encontro de outro, de $3\ \text{kg}$, que se move a $2\ \text{m/s}$ em sentido contrário. A colisão é frontal e perfeitamente elástica. Qual é o módulo da velocidade do corpo de $3\ \text{kg}$ depois do choque, em $\text{m/s}$? Adote como positivo o sentido do corpo de $2\ \text{kg}$.
---hints---
- Com o sentido positivo escolhido, $v_1 = +5$ e $v_2 = -2$. Escreva a quantidade de movimento com sinal.
- $2\,v_1' + 3\,v_2' = 2\cdot 5 + 3\cdot(-2) = 4$ e, por ser elástica, $v_2' - v_1' = 5 - (-2) = 7$.
- Da segunda, $v_1' = v_2' - 7$. Substitua na primeira.
---resolution---
Quantidade de movimento: $2\,v_1' + 3\,v_2' = 10 - 6 = 4$.

Restituição ($e = 1$): $v_2' - v_1' = 5 - (-2) = 7$, então $v_1' = v_2' - 7$.

$$2\,(v_2' - 7) + 3\,v_2' = 4 \quad\Rightarrow\quad 5\,v_2' = 18 \quad\Rightarrow\quad v_2' = 3{,}6\ \text{m/s}$$

(E $v_1' = -3{,}4\ \text{m/s}$.)

**Resposta:** $3{,}6\ \text{m/s}$.
---check---
(2 * 5 + 3 * (-2) + 2 * 7) / (2 + 3)
:::

:::question col-12 numeric easy colisoes answer=2 lessons=colisoes
Um corpo de $2\ \text{kg}$ a $10\ \text{m/s}$ colide frontalmente com outro, idêntico e em repouso. O coeficiente de restituição é $e = 0{,}6$. Qual é a velocidade do primeiro corpo depois do choque, em $\text{m/s}$?
---hints---
- Massas iguais: da conservação da quantidade de movimento, $v_1' + v_2' = 10$.
- Pela restituição, $v_2' - v_1' = 0{,}6\cdot 10 = 6$.
- Subtraia as duas equações para isolar $v_1'$.
---resolution---
$$v_1' + v_2' = 10 \qquad v_2' - v_1' = 6$$

Subtraindo: $2\,v_1' = 4$, logo $v_1' = 2\ \text{m/s}$ (e $v_2' = 8\ \text{m/s}$).

**Resposta:** $2\ \text{m/s}$.
---check---
(1 - 0.6) / 2 * 10
:::

:::question col-13 numeric easy colisoes answer=32 lessons=colisoes
No choque da questão anterior (corpos de $2\ \text{kg}$; o primeiro a $10\ \text{m/s}$, o segundo em repouso; $e = 0{,}6$), as velocidades depois são $2\ \text{m/s}$ e $8\ \text{m/s}$. Quanta energia cinética, em joules, foi dissipada?
---hints---
- Dissipada = energia cinética antes menos energia cinética depois.
- Antes, só o primeiro corpo se move. Depois, os dois se movem.
- Antes: $\dfrac{2\cdot 10^2}{2}$. Depois: $\dfrac{2\cdot 2^2}{2} + \dfrac{2\cdot 8^2}{2}$.
---resolution---
$$E_{antes} = \frac{2\cdot 10^2}{2} = 100\ \text{J} \qquad E_{depois} = \frac{2\cdot 2^2}{2} + \frac{2\cdot 8^2}{2} = 4 + 64 = 68\ \text{J}$$

$$E_{dissipada} = 100 - 68 = 32\ \text{J}$$

**Resposta:** $32\ \text{J}$.
---check---
(2 * 10 ** 2) / 2 - ((2 * 2 ** 2) / 2 + (2 * 8 ** 2) / 2)
:::

:::question col-14 multiple_choice medium colisoes lessons=colisoes
Uma bolinha de $50\ \text{g}$ colide frontalmente, de forma elástica, com um caminhão enorme, parado. Em relação ao solo, depois do choque:
---options---
- [ ] a bolinha para e o caminhão sai com a velocidade da bolinha.
- [ ] a bolinha e o caminhão seguem juntos, com a mesma velocidade.
- [ ] a bolinha segue no mesmo sentido, com velocidade maior.
- [x] a bolinha volta com velocidade de módulo praticamente igual ao inicial, e o caminhão quase não se move.
---hints---
- Compare as massas: o caminhão é imensamente mais massivo que a bolinha.
- Use $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$ com $m_2 \gg m_1$.
- Se $m_2 \gg m_1$, a razão $\dfrac{m_1 - m_2}{m_1 + m_2}$ se aproxima de $-1$.
---resolution---
Para colisão elástica com o segundo corpo em repouso, $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$ e $v_2' = \dfrac{2\,m_1}{m_1 + m_2}\,v_1$. Com $m_2 \gg m_1$, tem-se $v_1' \approx -v_1$ e $v_2' \approx 0$: a bolinha volta quase com a mesma velocidade, como uma bola contra uma parede.

**Resposta:** a bolinha volta com velocidade de módulo praticamente igual ao inicial, e o caminhão quase não se move.
:::

:::question col-15 numeric medium colisoes answer=5 lessons=colisoes
Dois corpos de $4\ \text{kg}$ se movem um ao encontro do outro: o primeiro a $6\ \text{m/s}$ e o segundo a $2\ \text{m/s}$. A colisão é frontal, com coeficiente de restituição $e = 0{,}75$. Qual é o módulo da velocidade do segundo corpo depois do choque, em $\text{m/s}$?
---hints---
- Massas iguais: a velocidade do centro de massa, $\dfrac{v_1 + v_2}{2}$, não muda no choque.
- Com $v_1 = 6$ e $v_2 = -2$, o centro de massa se move a $2\ \text{m/s}$. A velocidade relativa de aproximação é $8\ \text{m/s}$.
- A velocidade relativa depois do choque é $0{,}75\cdot 8 = 6\ \text{m/s}$, dividida igualmente em torno do centro de massa.
---resolution---
Quantidade de movimento: $4\cdot 6 - 4\cdot 2 = 4\,v_1' + 4\,v_2'$, logo $v_1' + v_2' = 4$.

Restituição: $v_2' - v_1' = 0{,}75\cdot(6 - (-2)) = 6$.

Somando: $2\,v_2' = 10$, então $v_2' = 5\ \text{m/s}$ (e $v_1' = -1\ \text{m/s}$).

**Resposta:** $5\ \text{m/s}$, no sentido inicial do primeiro corpo.
---check---
((6 - 2) + 0.75 * (6 + 2)) / 2
:::

:::question col-16 numeric medium colisoes answer=0.5 lessons=colisoes
Um corpo de $1\ \text{kg}$ a $4\ \text{m/s}$ colide frontalmente com outro, de $3\ \text{kg}$, em repouso. Depois do choque, o corpo de $1\ \text{kg}$ volta com $0{,}5\ \text{m/s}$. Qual é o coeficiente de restituição?
---hints---
- Primeiro obtenha a velocidade do corpo de $3\ \text{kg}$ pela conservação da quantidade de movimento.
- $1\cdot 4 = 1\cdot(-0{,}5) + 3\,v_2'$.
- Com $v_2'$ em mãos, calcule $e = \dfrac{v_2' - v_1'}{v_1 - v_2}$.
---resolution---
Quantidade de movimento: $4 = -0{,}5 + 3\,v_2' \Rightarrow v_2' = 1{,}5\ \text{m/s}$.

$$e = \frac{v_2' - v_1'}{v_1 - v_2} = \frac{1{,}5 - (-0{,}5)}{4 - 0} = \frac{2}{4} = 0{,}5$$

**Resposta:** $0{,}5$.
---check---
((4 - (-0.5)) / 3 + 0.5) / 4
:::

:::question col-17 numeric hard colisoes answer=4 lessons=colisoes
Um corpo de $2\ \text{kg}$ a $6\ \text{m/s}$ colide frontalmente, de forma perfeitamente elástica, com outro corpo em repouso. Depois do choque, o corpo de $2\ \text{kg}$ volta com $2\ \text{m/s}$. Qual é a massa do corpo que estava em repouso, em $\text{kg}$?
---hints---
- Em uma colisão elástica com o alvo em repouso, vale $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$.
- Com sentido positivo inicial, $v_1' = -2\ \text{m/s}$. Monte $-2 = \dfrac{2 - m_2}{2 + m_2}\cdot 6$.
- Multiplique em cruz: $-2\,(2 + m_2) = 6\,(2 - m_2)$ e isole $m_2$.
---resolution---
$$-2\,(2 + m_2) = 6\,(2 - m_2) \quad\Rightarrow\quad -4 - 2\,m_2 = 12 - 6\,m_2 \quad\Rightarrow\quad 4\,m_2 = 16$$

$$m_2 = 4\ \text{kg}$$

Conferência: $v_2' = \dfrac{2\cdot 2}{2 + 4}\cdot 6 = 4\ \text{m/s}$, e $2\cdot 6 = 2\cdot(-2) + 4\cdot 4 = 12$. Correto.

**Resposta:** $4\ \text{kg}$.
---check---
2 * (6 + 2) / (6 - 2)
:::

:::question col-18 multiple_choice medium colisoes lessons=colisoes
Em uma colisão frontal perfeitamente elástica, o corpo incidente atinge outro, em repouso, e fica parado depois do choque. Pode-se concluir que:
---options---
- [ ] o corpo que estava em repouso tem massa muito maior que a do incidente.
- [ ] o corpo que estava em repouso tem massa muito menor que a do incidente.
- [ ] a colisão não conserva a quantidade de movimento.
- [x] os dois corpos têm massas iguais.
---hints---
- Se o corpo incidente para, $v_1' = 0$.
- Use $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$ para colisão elástica com o alvo em repouso.
- Para que $v_1' = 0$ é preciso que o numerador $m_1 - m_2$ seja nulo.
---resolution---
Na colisão elástica com alvo em repouso, $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$. Para $v_1' = 0$ com $v_1 \ne 0$, deve-se ter $m_1 = m_2$. A quantidade de movimento se conserva sempre; nada se pode concluir contra isso.

**Resposta:** os dois corpos têm massas iguais.
:::

:::question col-19 ordering easy colisoes lessons=colisoes
Um mesmo choque frontal é repetido com diferentes pares de superfícies. Ordene os coeficientes de restituição abaixo do que **dissipa mais energia cinética** para o que **dissipa menos**.
---options---
- $e = 0$
- $e = 0{,}3$
- $e = 0{,}7$
- $e = 1$
---hints---
- Quanto menor $e$, menor a velocidade de afastamento depois do choque.
- $e = 0$ corresponde aos corpos que seguem juntos; $e = 1$, à colisão elástica.
- A perda de energia cinética diminui à medida que $e$ aumenta, até se anular em $e = 1$.
---resolution---
A velocidade relativa de afastamento é $e$ vezes a de aproximação, e a energia dissipada diminui quando $e$ aumenta: é máxima para $e = 0$ (perfeitamente inelástica) e nula para $e = 1$ (perfeitamente elástica).

**Resposta:** $e = 0$, $e = 0{,}3$, $e = 0{,}7$, $e = 1$.
:::

:::question col-20 short_text easy colisoes lessons=colisoes
Como se chama a colisão em que a energia cinética total do sistema se conserva? (Responda com o tipo de colisão.)
---hints---
- É o caso em que o coeficiente de restituição vale $1$.
- O nome tem relação com a ideia de os corpos "voltarem" sem perder nada.
- O tipo começa com a letra "e" e é o oposto do tipo "inelástica".
---answers---
- perfeitamente elástica
- Perfeitamente elástica
- colisão perfeitamente elástica
- elástica
- Elástica
- colisão elástica
---resolution---
É a colisão **perfeitamente elástica**, em que $e = 1$ e a energia cinética total se conserva, além da quantidade de movimento.

**Resposta:** perfeitamente elástica.
:::

:::question col-21 numeric hard colisoes answer=4 lessons=colisoes
Um corpo de $1\ \text{kg}$ a $6\ \text{m/s}$ alcança outro, de $2\ \text{kg}$, que se move a $2\ \text{m/s}$ no mesmo sentido. A colisão é frontal, com $e = 0{,}5$. Qual é a velocidade do corpo de $2\ \text{kg}$ depois do choque, em $\text{m/s}$?
---hints---
- A quantidade de movimento antes vale $1\cdot 6 + 2\cdot 2 = 10\ \text{kg}\cdot\text{m/s}$.
- A velocidade relativa de aproximação é $6 - 2 = 4$, então a de afastamento é $0{,}5\cdot 4 = 2$: $v_2' - v_1' = 2$.
- Substitua $v_1' = v_2' - 2$ em $v_1' + 2\,v_2' = 10$.
---resolution---
Quantidade de movimento: $v_1' + 2\,v_2' = 10$. Restituição: $v_2' - v_1' = 0{,}5\cdot(6 - 2) = 2$.

$$v_2' - 2 + 2\,v_2' = 10 \quad\Rightarrow\quad 3\,v_2' = 12 \quad\Rightarrow\quad v_2' = 4\ \text{m/s}$$

(E $v_1' = 2\ \text{m/s}$.) Conferência: $2 + 8 = 10$.

**Resposta:** $4\ \text{m/s}$.
---check---
(1 * 6 + 2 * 2 + 1 * 0.5 * (6 - 2)) / (1 + 2)
:::

:::question col-22 numeric hard colisoes answer=0.75 lessons=colisoes
Um corpo de massa $m$ colide e se engata em outro, em repouso, de massa $3m$. Que fração da energia cinética inicial é dissipada no choque?
---hints---
- Colisão perfeitamente inelástica: $m\,v = 4m\,v'$, logo $v' = v/4$.
- A energia inicial é $\dfrac{m\,v^2}{2}$ e a final é $\dfrac{4m\,v'^2}{2}$.
- Final: $\dfrac{4m}{2}\cdot\dfrac{v^2}{16} = \dfrac{m\,v^2}{8}$. Compare com a inicial.
---resolution---
$$v' = \frac{m\,v}{4m} = \frac{v}{4} \qquad E_{depois} = \frac{4m}{2}\cdot\frac{v^2}{16} = \frac{m\,v^2}{8} \qquad E_{antes} = \frac{m\,v^2}{2}$$

$$\frac{E_{antes} - E_{depois}}{E_{antes}} = 1 - \frac{1/8}{1/2} = 1 - \frac{1}{4} = 0{,}75$$

Em geral, a fração dissipada é $\dfrac{m_2}{m_1 + m_2} = \dfrac{3}{4}$.

**Resposta:** $0{,}75$ (isto é, $75\%$).
---check---
3 / (1 + 3)
:::
