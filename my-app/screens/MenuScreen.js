import React from "react";
import { TouchableOpacity, Text, View, Button, StyleSheet } from "react-native";

function MenuScreen({navigation}){
    return(
        <View style={styles.container}>
            <Text style={styles.title} >Welcome to Random Website</Text>

            <Text style={styles.subtitle} >Choose a Screen:</Text>



            <Button
            style={styles.buttonTxt}
            title="Go to ListScreen"
            color="blue"
            onPress={()=>navigation.navigate('List')}>
            </Button>

             <TouchableOpacity style={styles.customButton}
             activeOpacity={0.5}
             onPress={()=>navigation.navigate('Main')}>

                <Text> Go To JOJOScreen</Text>

             </TouchableOpacity>

               <TouchableOpacity style={styles.customButton}
             activeOpacity={0.5}
             onPress={()=>navigation.navigate('Student')}>

                <Text> Go To StudentScreen</Text>

             </TouchableOpacity>
         

             <Button
            title="Go to DonjeScreen"
            color="blue"
            onPress={()=>navigation.navigate('Donje')}>
            </Button>

             <Button
            title="Go to ButtonScreen"
            color="blue"
            onPress={()=>navigation.navigate('ButtonScreen')}>
            </Button>

        </View>
    )
}

const styles = StyleSheet.create({

    container:{
         flex:1,
         backgroundColor:"#F1F5F9",
         padding:20
    },
    title:{
         fontSize:28,
        fontWeight:'bold',
        color:'#1e293b',
        marginBottom:5
    },
    subtitle:{
           fontSize:18,
        fontWeight:'bold',
        color:'#4a566b',
        marginTop:20,
        marginBottom:20

    },
    customButton:{
        backgroundColor:"#a82824",
        padding:15,
        borderRadius:10,
        alignItems:'center',
        marginTop:20,
        marginBottom:20
    },
    buttonTxt:{
        backgroundColor:"#4a566b",
        padding:15,
        borderRadius:10,
        alignItems:'center',
         marginTop:20
    }
   
})


export default MenuScreen