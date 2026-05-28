import { useState } from "react"
import { useCarritoStore } from "../store/useCarritoStore"

export default function CharacterCard({ id, nombre, estatus, especies, image, ubicacion }) {
    const [viewLocation, setViewLocation] = useState(false)
    const [agregandoFavorito, setAgregandoFavorito] = useState(false)

    const addToCart = useCarritoStore((state) => state.addToCart)

    // Función para agregar a favoritos
    const agregarAFavoritos = async () => {
        try {
            setAgregandoFavorito(true)
            
            const respuesta = await fetch("/api/favoritos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: id.toString(),
                    nombre: nombre,
                    imagen: image,
                    estatus: estatus,
                    especies: especies,
                    ubicacion: ubicacion
                })
            })
            
            if (respuesta.ok) {
                alert(`⭐ ${nombre} agregado a favoritos`)
            } else {
                const error = await respuesta.json()
                alert(error.error || "No se pudo agregar a favoritos")
            }
        } catch (error) {
            console.error("Error al agregar a favoritos:", error)
            alert("Error de conexión al agregar favorito")
        } finally {
            setAgregandoFavorito(false)
        }
    }

    return (
        <div className="bg-zinc-900 text-white rounded-2xl overflow-hidden shadow-lg border border-zinc-700 w-80 hover:scale-105 transition-all duration-300">
            <img
                src={image}
                alt={nombre}
                className="w-full h-72 object-cover"
            />

            <div className="p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                        {nombre}
                    </h1>

                    <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold
                        ${estatus === "Alive"
                                ? "bg-green-500"
                                : estatus === "Dead"
                                    ? "bg-red-500"
                                    : "bg-gray-500"
                        }`}
                    >
                        {estatus}
                    </span>
                </div>

                <h3 className="text-zinc-300 text-lg">
                    {especies}
                </h3>

                <button
                    onClick={() => setViewLocation(!viewLocation)}
                    className="bg-cyan-500 hover:bg-cyan-600 active:scale-95 transition-all rounded-xl py-2 font-semibold"
                >
                    {viewLocation ? "Ocultar Ubicación" : "Ver Ubicación"}
                </button>

                <button
                    onClick={() =>
                        addToCart({
                            id,
                            nombre,
                            estatus,
                            especies,
                            image,
                            ubicacion
                        })
                    }
                    className="bg-green-500 hover:bg-green-600 rounded-xl py-2 transition-all"
                >
                    🛒 Añadir al carrito
                </button>

                {/* Botón de favoritos */}
                <button
                    onClick={agregarAFavoritos}
                    disabled={agregandoFavorito}
                    className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-700 disabled:cursor-not-allowed rounded-xl py-2 transition-all font-semibold"
                >
                    {agregandoFavorito ? "⭐ Agregando..." : "⭐ Agregar a favoritos"}
                </button>

                {viewLocation && (
                    <div className="bg-zinc-800 rounded-xl p-3 border border-zinc-700">
                        <p className="text-zinc-300">
                            📍 {ubicacion}
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}