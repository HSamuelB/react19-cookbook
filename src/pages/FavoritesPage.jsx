import RecipeListing from '../components/RecipeListing'
import { FaHeart } from 'react-icons/fa'

function FavoritesPage() {

    return (
        <main className="max-w-7xl mx-auto px-4 py-8">

            <h1 className="flex items-center gap-3 text-4xl font-bold text-green-900 mb-3">
                <FaHeart className="text-red-500" />
                Mis favoritos
            </h1>

            <p className="text-gray-600 mb-8">
                Encuentra todas las recetas que has guardado como favoritas.
            </p>

            <RecipeListing onlyFavorites={true} />

        </main>
    )
}

export default FavoritesPage