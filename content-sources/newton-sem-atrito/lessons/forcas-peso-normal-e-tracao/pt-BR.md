---
title: Forças peso, normal e tração
---

:::text
## Peso e massa

A **massa** $m$ é a medida da inércia de um corpo: é uma grandeza **escalar**, constante, medida em quilogramas. O **peso** $\vec P$ é a **força** com que o planeta atrai o corpo: é uma grandeza **vetorial**, vertical e para baixo, medida em newtons.

$$\boxed{P = m\,g}$$

Perto da superfície da Terra, $g \approx 9{,}8\ \text{m/s}^2$ (usamos $10\ \text{m/s}^2$ nos exercícios). Em outros lugares, $g$ muda; a massa, não.

| Local | $g$ aproximado | Peso de um corpo de $60\ \text{kg}$ |
|---|---|---|
| Terra | $10\ \text{m/s}^2$ | $600\ \text{N}$ |
| Lua | $1{,}6\ \text{m/s}^2$ | $96\ \text{N}$ |
| Espaço, longe de tudo | $\approx 0$ | $\approx 0\ \text{N}$ |

Quando dizemos que uma pessoa "pesa $60\ \text{kg}$", estamos tratando a massa como se fosse o peso, o que é comum no dia a dia, mas incorreto em Física. A balança de banheiro mede a força normal e a converte para "quilogramas" supondo $g$ da Terra.
:::

:::text
## Força normal

A **força normal** $\vec N$ é a força de contato que uma superfície exerce sobre um corpo apoiado nela. Ela é **perpendicular** à superfície (por isso "normal") e **empurra** o corpo (nunca puxa).

Seu valor não é, em geral, igual ao peso. Ele é o que for necessário para que o corpo **não atravesse** a superfície:

- bloco em repouso em superfície horizontal: $N = P$;
- bloco puxado para cima por uma força vertical $F$ (sem sair do chão): $N = P - F$;
- bloco empurrado para baixo por uma força vertical $F$: $N = P + F$;
- bloco em plano inclinado de ângulo $\theta$ (sem outras forças): $N = P\cos\theta$;
- corpo em um elevador acelerado: depende da aceleração (lição sobre peso aparente).

Regra prática: escreva a segunda lei na direção **perpendicular** à superfície, onde o corpo não se move ($a = 0$), e obtenha $N$.
:::

:::text
## Força de tração

A **tração** $\vec T$ é a força que um fio, corda ou cabo exerce sobre os corpos presos a ele. Em um **fio ideal** (massa desprezível e inextensível):

- o fio só **puxa**; nunca empurra;
- a força de tração é **a mesma em todos os pontos** do fio (se nenhuma força é aplicada ao longo dele);
- ao passar por uma **polia ideal** (massa desprezível e sem atrito no eixo), o fio muda de direção, mas a tração não muda de valor;
- como o fio não estica, os corpos presos a ele têm **o mesmo módulo de aceleração** (enquanto o fio estiver esticado).

A tração aplicada a um corpo é dirigida **ao longo do fio, para longe do corpo**.
:::

:::solved_exercise Exercício resolvido 1: normal com uma força vertical
Um bloco de $5\ \text{kg}$ está sobre uma mesa horizontal lisa. Ele é puxado para cima por um fio vertical com tração de $20\ \text{N}$, e continua apoiado na mesa. Qual é o valor da força normal?
---resolution---
Na vertical o bloco não acelera. Forças: $P = 5\cdot 10 = 50\ \text{N}$ para baixo, $N$ para cima e $T = 20\ \text{N}$ para cima.

$$N + T - P = 0 \quad\Rightarrow\quad N = 50 - 20 = 30\ \text{N}$$

**Resposta:** $30\ \text{N}$. A tração "alivia" parte do peso e a normal diminui. Se $T$ chegasse a $50\ \text{N}$, a normal seria nula e o bloco estaria na iminência de sair da mesa.
:::

