:::question est-pm-01 multiple_choice easy estatica-ponto-material lessons=forcas-concorrentes-e-decomposicao
Qual das grandezas abaixo é **vetorial**?
---options---
- [ ] A massa de um corpo.
- [x] A força aplicada a um corpo.
- [ ] O tempo de queda de uma pedra.
- [ ] A temperatura de uma sala.
---hints---
- Pense no que é necessário dizer para descrever completamente uma grandeza: só um número com unidade, ou também uma direção e um sentido?
- Grandezas vetoriais têm módulo, direção e sentido. Empurrar uma caixa para a direita é diferente de empurrá-la para a esquerda.
- Massa, tempo e temperatura ficam completamente descritos por um número e uma unidade (são escalares). Uma delas, porém, precisa de direção e sentido.
---resolution---
Uma grandeza vetorial só fica completamente determinada quando se informam **módulo, direção e sentido**. A força é assim: empurrar para a direita e empurrar para a esquerda, com o mesmo valor, produz efeitos opostos. Massa, tempo e temperatura são escalares.

**Resposta:** a força.
:::

:::question est-pm-02 numeric easy estatica-ponto-material answer=5 lessons=forcas-concorrentes-e-decomposicao
Duas forças perpendiculares, de $3\ \text{N}$ e $4\ \text{N}$, atuam sobre um ponto material. Qual é o módulo da força resultante, em newtons?
---hints---
- A resultante de duas forças perpendiculares é a diagonal de um retângulo cujos lados são as duas forças.
- Use o teorema de Pitágoras: $F_R = \sqrt{F_1^2 + F_2^2}$.
- Calcule $3^2 + 4^2$ e depois extraia a raiz quadrada do resultado.
---resolution---
Como as forças são perpendiculares, vale Pitágoras:

$$F_R = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5\ \text{N}$$

**Resposta:** $5\ \text{N}$.
---check---
Math.sqrt(3 ** 2 + 4 ** 2)
:::

:::question est-pm-03 numeric easy estatica-ponto-material answer=5 lessons=forcas-concorrentes-e-decomposicao
Duas forças de mesma direção e sentidos opostos, de $9\ \text{N}$ e $4\ \text{N}$, atuam sobre um ponto material. Qual é o módulo da resultante, em newtons?
---hints---
- Quando as forças têm sentidos opostos, uma tenta compensar a outra.
- Nesse caso, o módulo da resultante é a diferença entre os módulos das forças.
- Subtraia a menor da maior: $9 - 4$. A resultante aponta para o lado da força maior.
---resolution---
Com sentidos opostos, os módulos se subtraem:

$$F_R = |9 - 4| = 5\ \text{N}$$

A resultante tem o sentido da força de $9\ \text{N}$.

**Resposta:** $5\ \text{N}$.
---check---
Math.abs(9 - 4)
:::

:::question est-pm-04 numeric medium estatica-ponto-material answer=20 lessons=forcas-concorrentes-e-decomposicao
Duas forças perpendiculares, de $12\ \text{N}$ e $16\ \text{N}$, atuam sobre um ponto. Qual é o módulo da resultante, em newtons?
---hints---
- Perpendiculares: a resultante é a hipotenusa de um triângulo retângulo.
- $F_R = \sqrt{F_1^2 + F_2^2}$. Procure simplificar: $12$ e $16$ são múltiplos de $4$.
- Os valores $12$ e $16$ são $4\cdot 3$ e $4\cdot 4$. Pense no triângulo de lados $3$, $4$ e $5$, multiplicado por $4$.
---resolution---
$$F_R = \sqrt{12^2 + 16^2} = \sqrt{144 + 256} = \sqrt{400} = 20\ \text{N}$$

Atalho: é o triângulo $3$, $4$, $5$ multiplicado por $4$.

**Resposta:** $20\ \text{N}$.
---check---
Math.sqrt(12 ** 2 + 16 ** 2)
:::

:::question est-pm-05 numeric medium estatica-ponto-material answer=10 lessons=forcas-concorrentes-e-decomposicao
Duas forças de $10\ \text{N}$ cada formam entre si um ângulo de $120^\circ$. Qual é o módulo da resultante, em newtons? Dado: $\cos 120^\circ = -0{,}5$.
---hints---
- Para um ângulo qualquer entre as forças, use a lei dos cossenos para a resultante.
- $F_R^2 = F_1^2 + F_2^2 + 2\,F_1F_2\cos\theta$. Note que o cosseno é negativo.
- Substitua: $100 + 100 + 2\cdot 10\cdot 10\cdot(-0{,}5)$. Os termos se combinam para dar um valor simples, cuja raiz é imediata.
---resolution---
$$F_R^2 = 10^2 + 10^2 + 2\cdot 10\cdot 10\cdot(-0{,}5) = 100 + 100 - 100 = 100$$

