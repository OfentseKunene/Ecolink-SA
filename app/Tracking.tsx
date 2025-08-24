import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const steps = [
    {key: "1" , label: "Registration Completed", description: "We have received your registration."},
    {key: "2",label: "Documents Under Review", description: "Your documents are being reviewed."},
    {key: "3",label:"Application Processing",description:"Your aplication is being processed."},
    {key: "4",label:"Application Completed",description: "Your application has been finalised."},
];

export default function TrackingApplication(){
    const router = useRouter();
    const[currentStep,setCurrentStep] = useState<number | null>(null);

    useEffect(()=>{
        setCurrentStep(1);
    });

    const renderStep =({item,index}:{item:any;index:number}) =>{
        const isActive = index ===currentStep;
        return(
            <View style={styles.stepRow}>
                <View style={styles.timeline}>
                    <View style={[styles.description, isActive && styles.activeDot]}/>
                    {index !== steps.length -1 && <View style={styles.line}/>}
                    <FontAwesome name={item.icon} size={20} style={styles.icon}/>
                    
                </View>
         
            <View style ={(styles.step, isActive &&  styles.activeStep)}>
                <Text style ={styles.stepLabel}>{item.label}</Text>
                

                {isActive && (
                    <Text style={styles.description}>{item.description}</Text>
                )}
            </View>
            </View>
            
        );
    };

    return (
        <View style={styles.container}>
            <Text style ={styles.title}>Application Status</Text>

            <FlatList
                data ={steps}
                renderItem={renderStep}
                keyExtractor={(item,i)=> i.toString()}
                contentContainerStyle={{paddingBottom:100}}
            />

            <View style={styles.footer}>
            <TouchableOpacity
                style={styles.button}
                onPress={() =>router.push("/BusinessSign")}
                >
                    <Text style={styles.buttonText}>Back</Text>
            </TouchableOpacity>
            
            </View>
        </View>

    );

}

const styles = StyleSheet.create({
    container:{ 
        flex: 1,
        padding:20,
        fontWeight: "bold",
        backgroundColor: "white",
    },
    footer:{
        position:"absolute",
        bottom:20,
        left:0,
        right:0,
        alignItems:"center",
    },
    title:{
        fontSize:20,
        fontWeight:"bold",
        padding:20,
        textAlign:"center",
    },
    step:{
        padding:15,
        borderBottomWidth:1,
        borderBottomColor:"forestgreen",
    },
    activeStep:{
        backgroundColor:"white",
    },
    stepLabel:{
        fontSize:16,
        fontWeight:"bold",
    },
    
    description:{
        marginTop: 5,
        fontSize: 14,
        color:"black"
    },
    button:{
        backgroundColor:"forestgreen",
        paddingVertical:12,
        paddingHorizontal: 20,
        borderRadius: 5,
        alignItems: 'center',
        width:"90%",
    },
    buttonText:{
        color: 'white',
        fontWeight:"bold",
    },
    stepRow:{
        flexDirection:"row",
        marginBottom:30,
        alignItems:"center",
        minHeight:60,
    },
    timeline:{
        width:40,
        alignItems:"center",
        justifyContent:"flex-start",
        flex:0,
    },
    activeDot:{
        backgroundColor:"forestgreen",
    },
    line:{
        width:2,
        flex:1,
        backgroundColor:"forestgreen",
        marginBottom:5,
    },
    icon:{
        position:"absolute",
        top:-10,
        color:"black",
    },
    dot:{
         width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: "#ccc", 
        marginRight: 12,
    },

});