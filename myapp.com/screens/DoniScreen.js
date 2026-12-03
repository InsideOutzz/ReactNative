import React from "react";
import { View,Text, Button } from "react-native";
function DoniScreen(){
    return(
        <View>
            <Text>Hello from Doni Screen</Text>

            <Button
            title="go to JOJOScreen"
            onPress={()=> navigation.navigate('JOJO')}
            >
                
            </Button>

        </View>
    )
}
export default DoniScreen