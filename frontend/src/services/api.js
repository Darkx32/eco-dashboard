import { CACHE_TTL_MS, limparCache } from './cache.js'
import {
  buscarAgregados,
  buscarInfoAgregado,
  buscarPibAnual,
  buscarPibMunicipiosBahia,
  buscarSerieMunicipioBahia,
  buscarValoresAgregado,
  completarPibAnual,
  converterNumero,
  obterDadosPibAnual,
  obterDadosPibPerCapitaBahia,
} from './ibge.js'

// Busca uma série do IBGE e devolve os pontos já limpos para a interface.
export async function buscarSerie(agregadoId, variavelId, classificacao = null, opcoes = {}) {
  const resposta = await buscarValoresAgregado(agregadoId, variavelId, classificacao, opcoes)
  return resposta.serie
}

// Escolhe a consulta certa para o indicador e padroniza os dados retornados.
export async function buscarIndicador(indicador, opcoes = {}) {
  if (!indicador || typeof indicador !== 'object') {
    throw new Error('Configuração de indicador inválida.')
  }

  // Este indicador combina PIB e população para estimar o valor per capita.
  if (indicador.calculo === 'pibPerCapitaBahia') {
    const resposta = await obterDadosPibPerCapitaBahia(opcoes)
    return {
      dados: resposta.serie,
      variavel: resposta.variavel,
      unidade: resposta.unidade,
    }
  }

  // Alguns indicadores precisam de uma série trimestral para completar a anual.
  if (indicador.complementoTrimestral) {
    const complemento = indicador.complementoTrimestral
    const resposta = await obterDadosPibAnual({
      agregadoAnualId: indicador.agregadoId,
      variavelAnualId: indicador.variavelId,
      agregadoTrimestralId: complemento.agregadoId,
      variavelTrimestralId: complemento.variavelId,
      classificacaoTrimestral: complemento.classificacao,
      periodosTrimestral: complemento.periodos ?? 'all',
      ...opcoes,
    })

    return {
      dados: resposta.serie,
      variavel: resposta.variavel,
      unidade: resposta.unidade,
    }
  }

  // Indicadores comuns usam uma consulta; a localidade padrão é o Brasil.
  const resposta = await buscarValoresAgregado(
    indicador.agregadoId,
    indicador.variavelId,
    indicador.classificacao ?? null,
    {
      localidades: indicador.localidade ?? 'BR',
      ...opcoes,
    }
  )

  return {
    dados: resposta.serie,
    variavel: resposta.variavel,
    unidade: resposta.unidade,
  }
}

export {
  CACHE_TTL_MS,
  buscarAgregados,
  buscarInfoAgregado,
  buscarPibAnual,
  buscarPibMunicipiosBahia,
  buscarSerieMunicipioBahia,
  completarPibAnual,
  converterNumero,
  limparCache,
}
