---
title: Colisões
---

:::text
## O que é uma colisão

Uma **colisão** é uma interação muito breve e muito intensa entre dois ou mais corpos. Durante o contato, as forças que os corpos trocam entre si são muito maiores que quaisquer forças externas (peso, atrito com o chão). Por isso, o sistema formado pelos corpos que colidem pode ser tratado como **isolado**:

$$\boxed{\vec Q_{antes} = \vec Q_{depois}}$$

A quantidade de movimento total **sempre** se conserva em uma colisão. A energia cinética, por outro lado, pode ou não se conservar, e é isso que separa os tipos de colisão. Estudaremos colisões **frontais** (unidimensionais), em que os corpos se movem sobre a mesma reta.
:::

:::text
## O coeficiente de restituição

Em uma colisão frontal, a velocidade com que os corpos se **aproximam** antes do choque e a velocidade com que se **afastam** depois definem o **coeficiente de restituição** $e$:

$$e = \frac{v_{afastamento}}{v_{aproximacao}} = \frac{|v_2' - v_1'|}{|v_1 - v_2|}$$

em que $v_1$ e $v_2$ são as velocidades antes e $v_1'$ e $v_2'$ são as velocidades depois do choque. Ele varia entre $0$ e $1$ e mede o quanto os corpos "voltam" depois da colisão.

| Tipo de colisão | $e$ | Energia cinética | O que acontece |
|---|---|---|---|
| **Perfeitamente elástica** | $e = 1$ | se conserva | os corpos se afastam com a mesma velocidade relativa com que se aproximaram |
| **Parcialmente elástica** | $0 < e < 1$ | diminui | parte da energia se transforma em calor, som e deformação |
| **Perfeitamente inelástica** | $e = 0$ | a perda é máxima | os corpos permanecem **juntos** depois do choque |

As colisões do cotidiano (bolas de bilhar, carros) são parcialmente elásticas. A colisão elástica perfeita é uma idealização, boa para choques entre partículas e para bolas de aço ou de bilhar.
:::

