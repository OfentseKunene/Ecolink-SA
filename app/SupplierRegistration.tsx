import { Picker } from '@react-native-picker/picker';
import { useRouter } from "expo-router";
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SupplierRegistration(){
    const [businessName, setBusinessName] = useState('');
    const[registrationNumber, setRegistrationNumber] = useState('');
    const[selectedBusinessType, setSelectedBusinessType] = useState<string>('sole proprietorship');
    const[emailAddress, setEmailAddress] = useState('');
    const[contactNumber, setBusinessContactNumber] = useState('');  
    const[companyWebsite, setCompanyWebsite] = useState('');
    const[buildingType, setBuildingType] = useState('');
    const[streetAddress, setStreetAddress] = useState('');
    const[city, setCity] = useState('');
    const[province, setProvince] = useState('');
    const[postalCode, setPostalCode] = useState('');
    const[poBox, setPoBox] = useState('');
    const[town, setTown] = useState('');
    const[code, setCode] = useState('');
    const[country, setCountry] = useState('');
    const[selectedProduct, setSelectedProduct] = useState<string>('Breast Pads');
    const[selectedYearsOperating, setSelectedYearsOperating] = useState<string>('0-10');
    const[selectedBusinessIndustry, setSelectedBusinessIndustry] = useState<string>('Eco & Natural Products');
    const[selectedEmployeesNum, setSelectedEmployeesNum] = useState<string>('0-99');
    const router = useRouter();



    return(
        <KeyboardAvoidingView
            style = {{flex: 1}}
            behavior = {Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle = {styles.scrollContainer}>
                <View style = {styles.container}>
                    <Text style = {styles.subtitle1}> Basic Business Information</Text>
                    <TextInput style = {styles.input} 
                        placeholder = 'Enter The Business Name' 
                        value = {businessName}
                        onChangeText ={setBusinessName}/>
                    <TextInput style = {styles.input}
                        placeholder = 'Enter Business Registration Number:'
                        value = {registrationNumber}
                        onChangeText = {setRegistrationNumber}/>
                    <Text style = {styles.text}> Select the type of your business:</Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker 
                            selectedValue = {selectedBusinessType} style = {styles.picker} 
                            onValueChange = {(itemValue) => setSelectedBusinessType(itemValue)}>
                            <Picker.Item label = "Sole Proprietorship" value = "sole proprietorship"/>
                            <Picker.Item label = "Private Company Limited/ (Pty) Ltd" value = "(Pty) Ltd"/>
                            <Picker.Item label = "Co-operative" value = "Co-operative"/>
                            <Picker.Item label = "Community Trust" value = "Community Trust"/>
                            <Picker.Item label = "Wholesaler/Distributor" value = "Wholesaler"/>
                        </Picker>
                    </View>
                    <Text style = {styles.text}> Select the business industry: </Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker
                            selectedValue = {selectedBusinessIndustry} style = {styles.picker}
                            onValueChange = {(itemValue) => setSelectedBusinessIndustry(itemValue)}>
                            <Picker.Item label = "Eco & Natural Products" value = "Eco & Natural Products"/>
                            <Picker.Item label = "Baby & Parenting" value = "Baby & Parenting"/>
                            <Picker.Item label = "Personal Care & Wellness" value = "Personal Care & Wellness"/>
                            <Picker.Item label = "Packaging & Manufacturing" value = "Packaging & Manufacturing"/>
                            <Picker.Item label = "General Supply" value = "General Supply"/>
                            <Picker.Item label = "Ethica & Green Lifestyle" value = "Ethical & Green Lifestyle"/>
                        </Picker>
                    </View>
                    <Text style = {styles.subtitle}> Contact Information</Text>
                    <TextInput style = {styles.input}
                        placeholder = 'Enter Email Address'
                        value = {emailAddress}
                        onChangeText = {setEmailAddress}/>
                    <TextInput style = {styles.input}
                        value = {contactNumber}
                        placeholder = 'Enter Contact Number'
                        onChangeText = {setBusinessContactNumber}/>
                    <TextInput style = {styles.input}
                        value = {companyWebsite}
                        placeholder = 'Copy The Company Website URL Code Here'
                        onChangeText = {setCompanyWebsite}/>
                    <Text style = {styles.text}> Enter the PHYSICAL ADDRESS</Text>
                    <TextInput style = {styles.input}
                        value = {buildingType}
                        placeholder = 'Building Type'
                        onChangeText = {setBuildingType}/>
                    <TextInput style = {styles.input}
                        value = {streetAddress}
                        placeholder = 'Street Address'
                        onChangeText = {setStreetAddress}/>
                    <TextInput style = {styles.input}
                        value = {city}
                        placeholder = 'City'
                        onChangeText = {setCity}/>
                    <TextInput style = {styles.input}
                        value = {province}
                        placeholder = 'Province'
                        onChangeText = {setProvince}/>
                    <TextInput style = {styles.input}
                        value = {postalCode}
                        placeholder = 'Postal Code'
                        onChangeText = {setPostalCode}/>
                    <Text style = {styles.text}>Enter POSTAL ADDRESS if different from physical address</Text>
                    <TextInput style = {styles.input}
                        value = {poBox}
                        placeholder = 'Enter Postal Address'
                        onChangeText = {setPoBox}/>
                    <TextInput style = {styles.input}
                        value = {town}
                        placeholder = 'Town/City'
                        onChangeText = {setTown}/>
                    <TextInput style = {styles.input}
                        value = {code}
                        placeholder = 'Postal Code'
                        onChangeText = {setCode}/>
                    <TextInput style = {styles.input}
                        value = {country}
                        placeholder = 'Country'
                        onChangeText = {setCountry}/>
                    <Text style = {styles.subtitle}> Business Oparational Information</Text>
                    <Text style = {styles.text}> Select your product category:</Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker
                            selectedValue = {selectedProduct} style = {styles.picker}
                            onValueChange = {(itemValue) => setSelectedProduct(itemValue)}>
                            <Picker.Item label = "Baby Care" value = "Baby Care"/>
                            <Picker.Item label = "Health Care" value = "Health Care"/>
                            <Picker.Item label = "Personal Care" value = "Personal Care"/>
                        </Picker>
                    </View>
                    <Text style = {styles.text}>Select the number of years in operation:</Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker
                            selectedValue = {selectedYearsOperating} style = {styles.picker}
                            onValueChange = {(itemValue) => setSelectedYearsOperating(itemValue)}>
                            <Picker.Item label = "0-4 years" value = "0-5 years"/>
                            <Picker.Item label = "5-9 years" value = "5-9 years"/>
                            <Picker.Item label = "10-24 years" value = "10-24 years"/>
                            <Picker.Item label = "25+ years" value = "25+ years"/>
                        </Picker>
                    </View>
                    <Text style = {styles.text}>Select the number of employees:</Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker
                            selectedValue = {selectedEmployeesNum} style = {styles.picker}
                            onValueChange = {(itemValue) => setSelectedEmployeesNum(itemValue)}>
                            <Picker.Item label = "0-99" value = "0-99"/>
                            <Picker.Item label = "100-199" value = "100-199"/>
                            <Picker.Item label = "200-299" value = "200-299"/>
                            <Picker.Item label= "300-399" value = "300-399"/>
                            <Picker.Item label = "400-499" value = "400-499"/>
                            <Picker.Item label = "500+" value = "500+"/>
                        </Picker>
                    </View>
                    <TouchableOpacity style = {styles.nextButton} onPress = {() => router.push("/SupplierRegistrationConfirmation")}>
                        <Text style = {styles.nextButtonText}> NEXT</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}


const styles = StyleSheet.create({
    scrollContainer: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,
    },
    container:{
        padding: 10,
        marginTop: 50,
    },
    subtitle1:{
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom:15,
        marginTop: 5,
        color: 'forestgreen',
    },
    subtitle:{
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom:15,
        marginTop: 5,
        color: 'forestgreen',
    },
    label:{
        fontSize: 16,
        marginBottom: 10,
    },
    pickerWrapper:{
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 8,
        paddingHorizontal: 10,
        marginBottom: 20,
        overflow: 'hidden',
    },
    picker:{
        height: 50,
        width: '100%',

    },
    result:{
        marginTop: 20,
        fontSize: 16,
    },
    input:{
      height: 50,
      borderColor: 'forestgreen',
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 15,
      marginBottom: 20,
      backgroundColor: 'white',
    },
    text:{
        color: 'black',
        fontSize: 13,
        fontWeight: 'bold',
        marginBottom: 8,

    },
    nextButton:{
        backgroundColor: 'forestgreen',
        justifyContent: 'flex-end',
        width: '100%',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        marginTop: 20,
    },
    nextButtonText:{
        color: 'black',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
