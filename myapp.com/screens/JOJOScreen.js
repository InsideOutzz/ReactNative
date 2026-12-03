import React from "react";
import { View,Text } from "react-native";
const JOJOScreen =()=>{
    return(
        <View>
            <Text>JOJO POSE!</Text>

            <Button
            title="go to Doni Screen"
            onPress={()=> navigation.navigate('Doni')}
            >   
            </Button>


        </View>
    )
}

export default JOJOScreen