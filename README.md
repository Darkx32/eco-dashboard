# Bahia Economia

O **Bahia Economia** é um módulo desenvolvido como parte do projeto acadêmico **Bahia API Hub**, com o objetivo de reunir e apresentar informações econômicas da Bahia por meio de dados públicos.

A aplicação utiliza dados do Instituto Brasileiro de Geografia e Estatística (IBGE) para facilitar a consulta e a análise de indicadores econômicos, permitindo que as informações sejam visualizadas de forma organizada e compreensível.

## Acesso à aplicação

**Aplicação publicada:**  
https://eco-dashboard.1012413467.workers.dev/

## Objetivo

Transformar dados econômicos públicos em informações mais acessíveis, permitindo consultar indicadores, acompanhar seus valores ao longo do tempo e comparar diferentes períodos.

O módulo faz parte de uma proposta maior de integração de informações sobre a Bahia, dentro do Bahia API Hub.

## Funcionalidades

- Consulta de indicadores econômicos.
- Consumo de dados públicos disponibilizados pelo IBGE.
- Filtragem de informações por período.
- Apresentação de dados em gráficos e componentes visuais.
- Formatação de valores numéricos, monetários e percentuais.
- Comparação entre valores de diferentes períodos.
- Identificação de valores mínimos e máximos.
- Geração de resumos com informações sobre o comportamento dos indicadores.
- Preparação de dados para relatórios e exportação em CSV.

## Tecnologias utilizadas

- **JavaScript:** implementação das funcionalidades e processamento dos dados.
- **React:** construção da interface da aplicação.
- **Recharts:** apresentação de informações em gráficos.
- **API do IBGE:** fonte de dados econômicos públicos.
- **Git e GitHub:** controle de versão e desenvolvimento colaborativo.

## Banco de dados e estrutura de dados

O projeto de modelagem relacionado ao Bahia Economia utiliza PostgreSQL para organizar informações econômicas e territoriais.

A estrutura trabalhada inclui:

- 7 tabelas;
- 2 views;
- informações dos 417 municípios da Bahia;
- registros de observações econômicas utilizados no desenvolvimento e nos testes.

A camada de dados foi planejada para organizar informações municipais e indicadores, facilitando consultas e relacionamentos entre os dados.

## Processamento dos indicadores

Os dados passam por etapas de tratamento antes de serem apresentados:

1. Consulta às fontes de dados.
2. Recebimento e interpretação das informações.
3. Filtragem dos registros conforme o período selecionado.
4. Validação dos valores numéricos.
5. Cálculo de diferenças e variações.
6. Formatação dos resultados.
7. Apresentação em gráficos, relatórios e outros componentes da interface.

## Relatórios e cálculos

O módulo de relatórios permite analisar o comportamento de um indicador em determinado intervalo.

Entre os cálculos realizados estão:

- Valor inicial e valor final;
- Diferença absoluta;
- Variação percentual;
- Menor valor registrado;
- Maior valor registrado;
- Quantidade de registros indisponíveis.

Para indicadores percentuais, a comparação entre taxas considera a diferença em pontos percentuais, evitando confundir esse resultado com uma variação percentual relativa.

## Contexto acadêmico

O Bahia Economia corresponde ao módulo de economia do projeto Bahia API Hub, que propõe reunir cinco áreas de informação sobre o estado:

1. Bahia Clima;
2. Bahia População;
3. Bahia Educação;
4. Bahia Economia;
5. Bahia Mapas e Municípios.

O módulo contribui para a proposta geral utilizando dados econômicos públicos e ferramentas de consulta e visualização.