:::solved_exercise Exercício resolvido 2: força inclinada
Um bloco de $10\ \text{kg}$ sobre uma mesa lisa é puxado por uma força de $50\ \text{N}$ que faz $37^\circ$ com a horizontal, para cima. Dados: $\sin 37^\circ = 0{,}6$ e $\cos 37^\circ = 0{,}8$. Determine a normal e a aceleração.
---resolution---
Componentes da força: $F_x = 50\cdot 0{,}8 = 40\ \text{N}$ e $F_y = 50\cdot 0{,}6 = 30\ \text{N}$.

Vertical (sem movimento): $N + F_y = P$, logo

$$N = 100 - 30 = 70\ \text{N}$$

Horizontal: $F_x = m\,a$, logo

$$a = \frac{40}{10} = 4\ \text{m/s}^2$$

**Resposta:** $N = 70\ \text{N}$ e $a = 4\ \text{m/s}^2$.
:::

:::text
## O dinamômetro

O **dinamômetro** é um instrumento que mede forças pela deformação de uma mola. O dinamômetro **ideal** tem massa desprezível, e sua leitura é a **tração em seu interior**, ou seja, o valor da força aplicada em cada uma de suas extremidades:

- um bloco de $3\ \text{kg}$ pendurado em repouso em um dinamômetro ideal o faz marcar $30\ \text{N}$;
- se duas pessoas puxam as pontas de um dinamômetro, cada uma com $20\ \text{N}$ em sentidos opostos, ele marca **$20\ \text{N}$**, e não $40\ \text{N}$ (a resultante sobre ele é nula, mas a leitura é a força em cada ponta);
- se uma ponta está presa a uma parede e a outra é puxada com $20\ \text{N}$, a leitura é a mesma: $20\ \text{N}$, pois a parede reage com $20\ \text{N}$.

Um dinamômetro colocado entre dois corpos de um sistema acelerado mede a **tração naquele ponto do fio**, que é a força que "passa" de um lado para o outro.
:::

:::text
## Diagrama de corpo livre

O **diagrama de corpo livre** (DCL) mostra um corpo isolado e todas as forças que atuam **sobre ele**. Para montar:

1. Escolha **um** corpo e imagine-o separado do resto.
2. Desenhe o peso (vertical, para baixo, no centro do corpo).
3. Para cada contato (superfície, fio, outro corpo), desenhe a força correspondente: normal, tração ou força de contato.
4. Não desenhe forças que o corpo exerce sobre outros (essas estão no DCL dos outros).
5. Escolha os eixos e aplique a segunda lei em cada um.

Exemplo, descrito em palavras: para um bloco apoiado em uma mesa lisa e puxado horizontalmente por um fio, o DCL tem três forças: o peso (para baixo), a normal (para cima) e a tração (horizontal, no sentido do fio). Peso e normal se anulam; a tração é a resultante.
:::

:::solved_exercise Exercício resolvido 3: peso em outro astro
Um astronauta tem massa de $70\ \text{kg}$. Qual é a sua massa e o seu peso na Lua, onde $g = 1{,}6\ \text{m/s}^2$? Qual é o peso na Terra ($g = 10\ \text{m/s}^2$)?
---resolution---
A massa não depende do lugar: $m = 70\ \text{kg}$ em qualquer um.

$$P_{Terra} = 70\cdot 10 = 700\ \text{N} \qquad P_{Lua} = 70\cdot 1{,}6 = 112\ \text{N}$$

**Resposta:** massa de $70\ \text{kg}$ nos dois lugares; peso de $700\ \text{N}$ na Terra e $112\ \text{N}$ na Lua.
:::

:::real_world_application A balança de banheiro
A balança não mede massa nem peso diretamente: ela mede a **força normal** que você faz sobre ela e a converte para quilogramas dividindo por $g$. Por isso a leitura muda em um elevador acelerado (lição sobre peso aparente) e seria diferente na Lua, mesmo sem a sua massa mudar.
:::

:::curiosity Quanto pesa um quilograma de ferro e um de algodão?
Têm a mesma massa e, no mesmo lugar, o mesmo peso. O algodão ocupa muito mais volume, e por isso o ar exerce um empuxo maior sobre ele; com isso a balança, no ar, marca um valor ligeiramente menor para o algodão. No vácuo, os dois marcam exatamente o mesmo.
:::
