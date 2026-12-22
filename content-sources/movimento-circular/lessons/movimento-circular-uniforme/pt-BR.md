---
title: Movimento Circular Uniforme
---

:::text
## Movimentos que dão voltas

Ponteiros de relógio, rodas de bicicleta, ventiladores, discos de vinil, a roda-gigante e até os satélites ao redor da Terra têm algo em comum: seus pontos descrevem **circunferências**. Quando a trajetória é uma circunferência, dizemos que o movimento é **circular**.

Quando, além disso, o corpo percorre arcos iguais em intervalos de tempo iguais, ou seja, o **módulo** da velocidade não muda, o movimento é **circular uniforme** (MCU). É o movimento mais cobrado nos vestibulares e no ENEM entre os movimentos de rotação.

No MCU:

- a trajetória é uma circunferência de raio $R$ constante;
- o módulo da velocidade é constante;
- o movimento se repete a cada volta completa: ele é **periódico**.
:::

:::text
## Velocidade constante em módulo, mas não constante

Cuidado com uma armadilha clássica. Velocidade é uma grandeza **vetorial**. No MCU o módulo é constante, mas a **direção** muda a cada instante, porque o vetor velocidade é sempre **tangente** à circunferência no ponto onde o corpo está.

Como a velocidade vetorial varia, existe aceleração. No MCU:

- não há aceleração que mude o módulo da velocidade (a aceleração tangencial é nula);
- há uma aceleração que muda só a direção da velocidade e aponta para o **centro** da circunferência: a **aceleração centrípeta**, que estudaremos em uma lição própria.

Resumindo: **MCU não é movimento sem aceleração**. A velocidade é constante apenas em módulo.
:::

:::text
## Medindo posições em uma circunferência

Para descrever um corpo em movimento circular, usamos duas medidas equivalentes de "quanto ele andou":

| Grandeza | Símbolo | O que mede | Unidade (SI) |
|---|---|---|---|
| Espaço percorrido (arco) | $\Delta s$ | comprimento do arco percorrido | $\text{m}$ |
| Deslocamento angular | $\Delta\varphi$ | ângulo varrido pelo raio | $\text{rad}$ |

Elas se relacionam pela definição de **radiano**: um ângulo de $1\ \text{rad}$ é aquele que "abre" um arco de comprimento igual ao raio.

$$\Delta\varphi = \frac{\Delta s}{R} \qquad\Longleftrightarrow\qquad \Delta s = \Delta\varphi \cdot R$$

Uma volta completa corresponde a um arco de $2\pi R$ (o perímetro da circunferência) e, portanto, a um ângulo de:

$$\Delta\varphi = \frac{2\pi R}{R} = 2\pi\ \text{rad} = 360^\circ$$

A conversão entre graus e radianos usa a proporção $\pi\ \text{rad} = 180^\circ$.
:::

:::solved_exercise Exercício resolvido 1: de arco para ângulo
Um corpo percorre um arco de $6\ \text{m}$ em uma circunferência de raio $2\ \text{m}$. Qual é o deslocamento angular, em radianos? E em quantas voltas isso corresponde, adotando $\pi = 3$?
---resolution---
$$\Delta\varphi = \frac{\Delta s}{R} = \frac{6}{2} = 3\ \text{rad}$$

Uma volta tem $2\pi = 6\ \text{rad}$ (com $\pi = 3$). Então:

$$n = \frac{3}{6} = 0{,}5\ \text{volta}$$

**Resposta:** $3\ \text{rad}$, ou meia volta.
:::

:::solved_exercise Exercício resolvido 2: graus e radianos
Converta $90^\circ$, $60^\circ$ e $270^\circ$ para radianos, em função de $\pi$.
---resolution---
Use $\varphi_{rad} = \varphi_{graus}\cdot\dfrac{\pi}{180}$:

$$90^\circ = \frac{\pi}{2}\ \text{rad} \qquad 60^\circ = \frac{\pi}{3}\ \text{rad} \qquad 270^\circ = \frac{3\pi}{2}\ \text{rad}$$

**Resposta:** $\pi/2$, $\pi/3$ e $3\pi/2\ \text{rad}$.
:::

:::text
## As grandezas que vamos estudar

O MCU é descrito por um conjunto de grandezas que se conectam entre si. Nas próximas lições vamos ver cada uma:

1. **Período** $T$ e **frequência** $f$: quanto tempo leva uma volta e quantas voltas ocorrem por segundo.
2. **Velocidade angular** $\omega$: quão rápido o ângulo varia.
3. **Velocidade tangencial** (ou linear) $v$: quão rápido o corpo percorre o arco.
4. **Aceleração centrípeta** $a_c$: a aceleração que "curva" a trajetória.
5. **Transmissão do movimento circular**: polias e engrenagens ligadas entre si.

A dinâmica do movimento circular, isto é, qual força produz a aceleração centrípeta, está em uma lição separada: **Dinâmica do movimento circular**.
:::

:::real_world_application Satélites e a Estação Espacial
A Estação Espacial Internacional dá uma volta em torno da Terra a cada cerca de $93$ minutos, em uma trajetória aproximadamente circular, com velocidade de módulo praticamente constante. Ela está em MCU (de forma aproximada) e, por isso, a cada dia seus astronautas veem cerca de $16$ nasceres e pores do Sol.
:::

:::curiosity De onde vem o radiano
A medida de ângulos em graus vem dos antigos babilônios, que gostavam do número $60$ e dividiram o círculo em $360$ partes. Já o radiano é uma medida "natural": ela depende só da geometria do círculo, sem escolha arbitrária. Por isso as fórmulas da Física ficam mais simples quando os ângulos são dados em radianos.
:::
