---
title: Repositorio de conhecimento e decisoes
---

# Registro de decisao: repositorio de conhecimento e decisoes

Data: 2026-06-06
Status: aceito para implementacao inicial
Repositorio: `Artrobots-Inteli/marketing-vendas-artrobots`

## Contexto

O repositorio nasceu como documentacao de marketing e vendas para patrocinio e parcerias B2B. Durante a investigacao sobre uma possivel aproximacao com a Sambaiba, a diretoria revisou o enquadramento estrategico.

A direcao atual rejeita tratar a Artrobots como simples produto de marketing para empresas. A equipe ja existe como liga competitiva de robotica e precisa preservar sua identidade tecnica, mas traduzindo seu valor para o contexto do Inteli: tecnologia aplicada, P&D, capital, transferencia de conhecimento, empregabilidade, propriedade intelectual, pilotos e validacao em ambiente real.

## Fatos

- Os documentos existentes focam ICP, prospeccao, SPIN, BANT, proposta comercial e captacao.
- A equipe informou capacidade limitada: cerca de 20 membros ja alocados em projetos e diretorias.
- A equipe informou mudanca recente de foco: reduzir mecanica pesada e priorizar computacao, embarcados, sensores, dados, software e hardware leve.
- O relatorio local de estado da organizacao apontou fragmentacao tecnica e necessidade de padronizar documentacao de projetos com hardware.

## Decisao

Reorientar este Docusaurus para ser um repositorio de:

- conhecimento tecnico;
- relatorios de investigacao;
- registros de decisao;
- transparencia de hipoteses, evidencias e proximos passos;
- acervo historico comercial.

O nome historico do repositorio pode permanecer por enquanto, mas a experiencia de documentacao deve comunicar o novo escopo.

Tambem foi decidido reduzir a dependencia de dois repositorios sempre que possivel. O caminho preferido e publicar o Docusaurus pelo proprio repositorio principal via GitHub Actions e GitHub Pages, evitando manter um segundo repositorio apenas com build estatico.

## Consequencias

### Positivas

- O repositorio passa a servir como memoria institucional.
- Decisoes deixam de depender apenas de conversa oral.
- Relatorios podem conectar projetos, diretoria, parceiros e evidencias.
- O acervo comercial continua disponivel, mas contextualizado.
- A publicacao fica mais simples, pois fonte e deploy passam a viver no mesmo repositorio.

### Negativas ou riscos

- O nome do repositorio ainda pode confundir novos membros.
- Materiais antigos podem ser lidos como direcao atual se nao forem contextualizados.
- A equipe precisa manter disciplina minima de registro para o repositorio nao virar acervo morto.
- Como o repositorio principal e privado, publicar Pages pelo proprio repositorio depende da configuracao/plano disponivel na organizacao. Se isso nao estiver habilitado, sera necessario tornar o repositorio publico ou manter um repositorio publico de publicacao.

## Politica inicial de organizacao

- `relatorios/`: investigacoes tecnicas, discovery, auditorias e sinteses com evidencias.
- `decisoes/`: ADRs leves, decisoes de governanca, escopo, produto e tecnologia.
- Acervo comercial: documentos antigos mantidos no menu sob categoria propria.

## Criterios de aceite

- O Docusaurus deve deixar claro que o repositorio nao e apenas playbook comercial.
- Os documentos antigos devem permanecer acessiveis.
- Pelo menos dois relatorios tecnicos devem estar publicados.
- Pelo menos um registro de decisao deve explicar a mudanca de escopo.
- A build local do Docusaurus deve passar.
- A branch deve ser publicada no GitHub.
- O workflow deve preparar publicacao via GitHub Pages no repositorio principal.

## Proxima iteracao

Avaliar se o repositorio deve ser renomeado no futuro para algo como `conhecimento-artrobots`, `artrobots-knowledge-base` ou `transparencia-artrobots`. A renomeacao nao e necessaria para a primeira entrega.
