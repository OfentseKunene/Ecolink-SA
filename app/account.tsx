import { FontAwesome } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      <View style={styles.topke}>
        <FontAwesome name="user" size={30} color="forestgreen" />
        <Text>ofentsekunene222@gmail.com</Text>
      </View>

      <View style={styles.lad}><FontAwesome name="home" size={30} color="forestgreen" />
      <Text style={styles.card2}>Home</Text>
      </View>

      <View style={styles.row}><FontAwesome name="history" size={30} color="forestgreen" />
      <Text style={styles.card2}>Order History</Text>
      </View>

      <View style={styles.row}><FontAwesome name="reply" size={30} color="forestgreen" />
      <Text style={styles.card2}>Returns</Text>
      </View>
      
      <View style={styles.row}><FontAwesome name="address-card" size={20} color="forestgreen" />
      <Text style={styles.card2}>Delivery Address</Text>
      </View>

      <View style={styles.row}><FontAwesome name="cc-paypal" size={20} color="forestgreen" />
      <Text style={styles.card2}>Payment Method</Text>
      </View>

      <View style={styles.row}><FontAwesome name="cog" size={30} color="forestgreen" />
      <Text style={styles.card2} >Settings</Text>
      </View>
      
      <View style={styles.row}><FontAwesome name="question" size={30} color="forestgreen" />
      <Text style={styles.card2} >Help</Text>
      </View>

      <View style={styles.row}><FontAwesome name="sign-out" size={30} color="forestgreen" />
      <Text style={styles.card2}>Logout</Text>
      </View>

      <View style={styles.privacyContainer}>
      <Text style={styles.privacy}>Privacy Policy  · Terms of Service</Text>
      </View>
      
      <StatusBar style="auto" /> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topke:{
    marginTop: 50,

  },
  title: {
    fontSize: 30,
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    fontSize: 22,
    marginTop: 2,
  },
  card1: {
    backgroundColor: '#fff',
    fontSize: 22,
    marginTop: 90,
  },
   row: {
    flexDirection: 'row',       
    alignItems: 'center',       
    marginBottom: 20,           
  },
  card2: {
    fontSize: 18,
    marginLeft: 10,
  },
  privacy: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  lad: {
    flexDirection: 'row',       
    alignItems: 'center',       
    marginBottom: 20, 
    marginTop: 40,   
  },
  privacyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  privacy2: {
    textAlign: 'center',
    fontSize: 20,
    color: 'gray',
    alignSelf: 'center',
  },
});