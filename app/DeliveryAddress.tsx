import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";


export default function PaymentMethod() {
const [isModalVisible, setIsModalVisible] = useState(false);

const [Address, setAddress] = useState('')
const router = useRouter();

const handleConfirm = () => {
  router.push({
  pathname: './Checkout',
  params: {
    AddressDetails: fullAddress,
    total: total,
    cartItems: cartItems
  },
});
};

  const {total, cartItems } = useLocalSearchParams();

  const handleButtonClick = () => {
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  const [StreetNumber, setStreetNumber] = useState('')
    const [Street, setStreet] = useState('')
    const [Suburb, setSuburb] = useState('')
    const [city, setCity] = useState('')
    const [Province, setProvince] = useState('')
    const [Country, setCountry] = useState('')
    const [PostalCode, setPostalCode] = useState('')

  const fullAddress = `${Street}, ${Suburb}, ${city}, ${Province}, South Africa`;


  

  return (
    <View style={styles.container2}>
<Text></Text>
      <View className='Flex-1 justify-center items-center'>
        <TextInput
        placeholder='Street Address'
        editable
        value={Street}
        onChangeText={setStreet}
        multiline
        numberOfLines={2}
        maxLength={40}
        style={styles.textInput}/>
      </View>
      <Text></Text>
      
      <View className='Flex-1 justify-center items-center'>
        <TextInput
        placeholder='Suburb'
        editable
        value={Suburb}
        onChangeText={setSuburb}
        multiline
        numberOfLines={1}
        maxLength={40}
        style={styles.textInput}/>
      </View>
       <Text></Text>

      <View className='Flex-2 justify-center items-center'>
        <TextInput
        placeholder='City'
        editable
        value={city}
        onChangeText={setCity}
        multiline
        numberOfLines={1}
        maxLength={40}
        style={styles.textInput}/>
      </View>
      <Text></Text>
      <View className='Flex-2 justify-center items-center'>
        <TextInput
        placeholder='Province'
        editable
        value={Province}
        onChangeText={setProvince}
        multiline
        numberOfLines={1}
        maxLength={25}
        style={styles.textInput}/>
      </View>
      <Text></Text>
      <View className='Flex-2 justify-center items-center'>
        <TextInput
        placeholder='South Africa'
        multiline
        value={Country}
        onChangeText={setCountry}
        numberOfLines={1}
        maxLength={12}
        style={styles.textInput}/>
      </View>
        <Text></Text>
      <View className='Flex-2 justify-center items-center'>
        <TextInput
        placeholder='Postal Code'
        editable
        value={PostalCode}
        onChangeText={setPostalCode}
        multiline
        numberOfLines={1}
        maxLength={4}
        style={styles.textInput}/>
      </View>
      <View>
        <Text></Text>
      </View>      
      <TouchableOpacity  onPress={() => {
    handleButtonClick();  
    handleConfirm();      
  }} style={styles.button}>
        <Text style={styles.buttonStyleTextConfirm}>Add Address</Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text>Address Added</Text>
            
            
            {/* <TouchableOpacity onPress={handleCloseModal} style={styles.button}>
              <Entypo name="thumbs-up" size={24} color="white" />
             </TouchableOpacity> */}
            
          </View>
        </View>
      </Modal>


    </View>
  )
}
const styles = StyleSheet.create({
  textStyle: {
   color: 'forestgreen',
   fontWeight: "bold",
   fontSize: 16
  },
  container2:{
    alignItems: 'center',
  },
  textInput: {
    padding: 10,
    height: 40,
    width: 365,
    borderColor: "darkgreen",
    borderWidth: 2,
    alignItems: "center"
  },
  textInputCVV: {
    padding: 10,
    height: 40,
    width: 150,
    borderColor: "darkgreen",
    borderWidth: 2,
  },
  subheading: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
    paddingLeft: 10
  },
  buttonStyleText: {
    color: "forestgreen",
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center'
  },
  buttonStyleTextConfirm: {
    color: "white",
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    borderRadius: 10
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: "forestgreen",
    borderRadius: 10,
    width: 300,
    height: 50,
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center'
  }

});
