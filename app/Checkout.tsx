import AntDesign from '@expo/vector-icons/AntDesign';
import * as Location from 'expo-location';
import { Link, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

interface LocationData {
    coords: any;
    latitude: number;
    longitude: number;
  }

export default function Checkout() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const [isPressed, setIsPressed] = useState(false);
  const handlePress = () => {
    setIsPressed(!isPressed);
  };

  useEffect(() => {
    fetchLocation();
  }, []);

  const fetchLocation = async () => {
    setLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permission to access location was denied');
        return;
      }

      let locationData = await Location.getCurrentPositionAsync({});
      setLocation(locationData);
    } catch (error) {
      console.log('Error fetching location');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" color="forestgreen" />;
  }
  
  return ( 
    
    <ScrollView stickyHeaderHiddenOnScroll>
        <View className="flex-1 items-left">
          
          <Text></Text>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {errorMsg ? (
        <Text>{errorMsg}</Text>
      ) : location ? (
        <View>
          <Text>Latitude: {location.coords.latitude}</Text>
          <Text>Longitude: {location.coords.longitude}</Text>
        </View>
      ) : (
        <Text>Fetching location...</Text>
      )}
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
              numberOfLines={4}
              maxLength={40}
              style={styles.textInput} />
          </View>
          <View className="flex-2">
            <Text></Text>
          </View>

          <View style={styles.container}>
            <TouchableOpacity
              style={[
                styles.buttonDelivery,
                isPressed ? styles.buttonPressed : styles.buttonDelivery,
              ]}
              onPress={handlePress}>
                <Text style={[styles.buttonStyleText, isPressed && styles.textPressed]}>
                  {isPressed ? 'Standard Delivery: 3-5 Working Days' : 'Standard Delivery: 3-5 Working Days'}
                </Text>
            </TouchableOpacity>
          
            <TouchableOpacity style={styles.buttonDelivery}>
                <Text style={styles.buttonStyleText}>
                  Priority: Same Day Delivery +R35
                </Text>
            </TouchableOpacity>
          </View>

          <View className="flex-2">
            <Text></Text>
          </View>

          <View className="flex-2 font-bold">
            <Text style={styles.subheading}>Order Summary</Text>
            <Text style={styles.normalText}>1x Moringa Powder 50g                                               R29.99</Text>
            <Text style={styles.normalText}>1x Deordorant Stick                                                      R49.99</Text>
            <Text style={styles.normalText}>1x Biodegradable Baby Bottle                                   R199.99</Text>
            <Text></Text>

            <View style={styles.container2}>
                    <TextInput
                    placeholder='Promotion Code'
                    editable
                    multiline
                    numberOfLines={4}
                    maxLength={40}
                    style={styles.textInputPromo}/>
            </View>

            <Text></Text>
            <Text style={styles.subsubheading}>Subtotal                                                              R279.97</Text>
            <Text style={styles.normalText}>Delivery Fee                                                                    R80.00</Text>
            <Text style={styles.subheading}>Total                                                            R359.97</Text>
            <Text></Text>
            
            <TouchableOpacity style={styles.clearButton}>
              <Link href="/PaymentMethod" style={styles.clearButtonTextStyle}>Payment Details                                         <AntDesign name="right" size={24} color="black" /></Link>
           </TouchableOpacity>
          </View>
          <View>
            <Text></Text>
          </View>
          <View style={styles.container2} >
            <TouchableOpacity style={styles.button}>
              <Link href="/OrderPlaced" style={styles.buttonStyleTextConfirm}> Confirm Payment
            </Link>
            </TouchableOpacity>
          </View>

          <View className="flex-2">
            <Text></Text>
          </View>
        </View>
      </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 10
  },
  container2:{
    alignItems: 'center',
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
    alignItems: 'center',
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
    textAlign: 'center'
  },
  normalText: {
    paddingLeft: 10,
    paddingRight: 10,
    fontSize: 14
  },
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
  }
});





