import { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'
import { GlobalContext } from './contexts/GlobalContext'
import useCatalogData from './customHook/useCatalogData'
import AppNavbar from './components/AppNavbar'
import AppRoutes from './components/AppRoutes'

// APP PRINCIPALE CON ROUTING
// Gestisce stato filtri/ricerca e collega le pagine alle rotte.

function App() {
  const navigate = useNavigate()

  // ===== ACCESSO AL GLOBAL CONTEXT =====
  // Prendiamo dal GlobalContext le funzioni condivise tra tutte le pagine.
  const {
    addToCompare,
    removeFromCompare,
    isInCompare,
    compareList,
    favorites,
    toggleFavorites,
    isFavorite,
    clearFavorites,
  } = useContext(GlobalContext)

  // ===== STATI DELL'APPLICAZIONE =====
  // Testo digitato in tempo reale nella barra di ricerca.
  const [searchTextInput, setSearchTextInput] = useState('')

  // Testo usato davvero per filtrare il catalogo (aggiornato con debounce).
  const [searchText, setSearchText] = useState('')

  // Salva la categoria selezionata nel filtro (es. "Top di gamma", "Fotocamera")
  // Il valore iniziale "tutte" significa: mostra tutti i prodotti
  const [selectedCategory, setSelectedCategory] = useState('tutte')

  // Decide quale campo usare per l'ordinamento: "title" o "category"
  const [sortField, setSortField] = useState('title')

  // Decide la direzione dell'ordinamento: "asc" (A-Z) o "desc" (Z-A)
  const [sortDirection, setSortDirection] = useState('asc')

  // Path dell'immagine segnaposto quando un prodotto non ha foto
  const PLACEHOLDER_IMAGE = '/images/placeholder-phone.svg'

  // Debounce ricerca: aggiorna il filtro solo dopo 400ms dall'ultima digitazione.
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setSearchText(searchTextInput)
    }, 400)

    return () => {
      clearTimeout(debounceTimer)
    }
  }, [searchTextInput])

  // Funzione che sostituisce l'immagine con il placeholder se il caricamento fallisce
  const handleImageError = (event) => {
    event.currentTarget.src = PLACEHOLDER_IMAGE
  }

  // ===== DATI CATALOGO (da custom hook) =====
  // In home usiamo filtro e ordinamento sul catalogo completo.
  const { categories, sortedSmartphones } = useCatalogData(
    searchText,
    selectedCategory,
    sortField,
    sortDirection,
    null,
  )

  // ===== FUNZIONI DI NAVIGAZIONE =====

  // Apre il dettaglio tramite rotta /smartphones/:id
  const openDetails = (smartphoneId) => {
    navigate(`/smartphones/${smartphoneId}`)
  }

  // Torna alla home.
  const backToList = () => {
    navigate('/')
  }

  // Apre la rotta confronto.
  const openComparison = () => {
    navigate('/compare')
  }

  // Chiude il confronto e torna alla home.
  const backToListFromComparison = () => {
    navigate('/')
  }

  // Props raccolte per tenere il JSX ordinato.
  const homePageProps = {
    categories,
    searchText: searchTextInput,
    selectedCategory,
    sortField,
    sortDirection,
    sortedSmartphones,
    setSearchText: setSearchTextInput,
    setSelectedCategory,
    setSortField,
    setSortDirection,
    openDetails,
    addToCompare,
    removeFromCompare,
    isInCompare,
    compareList,
    toggleFavorites,
    isFavorite,
    openComparison,
  }

  const detailPageProps = {
    backToList,
    addToCompare,
    removeFromCompare,
    isInCompare,
    compareList,
    toggleFavorites,
    isFavorite,
  }

  const comparisonPageProps = {
    compareList,
    addToCompare,
    removeFromCompare,
    isInCompare,
    backToList: backToListFromComparison,
  }

  const favoritesPageProps = {
    favorites,
    openDetails,
    addToCompare,
    removeFromCompare,
    isInCompare,
    toggleFavorites,
    isFavorite,
    clearFavorites,
  }

  // ===== RENDER PRINCIPALE =====
  return (
    <main className="app">
      <AppNavbar
        compareCount={compareList.length}
        favoritesCount={favorites.length}
      />

      <section className="app__container">
        <AppRoutes
          homePageProps={homePageProps}
          detailPageProps={detailPageProps}
          comparisonPageProps={comparisonPageProps}
          favoritesPageProps={favoritesPageProps}
          placeholderImage={PLACEHOLDER_IMAGE}
          handleImageError={handleImageError}
        />
      </section>
    </main>
  )
}

export default App
