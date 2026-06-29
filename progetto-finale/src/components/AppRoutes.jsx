import { Route, Routes, useParams } from 'react-router-dom'
import smartphones from '../database/smartphone.json'
import HomePage from '../pages/HomePage'
import ProductDetailPage from '../pages/ProductDetailPage'
import ComparisonPage from '../pages/ComparisonPage'
import FavoritesPage from '../pages/FavoritesPage'
import NotFoundPage from '../pages/NotFoundPage'

// SUPPORTO ROTTA DETTAGLIO
// Legge l'id dalla URL e mostra il prodotto corrispondente.
function ProductDetailRoute({ detailPageProps, placeholderImage, handleImageError }) {
    const { id } = useParams()
    const selectedSmartphone = smartphones.find((smartphone) => smartphone.id === Number(id))

    if (!selectedSmartphone) {
        return <NotFoundPage />
    }

    return (
        <ProductDetailPage
            smartphone={selectedSmartphone}
            placeholderImage={placeholderImage}
            handleImageError={handleImageError}
            {...detailPageProps}
        />
    )
}

// ROTTE APPLICAZIONE
// Questo componente contiene solo la mappa delle route,
// cosi App.jsx rimane più corto e facile da spiegare.
function AppRoutes({
    homePageProps,
    detailPageProps,
    comparisonPageProps,
    favoritesPageProps,
    placeholderImage,
    handleImageError,
}) {
    return (
        <Routes>
            <Route path="/" element={<HomePage {...homePageProps} />} />

            <Route
                path="/smartphones/:id"
                element={
                    <ProductDetailRoute
                        detailPageProps={detailPageProps}
                        placeholderImage={placeholderImage}
                        handleImageError={handleImageError}
                    />
                }
            />

            <Route
                path="/compare"
                element={
                    <ComparisonPage
                        placeholderImage={placeholderImage}
                        handleImageError={handleImageError}
                        {...comparisonPageProps}
                    />
                }
            />

            <Route path="/favorites" element={<FavoritesPage {...favoritesPageProps} />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}

export default AppRoutes