$$F_R = 10\ \text{N}$$

Com $120^\circ$ entre duas forças iguais, a resultante tem o mesmo módulo de cada uma.

**Resposta:** $10\ \text{N}$.
---check---
Math.sqrt(10 ** 2 + 10 ** 2 + 2 * 10 * 10 * (-0.5))
:::

:::question est-pm-06 numeric medium estatica-ponto-material answer=80 lessons=forcas-concorrentes-e-decomposicao
Uma força de $100\ \text{N}$ forma $53^\circ$ com a horizontal. Qual é o valor, em newtons, da sua componente **vertical**? Dados: $\sin 53^\circ = 0{,}8$ e $\cos 53^\circ = 0{,}6$.
---hints---
- Decompor uma força é projetá-la nos eixos. A componente vertical usa uma das funções trigonométricas do ângulo com a horizontal.
- Com o ângulo medido a partir da horizontal, $F_y = F\sin\theta$ e $F_x = F\cos\theta$.
- Use o seno fornecido: multiplique $100$ por $0{,}8$.
---resolution---
O ângulo é medido a partir da horizontal, então a componente vertical é:

$$F_y = F\sin 53^\circ = 100\cdot 0{,}8 = 80\ \text{N}$$

(A componente horizontal seria $100\cdot 0{,}6 = 60\ \text{N}$.)

**Resposta:** $80\ \text{N}$.
---check---
100 * 0.8
:::

:::question est-pm-07 multiple_response medium estatica-ponto-material lessons=equilibrio-do-ponto-material
Para que um **ponto material** esteja em equilíbrio, quais condições devem ser satisfeitas? Marque todas as corretas.
---options---
- [x] A soma das componentes horizontais das forças deve ser nula.
- [x] A soma das componentes verticais das forças deve ser nula.
- [ ] O ponto deve estar necessariamente em repouso.
- [ ] A soma dos torques deve ser nula em relação a um eixo qualquer, caso contrário o ponto gira.
---hints---
- Equilíbrio significa que a resultante das forças é nula. Em duas dimensões, isso se escreve em duas equações.
- A condição vetorial $\vec F_R = \vec 0$ vale componente a componente. Lembre também que o equilíbrio dinâmico existe: velocidade constante e diferente de zero.
- Um ponto não tem dimensões, portanto não "gira": torque só faz sentido para corpos extensos. E equilíbrio não exige repouso, apenas aceleração nula.
---resolution---
No equilíbrio, $\vec F_R = \vec 0$, o que equivale a $\sum F_x = 0$ e $\sum F_y = 0$.

- O ponto **não precisa** estar em repouso: ele pode estar em movimento retilíneo uniforme (equilíbrio dinâmico).
- A condição de torque é do **corpo extenso**: um ponto material não tem dimensões, então não gira.

**Resposta:** as duas primeiras afirmações.
:::

:::question est-pm-08 numeric easy estatica-ponto-material answer=80 lessons=equilibrio-do-ponto-material
Um corpo de $8\ \text{kg}$ está em repouso, pendurado por um fio vertical. Qual é a tração no fio, em newtons? Use $g = 10\ \text{m/s}^2$.
---hints---
- Se o corpo está em repouso, a resultante é nula: o que o fio puxa para cima compensa o que a Terra puxa para baixo.
- A tração equilibra o peso: $T = P = m\,g$.
- Calcule o peso: $8\cdot 10$.
---resolution---
Em equilíbrio, $T - P = 0$:

$$T = P = m\,g = 8\cdot 10 = 80\ \text{N}$$

**Resposta:** $80\ \text{N}$.
---check---
8 * 10
:::

:::question est-pm-09 numeric medium estatica-ponto-material answer=100 lessons=equilibrio-do-ponto-material
Um bloco de $20\ \text{kg}$ é mantido em repouso sobre um plano inclinado liso de $30^\circ$ por um fio paralelo ao plano. Qual é a tração no fio, em newtons? Dados: $g = 10\ \text{m/s}^2$ e $\sin 30^\circ = 0{,}5$.
---hints---
- Decomponha o peso em uma parte paralela e outra perpendicular ao plano. O fio é paralelo ao plano.
- A componente do peso paralela ao plano vale $P\sin\theta$, e a tração a equilibra.
- Calcule $P = 20\cdot 10$ e depois multiplique por $\sin 30^\circ$.
---resolution---
O peso é $P = 20\cdot 10 = 200\ \text{N}$. Ao longo do plano, a tração equilibra a componente do peso:

