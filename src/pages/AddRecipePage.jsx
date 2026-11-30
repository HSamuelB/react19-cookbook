import RecipeForm from '../components/RecipeForm'
import { Link, useNavigate } from 'react-router'
import { createRecipe } from '../services/recipesApi'
import { toast } from 'react-toastify'

function AddRecipePage() {

    const navigate = useNavigate()

    async function handleCreate(recipe) {

        const newRecipe = {
            ...recipe,
            favorite: false,
            createdAt: new Date().toISOString()
        }

        const savedRecipe = await createRecipe(newRecipe)

        toast.success("Receta publicada correctamente")

        navigate(`/recipes/${savedRecipe.id}`)
    }

    return (
        <main className="max-w-4xl mx-auto px-4 py-8">

            <Link
                to="/recipes"
                className="text-green-700 hover:underline"
            >
                ← Volver a las recetas
            </Link>

            <h1 className="text-4xl font-bold text-green-900 mt-6 mb-2">
                Publicar una receta
            </h1>

            <p className="text-gray-600 mb-8">
                Comparte tus conocimientos y tus mejores preparaciones.
            </p>

            <RecipeForm onSubmit={handleCreate} />

        </main>
    )
}

export default AddRecipePage