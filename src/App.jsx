
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RecipeCard from './components/RecipeCard'

const recipes = [{
  id: 1,  
  title: "Arepa",
  prepTime: 80,
  difficulty: "easy"
},
{
  id:2,
  title:"Taco",
  prepTime:50,
  difficulty:"hard"
},
{
  id:3,  
  title:"Pizza",
  prepTime:20,
  difficulty:"medium"
}]




function App(){
  return(
    <>
    <Navbar/>
    <Hero/>
    {recipes.map((recipe)=>{
      return (
        <RecipeCard key={recipe.id} title={recipe.title} prepTime={recipe.prepTime} 
        difficulty={recipe.difficulty}/>
      )
    })}
    </>
  )
}

export default App
