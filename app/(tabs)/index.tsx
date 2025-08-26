import getPokemons from '@/services/pokemonService';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';

export default function HomeScreen() {
  const [pokemons, setPokemons] = useState<{ name: string; url: string }[]>([]);

  useEffect(() => {
    getPokemons().then(fetchedPokemons => {
      setPokemons(fetchedPokemons);
      // console.log('Pokemons fetched:', fetchedPokemons.map(pokemon => pokemon.name).join(', '));
    });
  }, []);

  // Función para extraer el ID del pokémon de la URL
  const getPokemonId = (url: string) => {
    const parts = url.split('/');
    return parts[parts.length - 2]; // El ID está en la penúltima posición
  };

  // Función para generar la URL de la imagen
  const getPokemonImageUrl = (url: string) => {
    const id = getPokemonId(url);
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  };

  
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/cristiano-ronaldo.jpg')}
          style={styles.reactLogo}
        />
      }>

      <View style={styles.container}>
        <Text style={styles.title}>Pokémons:</Text>
        <FlatList
          data={pokemons}
          keyExtractor={(item, index) => `${item.name}-${index}`}
          renderItem={({ item, index }) => (
            <View style={styles.pokemonCard}>
              <Text style={styles.pokemonNumber}>#{index + 1}</Text>
              <Image
                source={{ uri: getPokemonImageUrl(item.url) }}
                style={styles.pokemonImage}
              />
              <Text style={styles.pokemonName}>
                {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
              </Text>
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 300,
    width: '100%',
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  container: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  pokemonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  pokemonNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
    marginRight: 5,
    minWidth: 30,
  },
  pokemonName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
  pokemonImage: {
    minWidth: 50,
    minHeight: 50,
    marginRight: 12,
  },
});