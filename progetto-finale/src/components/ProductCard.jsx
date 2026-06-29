import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRightLeft, faHeart } from '@fortawesome/free-solid-svg-icons'

// CARD SINGOLO PRODOTTO NELLA HOME
// Mostra le informazioni base dello smartphone (titolo, categoria, marca, prezzo)
// con bottone per visualizzare il dettaglio e checkbox per selezionare il comparatore.

function ProductCard({
    smartphone,              // Oggetto prodotto con id, title, category, brand, price, etc.
    openDetails,             // Funzione per aprire la pagina di dettaglio
    addToCompare,            // Funzione per aggiungere al comparatore
    removeFromCompare,       // Funzione per rimuovere dal comparatore
    isInCompare,             // Funzione che verifica se è nel comparatore
    toggleFavorites,         // Funzione per aggiungere/rimuovere dai preferiti
    isFavorite               // Funzione che verifica se è tra i preferiti
}) {
    // Toggle comparatore: se presente lo rimuove, altrimenti lo aggiunge.
    const toggleCompare = () => {
        isInCompare(smartphone.id)
            ? removeFromCompare(smartphone.id)
            : addToCompare(smartphone)
    }

    // Gestisce il toggle dei preferiti con la stessa logica semplice del comparatore.
    const toggleFavorite = () => {
        if (toggleFavorites) {
            toggleFavorites(smartphone)
        }
    }

    return (
        <li className="app__card">
            {/* Bottone favorite in alto a destra */}
            <button
                className={`app__card-favorite-btn ${isFavorite && isFavorite(smartphone.id) ? 'app__card-favorite-btn--active' : ''}`}
                onClick={toggleFavorite}
                type="button"
                aria-label={isFavorite && isFavorite(smartphone.id) ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
                title={isFavorite && isFavorite(smartphone.id) ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
            >
                <FontAwesomeIcon icon={faHeart} aria-hidden="true" />
            </button>

            {/* Mostriamo i dati principali del prodotto */}
            <p><strong>Title:</strong> {smartphone.title}</p>
            <p><strong>Category:</strong> {smartphone.category}</p>
            <p><strong>Brand:</strong> {smartphone.brand}</p>
            <p><strong>Price:</strong> € {smartphone.price}</p>

            {/* Contenitore con i bottoni di azione */}
            <div className="app__card-actions">
                {/* Bottone Dettagli: apre la pagina con le specifiche complete */}
                <button className="app__button" onClick={() => openDetails(smartphone.id)}>
                    Dettagli
                </button>

                {/* Bottone Comparatore con icona e testo dinamico */}
                <button
                    className={`app__icon-button ${isInCompare(smartphone.id) ? 'app__icon-button--active' : ''}`}
                    onClick={toggleCompare}
                    type="button"
                    aria-label={isInCompare(smartphone.id) ? 'Rimuovi dal confronto' : 'Aggiungi al confronto'}
                    title={isInCompare(smartphone.id) ? 'Rimuovi dal confronto' : 'Aggiungi al confronto'}
                >
                    <FontAwesomeIcon className="app__icon" icon={faRightLeft} aria-hidden="true" />
                    <span>{isInCompare(smartphone.id) ? 'Nel confronto' : 'Confronta'}</span>
                </button>
            </div>
        </li>
    )
}

export default ProductCard