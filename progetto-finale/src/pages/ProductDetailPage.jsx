import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRightLeft, faHeart } from '@fortawesome/free-solid-svg-icons'

// PAGINA DETTAGLIO PRODOTTO

// Questa pagina e pensata come una scheda tecnica moderna,
// ispirata all'impostazione chiara e ordinata dei siti di schede smartphone.
// L'obiettivo e mostrare subito:
// - titolo del prodotto
// - riepilogo rapido
// - immagine grande
// - elenco specifiche ben diviso in sezioni
function ProductDetailPage({
    // Oggetto prodotto completo da visualizzare.
    smartphone,
    // Funzione per tornare alla lista prodotti.
    backToList,
    // Path immagine fallback da usare quando manca imageUrl.
    placeholderImage,
    // Funzione che gestisce errore di caricamento immagine.
    handleImageError,
    // Funzione per aggiungere uno smartphone al comparatore.
    addToCompare,
    // Funzione per rimuovere uno smartphone dal comparatore.
    removeFromCompare,
    // Funzione che verifica se uno smartphone è nel comparatore.
    isInCompare,
    // Array con gli smartphone selezionati per il confronto.
    compareList,
    // Funzione per aggiungere/rimuovere preferiti.
    toggleFavorites,
    // Funzione che verifica se uno smartphone è nei preferiti.
    isFavorite,
}) {
    // Funzione che gestisce il toggle del checkbox del comparatore.
    const toggleCompare = () => {
        if (isInCompare(smartphone.id)) {
            removeFromCompare(smartphone.id)
        } else {
            addToCompare(smartphone)
        }
    }

    // Toggle preferiti dalla pagina dettaglio.
    const toggleFavorite = () => {
        toggleFavorites(smartphone)
    }

    // Riassunto rapido in alto, per dare la stessa sensazione di una scheda tecnica.
    const quickFacts = [
        ['Brand', smartphone.brand],
        ['Category', smartphone.category],
        ['Operating system', smartphone.operatingSystem],
        ['Release year', smartphone.releaseYear],
    ]

    // Tabella piu compatta con le informazioni principali del prodotto.
    const specRows = [
        ['Display', smartphone.display],
        ['Processor', smartphone.processor],
        ['RAM', smartphone.ram],
        ['Storage', smartphone.storage],
        ['Battery', smartphone.battery],
        ['Camera', smartphone.camera],
    ]

    return (
        <section className="detail detail--gsm">
            <article className="detail__card detail__card--gsm">
                <div className="detail__header">
                    <button className="app__back detail__back" onClick={backToList}>
                        Torna alla lista
                    </button>

                    <div className="detail__title-wrap">
                        <p className="detail__eyebrow">Smartphone detail</p>
                        <h1 className="detail__title">{smartphone.title}</h1>
                        <p className="detail__subtitle">
                            {smartphone.brand} • {smartphone.category}
                        </p>
                    </div>

                    <aside className="detail__price-panel">
                        <span className="detail__price-label">Price</span>
                        <strong className="detail__price-value">€ {smartphone.price}</strong>
                        <span className="detail__price-note">{smartphone.operatingSystem}</span>
                    </aside>
                </div>

                {/* Azioni rapide con icone: confronto e preferiti. */}
                <div className="detail__actions">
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

                    <button
                        className={`app__icon-button ${isFavorite(smartphone.id) ? 'app__icon-button--favorite' : ''}`}
                        onClick={toggleFavorite}
                        type="button"
                        aria-label={isFavorite(smartphone.id) ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
                        title={isFavorite(smartphone.id) ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
                    >
                        <FontAwesomeIcon className="app__icon" icon={faHeart} aria-hidden="true" />
                        <span>{isFavorite(smartphone.id) ? 'Nei preferiti' : 'Preferito'}</span>
                    </button>
                </div>

                <div className="detail__hero">
                    <div className="detail__media">
                        <img
                            className="detail__image detail__image--gsm"
                            src={smartphone.imageUrl || placeholderImage}
                            alt={smartphone.title}
                            onError={handleImageError}
                        />
                    </div>

                    <div className="detail__facts">
                        {quickFacts.map(([label, value]) => (
                            <div key={label} className="detail__fact">
                                <span className="detail__fact-label">{label}</span>
                                <strong className="detail__fact-value">{value}</strong>
                            </div>
                        ))}

                        <p className="detail__description detail__description--hero">
                            {smartphone.description}
                        </p>
                    </div>
                </div>

                <section className="detail__table-wrap">
                    <h2 className="detail__spec-title">Specifications</h2>

                    <div className="detail__table">
                        {specRows.map(([label, value]) => (
                            <div key={label} className="detail__row">
                                <span className="detail__row-label">{label}</span>
                                <strong className="detail__row-value">{value}</strong>
                            </div>
                        ))}
                    </div>
                </section>
            </article>
        </section>
    )
}

export default ProductDetailPage