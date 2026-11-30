import { getRecipe } from '../services/recipesApi'

export default async function recipeLoader({ params }) {
    return await getRecipe(params.id)
}

