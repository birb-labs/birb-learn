---
title: Velocidade Média e Aceleração
---

:::text
## Descrever o movimento

A cinemática estuda **como** os corpos se movem, sem se perguntar o motivo. Para isso usamos poucas grandezas: a **posição** $s$ (onde o corpo está sobre a trajetória), o **tempo** $t$, a **velocidade** $v$ (quão rápido a posição muda) e a **aceleração** $a$ (quão rápido a velocidade muda).

Nesta lição trabalhamos com movimentos em **linha reta**. Escolhemos uma origem, um sentido positivo para a trajetória, e a posição passa a ser um número com sinal: positivo de um lado da origem, negativo do outro.

## Velocidade média

A **velocidade escalar média** compara a variação da posição com o tempo gasto:

$$v_m = \frac{\Delta s}{\Delta t} = \frac{s_f - s_i}{t_f - t_i}$$

- No SI, a unidade é o $\text{m/s}$. Em estradas usamos $\text{km/h}$.
- Para converter: $1\ \text{m/s} = 3{,}6\ \text{km/h}$. De $\text{km/h}$ para $\text{m/s}$, **divida** por $3{,}6$; de $\text{m/s}$ para $\text{km/h}$, **multiplique** por $3{,}6$.
- O sinal de $v_m$ indica o sentido: positivo se o corpo avança no sentido da trajetória, negativo se recua.

A velocidade média não diz o que aconteceu no meio do caminho: dois carros podem ter a mesma $v_m$ e viagens muito diferentes. A velocidade que o velocímetro mostra a cada instante é a **velocidade instantânea**, que é o valor de $v_m$ quando o intervalo de tempo é muito pequeno.
:::

:::solved_exercise Exercício resolvido 1: viagem de carro
Um carro percorre $180\ \text{km}$ em $2{,}5\ \text{h}$. Qual é a sua velocidade média em $\text{km/h}$ e em $\text{m/s}$?
---resolution---
$$v_m = \frac{\Delta s}{\Delta t} = \frac{180}{2{,}5} = 72\ \text{km/h}$$

Convertendo para o SI:

$$v_m = \frac{72}{3{,}6} = 20\ \text{m/s}$$

**Resposta:** $72\ \text{km/h}$, ou $20\ \text{m/s}$.
:::

:::text
## Aceleração

Quando a velocidade de um corpo muda, dizemos que ele tem **aceleração**. A **aceleração escalar média** é a variação da velocidade dividida pelo tempo em que ela ocorreu:

$$a_m = \frac{\Delta v}{\Delta t} = \frac{v_f - v_i}{t_f - t_i}$$

- A unidade no SI é o $\text{m/s}^2$, que se lê "metros por segundo ao quadrado".
- $a = 3\ \text{m/s}^2$ significa que, **a cada segundo**, a velocidade aumenta $3\ \text{m/s}$ (ou diminui, se o sinal for negativo).
- Como $1\ \text{m/s} = 3{,}6\ \text{km/h}$, uma aceleração de $1\ \text{m/s}^2$ equivale a ganhar $3{,}6\ \text{km/h}$ a cada segundo.

**O sinal da aceleração** depende do sentido positivo escolhido, e **não** diz sozinho se o corpo está "acelerando" ou "freando". Isso depende de comparar o sinal de $a$ com o sinal de $v$, o que veremos na próxima lição.

Atenção ao vocabulário do dia a dia: em física, **frear** também é ter aceleração (uma aceleração contrária ao movimento). Só um corpo com velocidade constante tem aceleração nula.
:::

:::solved_exercise Exercício resolvido 2: da largada aos 72 km/h
Um carro parte do repouso e atinge $72\ \text{km/h}$ em $8\ \text{s}$. Qual é a sua aceleração média?
---resolution---
Convertendo a velocidade final: $72\ \text{km/h} = 20\ \text{m/s}$.

$$a_m = \frac{\Delta v}{\Delta t} = \frac{20 - 0}{8} = 2{,}5\ \text{m/s}^2$$

**Resposta:** $2{,}5\ \text{m/s}^2$, ou seja, o carro ganha $2{,}5\ \text{m/s}$ de velocidade a cada segundo.
:::

:::solved_exercise Exercício resolvido 3: frenagem
Um motociclista move-se a $30\ \text{m/s}$ e freia até parar em $6\ \text{s}$. Qual é a aceleração média, adotando o sentido do movimento como positivo?
---resolution---
$$a_m = \frac{v_f - v_i}{\Delta t} = \frac{0 - 30}{6} = -5\ \text{m/s}^2$$

O sinal negativo indica que a aceleração tem sentido **contrário** ao da velocidade, que é exatamente o que acontece ao frear.

**Resposta:** $-5\ \text{m/s}^2$.
:::

:::text
## Velocidade e aceleração: duas coisas diferentes

Os erros mais comuns do início da cinemática vêm de misturar as duas grandezas:

- **Velocidade grande não significa aceleração grande.** Um avião a $900\ \text{km/h}$ em cruzeiro tem aceleração nula.
- **Aceleração nula não significa repouso.** Significa velocidade constante, que pode ser diferente de zero.
- **Velocidade nula não significa aceleração nula.** Uma bola lançada para cima, no ponto mais alto, tem velocidade zero naquele instante, mas continua com a aceleração da gravidade.
- A aceleração mede a **rapidez com que a velocidade muda**, não a velocidade em si.

Quando a aceleração é constante e diferente de zero, temos o **movimento uniformemente variado**, o assunto das próximas lições.
:::

:::real_world_application De 0 a 100 km/h
Os fabricantes de carros informam o tempo para ir de $0$ a $100\ \text{km/h}$. Como $100\ \text{km/h} \approx 27{,}8\ \text{m/s}$, um carro que faz isso em $5\ \text{s}$ tem aceleração média de aproximadamente $27{,}8/5 \approx 5{,}6\ \text{m/s}^2$. Um carro popular, que leva $12\ \text{s}$, tem cerca de $2{,}3\ \text{m/s}^2$. Quanto menor o tempo para o mesmo $\Delta v$, maior a aceleração.
:::

:::curiosity A unidade "g"
Pilotos e astronautas medem aceleração em múltiplos de $g \approx 9{,}8\ \text{m/s}^2$, a aceleração da gravidade na superfície da Terra. Uma aceleração de $2\,g$ é aproximadamente $20\ \text{m/s}^2$. Em um lançamento de foguete os astronautas chegam a sentir cerca de $3\,g$, e alguns pilotos de caça suportam, por poucos segundos, mais de $8\,g$ com roupas especiais.
:::
