import { useEffect, useState } from "react";
import Card from "../components/Card";
import { BadgePlus, ScanSearch } from "lucide-react";

const ListaPokemons = ({agregarPokemon}) => {

    const URL_BASE = "https://pokeapi.co/api/v2/pokemon/";

    const [pokemons, setPokemons] = useState([]);
    const [next, setNext] = useState(null);
    const [busqueda, setBusqueda] = useState("");

    // Obtener pokemons
    const obtenerPokemons = async (url) => {

        try {

            const response = await fetch(url);
            const data = await response.json();

            // Evitar duplicados
            setPokemons((prev) => {

                const nuevosPokemons = data.results.filter(
                    (nuevoPokemon) =>
                        !prev.some(
                            (pokemon) =>
                                pokemon.name === nuevoPokemon.name
                        )
                );

                return [...prev, ...nuevosPokemons];
            });

            setNext(data.next);

        } catch (error) {
            console.error(error);
        }
    };

    // Cargar primeros 20
    useEffect(() => {
        obtenerPokemons(`${URL_BASE}?limit=20`);
    }, []);

    // Filtrar mientras escribe
    const pokemonsFiltrados = pokemons.filter((pokemon) =>
        pokemon.name
            .toLowerCase()
            .includes(busqueda.toLowerCase())
    );

    return (
        <section>

            {/* BUSCADOR */}
            <div className="flex justify-center mb-10">

                <div className="flex items-center border-2 border-red-900 rounded px-3 py-2 w-[300px]">

                    <input
                        type="text"
                        placeholder="Buscar Pokémon..."
                        className="outline-none w-full"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                            }
                        }}
                    />

                    <ScanSearch className="text-red-900" />

                </div>

            </div>

            {/* TARJETAS */}
            <ul className="flex flex-wrap justify-center gap-3">

                {(busqueda ? pokemonsFiltrados : pokemons).map(
                    (pokemon, index) => (

                        <Card
                            key={pokemon.name}
                            url={pokemon.url}
                            nombre={pokemon.name}
                            noPokemon={index + 1}
                            pokemon = {pokemon}
                            setPokemonSeleccionado = {agregarPokemon}
                        />

                    )
                )}

            </ul>

            {/* MOSTRAR MÁS */}
            {!busqueda && next && (

                <div className="flex justify-center my-10">

                    <button
                        onClick={() => obtenerPokemons(next)}
                        className="flex items-center gap-2 bg-red-900 text-white px-4 py-2 rounded shadow hover:bg-red-800 transition"
                    >

                        <BadgePlus />
                        Mostrar más

                    </button>

                </div>

            )}

        </section>
    );
};

export default ListaPokemons;