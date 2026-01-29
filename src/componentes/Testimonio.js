import React from "react";
import "../hojas-de-estilo/componene.estilo.css";

function Testimonio(props) {
  return (
    <div className="comentario">
      <img
        classimagen="imagen"
        src={props.imagen}
        alt="R-betania"
      />

      <div className="contenedor-texto">
        <p className="titulo">{props.titulo}</p>
        <p className="intro">{props.intro}</p>
        <p className="descripcion"> {props.descripcion}</p>
      </div>
    </div>
  );
}
export default Testimonio;
