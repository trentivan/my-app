import { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TextInput, View } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import getPokemons from '@/services/pokemonService';

import { Pokemon } from '@/services/pokemonService';

export default function TabTwoScreen() {
  const [allPokemons, setAllPokemons] = useState<Pokemon[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPokemons, setFilteredPokemons] = useState<Pokemon[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [pokemonsPerPage, setPokemonsPerPage] = useState(10);

  useEffect(() => {
  const loadPokemons = async () => {
    try {
      setIsLoading(true);
      const pokemons = await getPokemons();
      setAllPokemons(pokemons);
      setFilteredPokemons(pokemons);
    } catch (error) {
    console.error('Error fetching pokémons:', error);
    } finally {
      setIsLoading(false);
    }
  };

  loadPokemons();
}, []);

useEffect(() => {
  if(searchQuery.trim() === '') {
    setFilteredPokemons(allPokemons);
  } else {
    const filtered = allPokemons.filter(pokemon => 
      pokemon.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredPokemons(filtered);
  }
}, [searchQuery, allPokemons]);

const getPokemonId = (url: string) => {
  const parts = url.split('/');
  return parts[parts.length - 2];
}

//  Calcular pokemones por pagina
const getCurrentPagePokemons = () => {
  const startIndex = (currentPage - 1) * pokemonsPerPage;
  const endIndex = startIndex + pokemonsPerPage;
  return filteredPokemons.slice(startIndex, endIndex);
};

// Calcular el total de paginas
const totalPages = Math.ceil(filteredPokemons.length / pokemonsPerPage);

// Funciones de navegacion
const goToNextPage = () => {
  if (currentPage < totalPages) {
    setCurrentPage(currentPage + 1);
  }
}

const goToPreviousPage = () => {
  if (currentPage > 1) {
    setCurrentPage(currentPage - 1);
  }
}

const goToPage = (page: number) => {
  setCurrentPage(page);
}

const getPokemonImageUrl = (url: string) => {
    const id = getPokemonId(url);
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  };

const renderPokemon = ({ item, index }: {item: Pokemon, index: number}) => (
  <View style={styles.pokemonCard}>
    <Text style={styles.pokemonNumber}>
      # {getPokemonId(item.url)}
    </Text>

    <Image 
      source={{ uri: getPokemonImageUrl(item.url)}}
      style={styles.pokemonImage}
    />

    <Text style={styles.pokemonName}>
      {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
    </Text>
  </View>
)


//  Componente de paginacion
const paginationCOmponent = () => {
  if (totalPages <= 1) return null;

}


  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="magnifyingglass"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Buscar Pokémon</ThemedText>
      </ThemedView>

      {/* Componente de búsqueda */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Busca tu pokémon favorito..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      {/* Resultados de búsqueda */}
      <View style={styles.resultsContainer}>
        {isLoading ? (
          <ThemedText style={styles.loadingText}>Cargando pokémons...</ThemedText>
        ) : (
          <>
            <ThemedText style={styles.resultsText}>
              {searchQuery.trim() === ''
                ? `Mostrando ${filteredPokemons.length} pokémons`
                : `${filteredPokemons.length} resultados para "${searchQuery}"`
              }
            </ThemedText>

            <FlatList
              data={filteredPokemons}
              keyExtractor={(item, index) => `${item.name}-${index}`}
              renderItem={renderPokemon}
              showsVerticalScrollIndicator={false}
              numColumns={1}
              scrollEnabled={false}
              ListEmptyComponent={
                <ThemedText style={styles.emptyText}>
                  No se encontraron pokémons que coincidan con "{searchQuery}"
                </ThemedText>
              }
            />
          </>
        )}
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  resultsContainer: {
    flex: 1,
  },
  resultsText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    fontWeight: '500',
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 20,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 20,
    fontStyle: 'italic',
  },
  pokemonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 12,
    marginVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  pokemonNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#888',
    marginRight: 12,
    minWidth: 35,
  },
  pokemonImage: {
    width: 50,
    height: 50,
    marginRight: 12,
  },
  pokemonName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
});
