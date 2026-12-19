---
title: Atrito em curvas e frenagem
---

:::text
## Frenagem: a distância de parada

Um carro que freia com as rodas travadas desliza, e a única força horizontal sobre ele é o atrito cinético da pista. Sendo $N = mg$ em pista horizontal:

$$a = \mu\,g, \qquad \text{(independente da massa)}$$

Pela equação de Torricelli, da velocidade $v$ até parar:

$$\boxed{d = \frac{v^2}{2\,\mu\,g}}$$

Duas consequências importantes:

- A distância é proporcional ao **quadrado** da velocidade: dobrar a velocidade multiplica a distância por $4$.
- Em pista molhada, $\mu$ cai e a distância cresce na mesma proporção.

Para freadas **sem travar** as rodas (ABS), o atrito é estático, e $\mu_e > \mu_c$ dá uma distância um pouco menor. A massa do carro não entra: um caminhão e um carro, com o mesmo $\mu$ e a mesma velocidade, derrapam a mesma distância (os freios do caminhão, porém, precisam de muito mais potência).
:::

:::solved_exercise Exercício resolvido 1: marcas de derrapagem
Um carro a $72\ \text{km/h}$ freia com as rodas travadas em uma pista com $\mu_c = 0{,}50$. Qual é a distância de derrapagem? ($g = 10\ \text{m/s}^2$.)
---resolution---
$v = 72/3{,}6 = 20\ \text{m/s}$ e $a = \mu g = 5\ \text{m/s}^2$.

$$d = \frac{v^2}{2\mu g} = \frac{400}{10} = 40\ \text{m}$$

**Resposta:** $40\ \text{m}$.
:::

:::solved_exercise Exercício resolvido 2: a velocidade a partir das marcas
Uma perícia mede $45\ \text{m}$ de marcas de frenagem em uma pista com $\mu_c = 0{,}40$. Qual era a velocidade inicial do carro, em $\text{m/s}$?
---resolution---
De $d = v^2/(2\mu g)$:

$$v = \sqrt{2\,\mu\,g\,d} = \sqrt{2\cdot 0{,}40\cdot 10\cdot 45} = \sqrt{360} \approx 19\ \text{m/s}$$

Em outras palavras, perto de $68\ \text{km/h}$. (Se o carro ainda tinha velocidade ao bater, o valor real era maior.)

**Resposta:** cerca de $19\ \text{m/s}$.
:::

:::simulator work-energy-block {"mass":2,"initialSpeed":10,"force":0,"mu":0.5,"distance":10,"g":10}
Bloco freado pelo atrito
Com $F = 0$, $\mu = 0{,}5$ e velocidade inicial de $10\ \text{m/s}$, o bloco para em $10\ \text{m}$. Aumente $\mu$ e a distância diminui; dobre a velocidade inicial e veja a distância quadruplicar. O trabalho do atrito é negativo e igual à energia cinética perdida.
:::

:::text
## Atrito e energia, em uma linha

O atrito cinético realiza trabalho negativo, $W_{at} = -\mu\,m\,g\,d$, e esse trabalho é exatamente a energia cinética perdida na frenagem:

$$\mu\,m\,g\,d = \tfrac12\,m\,v^2 \;\Rightarrow\; d = \frac{v^2}{2\mu g}$$

É a mesma fórmula, obtida pelo teorema da energia cinética. A energia "perdida" vira calor nas superfícies e nos pneus.
:::

:::text
## Curvas planas: o atrito é a força centrípeta

Para um carro fazer uma curva de raio $R$, precisa de uma força resultante apontando para o centro: a **força centrípeta**. Em uma pista **plana**, a única força horizontal disponível é o atrito **estático** dos pneus com o chão. No limite:

$$\mu_e\,m\,g = \frac{m\,v^2}{R} \;\Rightarrow\; \boxed{v_{\max} = \sqrt{\mu_e\,g\,R}}$$

- A massa novamente não aparece.
- Acima de $v_{\max}$, o atrito não é suficiente e o carro **derrapa para fora** da curva (ele continua em linha reta, tangente, por inércia).
- Reduzindo a velocidade à metade, o raio mínimo cai a $1/4$.

Em curvas **inclinadas** (sobrelevadas), parte da força centrípeta vem da normal, e o atrito completa o que faltar. Há, inclusive, uma velocidade ideal em que o atrito nem seria necessário, assunto da dinâmica do movimento circular.
:::

:::solved_exercise Exercício resolvido 3: velocidade máxima na curva
Qual é a maior velocidade com que um carro pode fazer uma curva plana de raio $225\ \text{m}$, sendo $\mu_e = 0{,}40$ entre os pneus e a pista? ($g = 10\ \text{m/s}^2$.)
---resolution---
$$v_{\max} = \sqrt{\mu_e\,g\,R} = \sqrt{0{,}40\cdot 10\cdot 225} = \sqrt{900} = 30\ \text{m/s}$$

Isso corresponde a $108\ \text{km/h}$.

**Resposta:** $30\ \text{m/s}$.
:::

:::text
## Velocidade terminal (apenas a ideia)

Quando um corpo cai no ar (ou em um fluido), surge uma força de resistência que **cresce com a velocidade**. Ela é diferente do atrito de contato entre sólidos, mas segue a mesma lógica: se opõe ao movimento. Conforme a velocidade aumenta, a resistência cresce até igualar o peso. Nesse momento, a resultante é nula, a aceleração é zero e o corpo cai com **velocidade constante**, a **velocidade terminal**. Um paraquedista de braços abertos tem terminal menor que de cabeça para baixo, pois a área aumenta a resistência.
:::
