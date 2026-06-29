// CUSTOM HOOK CATALOGO
// Questo hook contiene tutta la logica di:
// - categorie uniche
// - filtro per titolo e categoria
// - ordinamento
// - prodotto selezionato per il dettaglio

import smartphones from '../database/smartphone.json'

function useCatalogData(searchText, selectedCategory, sortField, sortDirection, selectedSmartphoneId) {
    // Estrae tutte le categorie una sola volta per ogni render.
    const categories = [...new Set(smartphones.map((smartphone) => smartphone.category))]

    // Applica filtro per testo e categoria selezionata.
    const filteredSmartphones = smartphones.filter((smartphone) => {
        const matchTitle = smartphone.title
            .toLowerCase()
            .includes(searchText.toLowerCase())

        const matchCategory =
            selectedCategory === 'tutte' || smartphone.category === selectedCategory

        return matchTitle && matchCategory
    })

    // Ordina i prodotti filtrati in base ai controlli scelti.
    const sortedSmartphones = [...filteredSmartphones].sort((a, b) => {
        const valueA = a[sortField].toLowerCase()
        const valueB = b[sortField].toLowerCase()

        if (sortDirection === 'asc') {
            return valueA.localeCompare(valueB)
        }

        return valueB.localeCompare(valueA)
    })

    // Recupera il prodotto selezionato per la pagina dettaglio.
    const selectedSmartphone = smartphones.find(
        (smartphone) => smartphone.id === selectedSmartphoneId,
    )

    return {
        categories,
        sortedSmartphones,
        selectedSmartphone,
    }
}

export default useCatalogData
