:::question dim-23 multiple_choice easy colisoes lessons=colisoes
Em uma colisão **perfeitamente inelástica**:
---options---
- [ ] os corpos trocam de velocidade.
- [ ] a energia cinética total se conserva.
- [x] os corpos permanecem juntos depois do choque.
- [ ] a quantidade de movimento total não se conserva.
---hints---
- O coeficiente de restituição de uma colisão perfeitamente inelástica é $e = 0$.
- Com $e = 0$, a velocidade de afastamento é zero.
- Se os corpos não se afastam um do outro depois do choque, o que se pode dizer de suas velocidades?
---resolution---
Na colisão perfeitamente inelástica, $e = 0$: a velocidade relativa de afastamento é nula, e os corpos seguem **juntos**, com a mesma velocidade. A perda de energia cinética é máxima, mas a quantidade de movimento sempre se conserva.

**Resposta:** os corpos permanecem juntos depois do choque.
:::

:::question dim-24 numeric medium colisoes answer=2 lessons=colisoes
Um carrinho de $2\ \text{kg}$ a $4\ \text{m/s}$ colide com outro, de $2\ \text{kg}$, em repouso, e os dois ficam engatados. Qual é a velocidade do conjunto, em $\text{m/s}$?
---hints---
- É uma colisão perfeitamente inelástica: depois do choque, os dois têm a mesma velocidade $v'$.
- Conserve a quantidade de movimento: $m_1v_1 + m_2v_2 = (m_1 + m_2)\,v'$.
- $2\cdot 4 + 0 = 4\,v'$.
---resolution---
$$2\cdot 4 + 2\cdot 0 = (2 + 2)\,v' \quad\Rightarrow\quad v' = \frac{8}{4} = 2\ \text{m/s}$$

**Resposta:** $2\ \text{m/s}$.
---check---
(2 * 4 + 2 * 0) / (2 + 2)
:::

:::question dim-25 numeric medium colisoes answer=8 lessons=colisoes
No choque do exercício anterior (carrinhos de $2\ \text{kg}$ e $2\ \text{kg}$, que se engatam; o primeiro chega a $4\ \text{m/s}$ e o conjunto sai a $2\ \text{m/s}$), quanta energia cinética, em joules, é dissipada?
---hints---
- Calcule a energia cinética total antes e depois, e subtraia.
- $E_c = \dfrac{m\,v^2}{2}$. Antes, só o primeiro carrinho se move.
- Antes: $\dfrac{2\cdot 4^2}{2}$. Depois: $\dfrac{4\cdot 2^2}{2}$.
---resolution---
$$E_{antes} = \frac{2\cdot 4^2}{2} = 16\ \text{J} \qquad E_{depois} = \frac{4\cdot 2^2}{2} = 8\ \text{J}$$

$$E_{dissipada} = 16 - 8 = 8\ \text{J}$$

**Resposta:** $8\ \text{J}$.
---check---
(2 * 4 ** 2) / 2 - (4 * 2 ** 2) / 2
:::

:::question dim-26 numeric medium colisoes answer=6 lessons=colisoes
Uma bola de $0{,}5\ \text{kg}$ a $6\ \text{m/s}$ colide frontalmente com outra, idêntica, em repouso, em uma colisão perfeitamente elástica. Qual é a velocidade da segunda bola depois do choque, em $\text{m/s}$?
---hints---
- Em uma colisão elástica entre massas iguais, existe um resultado simples sobre as velocidades.
- Conserve a quantidade de movimento e use $e = 1$: a velocidade relativa se mantém em módulo.
- As duas bolas **trocam de velocidade**: a primeira para e a segunda sai com a velocidade que a primeira tinha.
---resolution---
Quantidade de movimento: $v_1' + v_2' = 6$. Elasticidade ($e = 1$): $v_2' - v_1' = 6 - 0 = 6$. Somando: $2\,v_2' = 12$, logo $v_2' = 6\ \text{m/s}$ e $v_1' = 0$.

**Resposta:** $6\ \text{m/s}$.
---check---
6
:::

