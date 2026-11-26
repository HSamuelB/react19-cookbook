function RecipeCard({ title, prepTime, difficulty }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{prepTime}</p>
      <p>{difficulty}</p>
    </article>
  )
}

export default RecipeCard