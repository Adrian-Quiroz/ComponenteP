
export default function Navbar({ setPantalla }) {
return (
    <header className="header">
        <h1>Sistema Basicos  </h1>
        <nav className="nav-links">
          <button onClick={() => setPantalla('inicio')}>Inicio</button>
          <button onClick={() => setPantalla('calculadora')}>Calculadora</button>
          <button onClick={() => setPantalla('Conteo de letras')}>Conteo de letras</button>
        </nav>
      </header>
)
}
