import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  label: React.ReactNode;
  selected: boolean;
  onPress: () => void;
};

const RadioButton: React.FC<Props> = ({ label, selected, onPress }) => {
return(

  <TouchableOpacity onPress={onPress}>
    <View style={[styles.buttonDelivery, selected && styles.buttonPressed]}>
      <Text style={[styles.buttonStyleText, selected && styles.textPressed]}> {label} </Text>
    </View>
 </TouchableOpacity>
);
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 10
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
  buttonPressed: {
    borderColor: "forestgreen",
    borderWidth: 2

  },
   textPressed: {
    color: 'forestgreen',
  },
   buttonStyleText: {
    color: "forestgreen",
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    padding: 10
  },})

   export default RadioButton;
