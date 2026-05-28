"use client";

import { useCarritoStore } from "../store/useCarritoStore";

export default function Cart() {

    const carrito = useCarritoStore(
        (state) => state.carrito
    );

    const removeFromCart = useCarritoStore(
        (state) => state.removeFromCart
    );

    return (

        <div className="bg-zinc-800 p-5 rounded-xl text-white">

            <h1 className="text-2xl font-bold mb-4">
                Carrito
            </h1>

            {carrito.map((p) => (

                <div
                    key={p.id}
                    className="flex justify-between items-center mb-2"
                >

                    <p>{p.nombre}</p>
                    <span className="text-sm text-gray-400">Cantidad: {p.cantidad}</span>

                    <button
                        onClick={() => removeFromCart(p.id)}
                        className="bg-red-500 px-3 py-1 rounded"
                    >
                        X
                    </button>

                </div>

            ))}

        </div>
    );
}