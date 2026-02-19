// unique: recebe uma lista de qualquer tipo e tira os repetidos
export const unique = <T>(arr: T[]): T[] => [...new Set(arr)];

// groupby: serve para organizar uma lista em grupos baseados em uma característica
// t é o tipo do objeto e k é a propriedade que vamos usar pra agrupar (ex: idade ou categoria)
export const groupBy = <T extends Record<string, unknown>, K extends keyof T>(
  arr: T[], key: K
): Record<string, T[]> => {
  return arr.reduce<Record<string, T[]>>((acc, obj) => {
    // transforma o valor daquela característica em texto para virar o nome do grupo
    const groupKey = String(obj[key]);

    // se o grupo ainda não existir, cria um array vazio
    // depois coloca o objeto lá dentro
    (acc[groupKey] = acc[groupKey] || []).push(obj);

    return acc;
  }, {});
};

// sumby: percorre a lista e soma os valores de uma propriedade específica
export const sumBy = <T extends Record<string, unknown>, K extends keyof T>(
  arr: T[], key: K
): number => {
  return arr.reduce((total, obj) => {
    const value = obj[key];

    // só soma se o que estiver lá dentro for realmente um número
    // se for texto ou outra coisa, ele soma zero para não quebrar o cálculo
    return total + (typeof value === "number" ? value : 0);
  }, 0);
};