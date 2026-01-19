export const pokemonIds = [1,20,30,34,66]

interface Pokemon{
    id: number;
    name: string;
    age: number |undefined
}

export const bulbasaur:Pokemon ={
    id: 1,
    name: "Bulbasaur",
    age: 123
}

export const charmander:Pokemon ={
    id: 2,
    name: "Charmander",
    age: 234
}

pokemonIds.push(+'hola')

export const pokemons:Pokemon[] = []
pokemons.push(bulbasaur, charmander)