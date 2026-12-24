import React from "react";
import StudentDetail from "../components/StudentDetail";
import Elizabeth from '../assets/elizabeth.jpg';
import Doug from '../assets/doug.jpg';
import Dave from '../assets/dave.jpg';
import {View, Text, StyleSheet} from "react-native";

export default function StudentScreen(){
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Our Students</Text>

            <StudentDetail
            name="Elizabeth"
            description="Learning React Native. Very talkative"
            image={Elizabeth}
            />

            <StudentDetail
            name="Doug"
            description="Learning React Native. Quiet"
            image={Doug}
            />

            <StudentDetail
            name="Dave"
            description="Learning React Native. Eats paper sometimes"
            image={Dave}
            />


        </View>
    )
};

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:20,
        backgroundColor:'#f1f5f9'
    },
    title:{
        fontSize:29,
        fontWeight:'bold',
        color:"#1e293b",
        marginBottom:20
    }
})
    