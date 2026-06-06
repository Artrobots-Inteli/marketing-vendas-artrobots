---
title: Artrobots x Sambaiba e P&D aplicado
---

# Relatorio tecnico: Artrobots x Sambaiba e P&D aplicado

Data: 2026-06-06
Status: rascunho tecnico versionado
Escopo: investigacao de oportunidade entre Artrobots, Sambaiba e projetos de tecnologia aplicada
Decisao associada: nao iniciar por um piloto externo pesado; iniciar por uma camada interna de telemetria e sinais fisicos

## Leitura executiva

A oportunidade com a Sambaiba nao deve ser enquadrada como patrocinio simples ou ativacao de marca. O melhor enquadramento e P&D aplicado em mobilidade, mas a equipe ainda nao deve abrir uma frente externa independente.

A decisao recomendada e construir primeiro uma competencia interna demonstravel: uma stack leve de telemetria, sinais fisicos, dashboard e analise de eventos aplicada aos projetos competitivos atuais. Quando houver demonstracao pequena e repetivel, a mesma competencia pode ser transposta para a Sambaiba como estudo de mobilidade, conforto, vibracao, impacto, desgaste, seguranca ou treinamento.

## Fatos observados

### Sambaiba

- A Sambaiba opera na Zona Norte e Centro de Sao Paulo, com frota de aproximadamente 1.250 onibus, 115 linhas, 780.000 passageiros por dia e 18.637.506 passageiros por mes, segundo pagina institucional da empresa.
- A empresa declara 6.438 colaboradores e certificacao ISO 9001 desde 24 de novembro de 2006.
- A politica institucional declara qualidade, seguranca, satisfacao dos clientes, desenvolvimento profissional, reducao de incidentes/acidentes e reducao de poluentes.
- O site institucional afirma foco em inovacao, sustentabilidade, eletrificacao, biometano e integracao de novas tecnologias.
- Em 2022, a Sambaiba inaugurou o Bus 60, ambiente de treinamento inspirado em Escape 60 para motoristas, com observacao por instrutores, avaliacao e correcao de desempenho.
- Na mesma materia, Cesar Augusto da Fonseca comentou a intencao de criar outro ambiente Bus 60 voltado a manutencao, com oficina, motores, rodas e itens de rotina operacional.

### Ecossistema SPTrans

- A SPTrans disponibiliza area de desenvolvedores com GTFS e API Olho Vivo.
- A API Olho Vivo fornece dados em tempo real de monitoramento da frota, incluindo posicao dos veiculos, linhas, paradas, empresas, previsao de chegada e velocidade nas vias.
- O relatorio integrado da SPTrans menciona o SMGO, BusTime, GTFS e GTFS-RT como partes de um sistema de informacao e gestao operacional.
- A SPTrans tambem disponibiliza o PlanFrota, calculadora de emissoes para apoio ao planejamento das frotas de onibus.

### Artrobots

- A Artrobots ja e uma liga competitiva de robotica.
- A equipe tem cerca de 20 membros, ja distribuidos entre projetos e diretorias.
- Projetos atuais informados: LugoBots, Seguidor de Linha, robo estoura balao e robos de hockey micro.
- A iteracao estrategica mais recente foi minimizar projetos de mecanica pesada, especialmente robos de combate, e priorizar computacao, sistemas embarcados, sensores, IA/dados, software e hardware leve.
- A equipe possui diretoria executiva, diretoria de projetos/POs, diretoria de computacao, diretoria financeira, diretoria de marketing, eletrica e mecanica.

## Inferencias

- A Sambaiba tem dores potenciais em escala, qualidade, manutencao, treinamento, eletrificacao e seguranca, mas ainda nao ha dor validada diretamente com operadores.
- O dado publico de mobilidade cobre bem posicao, previsao e rede, mas nao cobre necessariamente o que o veiculo sente fisicamente: vibracao, impacto, estabilidade, conforto, eventos bruscos ou desgaste.
- A competencia competitiva da Artrobots pode ser traduzida para negocio como engenharia robusta, instrumentacao leve, telemetria, analise de sinais e validacao em ambiente real.
- A Sambaiba pode ser parceira futura, mas pedir acesso a garagem, veiculo ou dados antes de haver uma demonstracao interna aumenta risco de dispersao e dependencia externa.

