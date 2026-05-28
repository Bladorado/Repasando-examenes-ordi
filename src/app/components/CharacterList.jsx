import CharacterCard from "./CharacterCard";


export default function CharacterList({ personaje }) {
    return (
        <div className="min-h-screen bg-zinc-950 p-10">

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                {personaje.map((p) => (
                    <CharacterCard
                        key={p.id}
                        id={p.id} 
                        nombre={p.name}
                        estatus={p.status}
                        especies={p.species}
                        image={p.image}
                        ubicacion={p.location.name}
                    />
                ))}

            </div>

        </div>
    )
}