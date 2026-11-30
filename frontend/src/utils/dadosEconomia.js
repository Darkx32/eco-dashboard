const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

export function filtrarSerie(dados, inicio = '', fim = '') {
  // Aplica os limites inclusivos e devolve os pontos em ordem cronológica.
  return dados
    .filter(({ periodo }) => (!inicio || String(periodo) >= inicio) && (!fim || String(periodo) <= fim))
    .sort((a, b) => String(a.periodo).localeCompare(String(b.periodo)))
}

// Usa os separadores brasileiros nos valores exibidos no painel.
export function formatarNumero(n, casas = 2) {
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })
}

export function formatarMoeda(n, casas = 0) {
  return `R$ ${formatarNumero(n, casas)}`
}

export function formatarBilhoes(n, casas = 1) {
  return `R$ ${formatarNumero(n / 1e9, casas)} bi`
}

export function formatarTrilhoes(n, casas = 1) {
  return `R$ ${formatarNumero(n / 1e12, casas)} tri`
}

// Converte o código AAAAMM recebido na série para mês e ano curtos.
export function formatarMesAno(periodo) {
  const codigo = String(periodo ?? '')
  if (codigo.length !== 6) return codigo
  const mes = MESES[Number(codigo.slice(4, 6)) - 1]
  return mes ? `${mes}/${codigo.slice(2, 4)}` : codigo
}

export function formatarTrimestre(periodo) {
  const codigo = String(periodo ?? '')
  if (codigo.length !== 6) return codigo
  const ano = codigo.slice(0, 4)
  const trimestre = Number(codigo.slice(4, 6))
  return `${trimestre}º tri/${ano}`
}

export function formatarTrimestreMovel(periodo) {
  const codigo = String(periodo)
  const anoFinal = Number(codigo.slice(0, 4))
  const mesFinal = Number(codigo.slice(4, 6)) - 1
  // O período começa dois meses antes e pode iniciar no ano anterior.
  const mesInicial = (mesFinal + 10) % 12
  const inicio = mesFinal < 2 ? `${MESES[mesInicial]}/${anoFinal - 1}` : MESES[mesInicial]
  return `${inicio}–${MESES[mesFinal]}/${anoFinal}`
}

// Escolhe a legenda conforme a frequência informada pelo indicador.
export function formatarPeriodo(periodo, frequencia) {
  if (frequencia === 'Trimestre móvel') return formatarTrimestreMovel(periodo)
  if (frequencia === 'Trimestral') return formatarTrimestre(periodo)
  const codigo = String(periodo)
  return codigo.length === 6 ? `${codigo.slice(4, 6)}/${codigo.slice(0, 4)}` : codigo
}

export function formatarReferenciaIndicador(periodo, frequencia) {
  if (periodo == null || periodo === '') return ''
  if (frequencia === 'Anual') return String(periodo)
  if (frequencia === 'Trimestre móvel') return formatarTrimestreMovel(periodo)
  if (frequencia === 'Trimestral') return formatarTrimestre(periodo)
  if (frequencia === 'Mensal') return formatarMesAno(periodo)
  return formatarPeriodo(periodo, frequencia)
}

// Aplica o formato configurado para cada indicador e trata valores inválidos.
export function formatarValorIndicador(valor, indicador = {}) {
  if (!Number.isFinite(valor)) return 'Indisponível'

  const formato = indicador.formato
  if (formato === 'bilhoes') {
    return formatarBilhoes(valor, indicador.casasDecimais ?? 1)
  }
  if (formato === 'trilhoes') {
    return formatarTrilhoes(valor, indicador.casasDecimais ?? 1)
  }
  if (formato === 'moeda') {
    return formatarMoeda(valor, indicador.casasDecimais ?? 0)
  }
  if (formato === 'percentual') {
    return `${formatarNumero(valor, indicador.casasDecimais ?? 2)}%`
  }
  if (formato === 'indice') {
    return formatarNumero(valor, indicador.casasDecimais ?? 2)
  }

  if (indicador.unidade === 'R$') {
    return formatarMoeda(valor, indicador.casasDecimais ?? 2)
  }
  if (indicador.unidade === '%') {
    return `${formatarNumero(valor, indicador.casasDecimais ?? 2)}%`
  }
  return formatarNumero(valor, indicador.casasDecimais ?? 2)
}

// Compara os dois últimos pontos da série já ordenada por período.
export function calcularCrescimento(serie) {
  if (!Array.isArray(serie) || serie.length < 2) return null
  const [anterior, atual] = serie.slice(-2)
  // Sem dois valores válidos ou com base zero, não há percentual calculável.
  if (!Number.isFinite(anterior?.valor) || !Number.isFinite(atual?.valor) || anterior.valor === 0) {
    return null
  }
  return (atual.valor / anterior.valor - 1) * 100
}

// Monta o arquivo com cabeçalho, período, valor, unidade e fonte.
export function gerarCsv(indicador, dados) {
  const linhas = [
    ['Indicador', 'Período', 'Valor', 'Unidade', 'Fonte'],
    ...dados.map(({ periodo, valor }) => [
      indicador.nome,
      formatarPeriodo(periodo, indicador.frequencia),
      Number.isFinite(valor) ? String(valor).replace('.', ',') : '',
      indicador.unidade,
      'IBGE',
    ]),
  ]

  // O BOM e as aspas ajudam programas de planilha a ler o CSV corretamente.
  return '\uFEFF' + linhas
    .map((linha) => linha.map((celula) => `"${String(celula).replaceAll('"', '""')}"`).join(';'))
    .join('\r\n')
}
