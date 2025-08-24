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
        <Link href='/Moringa'>
        <Image 
          source={require('@/assets/images/Moringa.jpg')} 
          style={styles.image}
        />
        </Link>
        <Image 
          source={require('@/assets/images/OregenoOil.jpg')} 
          style={styles.image}
        />
        
      </View>
      <View >
        <Text style={styles.textformat}>  Moringa Powder                    Oregano Oil</Text>
        <Text style={styles.textformat}>  R29.99                                    R199.99</Text>
      </View>

      <View>
          <Text></Text>
        </View>
      <View style={styles.container}>
        <Link href='/VitaminC'>
        <Image 
          source={require('../assets/images/VitaminC.jpg')} 
          style={styles.image}
        />
        </Link>
        <Image 
          source={require('@/assets/images/Mixed_Herbs.jpg')} 
          style={styles.image}
        />
      </View>
      <View >
        <Text style={styles.textformat}>  Vitamin C Supplements        Mixed Herb Plants</Text>
        <Text style={styles.textformat}>  R169.99                                  R79.99</Text>
      </View>
      <View>
          <Text></Text>
        </View>
        
      <View style={styles.container}>
        <Image 
          source={require('@/assets/images/Essential_Oil.jpg')} 
          style={styles.image}
        />
        
        <Image 
          source={require('@/assets/images/Rosemary.jpg')} 
          style={styles.image}
        />
      </View>
      <View >
        <Text style={styles.textformat}>Essential Oils                             Rosemary</Text>
        <Text style={styles.textformat}>R299.99                                      R11.99</Text>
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

