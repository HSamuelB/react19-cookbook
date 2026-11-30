import RecipeListing from '../components/RecipeListing'

function RecipesPage (){

  return (
    <main className="min-h-screen bg-slate-50 px-4 sm:px-8 py-8 sm:py-12">
    <div className="max-w-7xl mx-auto space-y-6">
    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">Todas las recetas</h1>

    <RecipeListing />
    </div>
    </main>
  )
}

export default RecipesPage