:::solved_exercise Exercício resolvido 1: carrinhos que se engatam
Um carrinho de $2{,}0\ \text{kg}$ a $3{,}0\ \text{m/s}$ colide com outro, de $1{,}0\ \text{kg}$, em repouso, e os dois ficam engatados (colisão perfeitamente inelástica). Determine a velocidade final do conjunto e a energia cinética dissipada.
---resolution---
Conservação da quantidade de movimento, com os corpos juntos depois do choque (mesma velocidade $v'$):

$$2{,}0\cdot 3{,}0 + 1{,}0\cdot 0 = (2{,}0 + 1{,}0)\,v' \quad\Rightarrow\quad v' = \frac{6{,}0}{3{,}0} = 2{,}0\ \text{m/s}$$

Energia cinética antes e depois:

$$E_{c,antes} = \frac{2{,}0\cdot 3{,}0^2}{2} = 9{,}0\ \text{J} \qquad E_{c,depois} = \frac{3{,}0\cdot 2{,}0^2}{2} = 6{,}0\ \text{J}$$

$$E_{dissipada} = 9{,}0 - 6{,}0 = 3{,}0\ \text{J}$$

**Resposta:** $v' = 2{,}0\ \text{m/s}$ e $3{,}0\ \text{J}$ dissipados.
:::

:::solved_exercise Exercício resolvido 2: bolas de bilhar
Uma bola de bilhar de $0{,}20\ \text{kg}$ a $4{,}0\ \text{m/s}$ colide frontalmente com outra, idêntica, em repouso, em uma colisão perfeitamente elástica. Quais são as velocidades depois do choque?
---resolution---
Conservação da quantidade de movimento (massas iguais, $m$):

$$m\cdot 4{,}0 + 0 = m\,v_1' + m\,v_2' \quad\Rightarrow\quad v_1' + v_2' = 4{,}0$$

Colisão elástica ($e = 1$): a velocidade relativa se mantém.

$$v_2' - v_1' = 4{,}0 - 0 = 4{,}0$$

Somando as duas equações: $2\,v_2' = 8{,}0$, logo $v_2' = 4{,}0\ \text{m/s}$ e $v_1' = 0$.

**Resposta:** a primeira bola para, e a segunda sai com $4{,}0\ \text{m/s}$: em uma colisão elástica frontal entre massas iguais, os corpos **trocam de velocidade**.
:::

:::simulator collision-1d {"m1":2,"v1":3,"m2":1,"v2":0,"e":0.5}
Colisões elásticas e inelásticas
Varie o coeficiente de restituição de 1 (elástica) até 0 (perfeitamente inelástica) e observe as velocidades finais, a energia dissipada e a conservação da quantidade de movimento. Teste também massas iguais: com e igual a 1 elas trocam de velocidade, como no exercício das bolas de bilhar.
:::

:::solved_exercise Exercício resolvido 3: uma colisão parcialmente elástica
Um corpo de $2{,}0\ \text{kg}$ a $3{,}0\ \text{m/s}$ colide frontalmente com outro de $1{,}0\ \text{kg}$ em repouso, com coeficiente de restituição $e = 0{,}5$. Determine as velocidades depois do choque e a energia dissipada.
---resolution---
Conservação da quantidade de movimento:

$$2{,}0\cdot 3{,}0 = 2{,}0\,v_1' + 1{,}0\,v_2' \quad\Rightarrow\quad 2\,v_1' + v_2' = 6$$

Coeficiente de restituição: $v_2' - v_1' = e\,(v_1 - v_2) = 0{,}5\cdot 3{,}0 = 1{,}5$.

Subtraindo: da segunda, $v_2' = v_1' + 1{,}5$. Substituindo na primeira:

$$2\,v_1' + v_1' + 1{,}5 = 6 \quad\Rightarrow\quad 3\,v_1' = 4{,}5 \quad\Rightarrow\quad v_1' = 1{,}5\ \text{m/s}, \qquad v_2' = 3{,}0\ \text{m/s}$$

Energia dissipada:

$$E_{antes} = \frac{2{,}0\cdot 3{,}0^2}{2} = 9{,}0\ \text{J} \qquad E_{depois} = \frac{2{,}0\cdot 1{,}5^2}{2} + \frac{1{,}0\cdot 3{,}0^2}{2} = 2{,}25 + 4{,}5 = 6{,}75\ \text{J}$$

$$E_{dissipada} = 9{,}0 - 6{,}75 = 2{,}25\ \text{J}$$

**Resposta:** $v_1' = 1{,}5\ \text{m/s}$, $v_2' = 3{,}0\ \text{m/s}$ e $2{,}25\ \text{J}$ dissipados.
:::

:::solved_exercise Exercício resolvido 4: o coeficiente de restituição de uma bola
Uma bola é solta de $1{,}0\ \text{m}$ de altura e, depois de quicar no chão, sobe até $0{,}64\ \text{m}$. Qual é o coeficiente de restituição entre a bola e o chão?
---resolution---
O chão está em repouso e não se move ($v_2 = v_2' = 0$), então $e = v'/v$, a razão entre a velocidade imediatamente depois e a imediatamente antes do choque.

Em uma queda livre de altura $h$, a velocidade na base é $v = \sqrt{2\,g\,h}$. Então:

$$e = \frac{v'}{v} = \frac{\sqrt{2\,g\,h'}}{\sqrt{2\,g\,h}} = \sqrt{\frac{h'}{h}} = \sqrt{\frac{0{,}64}{1{,}0}} = 0{,}8$$

**Resposta:** $e = 0{,}8$. Dica prática: medindo a altura de subida e a de queda, é fácil determinar o coeficiente de restituição.
:::

:::real_world_application Testes de colisão e o "berço de Newton"
Os carros são projetados para que a colisão seja o mais **inelástica** possível: a carroceria amassa, dissipando energia em vez de devolvê-la ao ocupante como um impacto elástico faria. O "berço de Newton", aquele brinquedo de esferas de aço penduradas, mostra o outro extremo: colisões quase elásticas, em que o impulso passa de esfera em esfera e a última sobe com a velocidade da primeira.
:::

:::curiosity Um projétil contra um cometa
Em 2005, a sonda Deep Impact lançou um projétil de cerca de $370\ \text{kg}$ contra o cometa Tempel 1, a cerca de $10{,}3\ \text{km/s}$, para estudar o seu interior. O núcleo do cometa tem uma massa gigantesca, de bilhões de toneladas, e quase não mudou sua velocidade: pela conservação da quantidade de movimento, a variação foi minúscula. Mas a energia da colisão foi suficiente para escavar uma cratera e lançar material visível pelos telescópios.
:::
