import React from "react";
import { View, Text,StyleSheet, Button, TouchableOpacity } from "react-native";


function ButtonScreen({navigation}){

    let counter = 0;


    function handlePress(){
        counter++;
        console.log("clicks:", counter)
    }




    return(
        <View style={styles.container}>
            <Text style={styles.title}> Button Screen </Text>
             <Text style={styles.subtitle}> Default Button </Text>


        <Button
        title="Click ME"
        color= "blue"
        onPress={handlePress}
        >
        </Button>

        <Text style={styles.subtitle}>TouchableOpacity</Text>

            <TouchableOpacity style ={styles.customButton}
            activeOpacity={0.5}
            onPress={handlePress}
            >
                <Text>Click me</Text>
            </TouchableOpacity>

        </View>
    )
        

    
}

const styles= StyleSheet.create({
    container:{
        flex:1,
        padding:20,
        backgroundColor:"#f1f5f9",
    },
    title:{
        fontSize:28,
        fontWeight:"bold",
        color:"#1e293b",
        marginBottom:20
    },
    subtitle:{
        fontSize:18,
        fontWeight:'bold',
        color:'#4a566b',
        marginTop:15,
        marginBottom:10
    },
    customButton:{
        backgroundColor:"#3b79e4",
        padding:15,
        borderRadius:10,
        alignItems:'center'
    },
    buttonTxt:{
        backgroundColor:"#4a566b",
        padding:15,
        borderRadius:10,
        alignItems:'center'
    }

    

})

export default ButtonScreen