---
title: Emissões Alfa, Beta e Gama
---

:::text
## Três tipos de radiação

Ao estudar a radiação emitida por materiais radioativos, **Ernest Rutherford** mostrou, por volta de 1899, que ela era formada por pelo menos dois tipos de raios com comportamentos diferentes, que chamou de **alfa** ($\alpha$) e **beta** ($\beta$). Em 1900, **Paul Villard** identificou um terceiro tipo, mais penetrante, chamado de **gama** ($\gamma$). Os três têm naturezas muito diferentes.

## Radiação alfa ($\alpha$)

São núcleos de **hélio**: duas partículas de carga positiva e dois nêutrons, $^{4}_{2}\text{He}$.

- carga $+2$ (em unidades da carga elementar), massa $4\ \text{u}$;
- velocidade da ordem de $5\,\%$ da velocidade da luz;
- **pouco penetrante**: é detida por uma folha de papel ou pela camada externa da pele;
- **muito ionizante**: arranca elétrons dos átomos que encontra, transferindo muita energia em curta distância.

## Radiação beta ($\beta$)

Na emissão beta negativa ($\beta^-$), o núcleo emite um **elétron**, $^{0}_{-1}\text{e}$. O elétron não existe pronto dentro do núcleo: ele é **criado** quando um **nêutron se transforma em um próton**, emitindo também uma partícula quase sem massa, o antineutrino:

$$n \;\to\; p + e^- + \bar\nu$$

- carga $-1$, massa desprezível ($\approx 1/1836$ de $1\ \text{u}$);
- velocidade pode chegar a mais de $90\,\%$ da velocidade da luz;
- **penetração média**: atravessa o papel, mas é detida por uma lâmina fina de alumínio (alguns milímetros) ou por roupas grossas;
- ionização menor que a da alfa.

Existe também a emissão $\beta^+$ (de um **pósitron**, o elétron "positivo"), em que um próton vira nêutron. Ela é usada em exames de imagem do tipo PET.

## Radiação gama ($\gamma$)

É uma **onda eletromagnética** de frequência muito alta (de energia muito alta), como a luz e os raios X.

- **sem carga e sem massa**, e se propaga à velocidade da luz;
- **muito penetrante**: atravessa o corpo humano, e só é atenuada por grandes espessuras de **chumbo** ou **concreto**;
- ionização pequena por distância percorrida, mas pode causar danos em profundidade.

A radiação gama normalmente acompanha a emissão alfa ou beta: depois da emissão, o núcleo "residual" fica com energia em excesso e a libera como raio gama.
:::

:::text
## Resumo comparativo

| | Alfa ($\alpha$) | Beta ($\beta^-$) | Gama ($\gamma$) |
|---|---|---|---|
| Natureza | núcleo de He ($2$ p e $2$ n) | elétron | onda eletromagnética |
| Carga | $+2$ | $-1$ | $0$ |
| Massa (u) | $4$ | $\approx 0$ | $0$ |
| Poder de penetração | baixo (papel) | médio (alumínio fino) | alto (chumbo, concreto) |
| Poder de ionização | alto | médio | baixo |
| Desvio em campo elétrico | pequeno, para o pólo **negativo** | grande, para o pólo **positivo** | **não** desvia |

Em um campo elétrico ou magnético, as partículas carregadas se desviam e a radiação gama, neutra, segue em linha reta. Como a alfa é mais pesada, desvia menos que a beta, e como têm cargas de sinais opostos, desviam para lados opostos.
:::

:::solved_exercise Exercício resolvido 1: três feixes em um campo elétrico
Um material radioativo emite radiação que atravessa um campo elétrico uniforme entre duas placas, uma positiva e outra negativa. Observam-se três feixes: o feixe $X$ desvia levemente para a placa negativa, o feixe $Y$ não desvia, e o feixe $Z$ desvia bastante para a placa positiva. Identifique cada feixe.
---resolution---
- O feixe que **não desvia** é neutro: $Y$ é a radiação **gama**.
- O feixe atraído pela placa **positiva** tem carga negativa: $Z$ é a radiação **beta** (elétrons), que desvia muito por ser muito leve.
- O feixe atraído pela placa **negativa** tem carga positiva: $X$ é a radiação **alfa**, que desvia pouco por ser muito mais pesada.

**Resposta:** $X$ = alfa, $Y$ = gama, $Z$ = beta.
:::

:::solved_exercise Exercício resolvido 2: blindagem
Uma fonte emite alfa, beta e gama. Que radiações são detidas por (a) uma folha de papel; (b) uma lâmina de alumínio de alguns milímetros; (c) uma placa espessa de chumbo?
---resolution---
**(a)** O papel detém apenas a radiação **alfa**.

**(b)** O alumínio detém a **alfa** e a **beta**, mas não a gama.

**(c)** A placa espessa de chumbo detém **as três**, ou ao menos reduz muito a gama (a gama nunca é totalmente bloqueada, apenas atenuada de forma exponencial com a espessura).

**Resposta:** (a) alfa; (b) alfa e beta; (c) alfa, beta e (quase toda) gama.
:::

:::solved_exercise Exercício resolvido 3: de onde vem o elétron da radiação beta
Explique por que a emissão de um elétron pelo núcleo faz o número atômico $Z$ aumentar em $1$, sem mudar o número de massa $A$.
---resolution---
Na emissão beta negativa, um **nêutron** do núcleo se transforma em um **próton**, um **elétron** e um antineutrino:

$$n \;\to\; p + e^- + \bar\nu$$

O próton formado permanece no núcleo, e o elétron é expulso. Assim:

- o número de prótons aumenta em $1$: $Z \to Z + 1$;
- o número de nêutrons diminui em $1$, mas o total de nucleons (prótons mais nêutrons) é o mesmo: $A$ não muda.

**Resposta:** o núcleo ganha um próton (a custo de um nêutron), então $Z$ aumenta em $1$ e $A$ permanece o mesmo.
:::

:::simulator decay-series-balancer {"A":238,"Z":92}
O que cada emissão faz com o núcleo
Parta do urânio-238 e emita partículas: a alfa reduz A em 4 e Z em 2, a beta mantém A e aumenta Z em 1, e a gama não altera nenhum dos dois. Observe como o elemento muda de nome a cada mudança de Z.
:::

:::real_world_application Por que alfa é perigosa por dentro e inofensiva por fora
Uma fonte alfa na mão não oferece risco, porque a camada morta da pele detém as partículas. Mas se uma substância emissora alfa é **inalada ou ingerida**, as células internas ficam em contato direto com ela, e a alta ionização causa danos sérios. É o que torna o gás radônio, emissor alfa, uma preocupação em casas mal ventiladas. Já a radiação gama é perigosa **de fora**: atravessa o corpo, e por isso se usa blindagem espessa.
:::

:::curiosity O experimento da folha de ouro
Rutherford usou partículas alfa em um dos experimentos mais importantes da história: bombardeou uma folha finíssima de ouro e observou que a maioria passava direto, mas algumas voltavam. Isso mostrou que o átomo tem um núcleo minúsculo, denso e positivo, cercado de espaço vazio, e foi a base do modelo atômico nuclear.
:::
