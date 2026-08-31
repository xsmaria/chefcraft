function RecipeCard({ titulo, categoria, tempoPreparo, dificuldade }) {
  const getBadgeColor = (level) => {
    switch (level.toLowerCase()) {
      case 'fácil':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'médio':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'difícil':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100 hover:shadow-lg transition-shadow duration-300 p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs uppercase font-semibold text-emerald-600 tracking-wider">
            {categoria}
          </span>
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${getBadgeColor(dificuldade)}`}>
            {dificuldade}
          </span>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">{titulo}</h3>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-sm text-slate-500">
        <span>⏱️ Tempo: {tempoPreparo}</span>
      </div>
    </article>
  );
}

export default RecipeCard;