$$T = P\sin 30^\circ = 200\cdot 0{,}5 = 100\ \text{N}$$

**Resposta:** $100\ \text{N}$.
---check---
20 * 10 * 0.5
:::

:::question est-pm-10 numeric medium estatica-ponto-material answer=100 lessons=equilibrio-do-ponto-material
Uma luminária de $10\ \text{kg}$ é sustentada por dois fios iguais, cada um formando $30^\circ$ com a horizontal. Qual é a tração em cada fio, em newtons? Dados: $g = 10\ \text{m/s}^2$ e $\sin 30^\circ = 0{,}5$.
---hints---
- Pela simetria, as componentes horizontais das trações se anulam. Só as verticais sustentam o peso.
- Escreva o equilíbrio na vertical: duas componentes verticais, $2\,T\sin\theta$, igualam o peso.
- $P = 100\ \text{N}$ e $\sin 30^\circ = 0{,}5$. Então $2\cdot T\cdot 0{,}5$ iguala $100$.
---resolution---
O peso vale $P = 10\cdot 10 = 100\ \text{N}$. Na vertical:

$$2\,T\sin 30^\circ = P \quad\Rightarrow\quad 2\cdot T\cdot 0{,}5 = 100 \quad\Rightarrow\quad T = 100\ \text{N}$$

**Resposta:** $100\ \text{N}$ em cada fio.
---check---
10 * 10 / (2 * 0.5)
:::

:::question est-pm-11 numeric hard estatica-ponto-material answer=40 lessons=equilibrio-do-ponto-material
Um corpo de $3\ \text{kg}$ pende de um nó, ao qual se prendem um fio inclinado ($37^\circ$ com a horizontal, preso ao teto) e um fio horizontal (preso à parede). Qual é a tração, em newtons, no fio horizontal? Dados: $g = 10\ \text{m/s}^2$, $\sin 37^\circ = 0{,}6$ e $\cos 37^\circ = 0{,}8$.
---hints---
- Desenhe as três forças no nó: o peso (para baixo), a tração do fio inclinado e a tração do fio horizontal. Comece pela vertical.
- Na vertical, só o fio inclinado tem componente: $T_1\sin 37^\circ = P$. Depois, na horizontal, $T_2 = T_1\cos 37^\circ$.
- Com $P = 30\ \text{N}$, obtenha $T_1$ dividindo por $0{,}6$. O valor de $T_1$ é um número redondo; em seguida multiplique por $0{,}8$.
---resolution---
O peso é $P = 3\cdot 10 = 30\ \text{N}$. Na vertical (apenas o fio inclinado, $T_1$, sustenta o peso):

$$T_1\sin 37^\circ = 30 \quad\Rightarrow\quad T_1 = \frac{30}{0{,}6} = 50\ \text{N}$$

Na horizontal, o fio horizontal ($T_2$) equilibra a componente horizontal de $T_1$:

$$T_2 = T_1\cos 37^\circ = 50\cdot 0{,}8 = 40\ \text{N}$$

**Resposta:** $40\ \text{N}$.
---check---
(3 * 10 / 0.6) * 0.8
:::

:::question est-pm-12 true_false hard estatica-ponto-material answer=false lessons=equilibrio-do-ponto-material
Verdadeiro ou falso: um fio ideal pode ser esticado totalmente na horizontal e, mesmo assim, sustentar um corpo pesado preso no seu ponto médio.
---hints---
- Pense no varal: ele sempre faz uma pequena curva quando há roupa pendurada.
- Para sustentar o peso, a componente vertical das trações precisa valer o peso: $2\,T\sin\theta = P$.
- Se o fio fosse perfeitamente horizontal, o ângulo seria zero e o seno também. Que tração seria necessária?
---resolution---
No ponto onde o corpo está preso, $2\,T\sin\theta = P$. Se o fio fosse perfeitamente horizontal ($\theta = 0$), teríamos $\sin\theta = 0$ e seria necessária uma tração **infinita**. Por isso, na prática, o fio sempre cede e forma um ângulo com a horizontal.

**Resposta:** falso.
:::
