import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CatergoryPC() {
  return (
    <ScrollView>
      <View>
          <Text></Text>
        </View>
      <View style={styles.container}>
        <Image 
          source={require('../assets/images/Bathset.jpg')} 
          style={styles.image}
        />
        <Link href="/Toothbrushes">
        <Image 
          source={require('../assets/images/Toothbrushes.jpg')} 
          style={styles.image}
        />
        </Link>
      </View>
      <View >
        <Text style={styles.textformat}> Bath Set                                    Bamboo Toothbrushes</Text>
        <Text style={styles.textformat}> R299.99                                    R40.00</Text>
      </View>

      <View>
          <Text></Text>
        </View>
      <View style={styles.container}>
      
        <Image 
          source={require('../assets/images/Biodegradable_pads.jpg')} 
          style={styles.image}
        />
      
        <Image 
          source={require('../assets/images/Hairbrushes.jpg')} 
          style={styles.image}
        />
      </View>
      <View >
        <Text style={styles.textformat}> Biodegradable Pads              Bamboo Hairbrushes</Text>
        <Text style={styles.textformat}> R129.99                                   R349.99</Text>
      </View>
      <View>
          <Text></Text>
        </View>
        
      <View style={styles.container}>
        <Link href="/Deorderant">
        <Image 
          source={require('../assets/images/Deorderant.jpg')} 
          style={styles.image}
        />
        </Link>
        <Image 
          source={require('../assets/images/Breastpads.jpg')} 
          style={styles.image}
        />
      </View>
      <View >
        <Text style={styles.textformat}>  Deodorant Stick                      Eco-Friendly Breast Pads</Text>
        <Text style={styles.textformat}>  R49.99                                     R249.99</Text>
      </View>
      <View>
        <Text></Text>
        
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  container2: {
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  image: {
    padding: 10,
    width: 160, 
    height: 180, 
    marginHorizontal: 10, 
  },
  textformat: {
    paddingLeft: 21 
  },
});

