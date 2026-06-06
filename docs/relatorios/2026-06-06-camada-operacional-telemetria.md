---
title: Camada operacional comum de telemetria
---

# Relatorio tecnico: camada operacional comum de telemetria

Data: 2026-06-06
Status: rascunho tecnico versionado
Escopo: organizacao interna da Artrobots para reduzir fragmentacao, preservar conhecimento e criar uma entrega transversal leve
Decisao associada: priorizar uma stack comum, nao um quinto projeto paralelo

## Leitura executiva

Os materiais atuais do repositorio ainda puxam a Artrobots para marketing, patrocinio e parceria institucional. Isso foi util como acervo comercial, mas nao representa a direcao estrategica atual.

O sinal tecnico mais importante e outro: a equipe ja tem projetos ativos, pouca folga operacional e uma direcao recente de reduzir mecanica pesada. Portanto, a proxima entrega nao deve ser uma nova narrativa solta nem um novo projeto grande. Deve ser uma camada operacional comum que melhore os projetos existentes e produza evidencia tecnica reaproveitavel.

Recomendacao: criar a **Artrobots Motion Intelligence Stack**, uma camada comum de telemetria, analise de sinais, dashboard e documentacao tecnica para os projetos atuais.

## Fatos observados

### No repositorio atual

- O documento [Dinamica inicial](../01-dinamica-inicial.md) define a Artrobots como oferta B2B de patrocinio e parceria institucional.
- O documento [Oferta e valor](../03-oferta-valor.md) foca visibilidade qualificada, relacionamento com estudantes, associacao de marca e apoio institucional.
- O documento [Proposta comercial](../07-proposta-comercial.md) estrutura cotas, beneficios, investimento, pagamento e proxima acao comercial.
- Esses documentos continuam uteis como acervo, mas nao devem ser a lente principal para P&D aplicado.

### Em relatorio tecnico local analisado

Fonte local do workspace: `acompanhamento/relatorios/estado-organizacao-github-2026-05-29.md`.

Sinais extraidos:

- A base tecnica da Artrobots foi descrita como relevante, mas fragmentada.
- Ha recomendacao de separar projetos ativos de acervo historico.
- Ha recomendacao de padronizar READMEs para projetos com hardware.
- Foi apontada ausencia de padrao comum para objetivo, BOM, esquemas, montagem, firmware, testes e resultados.

### Estrutura real da equipe

- Cerca de 20 membros.
- Projetos ativos: LugoBots, Seguidor de Linha, robo estoura balao e robos de hockey micro.
- Diretorias e areas: executiva, projetos/POs, computacao, financeiro, marketing, eletrica e mecanica.
- A diretoria de computacao e candidata natural a ser dona da camada comum de software, dados, telemetria, dashboard, simulacao e IA/anomalia.

## Problema

A Artrobots tem projetos tecnicos em andamento, mas ainda falta uma camada comum que:

- gere dados comparaveis entre testes;
- preserve conhecimento tecnico entre ciclos;
- reduza retrabalho entre squads;
- ajude POs a tomar decisoes com evidencia;
- transforme desempenho competitivo em narrativa tecnica aplicavel;
- crie uma demonstracao de P&D leve para parceiros externos.

## Hipotese principal

Se a Artrobots criar uma stack transversal de telemetria e analise de eventos, entao os projetos atuais ganham melhor capacidade de teste e a equipe passa a ter uma prova tecnica reutilizavel para conversas com parceiros como a Sambaiba.

## Decisao tecnica

Criar uma camada transversal, nao um quinto projeto.

Nome interno:

> Artrobots Motion Intelligence Stack

Nome externo possivel:

> Mobility Signals Kit

## Arquitetura minima proposta

### Captura

- IMU/acelerometro.
- Timestamp.
- Identificador de teste.
- Estado do robo ou evento manual.
- Opcional: velocidade estimada, bateria, sensor de linha, colisao ou acionamento.

### Transporte e armazenamento

- Primeiro ciclo: log local em CSV ou JSONL.
- Segundo ciclo: envio serial, Wi-Fi local ou upload manual.
- Evitar cloud no MVP se isso atrasar validacao.

### Analise

- Script simples para limpar dados e gerar graficos.
- Deteccao inicial por limiares: pico de aceleracao, vibracao alta, perda de estabilidade, evento brusco.
- Depois: classificacao de anomalias ou comparacao entre voltas.

### Visualizacao

- Dashboard simples com:
  - grafico de aceleracao por tempo;
  - marcadores de evento;
  - comparacao entre tentativas;
  - ranking de melhores voltas ou execucoes;
  - observacoes do PO.