:::question dim-27 numeric medium colisoes answer=0.8 lessons=colisoes
Uma bola é solta de $2{,}0\ \text{m}$ de altura e, depois de quicar no chão, sobe até $1{,}28\ \text{m}$. Qual é o coeficiente de restituição entre a bola e o chão?
---hints---
- Como o chão está parado, $e$ é a razão entre a velocidade imediatamente depois e a imediatamente antes do choque.
- A velocidade na base é proporcional à raiz da altura: $v = \sqrt{2\,g\,h}$.
- $e = \sqrt{h'/h} = \sqrt{1{,}28/2{,}0}$.
---resolution---
$$e = \frac{v'}{v} = \sqrt{\frac{h'}{h}} = \sqrt{\frac{1{,}28}{2{,}0}} = \sqrt{0{,}64} = 0{,}8$$

**Resposta:** $0{,}8$.
---check---
Math.sqrt(1.28 / 2.0)
:::

:::question dim-28 numeric hard colisoes answer=3 lessons=colisoes
Um corpo de $2\ \text{kg}$ a $3\ \text{m/s}$ colide frontalmente com outro, de $1\ \text{kg}$, em repouso, com coeficiente de restituição $e = 0{,}5$. Qual é a velocidade do corpo de $1\ \text{kg}$ depois do choque, em $\text{m/s}$?
---hints---
- Há duas incógnitas, $v_1'$ e $v_2'$, e duas equações: conservação da quantidade de movimento e definição de $e$.
- $2\,v_1' + v_2' = 6$ e $v_2' - v_1' = e\,(v_1 - v_2) = 1{,}5$.
- Da segunda, $v_2' = v_1' + 1{,}5$. Substitua na primeira e resolva para $v_1'$; depois obtenha $v_2'$.
---resolution---
Quantidade de movimento: $2\cdot 3 = 2\,v_1' + v_2'$, ou seja, $2\,v_1' + v_2' = 6$.

Restituição: $v_2' - v_1' = 0{,}5\cdot(3 - 0) = 1{,}5$.

Substituindo $v_2' = v_1' + 1{,}5$: $3\,v_1' + 1{,}5 = 6$, então $v_1' = 1{,}5\ \text{m/s}$ e $v_2' = 3\ \text{m/s}$.

**Resposta:** $3\ \text{m/s}$.
---check---
(1 + 0.5) * 2 * 3 / (2 + 1)
:::

:::question dim-29 true_false medium colisoes answer=true lessons=colisoes
Verdadeiro ou falso: em qualquer colisão entre dois corpos, elástica ou não, a quantidade de movimento total do sistema se conserva.
---hints---
- Durante o choque, as forças internas são muito mais intensas que as externas.
- Por isso, o sistema formado pelos corpos que colidem pode ser tratado como isolado.
- O que se conserva em um sistema isolado: a quantidade de movimento, a energia cinética, ou ambas?
---resolution---
Em uma colisão, as forças internas são muito mais intensas que as externas durante o intervalo do choque, então o sistema pode ser tratado como isolado, e a quantidade de movimento total **sempre** se conserva. A energia cinética só se conserva nas colisões elásticas.

**Resposta:** verdadeiro.
:::

:::question dim-30 matching medium colisoes lessons=colisoes
Associe cada tipo de colisão ao seu coeficiente de restituição.
---pairs---
- Perfeitamente elástica ||| $e = 1$
- Parcialmente elástica ||| $0 < e < 1$
- Perfeitamente inelástica ||| $e = 0$
---hints---
- O coeficiente $e$ mede a razão entre a velocidade de afastamento e a de aproximação.
- Se os corpos se afastam com a mesma velocidade relativa com que se aproximaram, $e$ vale $1$. Se não se afastam, vale $0$.
- A colisão parcialmente elástica fica entre os dois extremos.
---resolution---
- **Perfeitamente elástica:** a energia cinética se conserva e a velocidade relativa se mantém, logo $e = 1$.
- **Parcialmente elástica:** parte da energia se dissipa, com $0 < e < 1$.
- **Perfeitamente inelástica:** os corpos seguem juntos e a dissipação é máxima, com $e = 0$.
:::

