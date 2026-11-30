import { useState } from "react"
import { Link } from "react-router"
function RecipeCard({ id, title, prepTime, difficulty, description }) {

  const [expanded, setExpanded] = useState(false)
  const isLong = description.length > 100

    const displayDescription = isLong && !expanded
    ? description.slice(0, 100) + "..."
    : description

  function showDescription (){
    setExpanded(anterior => !anterior)
  }

  
 
  return (
    <article className="min-w-0 h-full flex flex-col items-start gap-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-green-300 transition-shadow">
      <h2 className="text-xl font-bold text-slate-900 leading-tight break-words">{title}</h2>
      <p className="text-sm text-slate-600">Tiempo de preparación: {prepTime}</p>
      <p className="text-xs font-semibold text-green-800 bg-green-50 rounded-full px-3 py-1">Dificultad: {difficulty}</p>
      <p className="text-sm leading-relaxed text-slate-600 break-words">{displayDescription}</p>

    {isLong && (
    <button
        onClick={showDescription}
        className="text-green-800 text-sm font-semibold hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-green-700">
        {expanded ? "Ver menos" : "Ver más"}
    </button>
    )}

      <Link to={`/recipes/${id}`} className="mt-auto w-full text-center bg-green-700 hover:bg-green-800 text-white font-semibold text-sm px-4 py-3 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700">
          Ver receta
      </Link>
    </article>
  )
}

export default RecipeCard