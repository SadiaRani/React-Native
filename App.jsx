import { View, Text,Button } from 'react-native'
import React from 'react'


const App = () => {
  return (
    <View>
  <Text style ={{fontSize:30,color:"white"}}>React Native Developer</Text>
    <Text style ={{fontSize:30}}>Sadia Rauf</Text>
    <Button title = "Press Here"></Button>
    <First/>
    </View>
  )
}



const First =()=>{
  return(
    <View>
     <Text style ={{fontSize:30,color:"white"}}>React Native</Text>
    </View>
  );
}

export default App