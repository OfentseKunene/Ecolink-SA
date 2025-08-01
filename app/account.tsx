

import { FontAwesome } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type RootStackParamList = {
  Main: undefined;
  UserDetails: undefined;
};



const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {}
  const MainScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
     
      <View style={styles.topke}>
      <Text>Sbongokuhle Gwala</Text>
        <Text>sboga07@gmail.com</Text>
      </View>


      <View style={styles.lad}><FontAwesome name="user" size={30} color="forestgreen" />
      <Text style={styles.card2}>Account Details </Text>
      </View>

      <TouchableOpacity style={styles.lad} onPress = {() => navigation.navigate('UserDetails')}>
        <FontAwesome name="user" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Account Details</Text>
        </TouchableOpacity>

      <View style={styles.row}><FontAwesome name="history" size={30} color="forestgreen" />
      <Text style={styles.card2}>Order History</Text>
      </View>
      
      <TouchableOpacity style={styles.row} onPress = {() => navigation.navigate('MY Orders')}>
        <FontAwesome name="history" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Order History</Text>
        </TouchableOpacity>

      <View style={styles.row}><FontAwesome name="reply" size={30} color="forestgreen" />
      <Text style={styles.card2}>Returns</Text>
      </View>

      
      <TouchableOpacity style={styles.row} onPress = {() => {}}>
        <FontAwesome name="reply" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Returns</Text>
        </TouchableOpacity>
        
        
      <View style={styles.row}><FontAwesome name="cc-paypal" size={20} color="forestgreen" />
      <Text style={styles.card2}>Payment Method</Text>
      </View>

      
      <TouchableOpacity style={styles.row} onPress = {() => {}}>
        <FontAwesome name="cc-paypal" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Payment Method</Text>
        </TouchableOpacity>

      <View style={styles.row}><FontAwesome name="cog" size={30} color="forestgreen" />
      <Text style={styles.card2} >Settings</Text>
      </View>

      
      <TouchableOpacity style={styles.row} onPress = {() => {}}>
        <FontAwesome name="cog" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Settings</Text>
        </TouchableOpacity>
     
      <View style={styles.row}><FontAwesome name="question" size={30} color="forestgreen" />
      <Text style={styles.card2} >Help</Text>
      </View>

      
      <TouchableOpacity style={styles.row} onPress = {() => {}}>
        <FontAwesome name="question" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Help</Text>
        </TouchableOpacity>

      <View style={styles.row}><FontAwesome name="sign-out" size={30} color="forestgreen" />
      <Text style={styles.card2}>Logout</Text>
      </View>

      
      <TouchableOpacity style={styles.lad} onPress = {() => {}}>
        <FontAwesome name="sign-out" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>LogOut</Text>
        </TouchableOpacity>

      <View style={styles.privacyContainer}>
      <Text style={styles.privacy}>Privacy Policy  · Terms of Service</Text>
      </View>
     
      <StatusBar style="auto" />
    </View>
  );
}
const UserDetailsScreen = () => {
  const user = {
    name: 'Sbonga',
    surname: 'Mkhize',
    email: 'sbonga07@gmail.com',
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Account Details</Text>
      <Text style={styles.detail}>Name: {user.name}</Text>
      <Text style={styles.detail}>Surname: {user.surname}</Text>
      <Text style={styles.detail}>Email: {user.email}</Text>

      <View style={styles.buttonContainer}>
        <Button title="Add Another Account" onPress={() => {}}></Button>
      </View>
    </View>
  );
};

const OrderHistoryScreen = () => {
  const orders = [
    { id: '1', item: 'Reusable Water Bottle', date: '2025-07-20', price: 'R120' },
    { id: '2', item: 'Eco-Friendly Bag', date: '2025-07-18', price: 'R85' },
    { id: '3', item: 'Bamboo Toothbrush Set', date: '2025-07-10', price: 'R60' },
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Order History</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderItem}>
            <Text style={styles.detail}>{item.item}</Text>
            <Text style={styles.subdetail}>Date: {item.date} — Price: {item.price}</Text>
          </View>
        )}
      />
    </View>
  );
};


export  function AccountScreen() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Main" component={MainScreen} options={{ title: 'My Account' }} />
        <Stack.Screen name="UserDetails" component={UserDetailsScreen} options={{ title: 'Account Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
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
  privacy: {
    textAlign: 'center',
    fontSize: 20,
    color: 'gray',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
   heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  detail: {
    fontSize: 18,
    marginVertical: 5,
  },
  buttonContainer: {
    marginTop: 30,
  },
 subdetail: { 
  fontSize: 14, 
  color: 'forestgreen' 
},
orderItem: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  

});




