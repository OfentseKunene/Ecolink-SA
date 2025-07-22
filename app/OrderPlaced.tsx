import AntDesign from '@expo/vector-icons/AntDesign';
import React from 'react';
import { StyleSheet, Text, View } from "react-native";

export default function OrderPlaced() {
  return (

      <View style={styles.container2}>
        <Text style={styles.textStyle}>Your Order Has Been Placed!</Text>
        <View>
          <Text>
          </Text>
        </View>
        <View>
          <AntDesign name="checkcircleo" size={180} color="forestgreen" />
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
  picture: {
   height: 150,
    width: 200,
    bottom: 0,
    left: 0,
    padding: 5
  },
});
