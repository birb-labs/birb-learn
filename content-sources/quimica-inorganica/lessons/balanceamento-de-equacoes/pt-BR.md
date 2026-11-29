---
title: Balanceamento de Equações Químicas
---

:::text
## Equação química e conservação da massa

Uma **reação química** é uma transformação em que substâncias (os **reagentes**) se convertem em outras (os **produtos**). Representamos a reação por uma **equação química**:

$$\text{reagentes} \;\to\; \text{produtos}$$

Em 1789, **Antoine Lavoisier** estabeleceu a **lei da conservação da massa**: em um sistema fechado, a massa total dos reagentes é igual à massa total dos produtos. A explicação moderna é que, na reação, os átomos **se rearranjam**, mas **nenhum átomo é criado ou destruído**. Por isso, a equação precisa ter o **mesmo número de átomos de cada elemento** nos dois lados. Quando isso acontece, dizemos que a equação está **balanceada**.

Para balancear, usamos **coeficientes** (números inteiros colocados antes das fórmulas), e **nunca** alteramos os índices das fórmulas, pois isso mudaria a substância. Por exemplo:

$$2\,\text{H}_2 + \text{O}_2 \;\to\; 2\,\text{H}_2\text{O}$$

O coeficiente $2$ na frente do $\text{H}_2\text{O}$ multiplica **todos** os átomos da fórmula: são $4$ átomos de H e $2$ de O. O coeficiente $1$ é omitido.
:::

:::text
## Método das tentativas

O método mais usado em reações simples é o das **tentativas**. Um roteiro que ajuda é a regra **MACHO**, que sugere uma ordem para balancear os elementos:

1. **M**etais;
2. **A**metais (exceto C, H e O);
3. **C**arbono;
4. **H**idrogênio;
5. **O**xigênio (quase sempre por último, porque aparece em várias substâncias).

Passo a passo:

1. Escreva a equação com as fórmulas corretas.
2. Conte os átomos de cada elemento em cada lado.
3. Comece pelo elemento que aparece em **menos substâncias** de cada lado, ou siga a ordem MACHO.
4. Ajuste os coeficientes, refazendo a contagem a cada mudança.
5. Verifique no final: **todos** os elementos precisam estar equilibrados, e os coeficientes devem ser os menores números inteiros possíveis.

Para equações com grupos repetidos (como $\text{SO}_4$ ou $\text{PO}_4$), é prático tratar o grupo como uma unidade, se ele aparece inalterado nos dois lados.
:::

:::solved_exercise Exercício resolvido 1: a síntese da água
Balanceie: $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}$.
---resolution---
Contagem inicial: lado esquerdo, $\text{H} = 2$ e $\text{O} = 2$; lado direito, $\text{H} = 2$ e $\text{O} = 1$. O oxigênio está desbalanceado.

Colocando o coeficiente $2$ no $\text{H}_2\text{O}$: $\text{O} = 2$ (equilibrado), mas agora $\text{H} = 4$ à direita. Colocando $2$ no $\text{H}_2$: $\text{H} = 4$ à esquerda.

$$2\,\text{H}_2 + \text{O}_2 \;\to\; 2\,\text{H}_2\text{O}$$

Conferência: $\text{H}$: $4 = 4$; $\text{O}$: $2 = 2$.

**Resposta:** coeficientes $2$, $1$ e $2$.
:::

:::solved_exercise Exercício resolvido 2: formação da ferrugem
Balanceie: $\text{Fe} + \text{O}_2 \to \text{Fe}_2\text{O}_3$.
---resolution---
O oxigênio é o elemento que pede mais atenção: à esquerda ele vem em grupos de $2$ (no $\text{O}_2$), e à direita em grupos de $3$ (no $\text{Fe}_2\text{O}_3$). O menor múltiplo comum de $2$ e $3$ é $6$, então precisamos de $6$ átomos de oxigênio de cada lado: $3\,\text{O}_2$ à esquerda e $2\,\text{Fe}_2\text{O}_3$ à direita.

Com $2\,\text{Fe}_2\text{O}_3$, há $4$ átomos de ferro à direita, então são necessários $4\,\text{Fe}$ à esquerda:

$$4\,\text{Fe} + 3\,\text{O}_2 \;\to\; 2\,\text{Fe}_2\text{O}_3$$

Conferência: $\text{Fe}$: $4 = 4$; $\text{O}$: $6 = 6$.

**Resposta:** coeficientes $4$, $3$ e $2$.
:::

