import { useState, type ChangeEvent, type ChangeEventHandler, type MouseEventHandler } from 'react'
import './App.css'
import { getPokemon, type PokemonType } from './data/api.ts'
import type { Pokemon } from './data/types.ts'

function App() {
	const [name, setName] = useState<string>('ditto')
	const [message, setMessage] = useState<string>('Ingen data...')

	const handleNameChange: ChangeEventHandler<HTMLInputElement> = (event: ChangeEvent<HTMLInputElement>) => {
		setName( event.target.value )
	}

	const handleGetPokemon: MouseEventHandler<HTMLButtonElement> = async () => {
		const data: PokemonType | null = await getPokemon(name)
		if( !data ) {
			return
		}
		// console.log('Vi lyckades')
		// const data2: Pokemon = data

		let m = data.name
		if( data.moves.length > 0 ) {
			m += ' - ' + data.moves[0].move.name
		}
		if( data.types.length > 0 ) {
			m += ' - ' + data.types[0].type.name
		}
		setMessage(m)
	}

	return (
		<main>
			<h1> Pokémon API validering </h1>
			<label> Hämta info om vald Pokémon: </label>
			<input
				value={name}
				onChange={handleNameChange}
				/>
			<button onClick={handleGetPokemon}> Hämta info! </button>

			<p> {message} </p>
		</main>
	)
}

export default App
