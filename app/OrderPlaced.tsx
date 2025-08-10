import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from "react-native";

export default function OrderPlaced() {
   const { data } = useLocalSearchParams();
   const { data1 } = useLocalSearchParams();
  return (
  <View>
      <View style={styles.container2}>
        <Text style={styles.textStyle}>Your Order Has Been Placed!</Text>
      </View>
        <View>
          <Text>
            
          </Text>
        </View>
        <View className='flex-3'>
          <Text>
            Delivery Details: 
          </Text>
          <Text>
            Delivery Instructions: {data}
          </Text>
        </View>
  </View>    

  )
}
const styles = StyleSheet.create({
  textStyle: {
   color: 'forestgreen',
   fontWeight: "bold",
   fontSize: 24,
   textAlign: "center",
   alignItems: 'center'
  },
   container2:{
    alignItems: 'center',
  },
  container:{
    textAlign: 'left'
  },
  picture: {
   height: 150,
    width: 200,
    bottom: 0,
    left: 0,
    padding: 5
  },
});