:::solved_exercise Exercício resolvido 3: o alumínio e o ácido clorídrico
Balanceie: $\text{Al} + \text{HCl} \to \text{AlCl}_3 + \text{H}_2$.
---resolution---
Cloro: o $\text{AlCl}_3$ tem $3\ \text{Cl}$, então precisamos de $3\ \text{HCl}$ por $\text{AlCl}_3$. Hidrogênio: $3\ \text{H}$ do $\text{HCl}$ não formam um número inteiro de $\text{H}_2$, então dobramos: $2\,\text{AlCl}_3$ (6 Cl) pede $6\,\text{HCl}$ (6 H), que formam $3\,\text{H}_2$. Alumínio: $2\,\text{Al}$.

$$2\,\text{Al} + 6\,\text{HCl} \;\to\; 2\,\text{AlCl}_3 + 3\,\text{H}_2$$

Conferência: $\text{Al}$: $2 = 2$; $\text{H}$: $6 = 6$; $\text{Cl}$: $6 = 6$.

**Resposta:** coeficientes $2$, $6$, $2$ e $3$.
:::

:::simulator equation-balancer {"equation":{"reactants":[{"formula":"Al"},{"formula":"HCl"}],"products":[{"formula":"AlCl3"},{"formula":"H2"}]}}
Balanceie a equação você mesmo
Ajuste os coeficientes com os botões de mais e de menos e acompanhe a contagem de átomos de cada elemento. A equação fica balanceada quando todas as linhas da tabela têm o mesmo valor nos dois lados. O simulador avisa qual elemento ainda está em desacordo.
:::

:::solved_exercise Exercício resolvido 4: neutralização com fosfato
Balanceie: $\text{Ca(OH)}_2 + \text{H}_3\text{PO}_4 \to \text{Ca}_3(\text{PO}_4)_2 + \text{H}_2\text{O}$.
---resolution---
Metal: $\text{Ca}$: $3$ à direita, então $3\,\text{Ca(OH)}_2$. Grupo fosfato: $2$ à direita ($\text{PO}_4$ no $\text{Ca}_3(\text{PO}_4)_2$), então $2\,\text{H}_3\text{PO}_4$.

Contando $\text{H}$ à esquerda: $3\cdot 2$ (das $\text{OH}$) $+ 2\cdot 3$ (dos ácidos) $= 6 + 6 = 12$. À direita só há $\text{H}_2\text{O}$: $6\,\text{H}_2\text{O}$ têm $12$ H.

$$3\,\text{Ca(OH)}_2 + 2\,\text{H}_3\text{PO}_4 \;\to\; \text{Ca}_3(\text{PO}_4)_2 + 6\,\text{H}_2\text{O}$$

Conferência do oxigênio: esquerda $3\cdot 2 + 2\cdot 4 = 14$; direita $8 + 6 = 14$.

**Resposta:** coeficientes $3$, $2$, $1$ e $6$.
:::

:::solved_exercise Exercício resolvido 5: a combustão do propano
Balanceie: $\text{C}_3\text{H}_8 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$.
---resolution---
Pela regra MACHO: carbono primeiro: $3\ \text{C}$ à esquerda, então $3\,\text{CO}_2$. Hidrogênio: $8\ \text{H}$ à esquerda, então $4\,\text{H}_2\text{O}$. Oxigênio por último: à direita, $3\cdot 2 + 4 = 10$ átomos de O, então $5\,\text{O}_2$.

$$\text{C}_3\text{H}_8 + 5\,\text{O}_2 \;\to\; 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$$

**Resposta:** coeficientes $1$, $5$, $3$ e $4$.
:::

:::real_world_application Receitas e rendimentos
Balancear uma equação é o primeiro passo para os **cálculos estequiométricos**: os coeficientes dão a proporção, em mols, entre reagentes e produtos, como em uma receita ("2 de hidrogênio para 1 de oxigênio fazem 2 de água"). Indústrias usam essa proporção para calcular quanto de cada matéria-prima comprar, e engenheiros químicos a usam para dimensionar reatores.
:::

:::curiosity O pai da Química moderna
**Antoine Lavoisier** (1743 a 1794) foi um dos primeiros a usar a balança com rigor em experimentos químicos, pesando tudo o que entrava e saía de uma reação. Isso o levou a enunciar a conservação da massa, a mostrar que a combustão é uma reação com o oxigênio e a nomear o hidrogênio e o oxigênio. A frase "na natureza nada se cria, nada se perde, tudo se transforma" é uma síntese popular de suas ideias, mas não palavras suas.
:::
