---
title: Função Horária da Posição
---

:::text
## Deduzindo a função

Queremos saber **onde** o corpo está em cada instante. No MUV, o deslocamento em um intervalo é a velocidade média vezes o tempo, e a velocidade média é a média entre as velocidades inicial e final:

$$\Delta s = v_m\,t = \frac{v_0 + v}{2}\,t$$

Substituindo $v = v_0 + a\,t$:

$$\Delta s = \frac{v_0 + (v_0 + a\,t)}{2}\,t = v_0\,t + \frac{a\,t^2}{2}$$

Como $\Delta s = s - s_0$, chegamos à **função horária da posição** do MUV:

$$\boxed{s = s_0 + v_0\,t + \frac{a\,t^2}{2}}$$

- $s_0$ é a posição em $t = 0$ (posição inicial).
- $v_0$ é a velocidade em $t = 0$ (velocidade inicial).
- $a$ é a aceleração, constante.

É uma função do **2º grau** em $t$. Seu gráfico é uma parábola, assunto de outra lição.

## Cuidados importantes

- O coeficiente de $t^2$ é $\dfrac{a}{2}$, e **não** $a$. Se a função é $s = 5 - 2t + 3t^2$, então $\dfrac{a}{2} = 3$ e $a = 6\ \text{m/s}^2$.
- Os sinais de $s_0$, $v_0$ e $a$ seguem o sentido positivo escolhido, como em toda a cinemática.
- Converta as unidades antes de substituir (por exemplo, $\text{km/h}$ em $\text{m/s}$).
- Se o corpo parte do repouso da origem, a função fica simples: $s = \dfrac{a\,t^2}{2}$.
:::

:::solved_exercise Exercício resolvido 1: substituindo valores
Um corpo tem $s_0 = 10\ \text{m}$, $v_0 = 4\ \text{m/s}$ e $a = 2\ \text{m/s}^2$. Qual é a sua posição em $t = 5\ \text{s}$?
---resolution---
$$s = 10 + 4t + \frac{2\,t^2}{2} = 10 + 4t + t^2$$

$$s(5) = 10 + 4\cdot 5 + 5^2 = 10 + 20 + 25 = 55\ \text{m}$$

**Resposta:** $55\ \text{m}$.
:::

:::solved_exercise Exercício resolvido 2: partindo do repouso
Um carro parte do repouso com aceleração constante de $3\ \text{m/s}^2$. a) Que distância ele percorre em $6\ \text{s}$? b) Em quanto tempo ele percorre $150\ \text{m}$?
---resolution---
Com $s_0 = 0$ e $v_0 = 0$, a função é $s = \dfrac{3\,t^2}{2} = 1{,}5\,t^2$.

**a)**

$$s(6) = 1{,}5\cdot 36 = 54\ \text{m}$$

**b)**

$$150 = 1{,}5\,t^2 \quad\Rightarrow\quad t^2 = 100 \quad\Rightarrow\quad t = 10\ \text{s}$$

(a raiz negativa $t = -10\ \text{s}$ não tem significado físico).

**Resposta:** a) $54\ \text{m}$; b) $10\ \text{s}$.
:::

:::text
## Lendo os coeficientes

Dada uma função horária numérica, basta compará-la com o modelo geral:

$$s = s_0 + v_0\,t + \frac{a}{2}\,t^2 \qquad\longleftrightarrow\qquad s = 4 - 6\,t + 1\,t^2$$

Então $s_0 = 4\ \text{m}$, $v_0 = -6\ \text{m/s}$ e $\dfrac{a}{2} = 1$, portanto $a = 2\ \text{m/s}^2$.

A velocidade correspondente é obtida com $v = v_0 + a\,t = -6 + 2\,t$. O móvel começa recuando (velocidade negativa) com movimento retardado, para em $t = 3\ \text{s}$ e depois avança, acelerado.
:::

:::solved_exercise Exercício resolvido 3: deslocamento e distância percorrida
A posição de um móvel é $s = 4 - 6t + t^2$ (SI). Determine, entre $t = 0$ e $t = 5\ \text{s}$: a) o deslocamento; b) a distância total percorrida.
---resolution---
**1. Dados:** $s_0 = 4\ \text{m}$, $v_0 = -6\ \text{m/s}$, $a = 2\ \text{m/s}^2$. A função da velocidade é $v = -6 + 2t$, e o móvel inverte o sentido quando $v = 0$, em $t = 3\ \text{s}$.

**2. Posições:**

$$s(0) = 4\ \text{m} \qquad s(3) = 4 - 18 + 9 = -5\ \text{m} \qquad s(5) = 4 - 30 + 25 = -1\ \text{m}$$

**a)** O deslocamento depende só da posição inicial e da final:

$$\Delta s = s(5) - s(0) = -1 - 4 = -5\ \text{m}$$

**b)** Como houve inversão, somamos os trechos em módulo:

- De $0$ a $3\ \text{s}$: de $4$ a $-5$, ou seja, $9\ \text{m}$.
- De $3$ a $5\ \text{s}$: de $-5$ a $-1$, ou seja, $4\ \text{m}$.

$$d = 9 + 4 = 13\ \text{m}$$

**Resposta:** deslocamento de $-5\ \text{m}$ e distância percorrida de $13\ \text{m}$.
:::

:::text
## Deslocamento não é distância percorrida

- O **deslocamento** $\Delta s = s_f - s_i$ é a variação de posição. Tem sinal e pode ser nulo, mesmo que o corpo tenha andado muito.
- A **distância percorrida** é o total andado, sempre positiva. Ela é igual ao módulo do deslocamento **apenas** se o corpo não inverter o sentido.

Procedimento seguro quando pode haver inversão: calcule o instante $t_{inv} = -v_0/a$; se $t_{inv}$ cair dentro do intervalo, divida em dois trechos e some os módulos dos deslocamentos de cada um.
:::

:::real_world_application A arrancada
Em uma prova de arrancada, um carro parte do repouso e percorre $400\ \text{m}$ em $8\ \text{s}$. Supondo aceleração constante (um modelo simplificado), $400 = \dfrac{a\cdot 8^2}{2}$ dá $a = 12{,}5\ \text{m/s}^2$, e a velocidade final seria $v = a\,t = 100\ \text{m/s}$, ou $360\ \text{km/h}$. Na prática a aceleração não é constante, mas o MUV dá uma estimativa razoável da ordem de grandeza.
:::
