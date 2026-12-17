import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import MovieCard from '../components/MovieCard';



function MainScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Hello from Main screen!
      </Text>

      <MovieCard
      title="Interstellar"
      year={2014}
      genre="Sci-Fi"
      rating={8.7}
  
      />

      <MovieCard
      title="The Hunger Games: Sunrise Of The Reaping"
      year={2026}
      genre="dystopian science fiction, action, and adventure"
      rating={6.8}
      />

      <MovieCard
      title="JJBA"
      year={2014}
      genre="Adventure"
      rating={10.0}
      />



      <Button
        title="Go to Donje Screen"
        onPress={() => navigation.navigate('Donje')}
      />

        <Button
        title="Go to List Screen"
        onPress={() => navigation.navigate('List')}
      />

      <Button
        title="Go to Button Screen"
        onPress={() => navigation.navigate('ButtonScreen')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#837f7f",
    padding:10
  },
  title:{
    fontSize:30,
    fontWeight:"bold",
    textAlign: "center",
    marginBottom:15
  }

})



export default MainScreen;