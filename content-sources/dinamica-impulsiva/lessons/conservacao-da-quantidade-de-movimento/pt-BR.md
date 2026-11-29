---
title: Conservação da Quantidade de Movimento
---

:::text
## Sistemas isolados

Pelo teorema do impulso, $\vec I_R = \Delta\vec Q$. Se o impulso das forças que atuam **de fora** sobre um sistema de corpos for nulo, a quantidade de movimento do sistema **não muda**. Chamamos de **forças internas** as que os corpos do sistema exercem uns sobre os outros (sempre em pares de ação e reação, que se cancelam na soma) e de **forças externas** as exercidas por agentes de fora do sistema.

Um sistema é **isolado** (ou mecanicamente isolado) quando:

- a resultante das forças externas é nula, ou
- as forças externas existem, mas são **desprezíveis** frente às internas durante o intervalo estudado (o que acontece em explosões e colisões, por serem muito rápidas).

Para um sistema isolado:

$$\boxed{\vec Q_{antes} = \vec Q_{depois}}$$

É o **princípio da conservação da quantidade de movimento**: uma das leis mais gerais e mais fundamentais da Física, válida da escala atômica à astronômica.
:::

:::text
## Como resolver problemas

1. Identifique o **sistema** (todos os corpos que interagem) e confirme que ele pode ser tratado como isolado.
2. Escolha um **sentido positivo** para a reta do movimento (em duas dimensões, conserve cada componente separadamente).
3. Escreva $Q_{antes}$ e $Q_{depois}$ como a soma das quantidades de movimento de cada corpo, **com sinal**.
4. Iguale e resolva.

Dois casos típicos:

- **Explosões e separações** (tiro de canhão, um patinador empurrando outro, a ejeção de combustível de um foguete): o sistema parte do **repouso** ($Q_{antes} = 0$), e as partes saem em sentidos opostos com quantidades de movimento de mesmo módulo.
- **Colisões:** estudadas na próxima lição.
:::

:::solved_exercise Exercício resolvido 1: o recuo de um canhão
Um canhão de $1000\ \text{kg}$, inicialmente em repouso, dispara um projétil de $10\ \text{kg}$ com velocidade de $200\ \text{m/s}$. Calcule a velocidade de recuo do canhão, desprezando forças externas horizontais.
---resolution---
Antes do tiro, o sistema está em repouso: $Q_{antes} = 0$. Adotando o sentido do projétil como positivo:

$$0 = m_p\,v_p + m_c\,v_c \quad\Rightarrow\quad 0 = 10\cdot 200 + 1000\cdot v_c \quad\Rightarrow\quad v_c = -2\ \text{m/s}$$

**Resposta:** o canhão recua com $2\ \text{m/s}$, no sentido oposto ao do projétil.
:::

:::solved_exercise Exercício resolvido 2: dois patinadores se empurram
Um adulto de $60\ \text{kg}$ e uma criança de $20\ \text{kg}$ estão parados sobre o gelo, um de frente para o outro. Eles se empurram, e a criança sai com $3\ \text{m/s}$. Qual é a velocidade do adulto, desprezando o atrito?
---resolution---
O sistema parte do repouso, então $Q_{antes} = 0$. Adotando o sentido da criança como positivo:

$$0 = m_c\,v_c + m_a\,v_a \quad\Rightarrow\quad 0 = 20\cdot 3 + 60\cdot v_a \quad\Rightarrow\quad v_a = -1\ \text{m/s}$$

**Resposta:** o adulto se move a $1\ \text{m/s}$ em sentido oposto. A razão das velocidades é o inverso da razão das massas: a criança, com um terço da massa, tem o triplo da velocidade.
:::

:::solved_exercise Exercício resolvido 3: a explosão de um projétil
Um projétil de $2{,}0\ \text{kg}$ se move horizontalmente a $10\ \text{m/s}$ e explode em dois fragmentos de $1{,}0\ \text{kg}$ cada. Um fragmento continua no mesmo sentido, com $25\ \text{m/s}$. Qual é a velocidade do outro?
---resolution---
A explosão é rápida e as forças internas são enormes: o sistema pode ser tratado como isolado. Sentido positivo: o do movimento inicial.

$$Q_{antes} = 2{,}0\cdot 10 = 20\ \text{kg}\cdot\text{m/s}$$

$$Q_{depois} = 1{,}0\cdot 25 + 1{,}0\cdot v = 25 + v$$

Igualando:

$$20 = 25 + v \quad\Rightarrow\quad v = -5\ \text{m/s}$$

**Resposta:** o outro fragmento se move a $5\ \text{m/s}$ em sentido oposto ao do projétil inicial. Observe que a energia cinética **aumentou** (a explosão libera energia química), mas a quantidade de movimento se conservou.
:::

:::simulator collision-1d {"m1":2,"v1":3,"m2":1,"v2":0,"e":0}
A quantidade de movimento antes e depois
No simulador, a quantidade de movimento do sistema antes e depois é sempre igual, qualquer que seja o coeficiente de restituição. Mude as massas e as velocidades e confira: a energia cinética pode se perder, mas a quantidade de movimento não.
:::

:::real_world_application Foguetes no vácuo
Como um foguete se move no vácuo, onde não há ar para empurrar? Ele **ejeta gases** em alta velocidade para trás. O sistema "foguete mais gases" parte do repouso com $Q = 0$. Para que a soma continue zero, o foguete adquire quantidade de movimento para a frente, igual e oposta à dos gases. É a conservação da quantidade de movimento, e não precisa de nada para "empurrar".
:::

:::curiosity Por que a quantidade de movimento sempre se conserva
Existe uma razão profunda por trás da conservação: segundo um resultado da Física teórica (o teorema de Noether), a conservação da quantidade de movimento decorre do fato de que as leis físicas são as mesmas em qualquer lugar do espaço. Se você repetir um experimento em outra posição, obtém o mesmo resultado. Essa simetria do espaço implica a conservação.
:::
