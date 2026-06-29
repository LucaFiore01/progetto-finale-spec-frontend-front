import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHome, faRightLeft, faHeart } from '@fortawesome/free-solid-svg-icons'

// NAVBAR PRINCIPALE
// Contiene i link alle pagine principali con icone e mostra i contatori dinamici.
function AppNavbar({ compareCount, favoritesCount }) {
    return (
        <header className="app__navbar-shell">
            <nav className="app__navbar">
                {/* Logo preso dalla hero e posizionato in alto a sinistra */}
                <div className="app__brand-wrap">
                    <img
                        src="/hero-image.jpg"
                        alt="SpecRadar"
                        className="app__brand-logo"
                    />
                    <h1 className="app__brand">SpecRadar</h1>
                </div>

                <div className="app__nav-links">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? 'app__nav-icon app__nav-icon--active' : 'app__nav-icon'
                        }
                        title="Home"
                        aria-label="Home"
                    >
                        <FontAwesomeIcon icon={faHome} />
                    </NavLink>

                    <NavLink
                        to="/compare"
                        className={({ isActive }) =>
                            isActive ? 'app__nav-icon app__nav-icon--active' : 'app__nav-icon'
                        }
                        title={`Comparatore (${compareCount})`}
                        aria-label={`Comparatore ${compareCount} prodotti`}
                    >
                        <FontAwesomeIcon icon={faRightLeft} />
                        {compareCount > 0 && <span className="app__nav-badge">{compareCount}</span>}
                    </NavLink>

                    <NavLink
                        to="/favorites"
                        className={({ isActive }) =>
                            isActive ? 'app__nav-icon app__nav-icon--active' : 'app__nav-icon'
                        }
                        title={`Preferiti (${favoritesCount})`}
                        aria-label={`Preferiti ${favoritesCount} prodotti`}
                    >
                        <FontAwesomeIcon icon={faHeart} />
                        {favoritesCount > 0 && <span className="app__nav-badge">{favoritesCount}</span>}
                    </NavLink>
                </div>
            </nav>
        </header>
    )
}

export default AppNavbar
