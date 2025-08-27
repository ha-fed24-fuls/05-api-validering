import type { Pokemon } from "./types.ts"
import * as z from 'zod'

// TIPS: flytta schemat till en annan fil
const PokemonSchema = z.object({
	name: z.string(),
	moves: z.array(
		z.object({
			move: z.object({
				name: z.string()
			})
		})
	),
	types: z.array(
		z.object({
			type: z.object({
				name: z.string()
			})
		})
	)
})
export type PokemonType = z.infer<typeof PokemonSchema>


export async function getPokemon(which: string): Promise<PokemonType | null> {
	const response: Response = await fetch('https://pokeapi.co/api/v2/pokemon/' + which)
	const data: any = await response.json()
	console.log('API response', data)

	try {
		const parsedData: PokemonType = PokemonSchema.parse(data)
		return parsedData
	} catch {
		console.error('Kunde inte parse:a data från API', data)
		return null
	}
}