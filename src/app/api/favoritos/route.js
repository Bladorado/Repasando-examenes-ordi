// app/api/favoritos/route.js

// Simulamos una base de datos en memoria
let favoritos = [];

// GET: Obtener todos los favoritos
export async function GET() {
    return Response.json(favoritos);
}

// POST: Agregar un nuevo favorito
export async function POST(request) {
    try {
        const producto = await request.json();
        
        // Validar que el producto tenga id
        if (!producto.id) {
            return Response.json(
                { error: "El producto debe tener un id" },
                { status: 400 }
            );
        }
        
        // Verificar si ya existe en favoritos
        const existe = favoritos.some(fav => fav.id === producto.id);
        
        if (existe) {
            return Response.json(
                { error: "El producto ya está en favoritos" },
                { status: 400 }
            );
        }
        
        // Agregar a favoritos
        favoritos.push(producto);
        
        return Response.json(
            { message: "Producto agregado a favoritos", favoritos },
            { status: 201 }
        );
    } catch (error) {
        return Response.json(
            { error: "Error al agregar favorito" },
            { status: 500 }
        );
    }
}