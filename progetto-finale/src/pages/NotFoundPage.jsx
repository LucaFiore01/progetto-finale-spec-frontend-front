import { Link } from 'react-router-dom'

// PAGINA 404
// Viene mostrata quando la rotta non esiste.
function NotFoundPage() {
    return (
        <section className="not-found">
            <h1>404 - Pagina non trovata</h1>
            <Link className="app__button" to="/">
                Torna alla home
            </Link>
        </section>

    )
}

export default NotFoundPage
