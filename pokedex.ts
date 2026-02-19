// definição do formato dos dados
interface PokemonData {
    name: string;
    height: number;
    weight: number;
    types: {
        type: {
            name: string;
        };
    }[];
}

// função que vai lá na api buscar o pokemon
async function buscarPokemon(nomeOuId: string) {
    try {
        // monta o endereço da busca usando o nome que o usuário digitou
        const url = `https://pokeapi.co/api/v2/pokemon/${nomeOuId.toLowerCase()}`;
        
        // faz a chamada de rede e espera a resposta chegar
        const response = await fetch(url);

        // se a resposta deu erro (tipo um 404), avisa o usuário e para por aqui
        if (!response.ok) {
            console.log("Erro: Pokemon não encontrado :/");
            return;
        }

        const data = await response.json() as PokemonData;

        // deixa a primeira letra do nome maiúscula
        const nomeCapitalizado = data.name.charAt(0).toUpperCase() + data.name.slice(1);
        
        // a api manda altura em decímetros e peso em hectogramas, por isso divide por 10
        const alturaMetros = data.height / 10;
        const pesoKg = data.weight / 10;
        
        // percorre a lista de tipos e junta todos com um tracinho
        const tipos = data.types.map(t => t.type.name).join(' - ');

        // mostra o resultado final bonitinho no terminal
        console.log(`${nomeCapitalizado} - ${alturaMetros} m - ${pesoKg} kg - ${tipos}`);

    } catch (error) {
        // se cair aqui, é porque deu algum problema de conexão ou erro no código
        console.log("Erro de rede padrão. Tente novamente.");
    }
}

// pega o que o usuário escreveu depois do comando no terminal
const pokemonInput = process.argv[2];

// se não escreveu nada, explica como usar. se escreveu, chama a função de busca
if (!pokemonInput) {
    console.log("Por favor digite o nome de um Pokemon. Ex: npx tsx pokedex.ts pikachu");
} else {
    buscarPokemon(pokemonInput);
}