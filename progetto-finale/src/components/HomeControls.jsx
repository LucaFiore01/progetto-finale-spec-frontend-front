
// COMPONENTE HOME CONTROLLI 

// Questo componente contiene tutti i controlli della home:
// - ricerca per titolo
// - filtro per categoria
// - ordinamento (campo + direzione)
//
// Non contiene logica complessa interna: riceve stato e setter dal padre.
// In questo modo e facile da leggere e da riutilizzare.
function HomeControls({
    // Valore attuale della barra di ricerca.
    searchText,
    // Categoria attualmente selezionata nella select.
    selectedCategory,
    // Campo scelto per ordinare (title oppure category).
    sortField,
    // Direzione dell'ordinamento (asc oppure desc).
    sortDirection,
    // Elenco categorie uniche da mostrare nella select.
    categories,
    // Funzione per aggiornare il testo di ricerca.
    setSearchText,
    // Funzione per aggiornare la categoria selezionata.
    setSelectedCategory,
    // Funzione per aggiornare il campo di ordinamento.
    setSortField,
    // Funzione per aggiornare la direzione di ordinamento.
    setSortDirection,
}) {
    return (
        <section className="app__controls">
            {/* Barra ricerca: filtra i prodotti in base al titolo. */}
            <input
                className="app__search"
                type="text"
                placeholder="Cerca nel titolo..."
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
            />

            {/* Select categoria: mostra solo i prodotti della categoria scelta. */}
            <select
                className="app__filter"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
            >
                {/* Opzione di default: non applica filtro categoria. */}
                <option value="tutte">Tutte le categorie</option>

                {/* Una option per ogni categoria presente nel dataset. */}
                {categories.map((category) => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>

            {/* Sezione ordinamento: campo (title/category) e direzione (A-Z/Z-A). */}
            <div className="app__sorts">
                <select
                    className="app__sort"
                    value={sortField}
                    onChange={(event) => setSortField(event.target.value)}
                >
                    {/* Selezione del campo usato dal sort. */}
                    <option value="title">Ordina per titolo</option>
                    <option value="category">Ordina per categoria</option>
                </select>

                <select
                    className="app__sort"
                    value={sortDirection}
                    onChange={(event) => setSortDirection(event.target.value)}
                >
                    {/* Selezione della direzione del sort. */}
                    <option value="asc">A-Z</option>
                    <option value="desc">Z-A</option>
                </select>
            </div>
        </section>
    )
}

export default HomeControls