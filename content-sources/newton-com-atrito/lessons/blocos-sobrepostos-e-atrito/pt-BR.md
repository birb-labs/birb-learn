---
title: Blocos sobrepostos e atrito
---

:::text
## O atrito como causa do movimento

Quando um bloco $A$ está sobre outro bloco $B$ e $B$ é acelerado, quem arrasta $A$? Não há fio nem empurrão: a única força horizontal sobre $A$ é o **atrito** de $B$. Esse é um exemplo em que o atrito não "freia", mas **acelera**.

Pela terceira lei, $A$ também age sobre $B$ com um atrito igual e oposto. Então:

- No bloco de cima, o atrito tem o sentido da aceleração.
- No bloco de baixo, o atrito da face superior se opõe ao movimento, como uma carga.

Se o bloco de cima acompanha o de baixo sem escorregar, os dois têm a **mesma aceleração** $a$, e o atrito sobre $A$ é estático:

$$f_e = m_A\,a \;\le\; \mu_e\,m_A\,g$$
:::

:::text
## A aceleração máxima sem escorregamento

Da desigualdade acima, a maior aceleração que o atrito estático consegue transmitir ao bloco de cima é

$$\boxed{a_{\max} = \mu_e\,g}$$

independente da massa de $A$. É a aceleração máxima de uma caixa solta na carroceria de um caminhão: se o caminhão acelerar ou frear mais forte que $\mu_e g$, a caixa escorrega em relação à carroceria.

Se o piso sob $B$ não tem atrito, a maior força que pode ser aplicada a $B$ para que os dois se movam juntos é

$$F_{\max} = (m_A + m_B)\,\mu_e\,g$$

Acima desse valor, $A$ **escorrega** sobre $B$ e o atrito entre eles passa a ser o cinético, $\mu_c\,m_A\,g$, constante, de modo que as duas acelerações ficam diferentes:

$$a_A = \mu_c\,g, \qquad a_B = \frac{F - \mu_c\,m_A\,g}{m_B}$$
:::

:::solved_exercise Exercício resolvido 1: caixa na carroceria
Uma caixa está solta na carroceria de um caminhão, com $\mu_e = 0{,}40$ entre ela e o piso da carroceria. Qual é a maior aceleração do caminhão para a caixa não escorregar? Qual é a menor distância de frenagem de um caminhão a $72\ \text{km/h}$ sem que a caixa deslize, em frenagem uniforme? ($g = 10\ \text{m/s}^2$.)
---resolution---
$$a_{\max} = \mu_e\,g = 0{,}40\cdot 10 = 4\ \text{m/s}^2$$

Na frenagem, o mesmo limite vale para a desaceleração. A velocidade é $72/3{,}6 = 20\ \text{m/s}$:

$$d_{\min} = \frac{v^2}{2\,a_{\max}} = \frac{400}{8} = 50\ \text{m}$$

**Resposta:** $4\ \text{m/s}^2$ e $50\ \text{m}$.
:::

:::solved_exercise Exercício resolvido 2: a força máxima
O bloco $A$ ($2\ \text{kg}$) está sobre o bloco $B$ ($8\ \text{kg}$), que pode deslizar sem atrito sobre uma mesa. O coeficiente de atrito estático entre $A$ e $B$ é $0{,}30$. Qual é a maior força horizontal que pode ser aplicada em $B$ sem que $A$ escorregue sobre ele? ($g = 10\ \text{m/s}^2$.)
---resolution---
Aceleração máxima do conjunto: $a_{\max} = \mu_e g = 0{,}30\cdot 10 = 3\ \text{m/s}^2$.

Com os dois juntos, a única força horizontal externa é $F$:

$$F_{\max} = (m_A + m_B)\,a_{\max} = 10\cdot 3 = 30\ \text{N}$$

**Resposta:** $30\ \text{N}$.
:::

:::solved_exercise Exercício resolvido 3: o bloco de cima escorrega
Na situação anterior, a força aplicada em $B$ é $50\ \text{N}$ e o atrito cinético entre $A$ e $B$ é $\mu_c = 0{,}30$. Determine as acelerações de $A$ e de $B$.
---resolution---
Como $50 > 30$, $A$ escorrega. O atrito entre os blocos é cinético:

$$f = \mu_c\,m_A\,g = 0{,}30\cdot 20 = 6\ \text{N}$$

Bloco $A$ (o atrito o acelera para a frente): $a_A = 6/2 = 3\ \text{m/s}^2$.

Bloco $B$ (a força o puxa e o atrito de $A$ o freia): $a_B = (50 - 6)/8 = 5{,}5\ \text{m/s}^2$.

**Resposta:** $a_A = 3\ \text{m/s}^2$ e $a_B = 5{,}5\ \text{m/s}^2$. Como $a_B > a_A$, $B$ escorrega para a frente por baixo de $A$.
:::

:::text
## E se a força for aplicada ao bloco de cima?

Se a força $F$ puxa $A$ (o de cima) e o piso não tem atrito, o atrito de $A$ sobre $B$ é o único que acelera $B$. Os dois seguem juntos enquanto a aceleração de $B$, que é $f/m_B$, puder ser fornecida pelo atrito: $f \le \mu_e m_A g$. O raciocínio é o mesmo: isole $B$, calcule a maior aceleração que o atrito permite e aplique a segunda lei ao conjunto.

Se o piso **tiver** atrito, inclua o atrito do piso sobre $B$ (com a normal $N = (m_A + m_B)g$, pois o piso sustenta os dois blocos) na equação do conjunto.
:::

:::curiosity A toalha de mesa
O truque de puxar a toalha de baixo dos pratos funciona porque o atrito cinético é pequeno e atua por um tempo muito curto: o impulso transmitido aos pratos é quase nulo e eles mal se movem. Quanto mais rápido o puxão, menor o tempo de atuação do atrito e menor a velocidade final dos pratos.
:::
