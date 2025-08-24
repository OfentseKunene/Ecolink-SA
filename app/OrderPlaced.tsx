import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from "react-native";
import { supabase } from '../supabaseClient';

export default function OrderPlaced() {

  type Order = {
  id: number;
  Date: string;
  Delivery_Method: string;
  Delivery_Instructions?: string;
  Delivery_Address: string;
  Total: number;
  Payment_Details?: string;
  user_id: string;
};

const [orders, setOrders] = useState<Order[]>([]);
useEffect(() => {
  const fetchOrders = async () => {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();

if (!session) {
  console.log("User not logged in");
  return;
}

const { data, error } = await supabase
  .from('Orders')
  .select('*')
  .eq('user_id', session.user.id)
  .order('Date', { ascending: false })
  .limit(1)


console.log('Data fetched:', data);
console.log('Error:', error);
const latestOrder = data || [];
if (error) {
  console.error("Error fetching latest order:", error.message);
} else {
  console.log("Latest order:", latestOrder);
  setOrders(latestOrder); 
}

  }

  fetchOrders();}, []);

  return (
  <View>
      <View style={styles.container2}>
        <Text></Text>
        <Ionicons name="checkmark-circle-sharp" size={150} color="forestgreen" />
        <Text></Text>
        <Text style={styles.textStyle}>Your Order Has Been Placed!</Text>
      </View>
      <Text></Text>
      {orders.length > 0 ? (
        orders.map((order, index) => (
          <View key={index} style={styles.container}>
            <Text style={styles.textStyle2}>Date:</Text> <Text style={styles.textStyle3}> {new Date(order.Date).toLocaleDateString()}</Text>
            <Text style={styles.textStyle2}>Delivery Method:</Text><Text style={styles.textStyle3}> {order.Delivery_Method}</Text>
            <Text style={styles.textStyle2}>Address:</Text><Text style={styles.textStyle3}> {order.Delivery_Address}</Text>
            <Text style={styles.textStyle2}>Total: </Text><Text style={styles.textStyle3}> R{order.Total}</Text>
            <Text style={styles.textStyle2}>Instructions: </Text><Text style={styles.textStyle3}> {order.Delivery_Instructions || 'None'}</Text>
          </View>
        ))
      ) : (
        <Text>No orders found.</Text>
      )}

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
    textStyle2: {
  color: 'forestgreen',
   fontWeight: "bold",
   fontSize: 18,
   textAlign: "left"
  },
  textStyle3: {
  color: 'black',
   fontSize: 14,
   textAlign: "left",
   paddingBottom: 10
  },
   container2:{
    alignItems: 'center',
  },
  container:{
   padding: 20,
  },
  picture: {
   height: 150,
    width: 200,
    bottom: 0,
    left: 0,
    padding: 5
  },
});
