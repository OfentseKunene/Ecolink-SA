import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const logoImg = require("@/assets/images/Moringa.jpg");
const logoImgs = require("@/assets/images/Deorderant.jpg");
const logoImge = require("@/assets/images/babyBottle.jpg");

export default function App() {
  return (
    <ScrollView>
    <View style={styles.container}>
     
      <StatusBar style="auto" />

      <View style={styles.card1}>
        <Image source={logoImg} style={styles.imageStyling}/>
        <View style={styles.rowBetween}>
          <Text>1x Moringa Powder</Text>
          <Text>Price: R29.99 </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Image source={logoImgs} style={styles.imageStyling}/>
        <View style={styles.rowBetween}>
          <Text>1x Deodrant Stick</Text>
          <Text>Price: R49.99 </Text>
        </View>
      </View>

      <View style={styles.card2}>
        <Image source={logoImge} style={styles.imageStyling}/>
        <View style={styles.rowBetween}>
        <Text>1x Biodegradable Baby Bottle</Text>
        <Text>Price: R199.99 </Text>
        </View>
      </View>

      <View style={styles.total}>
        <Text>Total Amount:                                                             R279.97 </Text>
      </View>
    </View>
    <View style={styles.container2}>
      <TouchableOpacity style={styles.button}>
          <Link href="/Checkout"><Text style={styles.checkout}>Proceed To Checkout</Text></Link>
      </TouchableOpacity>
    </View>
    
  </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    fontSize: 70, 
  },
  container2: {
    alignItems: 'center',
    marginTop: 20,
    fontSize: 70, 
  },
  card1: {
    backgroundColor: '#ffff',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffff',
    padding: 20,
    marginTop: 10 
  },
  card2: {
    backgroundColor: '#ffff',
    padding: 20,
    marginTop: 10 
  },
  card3: {
    backgroundColor: '#eeee',
    padding: 20,
    marginTop: 10 
  },
  card4: {
    backgroundColor: '#eeee',
    padding: 20,
    marginTop: 10 
  },
  card5: {
    backgroundColor: '#ee',
    padding: 20,
    marginTop: 10 
  },
  total: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 20,
  },
  checkoutContainer: {
  alignItems: 'center',
  marginTop: 20,
  color: 'white',
},
button: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'forestgreen',
    width: 300,
    height: 50,
  },
  checkout: {
   borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'forestgreen',
    width: 300,
    height: 50,
    color: 'white'
  },
  
  imageStyling: {
    padding: 10,
    width: 60,
    height: 60,
    marginHorizontal: 10
  },
  row: {
    padding: 10,
    width: 60,
    height: 60,
    marginHorizontal: 10,
    flexDirection: 'row',       // Arrange icon and text horizontally
    alignItems: 'center',       // Align vertically
    marginBottom: 20,           // Space between rows
  },
  rowBetween: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 10
},
});