import React from 'react';

// ==========================================
// COMPONENTE HEADER
// ==========================================
function Header() {
  return (
    <header className="bg-emerald-800 text-white shadow-lg py-6 px-8 mb-8 text-center sm:text-left">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-extrabold tracking-tight">🍳 ChefCraft</h1>
        <p className="text-emerald-200 text-sm hidden sm:block">
          Seu Livro de Receitas Digital
        </p>
      </div>
    </header>
  );
}

// ==========================================
// COMPONENTE CARD REUTILIZÁVEL (Com desafio de cor)
// ==========================================
function RecipeCard({ titulo, categoria, tempoPreparo, dificuldade }) {
  // Lógica para alternar a cor da tag conforme a prop 'dificuldade'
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

// ==========================================
// COMPONENTE FOOTER
// ==========================================
function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-6 px-8 mt-12 text-center text-sm border-t border-slate-800">
      <p>© 2026 ChefCraft — Sistema criado para a SA03.</p>
    </footer>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL (App)
// ==========================================
export default function App() {
  const receitas = [
    { id: 1, titulo: "Massa Carbonara Clássica", categoria: "Massas", tempoPreparo: "25 min", dificuldade: "Médio" },
    { id: 2, titulo: "Panquecas Americanas", categoria: "Café da Manhã", tempoPreparo: "15 min", dificuldade: "Fácil" },
    { id: 3, titulo: "Bife Wellington", categoria: "Carnes", tempoPreparo: "120 min", dificuldade: "Difícil" },
    { id: 4, titulo: "Salada Caesar", categoria: "Saladas", tempoPreparo: "10 min", dificuldade: "Fácil" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans">
      <div>
        <Header />
        <main className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Minhas Receitas</h2>
          
          {/* Grid Responsivo: 1 coluna no celular, 2 no sm, 3 no lg */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {receitas.map((receita) => (
              <RecipeCard
                key={receita.id}
                titulo={receita.titulo}
                categoria={receita.categoria}
                tempoPreparo={receita.tempoPreparo}
                dificuldade={receita.dificuldade}
              />
            ))}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}