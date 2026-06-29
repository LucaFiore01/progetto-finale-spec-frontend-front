import HomePage from '../pages/HomePage'
import ProductDetailPage from '../pages/ProductDetailPage'
import ComparisonPage from '../pages/ComparisonPage'

// COMPONENTE ROUTER PAGINE
// Questo componente decide quale pagina mostrare:
// - comparatore
// - home
// - dettaglio prodotto
// In questo modo App.jsx rimane piu pulito.

function AppPagesRouter({
    showComparison,
    selectedSmartphone,
    compareList,
    removeFromCompare,
    backToListFromComparison,
    placeholderImage,
    handleImageError,
    homePageProps,
    detailPageProps,
}) {
    if (showComparison) {
        return (
            <ComparisonPage
                compareList={compareList}
                removeFromCompare={removeFromCompare}
                backToList={backToListFromComparison}
                placeholderImage={placeholderImage}
                handleImageError={handleImageError}
            />
        )
    }

    if (selectedSmartphone) {
        return (
            <ProductDetailPage
                smartphone={selectedSmartphone}
                placeholderImage={placeholderImage}
                handleImageError={handleImageError}
                {...detailPageProps}
            />
        )
    }

    return <HomePage {...homePageProps} />
}

export default AppPagesRouter
