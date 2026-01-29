import Testimonio from "./componentes/Testimonio";
import "./App.css";
import betania from "../src/imagenes/istockphoto-1414943618-1024x1024.jpg";
import desierto from "../src/imagenes/istockphoto-2169197877-1024x1024.jpg";
import nevado from "../src/imagenes/istockphoto-594012218-1024x1024.jpg";
function App() {
  return (
  
      <div className="App">
        <div className="contenedor-principal">
          <h1>Esto es el Huila</h1>
          <Testimonio
            titulo="Betania"
            intro="Un Espejo de Tranquilidad en el Corazón del Huila."
            descripcion=" Imagina un extenso espejo de agua rodeado de colinas verdes, donde el tiempo parece detenerse. Es un refugio de paz, ideal para desconectar, hacer deportes náuticos suaves, y simplemente disfrutar del paisaje reflejado en sus aguas."
            imagen={betania}
          />
          <Testimonio
            titulo="Desierto de la tatacoa"
            intro="Aventuras Entre Arenas y Estrellas"
            descripcion="Este lugar es un viaje a un paisaje surreal, con formaciones rojizas y grises que parecen de otro planeta. Durante el día, sus senderos invitan a la exploración y, de noche, se convierte en un observatorio natural donde las estrellas se despliegan como un manto infinito.
Y finalmente, el nevado del Huila: Este imponente coloso blanco se alza majestuoso en el sur de Colombia, ofreciéndoles a los aventureros un reto y una recompensa incomparable: vistas de alturas nevadas y una conexión única con la naturaleza en su forma más pura.
¡Espero que te gusten!
"
            imagen={desierto}
          />
          <Testimonio
            titulo="Nevado del Huila"
            intro="El Gigante Blanco del Sur Colombiano."
            descripcion=" Este imponente coloso blanco se alza majestuoso en el sur de Colombia, ofreciéndoles a los aventureros un reto y una recompensa incomparable: vistas de alturas nevadas y una conexión única con la naturaleza en su forma más pura."
            imagen={nevado}
          />
        </div>
      </div>
  
  );
}

export default App;