### Documentacao

Cada teste deve registrar:

- objetivo;
- configuracao do robo;
- versao do firmware;
- BOM;
- esquema de ligacao;
- fixture ou pista;
- dados coletados;
- resultado observado;
- limite do teste;
- proxima decisao.

## Aplicacao por projeto

| Projeto | Uso da stack | Sinal de sucesso |
| --- | --- | --- |
| Seguidor de Linha | Medir curva, vibracao, aceleracao, perda de linha e tempo de volta. | Comparar duas configuracoes com evidencia objetiva. |
| Hockey micro | Medir aceleracao, colisao, recuperacao e comportamento pos-impacto. | Identificar eventos que prejudicam controle ou estrategia. |
| Robo estoura balao | Registrar aproximacao, acionamento, impacto e decisao. | Entender se falhas sao de percepcao, controle ou hardware. |
| LugoBots | Usar como referencia de analise, simulacao, estrategia e metricas. | Transformar partidas em dados para decisao de estrategia. |

## RACI leve

| Frente | Responsavel | Apoio | Validacao |
| --- | --- | --- | --- |
| Direcao tecnica da stack | Diretoria de computacao | Projetos/POs | Diretoria executiva |
| Sensor e integracao | Eletrica | Mecanica | PO do projeto piloto |
| Case fisico e fixacao | Mecanica | Eletrica | PO do projeto piloto |
| Dados e dashboard | Computacao | LugoBots/POs | Diretoria de projetos |
| Narrativa e publicacao | Marketing | Executiva | Diretoria executiva |
| Orcamento e compras | Financeiro | Eletrica/computacao | Diretoria executiva |

## MVP recomendado

Projeto piloto: Seguidor de Linha.

Prazo sugerido: 30 dias.

Entrega:

- modulo IMU fixado no robo;
- firmware ou script de captura;
- dataset de pelo menos 5 tentativas;
- dashboard ou notebook com graficos;
- comparacao objetiva entre duas configuracoes;
- README tecnico com BOM, montagem, teste e resultado;
- demo de 3 minutos para diretoria.

## Cama de teste minima

Hipotese:

> A telemetria inercial consegue diferenciar uma volta estavel de uma volta com perda de desempenho ou instabilidade.

Sinal observavel:

- picos de aceleracao;
- variacao de vibracao;
- tempo de volta;
- eventos anotados pelo PO;
- comparacao visual no dashboard.

Comando/script/checklist:

- coletar 5 voltas com configuracao A;
- coletar 5 voltas com configuracao B;
- gerar graficos;
- marcar eventos percebidos;
- comparar tempo, picos e estabilidade.

Evidencia minima:

- dataset salvo;
- grafico exportado;
- tabela de comparacao;
- anotacao do PO;
- decisao: manter, ajustar ou descartar configuracao.

Limites:

- nao prova aplicacao em onibus;
- nao mede qualidade absoluta de pavimento;
- nao elimina necessidade de calibracao;
- nao substitui instrumentacao profissional.

## Riscos e mitigacoes

| Risco | Mitigacao |
| --- | --- |
| Virar quinto projeto | Tratar como stack comum e limitar o piloto ao Seguidor de Linha. |
| Sobrecarga da diretoria de computacao | Definir uma pessoa dona e uma entrega de 30 dias. |
| Mecanica consumir tempo | Fixacao simples, case leve, sem manufatura pesada. |
| Dados ruins por fixacao/sensor | Registrar posicao do sensor e repetir teste com mesma montagem. |
| Narrativa externa antes da prova | Falar com Sambaiba somente depois de demo interna. |

## Metricas

- Tempo para primeira coleta valida.
- Numero de tentativas registradas.
- Numero de projetos que conseguem reaproveitar o formato de dados.
- Existencia de README tecnico completo.
- Decisao tecnica tomada com base em dados.
- Capacidade de demonstrar a stack em ate 3 minutos.

## Definition of Done

O MVP esta concluido quando:

- um robo do Seguidor de Linha executa teste com sensor embarcado;
- os dados sao salvos em formato documentado;
- ha uma visualizacao que diferencia pelo menos duas tentativas;
- o PO consegue tomar uma decisao tecnica com base no relatorio;
- o conhecimento esta versionado no repositorio correto;
- a diretoria executiva consegue explicar a ponte com P&D aplicado em ate 2 minutos.

## Proxima decisao

Escolher a pessoa dona da stack na diretoria de computacao e confirmar se o Seguidor de Linha aceita ser o primeiro projeto piloto.
