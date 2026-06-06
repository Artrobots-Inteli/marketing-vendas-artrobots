# Conhecimento Artrobots

Repositorio privado para documentar conhecimento tecnico, relatorios, decisoes e transparencia operacional da Artrobots.

## Conteudo

- Relatorios tecnicos.
- Registros de decisao.
- Rastreabilidade entre fatos, hipoteses, decisoes e proximos passos.
- Documentacao de projetos, governanca e aprendizagem.
- Acervo comercial historico.

## Direcao atual

Este repositorio deixa de ser apenas um playbook comercial. Ele passa a ser a base de conhecimento da Artrobots para preservar decisoes, investigacoes e evidencias tecnicas entre ciclos da equipe.

Os documentos comerciais antigos permanecem acessiveis como acervo, mas nao devem ser lidos como a direcao estrategica atual sem considerar os relatorios mais recentes.

## Desenvolvimento local

```powershell
npm install
npm run start
```

## Build

```powershell
npm run build
```

## Publicacao

O caminho recomendado e publicar o Docusaurus pelo proprio repositorio principal, via GitHub Actions e GitHub Pages:

https://artrobots-inteli.github.io/marketing-vendas-artrobots/

O workflow de publicacao fica em `.github/workflows/build.yml`.

Observacao: como este repositorio e privado, a publicacao pelo proprio repositorio depende da configuracao/plano de GitHub Pages disponivel para a organizacao. Se a organizacao nao permitir Pages a partir de repositorios privados, existem duas alternativas: tornar este repositorio publico ou manter um repositorio publico separado apenas para o build estatico.
