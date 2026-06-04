import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Navbar'
import TargetProyecto from './tarjeta-proyecto'


function App() {
  const [letra, setLetra] = useState('')
  const [pantalla, setPantalla] = useState('inicio')
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [resultado, setResultado] = useState(null)
  const [resultadoConteo, setResultadoConteo] = useState(null)
  const [likes, setLikes] = useState(0)

  const calcularSuma = () => {
    const suma = parseFloat(num1) + parseFloat(num2)
    setResultado(isNaN(suma) ? 'Ingresa números válidos' : suma)
  }
  const calcularResta = () => {
    const resta = parseFloat(num1) - parseFloat(num2)
    setResultado(isNaN(resta) ? 'Ingresa números válidos' : resta)
  }
  const calcularMultiplicacion = () => {
    const multiplicacion = parseFloat(num1) * parseFloat(num2)
    setResultado(isNaN(multiplicacion) ? 'Ingresa números válidos' : multiplicacion)
  }
  const calcularDivicion = () => {
    const divicion = parseFloat(num1) / parseFloat(num2)
    setResultado(isNaN(divicion) ? 'Ingresa números válidos' : divicion)
  }
  const calcularConteoLetras = () => {
    const textoSinEspacios = letra.replace(/\s/g, '')
    const conteo = textoSinEspacios.length
    setResultadoConteo(conteo)
  }
  
  return (
    <>
    <div className="app-container"> 
      <Navbar setPantalla={setPantalla} />

      <main className="contenido-principal">
        {pantalla === 'inicio' && (
          <div className="contenedor-inicio-animado">
              <div className="fondo-animado">
                <div className="particula"></div>
                <div className="particula"></div>
                <div className="particula"></div>
                <div className="particula"></div>
                <div className="particula"></div>
             </div>
            <TargetProyecto setPantalla={setPantalla} />
          </div>
        )}



        {pantalla === 'calculadora' && (
          <div className="contenedor-inicio-animado">
            <div className="fondo-animado">
              <div className="particula"></div>
              <div className="particula"></div>
              <div className="particula"></div>
              <div className="particula"></div>
              <div className="particula"></div>
            </div>
            <div className="calculadora-box">
              <h2>Calculadora basica</h2>
              <p>Introduce los datos para realizar la operación:</p>
              <input 
                placeholder="Primer número" 
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
              />
              <input 
                placeholder="Segundo número" 
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
              />
              <button className="btn-accion" onClick={calcularSuma}>
                Calcular Suma
              </button>
              <button className="btn-accion" onClick={calcularResta}>
                Calcular Resta
              </button>
              <button className="btn-accion" onClick={calcularMultiplicacion}>
                Calcular Multiplicación
              </button>
              <button className="btn-accion" onClick={calcularDivicion}>
                Calcular División
              </button>
              {resultado !== null && (
                <div className="resultado-box">
                  <h3>Resultado: {resultado}</h3>
                </div>
              )}
            </div>
          </div>
        )}
        {pantalla ===`Conteo de letras` && (
          <div className="contenedor-inicio-animado">
            <div className="fondo-animado">
              <div className="particula"></div>
              <div className="particula"></div>
              <div className="particula"></div>
              <div className="particula"></div>
              <div className="particula"></div>
            </div>
            <div className="calculadora-box">
              <h2>Conteo de Letras</h2>
              <p>Introduce un texto para contar las letras:</p>
            
              <input 
                placeholder="Escribe un texto" 
                value={letra}
                onChange={(e) => setLetra(e.target.value)}
              />

              <button className="btn-accion" onClick={calcularConteoLetras}>
                Contar Letras
              </button>
            
              {resultadoConteo !== null && (
                <div className="resultado-box">
                  <h3>Número de letras: {resultadoConteo}</h3>
                </div>
              )}
            </div>
          </div>
        )} 




      </main>
      <footer className="footer">
      <p>© 2026 - Adrian Quiroz</p>
      <div className="card">
        <button onClick={() => setLikes(likes + 1)}>
          Me gusta: {likes}
        </button>
      </div>
       </footer>
    </div>
    </>
  )
}

export default App
