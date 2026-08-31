function Header() {
  return (
    <header className="bg-emerald-800 text-white shadow-lg py-6 px-8 mb-8 text-center sm:text-left">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-extrabold tracking-tight">🍳 ChefCraft</h1>
        <p className="text-emerald-200 text-sm hidden sm:block">Seu Livro de Receitas Digital</p>
      </div>
    </header>
  );
}

export default Header;