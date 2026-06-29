import ProductGrid from '../components/ProductGrid'

// PAGINA PREFERITI
// Mostra gli smartphone salvati nei preferiti.
// Se non ci sono preferiti, mostra un messaggio semplice.
function FavoritesPage({
    favorites,
    openDetails,
    addToCompare,
    removeFromCompare,
    isInCompare,
    toggleFavorites,
    isFavorite,
    clearFavorites,
}) {
    return (
        <section className="favorites">
            <header className="app__header">
                <h1>Preferiti</h1>
                {favorites.length > 0 && (
                    <button className="app__button" onClick={clearFavorites}>
                        Svuota preferiti
                    </button>
                )}
            </header>

            {favorites.length === 0 ? (
                <p>Nessun prodotto nei preferiti.</p>
            ) : (
                <ProductGrid
                    smartphones={favorites}
                    openDetails={openDetails}
                    addToCompare={addToCompare}
                    removeFromCompare={removeFromCompare}
                    isInCompare={isInCompare}
                    toggleFavorites={toggleFavorites}
                    isFavorite={isFavorite}
                />
            )}
        </section>
    )
}

export default FavoritesPage
