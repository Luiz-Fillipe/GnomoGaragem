import { useEffect, useRef, useState } from "react";
import "./carrossel.css";
import ima_Ale from "../../assets/midias/img_Frente.png";
import ima_Ale2 from "../../assets/midias/img_pose.png";
import img_ALe3 from "../../assets/midias/img_teste.png";
import vidGarageTrab from "../../assets/midias/video_Garagem_Traba.mp4";
import vidGarage from "../../assets/midias/video_Garagem.mp4";

export default function Carrossel() {
  const midias = [
    { tipo: "video", src: vidGarage},
    { tipo: "video", src: vidGarageTrab},
    { tipo: "imagem", src: ima_Ale },
    { tipo: "imagem", src: ima_Ale2 },
    { tipo: "imagem", src: img_ALe3 },
  ];
 
  const [index, setIndex] = useState(0);
  const starX = useRef(0);
  const videosRef = useRef([]);

  const nextPhoto = () => {
    if (videosRef.current[index]) videosRef.current[index].pause();
    setIndex((prev) => (prev + 1) % midias.length);
  };
  const prevPhoto = () => {
    if (videosRef.current[index]) videosRef.current[index].pause();
    setIndex((prev) => (prev - 1 + midias.length) % midias.length);
  };

  useEffect(() => {
    if (midias[index].tipo === "video") {
      if (videosRef.current[index]) {
        videosRef.current[index].currentTime = 0;
        videosRef.current[index].play();
      }
      return;
    }

    const timer = setInterval(nextPhoto, 4000);
    return () => clearInterval(timer);
  }, [index]);

  function handleTouchStart(e) {
    starX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e) {
    const endX = e.changedTouches[0].clientX;
    const diff = starX.current - endX;
    if (diff > 50) nextPhoto();
    if (diff < -50) prevPhoto();
  }

  return (
    <div className="carrossel" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <div className="slides" style={{ transform: `translateX(-${index * 100}%)` }}>
        {midias.map((midia, i) => (
          midia.tipo === "video" ? (<video key={i} ref={el => videosRef.current[i] = el} src={midia.src} autoPlay muted loop={false} playsInline/>): 
          (<img key={i} src={midia.src} alt={`slide ${i}`} />)))}
      </div>
      <button className="butoAnterior" onClick={prevPhoto}>❮</button>
      <button className="butoProximo" onClick={nextPhoto}>❯</button>

      <div className="dots">
        {midias.map((_, i) => (
          <span key={i} className={i === index ? "active" : ""} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}