function Hero({title = "Cookbook", subtitle = "el mejor recetario"}){
  return(
    <section className="bg-gradient-to-br from-green-950 via-green-800 to-emerald-600 text-white text-center px-6 py-16 sm:py-24 rounded-3xl shadow-sm">
    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">{title}</h1>
    <p className="mt-4 text-lg sm:text-xl text-green-100">{subtitle}</p>
    </section>
  )
}

export default Hero 