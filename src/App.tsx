import { useState, type ChangeEvent, type ChangeEventHandler } from 'react'
import './App.css'

function App() {
	const [name, setName] = useState<string>('ditto')

	const handleNameChange: ChangeEventHandler<HTMLInputElement> = (event: ChangeEvent<HTMLInputElement>) => {
		setName( event.target.value )
	}

	return (
		<main>
			<h1> Pokémon API validering </h1>
			<label> Hämta info om vald Pokémon: </label>
			<input
				value={name}
				onChange={handleNameChange}
				/>
			<button> Hämta info! </button>
		</main>
	)
}

export default App
