import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


export default function SupplierRegistrationScreen(){
    const router = useRouter();

    const [businessName, setBusinessName] = useState('');
    const [registrationNumber, setRegistrationNumber] = useState('');
    const [selectedBusinessType, setSelectedBusinessType] = useState('sole proprietorship');
    const [selectedIndustry, setSelectedIndustry] = useState('Eco & Natural Products');
    const [emailAddress, setEmailAddress] = useState('');
    const [contactNumber, setBusinessContactNumber] = useState('');  
    const [companyWebsite, setCompanyWebsite] = useState('');
    const [buildingType, setBuildingType] = useState('');
    const[street, setStreet] = useState('');
    const[city, setCity] = useState('');
    const[province, setProvince] = useState('');
    const[postalCode, setPostalCode] = useState('');
    const[poBox, setPoBox] = useState('');
    const[town, setTown] = useState('');
    const[code, setCode] = useState('');
    const[country, setCountry] = useState('');
    const [selectedProduct, setSelectedProduct] = useState('Baby Care');
    const [selectedYearsOperating, setSelectedYearsOperating] = useState('0-4 years');
    const [selectedEmployeesNum, setSelectedEmployeesNum] = useState('0-99');

    const handleNext = () => {
        router.push('/BusinessDocuments'); // Change to your next screen route
    };

    return (
        <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.container}>
                    
                    <Text style={styles.subtitle}>Basic Business Information</Text>
                    
                    <TextInput style={styles.input} placeholder="Enter The Business Name" value={businessName} onChangeText={setBusinessName}/>
                    
                    <TextInput style={styles.input} placeholder="Enter Business Registration Number" value={registrationNumber} onChangeText={setRegistrationNumber}/>
                    
                    <Text style={styles.text}>Select the type of your business:</Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker selectedValue={selectedBusinessType} style={styles.picker} onValueChange={(val) => setSelectedBusinessType(val)}>
                            <Picker.Item label="Sole Proprietorship" value="sole proprietorship"/>
                            <Picker.Item label="Private Company Limited/ (Pty) Ltd" value="(Pty) Ltd"/>
                            <Picker.Item label="Co-operative" value="Co-operative"/>
                            <Picker.Item label="Community Trust" value="Community Trust"/>
                            <Picker.Item label="Wholesaler/Distributor" value="Wholesaler"/>
                        </Picker>
                    </View>

                    <Text style={styles.text}>Select the business industry:</Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker selectedValue={selectedIndustry} style={styles.picker} onValueChange={(val) => setSelectedIndustry(val)}>
                            <Picker.Item label="Eco & Natural Products" value="Eco & Natural Products"/>
                            <Picker.Item label="Baby & Parenting" value="Baby & Parenting"/>
                            <Picker.Item label="Personal Care & Wellness" value="Personal Care & Wellness"/>
                            <Picker.Item label="Packaging & Manufacturing" value="Packaging & Manufacturing"/>
                            <Picker.Item label="General Supply" value="General Supply"/>
                            <Picker.Item label="Ethical & Green Lifestyle" value="Ethical & Green Lifestyle"/>
                        </Picker>
                    </View>

                    <Text style={styles.subtitle}>Contact Information</Text>
                    <TextInput style={styles.input} 
                        placeholder="Enter Email Address" 
                        value={emailAddress} 
                        onChangeText={setEmailAddress}/>
                    <TextInput style={styles.input} 
                        placeholder="Enter Contact Number" 
                        value={contactNumber} 
                        onChangeText={setBusinessContactNumber}/>
                    <TextInput style={styles.input} 
                        placeholder="Company Website URL" 
                        value={companyWebsite} 
                        onChangeText={setCompanyWebsite}/>
                    <Text style = {styles.text}>Enter the PHYSICAL ADDRESS below:</Text>
                    <TextInput style={styles.input} 
                        placeholder="Building Type" 
                        value={buildingType} 
                        onChangeText={setBuildingType}/>
                    <TextInput style = {styles.input}
                        placeholder = "Street Address"
                        value = {street}
                        onChangeText = {setStreet}/>
                    <TextInput style = {styles.input}
                        placeholder = "Town/City"
                        value = {city}
                        onChangeText = {setCity}/>
                    <TextInput style = {styles.input}
                        placeholder = "Province"
                        value = {province}
                        onChangeText = {setProvince}/>
                    <TextInput style = {styles.input}
                        placeholder = "Postal Code"
                        value = {postalCode}
                        onChangeText = {setPostalCode}/>
                    <TextInput style = {styles.input}
                        placeholder = "Country"
                        value = {country}
                        onChangeText = {setCountry}/>
                    <Text style={styles.text}>Enter POSTAL ADDRESS if different:</Text>
                    <TextInput style={styles.input} 
                        placeholder="P.O Box Number" 
                        value={poBox} 
                        onChangeText={setPoBox}/>
                    <TextInput style = {styles.input}
                        placeholder = "Town/City"
                        value = {town}
                        onChangeText = {setTown}/>
                    <TextInput style = {styles.input}
                        placeholder = "Postal Code"
                        value = {code}
                        onChangeText = {setCode}/>
                    <TextInput style = {styles.input}
                        placeholder = "Country"
                        value = {country}
                        onChangeText = {setCountry}/>

                    <Text style = {styles.subtitle}>BUSINESS OPERATIONAL INFORMATION</Text>
                    <Text style={styles.text}>Select your product category:</Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker selectedValue={selectedProduct} style={styles.picker} onValueChange={(val) => setSelectedProduct(val)}>
                            <Picker.Item label="Baby Care" value="Baby Care"/>
                            <Picker.Item label="Health Care" value="Health Care"/>
                            <Picker.Item label="Personal Care" value="Personal Care"/>
                        </Picker>
                    </View>

                    <Text style={styles.text}>Select the number of years in operation:</Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker selectedValue={selectedYearsOperating} style={styles.picker} onValueChange={(val) => setSelectedYearsOperating(val)}>
                            <Picker.Item label="0-4 years" value="0-4 years"/>
                            <Picker.Item label="5-9 years" value="5-9 years"/>
                            <Picker.Item label="10-24 years" value="10-24 years"/>
                            <Picker.Item label="25+ years" value="25+ years"/>
                        </Picker>
                    </View>

                    <Text style={styles.text}>Select the number of employees:</Text>
                    <View style = {styles.pickerWrapper}>
                        <Picker selectedValue={selectedEmployeesNum} style={styles.picker} onValueChange={(val) => setSelectedEmployeesNum(val)}>
                            <Picker.Item label="0-99" value="0-99"/>
                            <Picker.Item label="100-199" value="100-199"/>
                            <Picker.Item label="200-299" value="200-299"/>
                            <Picker.Item label="300-399" value="300-399"/>
                            <Picker.Item label="400-499" value="400-499"/>
                            <Picker.Item label="500+" value="500+"/>
                        </Picker>
                    </View>

                    <TouchableOpacity onPress={handleNext} style={styles.button}>
                        <Text style={styles.buttonText}>NEXT</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: 
    { flexGrow: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: 20, 
    },
    container:{ 
        padding: 20, 
        marginTop: 50, 
    },
    subtitle:{
        fontSize: 22, 
        fontWeight: '600', 
        marginBottom: 20, 
        color: 'forestgreen', 
    },
    label:{ 
        fontSize: 16, 
        marginBottom: 10,
    },
    picker:{ 
        height: 50, 
        width: '100%', 
    },
    pickerWrapper:{
        flex: 2,
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 5,
        overflow: 'hidden',
    },
    input:{ 
        height: 50, 
        backgroundColor: 'white', 
        padding: 12, marginBottom: 20, 
        borderRadius: 8, 
        fontSize: 16, 
        color: 'black', 
        borderColor: 'forestgreen', 
        borderWidth: 1, 
    },
    text:{ 
        color: 'black', 
        fontSize: 13, 
        fontWeight: 'bold', 
        marginTop: 10,
    },
    buttonText:{ 
        color: 'white', 
        fontSize: 16, 
        fontWeight: 'bold',
    },
    button:{ 
        backgroundColor: 'forestgreen', 
        paddingVertical: 15, 
        borderRadius: 8, 
        alignItems: 'center'
        , marginTop: 20,
    },
});
