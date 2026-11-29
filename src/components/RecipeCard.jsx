import { useState } from "react"
function RecipeCard({ title, prepTime, difficulty, description }) {

  const [expanded, setExpanded] = useState(false)

  function showDescription (){
    setExpanded(anterior => !anterior)
  }

  
 
  return (
    <article>
      <h2>{title}</h2>
      <p>{prepTime}</p>
      <p>{difficulty}</p>
      {expanded && <p>{description}</p>}

      <button onClick={showDescription}>
          {expanded ? "Ver menos" : "Ver más "}
      </button>
    </article>
  )
}

export default RecipeCard