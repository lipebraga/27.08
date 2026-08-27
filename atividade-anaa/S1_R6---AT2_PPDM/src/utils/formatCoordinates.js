/**
 * Funções utilitárias para formatação de coordenadas geográficas e datas.
 * Mantidas separadas da UI para facilitar reuso e testes.
 */

/**
 * Formata um valor de coordenada (latitude ou longitude) em graus decimais,
 * adicionando o rótulo cardinal correspondente (N/S ou L/O).
 * @param {number} value - valor em graus decimais
 * @param {string} positiveLabel - rótulo usado quando o valor é positivo
 * @param {string} negativeLabel - rótulo usado quando o valor é negativo
 * @returns {string} coordenada formatada, ex: "22.905678° S"
 */
function formatCoordinate(value, positiveLabel, negativeLabel) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '--';
  }
  const label = value >= 0 ? positiveLabel : negativeLabel;
  return `${Math.abs(value).toFixed(6)}° ${label}`;
}

export function formatLatitude(latitude) {
  return formatCoordinate(latitude, 'N', 'S');
}

export function formatLongitude(longitude) {
  return formatCoordinate(longitude, 'L', 'O');
}

/**
 * Formata um timestamp (ms) para uma string legível no padrão brasileiro.
 * @param {number} timestamp
 * @returns {string}
 */
export function formatTimestamp(timestamp) {
  if (!timestamp) {
    return '--';
  }
  try {
    return new Date(timestamp).toLocaleString('pt-BR');
  } catch (error) {
    return '--';
  }
}
