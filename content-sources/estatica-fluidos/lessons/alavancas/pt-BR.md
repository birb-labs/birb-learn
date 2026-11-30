---
title: Alavancas
---

:::text
## A máquina simples mais antiga

Uma **alavanca** é uma barra rígida que pode girar em torno de um ponto fixo, o **ponto de apoio** (ou fulcro). Ela serve para multiplicar uma força, para mudar sua direção ou para ampliar um deslocamento. Em uma alavanca atuam:

- a **força potente** $F_P$ (também chamada de motriz ou força aplicada): a que fazemos;
- a **força resistente** $F_R$: a que queremos vencer (o peso de uma carga, a resistência de um prego);
- o **apoio**: o ponto em torno do qual a barra gira.

As distâncias entre o apoio e as linhas de ação das forças são os **braços**: $b_P$ (braço da potência) e $b_R$ (braço da resistência).
:::

:::text
## A condição de equilíbrio

Uma alavanca em equilíbrio satisfaz a segunda condição de equilíbrio. Tomando o apoio como polo, o torque da força potente compensa o da resistente:

$$F_P\cdot b_P = F_R\cdot b_R$$

A razão entre a força que vencemos e a que fazemos é a **vantagem mecânica**:

$$VM = \frac{F_R}{F_P} = \frac{b_P}{b_R}$$

Quando $b_P > b_R$, temos $VM > 1$: uma força pequena vence uma resistência grande. Nada é de graça: em uma alavanca ideal o **trabalho** se conserva, então o ponto onde aplicamos a força se desloca **mais** que o ponto da carga, na mesma proporção do ganho de força. A alavanca troca força por deslocamento.
:::

:::text
## Os três tipos de alavanca

A classificação depende de qual dos três elementos fica **no meio**:

| Tipo | O que fica no meio | Vantagem mecânica | Exemplos |
|---|---|---|---|
| **Interfixa** | o apoio | pode ser maior, igual ou menor que 1 | gangorra, tesoura, alicate, pé de cabra |
| **Inter-resistente** | a resistência | sempre maior que 1 | carrinho de mão, quebra-nozes, abridor de garrafa |
| **Interpotente** | a potência | sempre menor que 1 | pinça, antebraço humano, vara de pescar |

Nas inter-resistentes, o braço da potência é sempre maior que o da resistência, então ganhamos força. Nas interpotentes, acontece o oposto: perdemos força, mas ganhamos **velocidade e amplitude** de movimento no ponto da carga.
:::

:::solved_exercise Exercício resolvido 1: carrinho de mão
Em um carrinho de mão, uma carga de $600\ \text{N}$ está a $0{,}40\ \text{m}$ do eixo da roda (o apoio). As mãos seguram as alças a $1{,}20\ \text{m}$ do eixo. Que força as mãos precisam fazer para manter o carrinho em equilíbrio? Que tipo de alavanca é essa?
---resolution---
Com o apoio no eixo da roda, $b_R = 0{,}40\ \text{m}$ e $b_P = 1{,}20\ \text{m}$:

$$F_P\cdot b_P = F_R\cdot b_R \quad\Rightarrow\quad F_P\cdot 1{,}20 = 600\cdot 0{,}40 \quad\Rightarrow\quad F_P = \frac{240}{1{,}20} = 200\ \text{N}$$

A vantagem mecânica é $VM = 600/200 = 3$. A resistência (carga) está entre o apoio e a potência, logo a alavanca é **inter-resistente**.

**Resposta:** $200\ \text{N}$; inter-resistente.
:::

:::solved_exercise Exercício resolvido 2: pé de cabra
Para arrancar um prego, é preciso vencer uma resistência de $1200\ \text{N}$ aplicada a $0{,}05\ \text{m}$ do apoio de um pé de cabra. Se a mão segura a ferramenta a $0{,}60\ \text{m}$ do apoio, qual é a força mínima necessária?
---resolution---
O apoio está entre as duas forças, portanto é uma alavanca interfixa.

$$F_P\cdot 0{,}60 = 1200\cdot 0{,}05 \quad\Rightarrow\quad F_P = \frac{60}{0{,}60} = 100\ \text{N}$$

A vantagem mecânica é $VM = 1200/100 = 12$: com $100\ \text{N}$ vencemos $1200\ \text{N}$.

**Resposta:** $100\ \text{N}$.
:::

:::simulator torque-lever {"force":40,"arm":0.3,"angle":90,"loadForce":60,"loadArm":0.2}
Uma alavanca em ação
Imagine o apoio como o ponto central da barra. Diminua o braço da carga ou aumente o braço da força e veja a força necessária cair. Ganhar força é possível, mas, como o simulador mostra, só alterando os braços.
:::

:::solved_exercise Exercício resolvido 3: o antebraço, uma alavanca interpotente
Para segurar na mão uma carga de $30\ \text{N}$, o antebraço (na horizontal) fica em equilíbrio com o cotovelo como apoio. A carga está a $0{,}35\ \text{m}$ do cotovelo, e o músculo bíceps se insere no antebraço a $0{,}04\ \text{m}$ do cotovelo. Qual é a força exercida pelo bíceps? Despreze o peso do próprio antebraço.
---resolution---
Tomando o cotovelo como polo, o bíceps (força potente) tem braço $b_P = 0{,}04\ \text{m}$ e a carga (força resistente) tem braço $b_R = 0{,}35\ \text{m}$:

$$F_P\cdot 0{,}04 = 30\cdot 0{,}35 \quad\Rightarrow\quad F_P = \frac{10{,}5}{0{,}04} = 262{,}5\ \text{N}$$

A força do bíceps é quase $9$ vezes o peso segurado. A potência está entre o apoio e a resistência: alavanca **interpotente**, com $VM < 1$.

**Resposta:** $262{,}5\ \text{N}$.
:::

:::real_world_application A alavanca está no seu corpo
A maior parte do sistema muscular humano funciona como alavancas interpotentes: o músculo atua perto da articulação e a carga fica longe dela. Isso obriga os músculos a fazer forças muito maiores que o peso que seguram, mas permite movimentos amplos e rápidos, como arremessar uma bola. Já a cabeça apoiada na coluna é uma alavanca interfixa, e o ato de ficar na ponta dos pés é uma alavanca inter-resistente.
:::

:::curiosity A balança romana
A antiga **balança romana** (ou balança de prato e pesos deslizantes) é uma alavanca interfixa de braços desiguais: o objeto fica pendurado no braço curto, e um peso fixo desliza ao longo do braço longo, graduado. Quando a barra fica na horizontal, a posição do peso indica a massa do objeto, pela mesma relação $F_P\,b_P = F_R\,b_R$. Ela funciona até hoje em feiras e mercados.
:::
