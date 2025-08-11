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
        <Link href="/BabyBottle">
        <Image 
          source={require('@/assets/images/babyBottle.jpg')} 
          style={styles.image}
        />
        </Link>
        <Image 
          source={require('@/assets/images/diaperBag.jpg')} 
          style={styles.image}
        />
        
      </View>
      <View>
        <Text style={styles.textformat}> Biodegradable                      Biodegadable Diaper Bag</Text>
        <Text style={styles.textformat}> Baby bottle                                 </Text>
        <Text style={styles.textformat}> R199.99                                 R299.99 </Text>
      </View>

      <View>
          <Text></Text>
        </View>
      <View style={styles.container}>
        <Link href="/nappies">
        <Image 
          source={require('@/assets/images/nappies.jpg')} 
          style={styles.image}
        />
        </Link>
        <Image 
          source={require('@/assets/images/toys1.jpg')} 
          style={styles.image}
        />
      </View>
      <View >
        <Text style={styles.textformat}> Sustainable Bamboo             Bamboo Puzzle Toys</Text>
        <Text style={styles.textformat}> Plant-Based Diapers 22's                                 </Text>
        <Text style={styles.textformat}> R399.99                                   R95.99</Text>
      </View>
      <View>
          <Text></Text>
        </View>
        
      <View style={styles.container}>
        <Image 
          source={require('@/assets/images/toys2.jpg')} 
          style={styles.image}
        />
        
        <Image 
          source={require('@/assets/images/TeethingGel.jpg')} 
          style={styles.image}
        />
      </View>
      <View >
        <Text style={styles.textformat}> Bamboo Baby toys               Soothing Teething Gel</Text>
        <Text style={styles.textformat}> R279.99                                  R99.99</Text>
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

