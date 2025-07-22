import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [searchText, setSearchText] = useState('');
  const router = useRouter();

  const handleSearch = () => {
  alert(`You searched for: ${searchText}`);
};


  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Ec🍀Link SA</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          placeholderTextColor="#666"
          value={searchText}
          onChangeText={setSearchText}
        />

        {/* Categories */}
        <View style={styles.categoryBlock}>
          <Text style={styles.categoryText}>CATEGORIES</Text>

          <View style={styles.categoryItem}>
            <Text style={styles.categoryTitle}>Health Care</Text>
            <View style={styles.Productscontainer}>
              <Image source={require('@/assets/images/AloeVera_Serum.jpg')} style={styles.categoryImage} />
              <Image source={require('@/assets/images/Moringa.jpg')} style={styles.categoryImage} />
              <Image source={require('@/assets/images/Mixed_Herbs.jpg')} style={styles.categoryImage} />
            </View>
          </View>


          <View style={styles.categoryItem}>
            <Text style={styles.categoryTitle}>PERSONAL CARE</Text>
            <View style={styles.Productscontainer}>
              <Image source={require('@/assets/images/CharcoalToothpaste.jpg')} style={styles.categoryImage} />
              <Image source={require('@/assets/images/Deorderant.jpg')} style={styles.categoryImage} />
              <Image source={require('@/assets/images/Breastpads.jpg')} style={styles.categoryImage} />
            </View>
          </View>
          <View style={styles.categoryItem}>
            <Text style={styles.categoryTitle}>BABY CARE</Text>
            <View style={styles.Productscontainer}>
              <Image source={require('@/assets/images/babyBottle.jpg')} style={styles.categoryImage} />
              <Image source={require('@/assets/images/nappies.jpg')} style={styles.categoryImage} />
              <Image source={require('@/assets/images/TeethingGel.jpg')} style={styles.categoryImage} />
              
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom navigation buttons */}
      <View style={styles.bottomButtons}>
        <TouchableOpacity style={styles.iconButton}>
          <Text style={styles.icon}><FontAwesome name="home" size={24} color="forestgreen" />
</Text>
          <Text style={styles.label}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton}>
          <Link href="/Categories"><Text style={styles.icon}><MaterialIcons name="category" size={24} color="forestgreen" />
</Text></Link>
          <Text style={styles.label}>Categories</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton} >
          <Link href="/Cart"><Text style={styles.icon}><Entypo name="shopping-cart" size={24} color="forestgreen" />
</Text></Link>
          <Text style={styles.label}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton}>
          <Link href="/account"><Text style={styles.icon}><MaterialCommunityIcons name="account" size={24} color="forestgreen" />
</Text></Link>
          <Text style={styles.label}>Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    paddingBottom: 80,
    flex: 1,
    flexDirection:'row',
    alignItems: 'center', 
    },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 30,
    textAlign: 'center',
  },
  searchInput: {
    width: '70%',
    height: 35,
    borderColor: '#2e7d32',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: '#000',
  },
  categoryBlock: {
    marginTop: 20,
    alignItems: 'center',
  },
  categoryItem: {
    marginBottom: 20,
    alignItems: 'center',
  },
  categoryTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: 'black',
    marginBottom: 5,
  },
  categoryText:{
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5
  },
  bottomButtons: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  Productscontainer:{
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10
  },
  iconButton: {
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
  },
  label: {
    fontSize: 12,
    color: '#333',
    marginTop: 2,
  },
  categoryImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 5,
  }, 
});

