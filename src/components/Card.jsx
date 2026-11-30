

function Card({children, bg="bg-gray-100"}){
    return (
        <div className={`${bg} p-6 sm:p-8 rounded-2xl border border-green-900/10 shadow-sm flex flex-col items-start gap-3 h-full`}>
            {children}
        </div>
    )
}

export default Card
