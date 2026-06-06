---
title: Gestao 2026 e organizacao operacional
sidebar_position: 1
---

# Gestao 2026 e organizacao operacional

## Objetivo

Este documento registra como a Artrobots esta organizada em 2026, quais pessoas aparecem alocadas na gestao publicada no site oficial e como as diretorias se conectam aos projetos competitivos atuais.

A intencao e transformar a estrutura da liga em uma referencia operacional: quem decide, quem coordena, quem apoia tecnicamente, onde os projetos vivem e quais lacunas precisam ser mantidas em dia.

## Fontes e escopo

Fonte publica principal consultada em 2026-06-06: [artrobots.tech](https://artrobots.tech/), especialmente as secoes "Areas da equipe" e "Lideranca".

Validacao tecnica adicional:

- O HTML vivo de `https://artrobots.tech/` confirmou os nomes e cargos da lideranca.
- A pagina `https://artrobots.tech/membros.html` esta no ar, mas nesta data contem apenas um template de card de membro, nao uma lista nominal completa.
- As fotos da lideranca foram copiadas do repositorio versionado do site oficial, `Artrobots-Inteli/Site-2026`, pasta `assets/`, para `static/img/gestao-2026`. Os arquivos conferem byte a byte com os assets servidos no site vivo e reduzem dependencia de hotlink externo.
- Carlos Ícaro tambem foi alocado como Vice-Presidente por instrucao direta da gestao em 2026-06-06, alem do cargo publicado de Diretor de Mecânica.
- O site apresenta o texto visivel "Carlos Ícaro" como Diretor de Mecânica, mas o atributo `alt` da imagem aparece como "Carlos Paiva". Para este documento, prevalece o texto visivel do cargo no site, com a divergencia registrada como pendencia de saneamento.

Escopo deste registro:

- nomes, fotos e cargos publicados na gestao 2026;
- alocacoes operacionais informadas diretamente pela gestao;
- estrutura operacional informada pela diretoria;
- responsabilidades esperadas por diretoria;
- relacao entre diretoria de projetos, POs e projetos ativos;
- pendencias que ainda precisam de fonte publica ou decisao interna.

## Gestao nominal 2026

| Foto | Pessoa | Cargo publicado no site | Alocacao operacional 2026 | Camada operacional |
| --- | --- | --- | --- | --- |
| <img src="/marketing-vendas-artrobots/img/gestao-2026/kaian-moura.jpeg" alt="Kaian Moura" width="84" /> | [Kaian Moura](https://br.linkedin.com/in/kaian-moura-56b8871b4) | Presidente | Presidente | Diretoria executiva |
| <img src="/marketing-vendas-artrobots/img/gestao-2026/mell-carneiro.jpeg" alt="Mell Carneiro" width="84" /> | Mell Carneiro | Vice-Presidente | Vice-Presidente | Diretoria executiva |
| <img src="/marketing-vendas-artrobots/img/gestao-2026/luiz-gustavo.jpeg" alt="Luiz Gustavo" width="84" /> | Luiz Gustavo | Diretor Financeiro | Diretor Financeiro | Diretoria financeira |
| <img src="/marketing-vendas-artrobots/img/gestao-2026/nicolli-venino.jpeg" alt="Nicolli Venino" width="84" /> | [Nicolli Venino](https://br.linkedin.com/in/nicolli-venino-santana-b84341254) | Diretora de Elétrica | Diretora de Elétrica | Diretoria tecnica |
| <img src="/marketing-vendas-artrobots/img/gestao-2026/felipe-caiafa.jpeg" alt="Felipe Caiafa" width="84" /> | [Felipe Caiafa](https://br.linkedin.com/in/felipecaiafa) | Diretor de Computação | Diretor de Computação | Diretoria tecnica |
| <img src="/marketing-vendas-artrobots/img/gestao-2026/gabriel-scatolin.jpeg" alt="Gabriel Scatolin" width="84" /> | Gabriel Scatolin | Diretor de Projetos | Diretor de Projetos | Diretoria de projetos |
| <img src="/marketing-vendas-artrobots/img/gestao-2026/emanuelly-dias.jpeg" alt="Emanuelly Dias" width="84" /> | [Emanuelly Dias](https://br.linkedin.com/in/emanuelly-dias-2a0480305) | Diretora de Marketing | Diretora de Marketing | Diretoria de marketing |
| <img src="/marketing-vendas-artrobots/img/gestao-2026/carlos-icaro.jpeg" alt="Carlos Ícaro" width="84" /> | [Carlos Ícaro](https://br.linkedin.com/in/carlosicaro/pt) | Diretor de Mecânica | Vice-Presidente e Diretor de Mecânica | Diretoria executiva e diretoria tecnica |

## Estrutura operacional da liga

A Artrobots e uma liga competitiva de robotica do Inteli com cerca de 20 membros distribuidos entre projetos, diretorias e areas de apoio tecnico. A estrutura atual nao deve ser lida como uma empresa junior pura nem como uma equipe centrada em robos de combate: a direcao recente prioriza projetos com maior densidade de computacao, sistemas embarcados, sensores, dados, controle e hardware leve.

Camadas da organizacao:

1. Diretoria executiva.
2. Diretoria de projetos e POs.
3. Diretorias tecnicas: computacao, eletrica e mecanica.
4. Diretorias de sustentacao: financeiro e marketing.
5. Projetos competitivos ativos.

## Diretorias

### Diretoria executiva

Responsaveis nominais:

- Presidente: [Kaian Moura](https://br.linkedin.com/in/kaian-moura-56b8871b4).
- Vice-Presidente: Mell Carneiro.
- Vice-Presidente: [Carlos Ícaro](https://br.linkedin.com/in/carlosicaro/pt).

Responsabilidades:

- definir direcao estrategica da liga;
- articular relacionamento institucional com Inteli, parceiros e organizacoes externas;
- decidir priorizacao de frentes quando houver conflito de capacidade;
- manter coerencia entre competicao, desenvolvimento tecnico e oportunidades de P&D aplicado;
- garantir que decisoes relevantes sejam registradas no acervo de conhecimento.

### Diretoria de projetos

Responsavel nominal:

- Diretor de Projetos: Gabriel Scatolin.

Responsabilidades:

- coordenar os grupos de projeto;
- manter a equipe de POs alinhada;
- acompanhar escopo, backlog, riscos e ritmo de entrega dos projetos;
- traduzir necessidades tecnicas dos projetos para pedidos claros de computacao, eletrica, mecanica, financeiro e marketing;
- consolidar evidencias de progresso para relatorios tecnicos.

### Diretoria de computacao

Responsavel nominal:

- Diretor de Computação: [Felipe Caiafa](https://br.linkedin.com/in/felipecaiafa).

Responsabilidades:

- orientar arquitetura de software, firmware, controle, visao computacional, IA e dados;
- reduzir retrabalho entre projetos por meio de bibliotecas, padroes e exemplos reutilizaveis;
- apoiar POs na definicao de criterios tecnicos observaveis;
- liderar a camada comum de telemetria, sinais e analise quando ela atravessar mais de um projeto.

### Diretoria de eletrica

Responsavel nominal:

- Diretora de Elétrica: [Nicolli Venino](https://br.linkedin.com/in/nicolli-venino-santana-b84341254).

Responsabilidades:

- apoiar desenho, montagem e revisao de circuitos;
- orientar integracao de sensores, atuadores, alimentacao e protecoes;
- padronizar boas praticas de bancada, solda, medicao e seguranca eletrica;
- apoiar projetos na escolha de componentes compativeis com restricoes de tempo, custo e robustez.

### Diretoria de mecanica

Responsavel nominal:

- Diretor de Mecânica: [Carlos Ícaro](https://br.linkedin.com/in/carlosicaro/pt).

Responsabilidades:

- apoiar desenho e fabricacao de estruturas, suportes e mecanismos leves;
- evitar retorno a frentes de mecanica pesada sem justificativa estrategica;
- orientar integracao fisica entre sensores, placas, chassis e atuadores;
- manter padroes simples de fixacao, manutencao e montagem para os projetos atuais.

### Diretoria financeira

Responsavel nominal:

- Diretor Financeiro: Luiz Gustavo.

Responsabilidades:

- organizar orcamento, compras, caixa e prestacao de contas;
- apoiar projetos na estimativa de custo e priorizacao de compras;
- criar previsibilidade para competicoes, reposicao de componentes e prototipagem;
- conectar necessidades tecnicas com limites reais de recurso.

### Diretoria de marketing

Responsavel nominal:

- Diretora de Marketing: [Emanuelly Dias](https://br.linkedin.com/in/emanuelly-dias-2a0480305).

Responsabilidades:

- comunicar atividades, resultados e aprendizados da liga;
- manter redes sociais, identidade e materiais publicos;
- apoiar captacao de parceiros sem reduzir a liga a vitrine de marca;
- transformar entregas tecnicas em narrativas institucionais verificaveis.

## Projetos ativos

Projetos informados pela diretoria como ativos no ciclo atual:

| Projeto | Natureza | Principal demanda tecnica esperada |
| --- | --- | --- |
| LugoBots | Projeto competitivo/tecnico | Software, controle, estrategia e integracao |
| Seguidor de Linha | Projeto competitivo | Controle, sensores, embarcados, calibracao e telemetria |
| Robo estoura balao | Projeto competitivo | Integracao leve, controle, eletrica e confiabilidade |
| Robos de hockey micro | Projeto competitivo | Controle, coordenacao, mecanica leve e embarcados |

## POs por projeto

A diretoria informou que existe uma equipe de POs vinculada aos projetos. Na fonte publica viva consultada em 2026-06-06, os nomes dos POs por projeto nao aparecem publicados.

Modelo operacional recomendado:

| Projeto | PO | Responsabilidade minima do PO |
| --- | --- | --- |
| LugoBots | A confirmar pela Diretoria de Projetos | Backlog, prioridades, criterios de aceite, registro de decisoes e alinhamento com diretorias tecnicas |
| Seguidor de Linha | A confirmar pela Diretoria de Projetos | Backlog, prioridades, criterios de aceite, registro de decisoes e alinhamento com diretorias tecnicas |
| Robo estoura balao | A confirmar pela Diretoria de Projetos | Backlog, prioridades, criterios de aceite, registro de decisoes e alinhamento com diretorias tecnicas |
| Robos de hockey micro | A confirmar pela Diretoria de Projetos | Backlog, prioridades, criterios de aceite, registro de decisoes e alinhamento com diretorias tecnicas |

Enquanto os nomes nao forem confirmados e versionados, este documento nao atribui pessoas a POs por inferencia.

## Fluxo de trabalho

O fluxo recomendado para evitar dispersao com apenas cerca de 20 membros:

1. Cada projeto mantem um PO responsavel por backlog, decisoes e criterios de aceite.
2. A Diretoria de Projetos consolida dependencias entre projetos e aciona diretorias tecnicas.
3. Computacao, eletrica e mecanica atuam como centros de competencia compartilhados, nao como silos isolados.
4. Financeiro valida compras e restricoes antes de comprometer escopo.
5. Marketing publica apenas o que tiver evidencia tecnica ou decisao institucional clara.
6. Executiva arbitra conflitos de prioridade e preserva foco estrategico.

## RACI resumido

| Atividade | Responsavel | Apoio | Aprovacao |
| --- | --- | --- | --- |
| Priorizacao de projetos | Diretoria executiva | Diretoria de projetos | Presidente e vice-presidencia |
| Backlog de cada projeto | PO do projeto | Diretoria de projetos | Diretor de Projetos |
| Decisoes de software, IA, dados e firmware | Computacao | POs e projetos | Diretor de Computacao |
| Decisoes de sensores, placas e potencia | Eletrica | POs e projetos | Diretora de Eletrica |
| Decisoes de estrutura e fabricacao leve | Mecanica | POs e projetos | Diretor de Mecanica |
| Compras e orcamento | Financeiro | Diretorias tecnicas | Diretoria executiva |
| Comunicacao publica | Marketing | POs e diretoria executiva | Diretoria executiva |
| Relatorios de transparencia | Diretoria de projetos | POs e diretorias | Diretoria executiva |

## Regras de governanca minima

- Toda frente ativa deve ter um PO ou responsavel operacional claro.
- Toda compra deve estar associada a projeto, hipotese tecnica ou necessidade de infraestrutura.
- Toda decisao tecnica relevante deve registrar contexto, alternativa considerada, decisao e criterio de aceite.
- Toda publicacao externa deve conseguir apontar para evidencia: foto, video, commit, relatorio, resultado de teste ou decisao registrada.
- Novas frentes so devem entrar se substituirem algo ou se houver capacidade explicita.

## Pendencias

| Pendencia | Risco | Proxima acao |
| --- | --- | --- |
| Publicar ou versionar nomes dos POs por projeto | A gestao operacional fica dependente de memoria informal | Diretoria de Projetos confirmar nomes e atualizar este documento |
| Corrigir divergencia "Carlos Paiva" x "Carlos Ícaro" no `alt` da imagem do site | Fonte publica pode gerar ruido em relatorios e acessibilidade | Atualizar site oficial para alinhar texto visivel e metadados da imagem |
| Completar pagina publica de membros | Site tem link ativo, mas lista nominal ainda e template | Definir se pagina sera publica, interna ou apenas documento versionado |
| Manter documentos de decisao por ciclo | Conhecimento se perde entre gestoes | Criar relatorio mensal curto de governanca/projetos |

## Rastreabilidade

| Hipotese | Evidencia | Decisao | Criterio de aceite |
| --- | --- | --- | --- |
| A gestao 2026 pode ser documentada a partir do site oficial vivo | Site publica cargos e nomes na secao de lideranca | Usar o texto visivel do site como fonte nominal | Documento lista todos os cargos publicados com nome correspondente |
| Carlos Ícaro tambem deve constar como Vice-Presidente | Instrucao direta da gestao em 2026-06-06 | Registrar Carlos Ícaro como Vice-Presidente e Diretor de Mecânica | Documento diferencia cargo publicado no site e alocacao operacional 2026 |
| POs existem como camada operacional, mas nao tem nomes publicos no site | Estrutura informada pela diretoria inclui POs; pagina publica de membros nao lista POs reais | Registrar POs como camada e deixar nomes a confirmar | Nenhum nome de PO e inventado sem fonte |
| A Artrobots precisa de uma estrutura enxuta para nao abrir frentes demais | Equipe tem cerca de 20 membros e projetos ja ativos | Organizar diretorias como centros de competencia compartilhados | Documento explicita fluxo entre projetos, POs e diretorias |
