import './style.css'
import { name, age, templateString } from './bases/01-types'
import { pokemonIds, bulbasaur, pokemons } from './bases/02-objects'
// import {charmander} from './bases/03-classes'
//import {charmander} from './bases/04-injection'
// import {charmander} from './bases/05-decorators'
import {charmander} from './bases/06-decorators2'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <h1>Hello ${name}</h1>
  <h2>Tienes ${age}</h2>
  <p>${templateString}</p>
  <p>${pokemonIds.join(",")}</p>

  <h1>${bulbasaur.name}</h1>
  <h1>${pokemons}</h1>
    <h1>${charmander.name}</h1>
`
