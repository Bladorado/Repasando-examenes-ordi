const { create } = require("zustand");

export const useCarritoStore = create((set) => ({

    carrito: [],
    
    // useCarritoStore.js
    addToCart: (personaje) => {
        set((state) => {
            const existe = state.carrito.find(item => item.id === personaje.id);

            if (existe) {
                // Incrementar cantidad
                return {
                    carrito: state.carrito.map(item =>
                        item.id === personaje.id
                            ? { ...item, cantidad: item.cantidad + 1 }
                            : item
                    )
                };
            }

            // Agregar nuevo con cantidad 1
            return {
                carrito: [...state.carrito, { ...personaje, cantidad: 1 }]
            };
        });
    },

    removeFromCart: (id) => {
        set((state) => ({
            carrito: state.carrito.filter(item => item.id !== id)
        }));
    }
}))