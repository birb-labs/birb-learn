---
title: O que é Rust e por que aprender
---

:::text
## Uma linguagem para programas rápidos e seguros

**Rust** é uma linguagem de programação de sistemas criada para resolver um problema antigo: escrever programas **rápidos** (como em C e C++) sem os erros de memória que costumam acompanhá-los. Ela foi iniciada por Graydon Hoare em 2006, passou a ser patrocinada pela Mozilla e hoje é mantida pela **Rust Foundation** e por uma grande comunidade aberta.

Três características definem a linguagem:

- **Desempenho previsível.** O código é compilado para instruções de máquina, sem coletor de lixo e sem máquina virtual. O custo de cada abstração é conhecido de antemão: o que Rust chama de *abstrações de custo zero*.
- **Segurança de memória sem coletor de lixo.** Um sistema de **posse** (*ownership*) verificado na compilação impede usar memória já liberada, liberar duas vezes ou acessar dados de duas threads ao mesmo tempo de forma insegura.
- **Ergonomia moderna.** Tipos algébricos, `match`, traits, inferência de tipos, um gerenciador de pacotes embutido (Cargo) e mensagens de erro do compilador que explicam o problema e sugerem a correção.
:::

:::text
## Onde Rust é usado

Rust aparece onde desempenho e confiabilidade importam: navegadores e motores gráficos, sistemas operacionais e drivers, ferramentas de linha de comando, servidores web, bancos de dados, jogos, sistemas embarcados e WebAssembly. Muitos programas que você já usa têm partes em Rust.

| Área | Exemplos de uso |
|---|---|
| Ferramentas de linha de comando | Busca de texto, gerenciadores de arquivos, formatadores |
| Servidores e redes | APIs, proxies, serviços de alto volume |
| Aplicativos de desktop | Interfaces gráficas, launchers, editores |
| Embarcados | Microcontroladores sem sistema operacional |
| Web | Módulos WebAssembly rodando no navegador |

<svg viewBox="0 0 820 210" width="100%" role="img" aria-label="O caminho do código-fonte até o programa: tudo é verificado na compilação, não na execução."><defs><marker id="ar-rust_compilacao" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M185.0 55.0L235.0 55.0" markerEnd="url(#ar-rust_compilacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M385.0 55.0L425.0 55.0" markerEnd="url(#ar-rust_compilacao)"/><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M595.0 55.0L635.0 55.0" markerEnd="url(#ar-rust_compilacao)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="middle"><tspan x="615.0" y="49.0">aprovado</tspan></text><path stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" d="M510.0 95.0L510.0 127.0" markerEnd="url(#ar-rust_compilacao)"/><text fill="currentColor" fontSize="13" fontWeight="600" fillOpacity="0.75" textAnchor="start"><tspan x="520.0" y="115.0">rejeitado</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="35.0" y="27.0" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="110.0" y="60.0">Código-fonte (.rs)</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="235.0" y="27.0" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="310.0" y="60.0">Compilador rustc</tspan></text><polygon fill="currentColor" fillOpacity="0.06" stroke="#2a9bc0" strokeWidth="2" points="510.0,15.0 595.0,55.0 510.0,95.0 425.0,55.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="510.0" y="41.0">Verificador</tspan><tspan x="510.0" y="60.0">de</tspan><tspan x="510.0" y="79.0">empréstimos</tspan></text><rect fill="currentColor" fillOpacity="0.12" stroke="#8e5bc8" strokeWidth="2" x="635.0" y="27.0" width="150" height="56" rx="28.0"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="710.0" y="60.0">Executável nativo</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="435.0" y="127.0" width="150" height="56"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="510.0" y="150.5">Erro com</tspan><tspan x="510.0" y="169.5">explicação</tspan></text></svg>

*Figura: O caminho do código-fonte até o programa: tudo é verificado na compilação, não na execução.*
:::

:::text
## Como o Rust se compara

| Característica | C / C++ | Linguagens com coletor de lixo | Rust |
|---|---|---|---|
| Velocidade | Muito alta | Boa, com pausas ocasionais | Muito alta |
| Erros de memória | Possíveis (e comuns) | Raros | Rejeitados na compilação |
| Gerenciamento de memória | Manual | Automático em tempo de execução | Regras verificadas na compilação |
| Concorrência segura | Responsabilidade do programador | Varia | Garantida pelo compilador |

O preço é uma **curva de aprendizado inicial mais íngreme**: o compilador é rigoroso e rejeita código que outras linguagens aceitariam. A recompensa é que, quando o programa compila, uma classe inteira de erros já não pode acontecer. Neste curso vamos construir esse entendimento passo a passo, do primeiro projeto até tópicos avançados.
:::

:::curiosity O nome Rust
O nome vem de um grupo de fungos chamados *ferrugens* (*rust*, em inglês), organismos extremamente resistentes e robustos. A mascote não oficial da linguagem é o caranguejo **Ferris**, e os programadores de Rust costumam se chamar *Rustaceans*, de *crustacean*.
:::

:::real_world_application Rust no dia a dia
O sistema de segurança de memória do Rust foi um dos motivos que levaram grandes projetos, como o kernel do Linux e componentes de navegadores, a aceitar código nessa linguagem. Pesquisas de empresas de tecnologia apontam que mais da metade das vulnerabilidades graves em código C e C++ vem de erros de memória, justamente a categoria que Rust elimina na compilação.
:::
