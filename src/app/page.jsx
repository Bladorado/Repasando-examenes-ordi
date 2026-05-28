"use client"
import { useEffect, useState } from "react";
import { apirick } from "./lib/apirick";
import CharacterList from "./components/CharacterList";
import Cart from "./components/Cart";
import Favoritos from "./components/Favoritos";

export default function Home() {


  const [personaje, setPersonaje] = useState([]);

  useEffect(

    () => {

      const cargarPersonajes = async () => {
        const data = await apirick();

        setPersonaje(data.results)
      };
      cargarPersonajes();
    }, []);




  return (

    <div>
      <Cart />
      <CharacterList personaje={personaje} />



      <div className="max-w-2xl mx-auto">
        <Favoritos />
      </div>


      {/* {personaje.map((p) => (
         <Character key={p.id} personaje={p}/>
      ))} */}
    </div>

  );
}
