import { useContext, useEffect, useState } from "react"
import { PageContext } from "../context/PageContext"

const InfoPokemon = () => {

  const { pokemonSeleccionado, setPokemonSeleccionado } =
    useContext(PageContext)

  const [pokemonData, setPokemonData] =
    useState(null)

  const getColor = (tipo) => {
    const colors = {
      normal: "#a8a29e",
      fire: "#f97316",
      water: "#3b82f6",
      electric: "#facc15",
      grass: "#22c55e",
      ice: "#67e8f9",
      fighting: "#b91c1c",
      poison: "#9333ea",
      ground: "#d97706",
      flying: "#818cf8",
      psychic: "#ec4899",
      bug: "#84cc16",
      rock: "#a16207",
      ghost: "#6d28d9",
      dragon: "#4338ca",
      dark: "#3f3f46",
      steel: "#94a3b8",
      fairy: "#f9a8d4",
      stellar: "#14b8a6",
      unknown: "#6b7280",
    }

    return colors[tipo] || "#ccc"
  }

  useEffect(() => {

    if (!pokemonSeleccionado) return

    const fetchPokemon = async () => {

      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonSeleccionado.name}`
      )

      const data = await res.json()

      setPokemonData(data)
    }

    fetchPokemon()

  }, [pokemonSeleccionado])

  if (!pokemonSeleccionado)
    return <p className="p-5 text-slate-800">Selecciona un Pokémon</p>

  if (!pokemonData)
    return <p className="p-5 text-slate-800">Cargando...</p>

  const imagen =
    pokemonData.sprites.other["official-artwork"]
      .front_default

  const getStat = (nombre) => {
    const stat = pokemonData.stats.find(
      (s) => s.stat.name === nombre
    )
    return stat ? stat.base_stat : 0
  }

  return (

    /* Fondo general cambiado a Slate Claro */
    <div className="min-h-screen bg-slate-100 p-6 flex items-center justify-center">

      {/* Tarjeta principal ahora es Blanca con bordes e ideas de sombra suaves */}
      <div className="w-full max-w-6xl bg-white rounded-[40px] p-10 shadow-xl border border-slate-200">

        <div className="flex justify-between items-center mb-10">

          <button
            onClick={() => {
              setPokemonSeleccionado(null)
              setPokemonData(null)
            }}
            /* Botón de regresar adaptado al nuevo entorno */
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium rounded-full transition-all"
          >
            ← Regresar
          </button>

        </div>

        <div className="flex flex-col lg:flex-row gap-10">

          <div className="flex flex-col items-center lg:w-1/2">

            <div className="flex items-center gap-6 mb-6">

              {/* Texto de ID cambiado a Slate Oscuro */}
              <h2 className="text-4xl font-black text-slate-400">
                #{pokemonData.id}
              </h2>

              <div className="relative w-72 h-72 flex items-center justify-center">

                <div
                  className="absolute w-72 h-72 rounded-full p-[8px]"
                  style={{
                    background:
                      pokemonData.types.length > 1
                        ? `linear-gradient(135deg,
                            ${getColor(pokemonData.types[0].type.name)},
                            ${getColor(pokemonData.types[1].type.name)}
                          )`
                        : `linear-gradient(135deg,
                            ${getColor(pokemonData.types[0].type.name)},
                            #f8fafc
                          )`,
                  }}
                >
                  {/* Círculo interno ahora es blanco para que resalte el gradiente */}
                  <div className="w-full h-full rounded-full bg-white"></div>
                </div>

                <img
                  src={imagen}
                  alt=""
                  className="w-60 relative z-10 drop-shadow-xl"
                />

              </div>

            </div>

            {/* STATS */}
            <div className="w-full space-y-5">

              <div>
                <div className="flex justify-between mb-2 text-slate-700 font-medium">
                  <p>Ataque</p>
                  <p>{getStat("attack")}</p>
                </div>
                <div className="w-full bg-slate-200 h-3 rounded-full">
                  <div
                    className="bg-red-500 h-3 rounded-full"
                    style={{ width: `${getStat("attack") / 2}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2 text-slate-700 font-medium">
                  <p>Defensa</p>
                  <p>{getStat("defense")}</p>
                </div>
                <div className="w-full bg-slate-200 h-3 rounded-full">
                  <div
                    className="bg-blue-500 h-3 rounded-full"
                    style={{ width: `${getStat("defense") / 2}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2 text-slate-700 font-medium">
                  <p>Ataque Especial</p>
                  <p>{getStat("special-attack")}</p>
                </div>
                <div className="w-full bg-slate-200 h-3 rounded-full">
                  <div
                    className="bg-green-500 h-3 rounded-full"
                    style={{
                      width: `${getStat("special-attack") / 2}%`
                    }}
                  ></div>
                </div>
              </div>

            </div>

          </div>

          {/* DERECHA */}
          <div className="lg:w-1/2 flex flex-col justify-center">

            {/* Nombre cambiado a Slate Oscuro */}
            <h1 className="text-6xl font-black text-slate-900 capitalize mb-5">
              {pokemonData.name}
            </h1>

            <div className="flex gap-3 mb-8 flex-wrap">
              {pokemonData.types.map((t) => (
                <span
                  key={t.type.name}
                  className="text-white px-5 py-2 rounded-full font-semibold shadow-md"
                  style={{ backgroundColor: getColor(t.type.name) }}
                >
                  {t.type.name}
                </span>
              ))}
            </div>

            <div className="space-y-5">

              {/* Contenedores de Peso y Altura en Slate muy claro */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5">
                <p className="text-slate-500 font-medium mb-2">Peso</p>
                <h2 className="text-4xl font-black text-slate-800">
                  {pokemonData.weight / 10} kg
                </h2>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5">
                <p className="text-slate-500 font-medium mb-2">Altura</p>
                <h2 className="text-4xl font-black text-slate-800">
                  {pokemonData.height / 10} m
                </h2>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  )
}

export default InfoPokemon