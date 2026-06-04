export default function Navbar({ setPantalla }) {
return (
    <div className="hero">
              <h2>Adrian Quiroz</h2>
              <p>Bienvenido a mi pagina web.</p>
              <p>Esta página está corriendo con React de manera completamente dinámica.</p>
              <hr className="linea-divisoria" />
              <div className="tarjeta-proyecto">
                <h3>Calculadora</h3>
                <p>
                  Una herramienta digital que realiza operaciones matemáticas en tiempo real
                </p>
                <button className="btn-accion" onClick={() => setPantalla('calculadora')}>
                  Ir a la Calculadora 
                </button>
              </div>
              <hr className="linea-divisoria" />
              <div className="tarjeta-proyecto">
                <h3>Conteo de Letras</h3>
                <p>Una aplicación que cuenta el número de letras en un texto ingresado por el usuario.
                </p>
                <button className="btn-accion" onClick={() => setPantalla('Conteo de letras')}>
                  Ir a Conteo de Letras
                </button> 
              </div>
            </div>

)
}