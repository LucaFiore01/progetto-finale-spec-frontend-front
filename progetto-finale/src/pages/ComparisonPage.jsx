// PAGINA COMPARATORE SMARTPHONE
// Confronta 2 smartphone affiancati con le loro caratteristiche principali.
// Permette di visualizzare le specifiche a confronto e scambiare l'ordine dei prodotti.

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRotateRight } from '@fortawesome/free-solid-svg-icons'
import smartphones from '../database/smartphone.json'

function ComparisonPage({
    compareList,
    addToCompare,
    removeFromCompare,
    isInCompare,
    backToList,
    placeholderImage,
    handleImageError,
}) {
    // Stato per invertire l'ordine di visualizzazione dei 2 smartphone
    // Quando è true, mostra phone2 a sinistra e phone1 a destra
    const [isSwapped, setIsSwapped] = useState(false)

    // Stato per collassare/espandere la lista di aggiunta prodotti
    const [showAddSection, setShowAddSection] = useState(false)

    // Catalogo disponibile da aggiungere: esclude i prodotti gia nel confronto.
    const availableSmartphones = smartphones.filter((phone) => !isInCompare(phone.id))

    // Funzione per svuotare completamente il comparatore (reset)
    const handleReset = () => {
        if (window.confirm('Sei sicuro di voler azzerare il confronto?')) {
            compareList.forEach((phone) => removeFromCompare(phone.id))
        }
    }

    // Prendiamo i primi 2 smartphone dalla lista
    // Se isSwapped è true, li mostriamo in ordine inverso
    let phone1 = compareList[0]
    let phone2 = compareList[1]

    if (isSwapped) {
        // Scambia l'ordine per la visualizzazione
        [phone1, phone2] = [phone2, phone1]
    }

    // Array con le caratteristiche da mostrare nella tabella di confronto
    // Ogni elemento è [label, proprietà, simbolo opzionale]
    const specs = [
        ['Brand', 'brand'],
        ['Prezzo', 'price', '€'],
        ['Categoria', 'category'],
        ['Display', 'display'],
        ['Processore', 'processor'],
        ['RAM', 'ram'],
        ['Storage', 'storage'],
        ['Batteria', 'battery'],
        ['Fotocamera', 'camera'],
        ['Sistema', 'operatingSystem'],
        ['Anno', 'releaseYear'],
    ]

    return (
        <section className="comparison">
            <button className="app__back" onClick={backToList}>
                ← Torna alla lista
            </button>

            <div className="comparison__header-section">
                <h1 className="comparison__title">Confronto Smartphone</h1>
                {/* Bottoni per scambiare ordine e azzerar il confronto */}
                <div className="comparison__actions">
                    <button
                        className="comparison__swap-button"
                        onClick={() => setIsSwapped(!isSwapped)}
                        title="Scambia l'ordine dei prodotti"
                        disabled={compareList.length < 2}
                    >
                        ⇄ Scambia
                    </button>
                    <button
                        className="comparison__reset-button"
                        onClick={handleReset}
                        disabled={compareList.length === 0}
                        title="Azzera il confronto"
                    >
                        <FontAwesomeIcon icon={faRotateRight} />
                        {' '}Reset
                    </button>
                </div>
            </div>

            {/* Bottone collassabile per aggiungere prodotti */}
            <button
                className="comparison__toggle-add"
                onClick={() => setShowAddSection(!showAddSection)}
                type="button"
            >
                + Aggiungi prodotto ({compareList.length}/2)
            </button>

            {/* Sezione aggiunta prodotti (collassabile) */}
            {showAddSection && (
                <section className="comparison__add-section">
                    {availableSmartphones.length === 0 ? (
                        <p>Tutti i prodotti sono gia selezionati o il confronto è pieno.</p>
                    ) : (
                        <div className="comparison__add-grid">
                            {availableSmartphones.map((phone) => (
                                <article key={phone.id} className="comparison__add-card">
                                    <h3>{phone.title}</h3>
                                    <p>{phone.brand} • € {phone.price}</p>
                                    <button
                                        className="app__button"
                                        type="button"
                                        onClick={() => addToCompare(phone)}
                                        disabled={compareList.length >= 2}
                                    >
                                        ⇄ Aggiungi
                                    </button>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            )}

            {compareList.length < 2 && (
                <div className="comparison__empty">
                    <h2>Seleziona 2 smartphone da confrontare</h2>
                    <p>Hai selezionato {compareList.length} prodotto/i</p>
                </div>
            )}

            {/* Contenitore con i 2 smartphone affiancati */}
            {compareList.length >= 2 && (
                <>
                    <div className="comparison__cards">
                        {[phone1, phone2].map((phone) => (
                            <div key={phone.id} className="comparison__card">
                                {/* Intestazione card: nome e marca */}
                                <h2 className="comparison__name">{phone.title}</h2>
                                <p className="comparison__brand">{phone.brand}</p>

                                {/* Contenitore immagine con sfondo chiaro */}
                                <div className="comparison__image-wrapper">
                                    <img
                                        src={phone.imageUrl || placeholderImage}
                                        alt={phone.title}
                                        onError={handleImageError}
                                        className="comparison__image"
                                    />
                                </div>

                                {/* Descrizione breve del prodotto */}
                                <p className="comparison__description">{phone.description}</p>

                                {/* Sezione prezzo evidenziata */}
                                <div className="comparison__price">
                                    <strong>€ {phone.price}</strong>
                                </div>

                                {/* Bottone per rimuovere il prodotto dal comparatore */}
                                <button
                                    className="comparison__remove"
                                    onClick={() => removeFromCompare(phone.id)}
                                >
                                    ✕ Rimuovi
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Tabella di confronto caratteristiche tecniche */}
                    <div className="comparison__table-wrapper">
                        <h2>Specifiche Tecniche</h2>
                        <div className="comparison__table">
                            {/* Riga di intestazione della tabella */}
                            <div className="comparison__row comparison__row--header">
                                <div className="comparison__col">Caratteristica</div>
                                <div className="comparison__col">{phone1.title}</div>
                                <div className="comparison__col">{phone2.title}</div>
                            </div>

                            {/* Per ogni specifica, mostriamo una riga con label e valori dei 2 telefoni */}
                            {specs.map(([label, prop, symbol]) => (
                                <div key={prop} className="comparison__row">
                                    {/* Colonna etichetta (es. "Display", "RAM") */}
                                    <div className="comparison__col comparison__col--label">
                                        {label}
                                    </div>
                                    {/* Colonna valore per phone1 */}
                                    <div className="comparison__col">
                                        {symbol === '€' ? `€ ${phone1[prop]}` : phone1[prop]}
                                    </div>
                                    {/* Colonna valore per phone2 */}
                                    <div className="comparison__col">
                                        {symbol === '€' ? `€ ${phone2[prop]}` : phone2[prop]}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </section>
    )
}

export default ComparisonPage
