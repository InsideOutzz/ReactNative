import React from "react";
import { View , Text, StyleSheet } from "react-native";

function MovieCard({title, year, genre, rating}){
    return(
        <View style={styles.card}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.text}>Year: {year}</Text>
            <Text style={styles.text}>Genre: {genre}</Text>
            <Text style={styles.rating}>Rating: {rating}</Text>
        </View>
    )
}

const styles = StyleSheet.create({

    card:{
        backgroundColor: "#ffffff",
        padding: 20,
        margin:10,
        borderRadius:12,
        borderWidth:1,
        borderColor:"#857c7c"
    },
    title:{
        fontSize:24,
        fontWeight:'bold',
        marginBottom:10,
        color: "#000000"
    },
    text:{
        fontSize:16,
        marginBottom:5,
        color:"#000000"
    },
    rating:{
        fontSize:18,
        fontWeight:'bold',
        color:'orange',
        marginTop:10,
    }
})


export default MovieCard