import HomeControls from '../components/HomeControls'
import ProductGrid from '../components/ProductGrid'
import HeroSection from '../components/HeroSection'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRightLeft } from '@fortawesome/free-solid-svg-icons'

// PAGINA HOME
// Pagina principale che mostra:
// - Titolo e bottone comparatore (visibile solo se ci sono prodotti selezionati)
// - Barra di ricerca, filtri e ordinamento
// - Griglia di prodotti con checkbox per il comparatore

function HomePage({
    // Dati e funzioni per i controlli di ricerca/filtro/ordinamento
    categories, searchText, selectedCategory, sortField, sortDirection,
    // Array dei prodotti già filtrati e ordinati pronti per la visualizzazione
    sortedSmartphones,
    // Funzioni setter per aggiornare i controlli
    setSearchText, setSelectedCategory, setSortField, setSortDirection,
    // Funzioni per la navigazione e il comparatore
    openDetails, addToCompare, removeFromCompare, isInCompare, compareList,
    // Funzioni per i preferiti
    toggleFavorites, isFavorite,
    openComparison,
}) {
    return (
        <>
            <header className="app__header">
                <h1>SpecRadar</h1>
                {/* Bottone comparatore visibile solo se ci sono prodotti selezionati */}
                {compareList.length > 0 && (
                    <button
                        className="app__button app__button--comparison"
                        onClick={openComparison}
                    >
                        <FontAwesomeIcon className="app__icon" icon={faRightLeft} aria-hidden="true" />
                        Confronta ({compareList.length})
                    </button>
                )}
            </header>

            {/* Hero section con immagine grande */}
            <HeroSection />

            {/* Barra con controlli per ricerca, categoria e ordinamento */}
            <HomeControls
                searchText={searchText}
                selectedCategory={selectedCategory}
                sortField={sortField}
                sortDirection={sortDirection}
                categories={categories}
                setSearchText={setSearchText}
                setSelectedCategory={setSelectedCategory}
                setSortField={setSortField}
                setSortDirection={setSortDirection}
            />

            {/* Griglia con i prodotti e checkbox per il comparatore */}
            <ProductGrid
                smartphones={sortedSmartphones}
                openDetails={openDetails}
                addToCompare={addToCompare}
                removeFromCompare={removeFromCompare}
                isInCompare={isInCompare}
                toggleFavorites={toggleFavorites}
                isFavorite={isFavorite}
            />
        </>
    )
}

export default HomePage