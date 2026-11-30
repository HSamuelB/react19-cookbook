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

    if (response.status === 404) {
        throw new Error("La receta que buscas no existe")
    }

    if (!response.ok) {
        throw new Error("No se pudo obtener la receta")
    }

    return await response.json()
}

export async function createRecipe(recipe) {

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(recipe)
    })

    if (!response.ok) {
        throw new Error("No se pudo crear la receta")
    }

    return await response.json()
}

export async function updateRecipe(id, recipe) {

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(recipe)
    })

    if (!response.ok) {
        throw new Error("No se pudo actualizar la receta")
    }

    return await response.json()
}

export async function deleteRecipe(id) {

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })

    if (!response.ok) {
        throw new Error("No se pudo eliminar la receta")
    }
}

export async function updateFavorite(id, favorite) {

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ favorite })
    })

    if (!response.ok) {
        throw new Error("No se pudo actualizar el favorito")
    }

    return await response.json()
}