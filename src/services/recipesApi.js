const API_URL = '/api/recipes'

export async function getRecipes(isHome = false) {

    const url = isHome
        ? `${API_URL}?_sort=-createdAt`
        : API_URL

    const response = await fetch(url)

    if (!response.ok) {
        throw new Error("No se pudieron obtener las recetas")
    }

    return await response.json()
}

export async function getRecipe(id) {

    const response = await fetch(`${API_URL}/${id}`)

    if (!response.ok) {
        throw new Error("No se pudo obtener la receta")
    }

    return await response.json()
}