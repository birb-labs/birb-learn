---
title: Transmissão do Movimento Circular
---

:::text
## Polias, engrenagens e rodas ligadas

Bicicletas, relógios mecânicos, máquinas, câmbios de carro: em todos esses sistemas, um movimento circular é transmitido a outro por **polias** (ligadas por correias), **engrenagens** (dentes em contato) ou rodas presas ao mesmo eixo. Para resolver esses problemas, basta identificar **o que é igual** em cada tipo de ligação.

Existem dois casos fundamentais:

| Tipo de ligação | Grandeza igual | Grandezas diferentes |
|---|---|---|
| Rodas **ligadas por correia** ou **em contato** (engrenagens, rodas que se tocam) | **velocidade tangencial** $v$ | $\omega$, $f$, $T$ |
| Rodas **coaxiais** (no mesmo eixo) ou pontos do mesmo corpo rígido | **velocidade angular** $\omega$ (e $f$, $T$) | $v$ |
:::

:::text
## Ligação por correia ou por contato

Se uma correia não escorrega ao passar por duas polias, um ponto da correia tem a mesma velocidade ao longo de todo o seu comprimento. Logo, os pontos da borda das duas polias têm a mesma velocidade tangencial:

$$v_A = v_B \quad\Rightarrow\quad \omega_A R_A = \omega_B R_B \quad\Rightarrow\quad f_A R_A = f_B R_B$$

Ou seja, **o raio e a frequência são inversamente proporcionais**: a polia menor gira mais rápido.

O mesmo vale para duas engrenagens que se engrenam (e para duas rodas que se tocam sem deslizar). Para engrenagens, é mais prático usar o **número de dentes** $N$, que é proporcional ao raio (os dentes têm o mesmo tamanho):

$$f_A\,N_A = f_B\,N_B$$

Duas engrenagens em contato giram em **sentidos opostos**. Duas polias ligadas por uma correia "reta" giram no **mesmo sentido** (a correia cruzada inverte o sentido).
:::

:::solved_exercise Exercício resolvido 1: duas polias com correia
A polia A, de raio $10\ \text{cm}$, gira a $120\ \text{rpm}$ e move, por uma correia, a polia B, de raio $30\ \text{cm}$. Qual é a frequência da polia B, em rpm?
---resolution---
Com a correia sem deslizar, $v_A = v_B$:

$$f_A R_A = f_B R_B \quad\Rightarrow\quad f_B = f_A\cdot\frac{R_A}{R_B} = 120\cdot\frac{10}{30} = 40\ \text{rpm}$$

**Resposta:** $40\ \text{rpm}$. A polia maior gira mais devagar.
:::

:::solved_exercise Exercício resolvido 2: engrenagens
Uma engrenagem motora de $20$ dentes gira a $60\ \text{rpm}$ e engrena em outra de $15$ dentes. Qual é a frequência da segunda, em rpm?
---resolution---
$$f_1 N_1 = f_2 N_2 \quad\Rightarrow\quad f_2 = 60\cdot\frac{20}{15} = 80\ \text{rpm}$$

**Resposta:** $80\ \text{rpm}$, em sentido oposto ao da primeira.
:::

:::text
## Rodas coaxiais

Quando duas (ou mais) rodas estão presas ao **mesmo eixo**, elas formam um corpo rígido: dão a mesma volta no mesmo tempo. Portanto:

$$\omega_A = \omega_B \quad f_A = f_B \quad T_A = T_B \qquad\text{e}\qquad \frac{v_A}{R_A} = \frac{v_B}{R_B}$$

Aqui, a roda de maior raio tem maior velocidade tangencial.

Em sistemas combinados (por exemplo, a bicicleta), usa-se a regra em sequência: da coroa para a corrente (mesmo $v$), da coroa para a catraca por meio da corrente, e da catraca para a roda traseira (coaxiais, mesmo $\omega$).
:::

:::solved_exercise Exercício resolvido 3: a bicicleta
Em uma bicicleta, a coroa (presa aos pedais) tem raio de $10\ \text{cm}$, a catraca (presa à roda traseira) tem raio de $2{,}5\ \text{cm}$ e a roda traseira tem raio de $40\ \text{cm}$. O ciclista pedala com frequência de $1\ \text{Hz}$. Qual é a velocidade da bicicleta, em $\text{m/s}$? Use $\pi = 3$.
---resolution---
**Coroa e catraca (corrente):** mesmo $v$.

$$f_{coroa} R_{coroa} = f_{catraca} R_{catraca} \quad\Rightarrow\quad f_{catraca} = 1\cdot\frac{10}{2{,}5} = 4\ \text{Hz}$$

**Catraca e roda traseira (coaxiais):** mesma frequência, $f_{roda} = 4\ \text{Hz}$.

**Velocidade da bicicleta** (igual à velocidade da borda da roda, sem deslizamento):

$$v = 2\pi f_{roda} R_{roda} = 2\cdot 3\cdot 4\cdot 0{,}40 = 9{,}6\ \text{m/s}$$

**Resposta:** $9{,}6\ \text{m/s}$, ou cerca de $34{,}6\ \text{km/h}$.
:::

:::text
## Rodas que rolam sem deslizar

Uma roda que rola sem deslizar sobre o chão tem o ponto de contato momentaneamente parado em relação ao solo. O centro da roda anda com velocidade $v$ em relação ao solo, e a borda gira em torno do centro com a mesma velocidade tangencial $v$. Assim:

$$v_{veiculo} = \omega\,R_{roda}$$

Cada volta da roda desloca o veículo de $2\pi R$ (o perímetro). Esse é o princípio do **hodômetro** e do velocímetro de carros e bicicletas: eles contam voltas da roda e multiplicam pelo perímetro. Se o diâmetro do pneu é trocado, a leitura passa a ficar errada.
:::

:::solved_exercise Exercício resolvido 4: o hodômetro
Uma roda de raio $0{,}3\ \text{m}$ dá $1000$ voltas. Qual é a distância percorrida pelo veículo, em metros? Use $\pi = 3$.
---resolution---
Cada volta corresponde a $2\pi R = 2\cdot 3\cdot 0{,}3 = 1{,}8\ \text{m}$.

$$d = 1000\cdot 1{,}8 = 1800\ \text{m}$$

**Resposta:** $1800\ \text{m}$, isto é, $1{,}8\ \text{km}$.
:::

:::real_world_application Marchas da bicicleta
A bicicleta com marchas troca a combinação coroa e catraca. Com uma coroa grande e uma catraca pequena, cada pedalada gira a roda muitas vezes (velocidade alta, mas esforço grande). Com uma coroa pequena e uma catraca grande, a roda gira pouco por pedalada (marcha leve, boa para subida). Tudo se explica pela relação $f_A R_A = f_B R_B$.
:::

:::curiosity Os relógios mecânicos
Dentro de um relógio mecânico, uma série de engrenagens com números de dentes cuidadosamente escolhidos reduz a frequência do mecanismo regulador para que o ponteiro dos segundos dê uma volta por minuto e o das horas, uma a cada $12\ \text{horas}$. A razão entre os dois é $720$, e ela é obtida só com combinações de engrenagens: $f_A N_A = f_B N_B$.
:::
