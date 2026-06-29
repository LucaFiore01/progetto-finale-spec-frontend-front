import ProductCard from './ProductCard'

// GRIGLIA PRODOTTI
// Trasforma un array di prodotti filtrati/ordinati in una griglia di card visuali.
// Passa tutte le funzioni del comparatore alle singole card.

function ProductGrid({
    smartphones,             // Array di prodotti già filtrati e ordinati
    openDetails,             // Funzione per aprire il dettaglio di un prodotto
    addToCompare,            // Funzione per aggiungere al comparatore
    removeFromCompare,       // Funzione per rimuovere dal comparatore
    isInCompare,             // Funzione che verifica se è nel comparatore
    toggleFavorites,         // Funzione per aggiungere/rimuovere preferiti
    isFavorite               // Funzione che verifica se è tra i preferiti
}) {
    return (
        <ul className="app__grid">
            {/* Per ogni smartphone renderizziamo una ProductCard */}
            {smartphones.map((smartphone) => (
                <ProductCard
                    key={smartphone.id}
                    smartphone={smartphone}
                    openDetails={openDetails}
                    addToCompare={addToCompare}
                    removeFromCompare={removeFromCompare}
                    isInCompare={isInCompare}
                    toggleFavorites={toggleFavorites}
                    isFavorite={isFavorite}
                />
            ))}
        </ul>
    )
}

export default ProductGrid