:::question dim-31 numeric hard colisoes answer=2 lessons=colisoes
Um vagão de $20\,000\ \text{kg}$ a $3\ \text{m/s}$ colide com outro, de $10\,000\ \text{kg}$, parado, e eles se engatam. Qual é a velocidade do conjunto, em $\text{m/s}$?
---hints---
- É uma colisão perfeitamente inelástica: depois do choque, a velocidade é a mesma para os dois.
- $m_1v_1 = (m_1 + m_2)\,v'$.
- $20\,000\cdot 3 = 30\,000\cdot v'$.
---resolution---
$$20\,000\cdot 3 = (20\,000 + 10\,000)\,v' \quad\Rightarrow\quad v' = \frac{60\,000}{30\,000} = 2\ \text{m/s}$$

**Resposta:** $2\ \text{m/s}$.
---check---
20000 * 3 / (20000 + 10000)
:::

:::question dim-32 numeric medium colisoes answer=5 lessons=colisoes
Um carro de $1000\ \text{kg}$ a $20\ \text{m/s}$ bate na traseira de um caminhão de $3000\ \text{kg}$ parado, e os dois seguem juntos. Qual é a velocidade do conjunto, em $\text{m/s}$?
---hints---
- Os veículos seguem juntos: colisão perfeitamente inelástica.
- Conserve a quantidade de movimento. O caminhão estava parado.
- $1000\cdot 20 = (1000 + 3000)\cdot v'$.
---resolution---
$$1000\cdot 20 = 4000\cdot v' \quad\Rightarrow\quad v' = \frac{20\,000}{4000} = 5\ \text{m/s}$$

**Resposta:** $5\ \text{m/s}$.
---check---
1000 * 20 / (1000 + 3000)
:::

:::question dim-33 numeric hard colisoes answer=4 lessons=colisoes
Um corpo de $1\ \text{kg}$ a $6\ \text{m/s}$ colide frontalmente, em uma colisão perfeitamente elástica, com outro de $2\ \text{kg}$ em repouso. Qual é a velocidade do corpo de $2\ \text{kg}$ depois do choque, em $\text{m/s}$?
---hints---
- Colisão elástica: conserva-se a quantidade de movimento e vale $e = 1$.
- $1\cdot 6 = 1\,v_1' + 2\,v_2'$ e $v_2' - v_1' = 6$.
- Da segunda, $v_1' = v_2' - 6$. Substitua na primeira e isole $v_2'$.
---resolution---
Quantidade de movimento: $v_1' + 2\,v_2' = 6$. Restituição: $v_2' - v_1' = 6 \Rightarrow v_1' = v_2' - 6$.

$$v_2' - 6 + 2\,v_2' = 6 \quad\Rightarrow\quad 3\,v_2' = 12 \quad\Rightarrow\quad v_2' = 4\ \text{m/s}$$

(E $v_1' = -2\ \text{m/s}$: o corpo leve volta.)

**Resposta:** $4\ \text{m/s}$.
---check---
2 * 1 * 6 / (1 + 2)
:::

:::question dim-34 multiple_choice hard colisoes lessons=colisoes
Em uma colisão inelástica entre dois corpos de um sistema isolado, qual das grandezas abaixo **não** se conserva?
---options---
- [ ] A quantidade de movimento total.
- [x] A energia cinética total.
- [ ] A massa total.
- [ ] A energia total, contando todas as formas de energia.
---hints---
- Em uma colisão inelástica, os corpos se deformam, esquentam e fazem barulho.
- Pense em para onde vai a energia que deixa de estar no movimento. Mas o sistema continua isolado.
- Em um sistema isolado, a quantidade de movimento, a massa e a energia total se conservam. Sobra uma grandeza que "vira" calor e deformação.
---resolution---
O sistema é isolado, então a quantidade de movimento total se conserva (e também a massa e a energia total). Mas parte da energia cinética é transformada em calor, som e deformação: **a energia cinética total diminui**.

**Resposta:** a energia cinética total.
:::
