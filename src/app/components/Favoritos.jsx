"use client";

import { useState, useEffect } from "react";

export default function Favoritos() {
    const [favoritos, setFavoritos] = useState([]);
    const [nuevoProducto, setNuevoProducto] = useState({
        id: "",
        nombre: "",
        imagen: "",
        precio: ""
    });
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    // Cargar favoritos al iniciar
    useEffect(() => {
        cargarFavoritos();
    }, []);

    // Función para obtener favoritos (GET)
    const cargarFavoritos = async () => {
        try {
            setCargando(true);
            const respuesta = await fetch("/api/favoritos");
            const datos = await respuesta.json();
            setFavoritos(datos);
            setError("");
        } catch (error) {
            console.error("Error al cargar favoritos:", error);
            setError("No se pudieron cargar los favoritos");
        } finally {
            setCargando(false);
        }
    };

    // Función para agregar favorito (POST)
    const agregarFavorito = async (e) => {
        e.preventDefault();
        
        // Validar campos
        if (!nuevoProducto.id || !nuevoProducto.nombre) {
            setError("El ID y Nombre son obligatorios");
            return;
        }
        
        try {
            setCargando(true);
            
            const respuesta = await fetch("/api/favoritos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(nuevoProducto),
            });
            
            const data = await respuesta.json();
            
            if (!respuesta.ok) {
                throw new Error(data.error || "Error al agregar favorito");
            }
            
            // Actualizar la lista de favoritos
            setFavoritos(data.favoritos);
            
            // Limpiar formulario
            setNuevoProducto({
                id: "",
                nombre: "",
                imagen: "",
                precio: ""
            });
            
            setError("");
            alert("¡Producto agregado a favoritos!");
            
        } catch (error) {
            console.error("Error:", error);
            setError(error.message);
        } finally {
            setCargando(false);
        }
    };

    // Manejar cambios en el formulario
    const handleChange = (e) => {
        const { name, value } = e.target;
        setNuevoProducto(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="bg-zinc-800 p-6 rounded-xl text-white">
            <h2 className="text-2xl font-bold mb-4">⭐ Mis Favoritos</h2>
            
            {/* Mostrar errores */}
            {error && (
                <div className="bg-red-500 text-white p-3 rounded mb-4">
                    {error}
                </div>
            )}
            
            {/* Cargando... */}
            {cargando && <p className="text-gray-400">Cargando...</p>}
            
            {/* Lista de favoritos */}
            <div className="mb-8">
                <h3 className="text-xl font-semibold mb-3">Lista de favoritos ({favoritos.length})</h3>
                
                {favoritos.length === 0 ? (
                    <p className="text-gray-400">No hay productos favoritos aún</p>
                ) : (
                    <div className="grid grid-cols-1 gap-3">
                        {favoritos.map((fav) => (
                            <div
                                key={fav.id}
                                className="bg-zinc-700 p-3 rounded-lg flex items-center gap-4"
                            >
                                {fav.imagen && (
                                    <img
                                        src={fav.imagen}
                                        alt={fav.nombre}
                                        className="w-12 h-12 object-cover rounded"
                                    />
                                )}
                                <div className="flex-1">
                                    <p className="font-semibold">{fav.nombre}</p>
                                    {fav.precio && (
                                        <p className="text-sm text-green-400">{fav.precio}</p>
                                    )}
                                    <p className="text-xs text-gray-400">ID: {fav.id}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            {/* Formulario para agregar favoritos */}
            <div>
                <h3 className="text-xl font-semibold mb-3">Agregar nuevo favorito</h3>
                
                <form onSubmit={agregarFavorito} className="space-y-3">
                    <div>
                        <label className="block text-sm mb-1">ID *</label>
                        <input
                            type="text"
                            name="id"
                            value={nuevoProducto.id}
                            onChange={handleChange}
                            placeholder="Ej: rick-1"
                            className="w-full p-2 rounded bg-zinc-700 text-white border border-zinc-600"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm mb-1">Nombre *</label>
                        <input
                            type="text"
                            name="nombre"
                            value={nuevoProducto.nombre}
                            onChange={handleChange}
                            placeholder="Ej: Rick Sanchez"
                            className="w-full p-2 rounded bg-zinc-700 text-white border border-zinc-600"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm mb-1">URL de imagen</label>
                        <input
                            type="text"
                            name="imagen"
                            value={nuevoProducto.imagen}
                            onChange={handleChange}
                            placeholder="https://ejemplo.com/imagen.jpg"
                            className="w-full p-2 rounded bg-zinc-700 text-white border border-zinc-600"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm mb-1">Precio</label>
                        <input
                            type="text"
                            name="precio"
                            value={nuevoProducto.precio}
                            onChange={handleChange}
                            placeholder="$19.99"
                            className="w-full p-2 rounded bg-zinc-700 text-white border border-zinc-600"
                        />
                    </div>
                    
                    <button
                        type="submit"
                        disabled={cargando}
                        className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded font-semibold transition-all disabled:opacity-50"
                    >
                        {cargando ? "Agregando..." : "➕ Agregar a favoritos"}
                    </button>
                </form>
            </div>
            
            {/* Botón para recargar la lista */}
            <button
                onClick={cargarFavoritos}
                className="mt-4 w-full bg-gray-600 hover:bg-gray-700 py-2 rounded text-sm transition-all"
            >
                🔄 Recargar favoritos
            </button>
        </div>
    );
}