## Problematica latente priorizada

Existe uma lacuna entre:

> onde o onibus esta

e

> quais sinais fisicos o veiculo experimenta naquele trecho.

Essa lacuna pode se relacionar a conforto, buracos, vibracao, desgaste, manutencao, seguranca, direcao e treinamento. E tambem e uma lacuna tecnicamente compativel com os projetos atuais da Artrobots.

## Hipoteses

| Hipotese | Evidencia atual | Validacao necessaria |
| --- | --- | --- |
| Uma stack de telemetria leve pode melhorar desempenho dos projetos competitivos atuais. | Seguidor de Linha, hockey micro e robo estoura balao geram eventos fisicos mediveis. | Teste interno com IMU e dashboard em pelo menos um projeto. |
| A mesma stack pode ser transposta para mobilidade urbana. | Pesquisas indicam uso de acelerometros, GNSS e machine learning para irregularidade viaria e anomalias. | Demonstracao com dados coletados em ambiente controlado e conversa tecnica com operacao/manutencao. |
| A Sambaiba tem interesse institucional em treinamento e inovacao aplicada. | Bus 60, investimentos em infraestrutura, sustentabilidade e tecnologia. | Reuniao com Cesar e alguem de operacao/manutencao/treinamento. |

## Decisao

Nao iniciar por "Sambaiba Mobility Lab" como frente ampla.

Iniciar por uma entrega interna:

> Artrobots Motion Intelligence Stack

Essa stack deve servir primeiro aos projetos atuais e depois sustentar uma conversa externa com a Sambaiba sob o nome:

> Mobility Signals Kit

## Escopo recomendado para 30 dias

- Instrumentar um robo do Seguidor de Linha com IMU.
- Registrar aceleracao, tempo, eventos e identificador da tentativa.
- Criar script ou dashboard simples para visualizar picos, curvas, instabilidade e comparacao entre voltas.
- Documentar esquema, BOM, montagem, formato de dados, teste executado e limites da medicao.
- Preparar uma demonstracao curta que traduza a tecnologia para mobilidade urbana.

## Fora do escopo por enquanto

- Instalar hardware em onibus.
- Pedir dados sensiveis da Sambaiba.
- Criar app de passageiro.
- Criar multiplas vertentes de P&D.
- Desenvolver mecanica pesada.
- Reposicionar a Artrobots como empresa junior.

## Proxima acao do usuario

Validar internamente uma pergunta binaria:

> A diretoria aceita que o primeiro piloto transversal seja telemetria no Seguidor de Linha, com a diretoria de computacao como dona tecnica e apoio pontual de eletrica/mecanica?

## Fontes

- [Sambaiba - A Empresa](https://www.sambaibasp.com.br/a-empresa)
- [Sambaiba - pagina inicial](https://www.sambaibasp.com.br/)
- [SPTrans - Desenvolvedores](https://www.sptrans.com.br/desenvolvedores/)
- [SPTrans - Documentacao API Olho Vivo](https://www.sptrans.com.br/desenvolvedores/api-do-olho-vivo-guia-de-referencia/documentacao-api/)
- [SPTrans - PlanFrota](https://www.sptrans.com.br/planfrota/)
- [SPTrans - Relatorio Integrado da Administracao 2024](https://www.sptrans.com.br/relatorio-integrado-da-administracao-2024/)
- [Diario do Transporte - Sambaiba inaugura Bus 60](https://diariodotransporte.com.br/2022/10/06/sambaiba-inaugura-novo-espaco-de-treinamento-no-sistema-escape-60/)
- [Vibration based pavement roughness monitoring system using vehicle dynamics and smartphone](https://www.sciencedirect.com/science/article/pii/S2590123021000955)
- [Road Surface Anomaly Assessment Using Low-Cost Accelerometers](https://www.mdpi.com/1424-8220/22/10/3788)
