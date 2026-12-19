---
title: Potência na elevação de um corpo
---

:::text
## O problema típico

Guindastes, elevadores, bombas d'água, talhas e até uma pessoa subindo uma escada têm algo em comum: erguem uma massa contra o peso. A pergunta de vestibular é sempre a mesma: **qual a potência necessária?**

Para erguer um corpo de massa $m$ até uma altura $h$ **com velocidade constante**, a força exercida deve igualar o peso, $F = m g$, e o trabalho realizado é:

$$W = m\,g\,h$$

A potência média é esse trabalho dividido pelo tempo da subida:

$$P = \frac{W}{\Delta t} = \frac{m\,g\,h}{\Delta t}$$

Como $h/\Delta t$ é a velocidade de subida $v$, a mesma conta pode ser escrita como $P = m\,g\,v$, que é a forma de $P = F\,v$ com $F = m g$.
:::

:::text
## Velocidade constante e velocidade variável

- **Velocidade constante:** a força do motor vale $F = m g$ e a potência é $P = m g v$. Não há variação de energia cinética.
- **Subida acelerada:** a força do motor é maior que o peso. Pela segunda lei, $F - m g = m a$, logo $F = m (g + a)$ e a potência **instantânea** é $P = m\,(g + a)\,v$, que cresce com a velocidade.
- **Partindo do repouso:** o trabalho total do motor é $W = m g h + \dfrac{m v^2}{2}$ (energia potencial ganha mais energia cinética ganha). Dividindo pelo tempo, obtém-se a potência média.

Em todos os casos o princípio é o mesmo: **a energia que o motor entrega é a soma das energias que o corpo ganha**.
:::

:::text
## Rendimento do conjunto

Motores, polias e bombas dissipam parte da energia. A potência que se **vê** no corpo é a potência útil; a que o motor **consome** é a potência total:

$$\eta = \frac{P_{\text{útil}}}{P_{\text{total}}} \quad\Rightarrow\quad P_{\text{total}} = \frac{P_{\text{útil}}}{\eta}$$

Se o enunciado fornece o rendimento, a potência útil é $m g h/\Delta t$ e a potência exigida do motor é maior. Cuidado para não inverter a divisão: com $\eta < 1$, a potência total é sempre **maior** que a útil.
:::

:::solved_exercise Exercício resolvido 1: guindaste
Um guindaste ergue uma viga de $500\ \text{kg}$ até $12\ \text{m}$ de altura, com velocidade constante, em $30\ \text{s}$. Use $g = 10\ \text{m/s}^2$. Qual é a potência útil do guindaste?
---resolution---
O trabalho é o ganho de energia potencial:

$$W = m g h = 500\cdot 10\cdot 12 = 60\,000\ \text{J}$$

$$P = \frac{W}{\Delta t} = \frac{60\,000}{30} = 2\,000\ \text{W} = 2\ \text{kW}$$

**Resposta:** $2\ \text{kW}$.
:::

:::solved_exercise Exercício resolvido 2: elevador com rendimento
Um elevador de $800\ \text{kg}$ (cabine e passageiros) sobe $20\ \text{m}$ com velocidade constante de $2\ \text{m/s}$. O rendimento do conjunto motor e roldanas é de $80\%$. Qual é a potência elétrica consumida?
---resolution---
Potência útil, usando $P = m g v$:

$$P_{\text{útil}} = 800\cdot 10\cdot 2 = 16\,000\ \text{W}$$

Potência consumida:

$$P_{\text{total}} = \frac{P_{\text{útil}}}{\eta} = \frac{16\,000}{0{,}8} = 20\,000\ \text{W} = 20\ \text{kW}$$

A altura de $20\ \text{m}$ só informa que a subida dura $10\ \text{s}$; a potência não depende dela quando a velocidade é constante.

**Resposta:** $20\ \text{kW}$.
:::

:::solved_exercise Exercício resolvido 3: vazão de uma bomba
Uma bomba eleva água de um poço até uma caixa $15\ \text{m}$ acima, com vazão de $2\ \text{L/s}$. Use $g = 10\ \text{m/s}^2$ e densidade da água $1\ \text{kg/L}$. Qual é a potência útil da bomba?
---resolution---
Cada segundo a bomba eleva $2\ \text{kg}$ de água (vazão mássica $\mu = 2\ \text{kg/s}$). A potência é o trabalho por segundo:

$$P = \frac{m\,g\,h}{\Delta t} = \mu\,g\,h = 2\cdot 10\cdot 15 = 300\ \text{W}$$

**Resposta:** $300\ \text{W}$. Se o rendimento fosse $60\%$, o motor consumiria $300/0{,}6 = 500\ \text{W}$.
:::

:::solved_exercise Exercício resolvido 4: subida acelerada
Um motor ergue um corpo de $40\ \text{kg}$ com aceleração de $2\ \text{m/s}^2$ (use $g = 10\ \text{m/s}^2$). Qual é a potência do motor no instante em que a velocidade vale $3\ \text{m/s}$?
---resolution---
Força do motor: $F - m g = m a$, logo

$$F = m\,(g + a) = 40\cdot 12 = 480\ \text{N}$$

Potência instantânea:

$$P = F\,v = 480\cdot 3 = 1\,440\ \text{W}$$

Se a subida fosse com velocidade constante de $3\ \text{m/s}$, a potência seria só $400\cdot 3 = 1\,200\ \text{W}$.

**Resposta:** $1\,440\ \text{W}$.
:::

:::solved_exercise Exercício resolvido 5: pessoa subindo escada
Uma pessoa de $60\ \text{kg}$ sobe uma escada de $3\ \text{m}$ de desnível em $6\ \text{s}$. Use $g = 10\ \text{m/s}^2$. Qual é a potência média desenvolvida contra o peso?
---resolution---
$$P = \frac{m g h}{\Delta t} = \frac{60\cdot 10\cdot 3}{6} = 300\ \text{W}$$

Só o desnível conta: o comprimento da escada ou o número de degraus não altera o trabalho contra o peso.

**Resposta:** $300\ \text{W}$.
:::

:::real_world_application Dimensionando um motor
Ao escolher o motor de um guindaste, o engenheiro calcula a potência útil $m g v$ para a carga e a velocidade de projeto, divide pelo rendimento do conjunto (redutor, cabos, roldanas) e acrescenta uma folga. Por isso a potência nominal do motor é bem maior que a potência que aparece no cálculo ideal da carga.
:::

:::curiosity Unidades de potência
Um cavalo-vapor ($1\ \text{cv}$) vale cerca de $735{,}5\ \text{W}$ e um horsepower ($1\ \text{hp}$) vale cerca de $745{,}7\ \text{W}$. Uma pessoa em esforço breve, como subir correndo uma escada, pode passar de $1\ \text{cv}$, mas não consegue manter essa potência por muito tempo.
:::
