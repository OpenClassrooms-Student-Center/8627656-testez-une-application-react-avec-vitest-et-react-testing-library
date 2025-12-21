/**
 * Formate un prix en euros
 * @param {number} price - Le prix à formater
 * @returns {string} Le prix formaté (ex: "19,99 €")
 */
export function formatPrice(price) {
    return `${price.toFixed(2).replace('.', ',')} €`
}

/**
 * Formate une liste d'éléments avec des virgules
 * @param {string} item - L'élément à formater
 * @param {number} index - L'index de l'élément
 * @param {number} totalLength - La longueur totale du tableau
 * @returns {string} L'élément avec ou sans virgule
 */
export function formatListItem(item, index, totalLength) {
    if (index === totalLength - 1) {
        return item
    }
    return `${item},`
}
