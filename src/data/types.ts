// Denna används inte i koden - vi använde den som mall när vi skrev Zod-schemat
export interface Pokemon {
	name: string;
	moves: Move[];
	types: Type[];
}

interface Move {
	move: MoveInfo;
	// move: {   <- alternativ
	// 	name: string;
	// }
}
interface MoveInfo {
	name: string;
}
interface Type {
	type: {
		name: string;
	}
}
