import { useEffect, useRef, useState } from "react";
import "./carrossel.css";
import ima_Ale from "../../assets/foto_Aleatoria.png";
import ima_Ale2 from "../../assets/foto_Aleatoria_2.png";
import ima_Ale3 from "../../assets/foto_Aleatoria_3.png";
import ima_Ale4 from "../../assets/foto_Aleatoria_4.png";
import ima_Ale5 from "../../assets/foto_Aleatoria_5.png";
import ima_Ale6 from "../../assets/logo_Garage.png";
import img_ALe7 from "../../assets/foto_Aleatoria_7.png";

export default function Carrossel(){

  const imagens = [
    ima_Ale, ima_Ale2, ima_Ale3, ima_Ale4, ima_Ale5, ima_Ale6, img_ALe7
  ];

  const [index, setIndex] = useState(0);
  const starX = useRef(0);

  const nextPhoto = () => setIndex((prev) => (prev + 1) % imagens.length);
  const prevPhoto = () => setIndex((prev) => (prev - 1) % imagens.length);

  //Começo automatico
  useEffect(() => {
    const timer = setInterval(nextPhoto, 4000);
    return () => clearInterval(timer);
  }, []);

  //Versão mobile
  function handleTouchStart(e){
    starX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e){
    const endX = e.changedTouches[0].clientX;
    const diff = starX.current - endX;

    if (diff > 50) nextPhoto();
    if (diff < -50) prevPhoto();
  }

  return(
    <div className="carrossel" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <div className="slides" style={{transform: `translateX(-${index * 100}%)`}}>
        {imagens.map((img, i) => (
          <img key={i} src={img} alt={img} />
        ))}
      </div>
      <button className="butoAnterior" onClick={prevPhoto}>❮</button>
      <button className="butoProximo" onClick={nextPhoto}>❯</button>
      
      <div className="dots">
        {imagens.map((_, i) => (
          <span key={i} className={i === index ? "active" : ""} onClick={() => setIndex(i)}/>
        ))}
      </div>
    </div>
  )
}