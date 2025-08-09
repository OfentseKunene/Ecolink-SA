import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRoute } from '@react-navigation/native';
import * as Location from 'expo-location';
import { Link, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Dimensions, PermissionsAndroid, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import MapView, { Marker, Region } from 'react-native-maps';
import RadioButton from './RadioButton';



export default function Checkout() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [address, setAddress] = useState('');
  const mapRef = useRef<MapView>(null);
  const router = useRouter();


  type RouteParams = {
    total: number;
    cartItems: any[];
  };

  const route = useRoute();
   let { total, cartItems } = (route.params as RouteParams) || { total: 0, cartItems: [] };
if (typeof cartItems === 'string') {
  try {
    cartItems = JSON.parse(cartItems);
  } catch {
    cartItems = [];
  }
}
  const { width, height } = Dimensions.get('window');

  const GOOGLE_API_KEY = 'AIzaSyCkhgFcTk5hpsu00njWe3bAAQLcs6Zudrw';

  async function requestLocationPermission() {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Location Permission',
        message: 'App needs access to your location',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      }
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  }
  return true;
}

  const [inputValue, setInputValue] = useState('');

  const [isPressed, setIsPressed] = useState(false);
  const handlePress = () => {
    setIsPressed(!isPressed);
  };

  
  const [selectedValue, setSelectedValue] = useState('A');

  
  const [value, setValue] = useState(false);

  const options = [
    { label: 'Standard Delivery: 3-5 Business Days', value: 'A' },
    { label: 'Priority: Same Day Delivery +R35', value: 'B' },
  ];

  let DeliveryFee;
  let Subtotal = 0;
  let discount =0;

  if(selectedValue == 'A'){
    DeliveryFee = 80.00
  }
  else if(selectedValue == 'B'){
    DeliveryFee = 115.00
  }

  if(total > 100 && total < 250){
    Subtotal = Math.round(((total) - (total * 0.05))* 100) / 100;
    discount = 5
  }
  else if(total > 250 && total < 350){
    Subtotal = Math.round(((total) - (total * 0.15))* 100) / 100;  
    discount = 15
  }
  else if(total > 350){
    Subtotal = Math.round(((total) - (total * 0.2)) * 100) / 100;
    discount = 20
  }

  

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.error('Permission to access location was denied');
        setLoading(false);
        return;
      }

       try {
      let location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Highest,
    });


    console.log('Location:', location);
  } catch (e) {
    console.log('Error getting location:', e);
  }

      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);

      setLocation(loc);
      const { latitude, longitude } = loc.coords;

      setRegion({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      try {
      const geocode = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
      if (!geocode) return;
      if (
          geocode &&
          Array.isArray(geocode) &&
          geocode.length > 0 &&
          typeof geocode[0] === 'object' &&
          geocode[0] !== null
        ) {
          const g = geocode[0];
          const addressParts = [
            g && typeof g.name === 'string' ? g.name : '',
            g && typeof g.street === 'string' ? g.street : '',
            g && typeof g.city === 'string' ? g.city : '',
            g && typeof g.region === 'string' ? g.region : '',
            g && typeof g.country === 'string' ? g.country : '',
          ].filter(val => val && val.length > 0);
          setAddress(addressParts.length > 0 ? addressParts.join(', ') : 'Address not found');
        } else {
          setAddress('Address not found');
        }
            } catch (error) {
              setAddress('Error getting address');
        }
      
      setLoading(false);
    })();
  }, []);

  if (loading || !region) {
    return (
      <View style={styles.container2}>
        <ActivityIndicator size="large" color="forestgreen"/>
      </View>
    );

  }

  return ( 
    
    <ScrollView stickyHeaderHiddenOnScroll>
        <View className="flex-1 items-left">
          <View style={styles.searchContainer}>

      </View>
          <View style={styles.container}>
            {region && (
            <MapView style={styles.mapPicture} region={region}>
              <Marker 
              coordinate={region} 
              title="Your location" 
              draggable
               onDragEnd={async e => {
              const { latitude, longitude } = e.nativeEvent.coordinate;
              setRegion({
                latitude,
                longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              });
              try {
                    const geocode = await Location.reverseGeocodeAsync({
                      latitude,
                      longitude,
                    });
                    console.log(geocode)
                    if (
                    geocode &&
                    Array.isArray(geocode) &&
                    geocode.length > 0 &&
                    typeof geocode[0] === 'object' &&
                    geocode[0] !== null
                  ) {
                    const g = geocode[0];
                    // Build address parts, always as strings, and always as an array
                    const addressParts = [
                      g && typeof g.name === 'string' ? g.name : '',
                      g && typeof g.street === 'string' ? g.street : '',
                      g && typeof g.city === 'string' ? g.city : '',
                      g && typeof g.region === 'string' ? g.region : '',
                      g && typeof g.country === 'string' ? g.country : '',
                    ].filter(val => val && val.length > 0);
                    setAddress(addressParts.length > 0 ? addressParts.join(', ') : 'Address not found');
                  } else {
                    setAddress('Address not found');
                  }

                  } catch (error) {
                    setAddress('Error getting address');
                  }
                }}
                >
                <MaterialIcons name="location-pin" size={35} color="forestgreen" />
              </Marker>
            </MapView>
            )}
        </View>
        <View style={styles.container2}>
        <Text style={styles.subheading}>
          {address ? `${address}` : 'Move the marker to select an address'}
        </Text>
      </View>
          <View>
            <TouchableOpacity style={styles.clearButton}>
              <Link href="/DeliveryAddress" style={styles.clearButtonTextStyle}>Delivery Address                                          <AntDesign name="right" size={24} color="black" /></Link>
           </TouchableOpacity>
          </View>
         
          <View className="flex-2">
            <Text></Text>
          </View>
          
          <Text style={styles.subheading}>Delivery Instructions:</Text>
          <View style={styles.container2}>
            <TextInput
              editable
              multiline
              value={inputValue}
              onChangeText={setInputValue}
              numberOfLines={4}
              maxLength={40}
              style={styles.textInput} />
          </View>
          <View className="flex-2">
            <Text></Text>
          </View>

          <View style={styles.container}>
              {options.map((option) => (
                <RadioButton
                  key={option.value}
                  label={option.label}
                  selected={selectedValue === option.value}
                  onPress={() => setSelectedValue(option.value)}
                />
              ))}
          </View>
              <View className="flex-2">
            <Text></Text>
          </View>

          <View className="flex-2 font-bold">
            <Text style={styles.subheading}>Order Summary</Text>
              {cartItems && cartItems.length > 0 ? (
                cartItems.map((item: any) => (
                  <View style={styles.container}>
                  <Text style={styles.normalText} key={item.id}>
                     x {item.quantity} {item.name} </Text>
                  <Text> R{item.price.toFixed(2)} </Text>
                  </View>
                ))
              ) : (
                <Text style={styles.normalText}>No items in cart</Text>
              )}
            
            {/* <Text style={styles.normalText}>1x Moringa Powder 50g                                               R29.99</Text>
            <Text style={styles.normalText}>1x Deordorant Stick                                                      R49.99</Text>
            <Text style={styles.normalText}>1x Biodegradable Baby Bottle                                   R199.99</Text> */}
            <Text></Text>

            {/* <View style={styles.container2}>
                    <TextInput
                    placeholder='Promotion Code'
                    editable
                    multiline
                    numberOfLines={4}
                    maxLength={40}
                    style={styles.textInputPromo}/>
            </View> */}
            <View style={styles.container2}>
              <Text></Text>
              <Text style={styles.normalTextDiscount}>{discount}% discount applied</Text>
            </View>
            <View style={styles.container}>
              <Text style={styles.subheading}>Subtotal</Text>
              <Text style={styles.subheading}>{Subtotal.toFixed(2)}</Text>
              </View>

            <View style={styles.container}>  
              <Text style={styles.normalText}>Delivery Fee</Text>
              <Text style={styles.normalText}>R{DeliveryFee}</Text>
            </View> 

            <View style={styles.container}>
              <Text style={styles.subheading}>Total</Text>
              {selectedValue == 'A' && (
              <Text style={styles.subheading}>{Subtotal +80}</Text>
               ) }
               {selectedValue == 'B' && (
              <Text style={styles.subheading}>{Subtotal +115}</Text>
               ) }
            </View>
            
            <TouchableOpacity style={styles.clearButton}>
              <Link href="/PaymentMethod" style={styles.clearButtonTextStyle}>Payment Details                                         <AntDesign name="right" size={24} color="black" /></Link>
           </TouchableOpacity>
          </View>
          <View>
            <Text></Text>
          </View>
          <View style={styles.container2} >
            <TouchableOpacity style={styles.button}
              onPress={() => router.push({ pathname: '/OrderPlaced', params: { data: inputValue } })}>
                <Text style={styles.buttonStyleTextConfirm}>Confirm Payment</Text>
            </TouchableOpacity>
          </View>

          <View className="flex-2">
            <Text></Text>
          </View>
        </View>
      </ScrollView>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingLeft: 10,
    paddingRight: 10,
  },
  container2:{
    alignItems: 'center',
  },
  searchContainer: {
    width: '100%',
    top: 50,
    zIndex: 1,
    paddingHorizontal: 10,
  },
  searchInput: {
    height: 50,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  mapPicture: {
    height: 150,
    width: 350,
    bottom: 0,
    left: 0,
    borderColor: "black",
    borderRadius: 15,
    padding: 5
  },
  textInput: {
    padding: 10,
    height: 80,
    width: 365,
    borderColor: "darkgreen",
    borderWidth: 2
  },
  textInput2: {
    padding: 10,
    height: 60,
    width: 365,
    borderColor: "darkgreen",
    borderWidth: 2,
    borderRadius: 30
  },
  textInputPromo: {
    padding: 10,
    height: 40,
    width: 365,
    borderColor: "darkgreen",
    borderWidth: 2
  },
  subheading: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
    paddingLeft: 10
  },
  subsubheading: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 16,
    paddingLeft: 10,
    paddingRight: 10,
  },
  button: {
    borderRadius: 10,
    justifyContent: 'center',
    backgroundColor: 'forestgreen',
    width: 300,
    height: 50,
  },
  buttonDelivery: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    width: 175,
    height: 70,
    color: "forestgreen",
    borderColor: "lightgrey",
    borderWidth: 2
  },
  buttonStyleText: {
    color: "forestgreen",
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    padding: 10
  },
  buttonStyleTextConfirm: {
    color: "white",
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    alignItems: 'center',
    verticalAlign: 'middle'
  },
  normalText: {
    paddingLeft: 10,
    paddingRight: 10,
    fontSize: 14
  },
  normalTextDiscount: {
    paddingLeft: 10,
    paddingRight: 10,
    fontSize: 12,
    color: 'grey',},
  clearButton: {
    borderBottomColor: "forestgreen",
    borderTopColor: "forestgreen",
    borderBottomWidth: 1,
    borderTopWidth:1,
    height: 50,
    borderRadius: 10
  },
  clearButtonTextStyle: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
    padding: 10
  },
  buttonPressed: {
    borderColor: "forestgreen",
    borderWidth: 2

  },
   textPressed: {
    color: 'forestgreen',
  },
   map: {
    width: '90%',
    height: '20%',
    alignItems: 'center'
  },
});
function getAddressFromCoords(lat: any, lng: any) {
  throw new Error('Function not implemented.');
}

