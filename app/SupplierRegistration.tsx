import { Picker } from '@react-native-picker/picker';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function SupplierRegistrationScreen(){
    const [businessName, setBusinessName] = useState('');
    const[registrationNumber, setRegistrationNumber] = useState('');
    const[selectedBusinessType, setSelectedBusinessType] = useState<string>('sole proprietorship');
    const[emailAddress, setEmailAddress] = useState('');
    const[contactNumber, setBusinessContactNumber] = useState('');  
    const[companyWebsite, setCompanyWebsite] = useState('');
    const[physicalAddress, setPhysicalAddress] = useState('');
    const[postalAddress, setPostalAddress] = useState('');
    const[selectedProduct, setSelectedProduct] = useState<string>('Breast Pads');
    const[selectedYearsOperating, setSelectedYearsOperating] = useState<string>('0-10');
    const[selectedEmployeesNum, setSelectedEmployeesNum] = useState<string>('0-99');



    return(
        <KeyboardAvoidingView
            style = {{flex: 1}}
            behavior = {Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle = {styles.scrollContainer}>
                <View style = {styles.container}>
                    <Text style = {styles.subtitle}> Basic Business Information</Text>
                    <TextInput style = {styles.input} 
                        placeholder = 'Enter The Business Name' 
                        value = {businessName}
                        onChangeText ={setBusinessName}/>
                    <TextInput style = {styles.input}
                        placeholder = 'Enter Business Registration Number:'
                        value = {registrationNumber}
                        onChangeText = {setRegistrationNumber}/>
                    <Text style = {styles.label}> Select the type of your business:</Text>
                    <Picker 
                        selectedValue = {selectedBusinessType} style = {styles.picker} 
                        onValueChange = {(itemValue) => setSelectedBusinessType(itemValue)}>
                        <Picker.Item label = "Sole Proprietorship" value = "sole proprietorship"/>
                        <Picker.Item label = "Private Company Limited/ (Pty) Ltd" value = "(Pty) Ltd"/>
                        <Picker.Item label = "Co-operative" value = "Co-operative"/>
                        <Picker.Item label = "Community Trust" value = "Community Trust"/>
                        <Picker.Item label = "Wholesaler/Distributor" value = "Wholesaler"/>
                    </Picker>
                    <Text style = {styles.text}> Select the business industry: </Text>
                    <Picker.Item label = "Eco & Natural Products" value = "Eco & Natural Products"/>
                    <Picker.Item label = "Baby & Parenting" value = "Baby & Parenting"/>
                    <Picker.Item label = "Personal Care & Wellness" value = "Personal Care & Wellness"/>
                    <Picker.Item label = "Packaging & Manufacturing" value = "Packaging & Manufacturing"/>
                    <Picker.Item label = "General Supply" value = "General Supply"/>
                    <Picker.Item label = "Ethica & Green Lifestyle" value = "Ethical & Green Lifestyle"/>
                    <Text style = {styles.result}> {selectedBusinessType}</Text>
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
                        placeholder = 'Copy the URL code here'
                        onChangeText = {setCompanyWebsite}/>
                    <TextInput style = {styles.input}
                        value = {physicalAddress}
                        placeholder = 'Enter Physical Address'
                        onChangeText = {setPhysicalAddress}/>
                    <Text style = {styles.text}>Enter postal address if different from physical address</Text>
                    <TextInput style = {styles.input}
                        value = {postalAddress}
                        placeholder = 'Enter Postal Address'
                        onChangeText = {setPostalAddress}/>
                    <Text style = {styles.text}> Select your product category:</Text>
                    <Picker
                        selectedValue = {selectedProduct} style = {styles.picker}
                        onValueChange = {(itemValue) => setSelectedProduct(itemValue)}>
                        <Picker.Item label = "Baby Care" value = "Baby Care"/>
                        <Picker.Item label = "Health Care" value = "Health Care"/>
                        <Picker.Item label = "Personal Care" value = "Personal Care"/>
                    </Picker>
                    <Text style = {styles.text}>Select the number of years in operation:</Text>
                    <Picker
                        selectedValue = {selectedYearsOperating} style = {styles.picker}
                        onValueChange = {(itemValue) => setSelectedYearsOperating(itemValue)}>
                        <Picker.Item label = "0-4 years" value = "0-5 years"/>
                        <Picker.Item label = "5-9 years" value = "5-9 years"/>
                        <Picker.Item label = "10-24 years" value = "10-24 years"/>
                        <Picker.Item label = "25+ years" value = "25+ years"/>
                    </Picker>
                    <Text style = {styles.text}>Select the number of employees:</Text>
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
                    <TouchableOpacity onPress = {handleSupplierRegistrationScreen} style = {styles.button}>
                        <Link href = "" style = {styles.buttonText}> NEXT</Link>
                    </TouchableOpacity>
                    
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}



const styles = StyleSheet.create({
    scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    },
    container:{
        padding: 20,
        marginTop: 50,
    },
    subtitle:{

    },
    label:{
        fontSize: 16,
        marginBottom: 10,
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
        backgroundColor: 'white',
        padding: 12,
        paddingRight: 60,
        marginBottom: 40,
        borderRadius: 8,
        fontSize: 16,
        color: 'black',
        borderColor: 'forestgreen',
        borderWidth: 1,
        alignItems: 'center',
    },
    text:{
        color: 'black',
        fontSize: 13,
        fontWeight: 'bold',

    }
});