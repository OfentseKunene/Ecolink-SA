import React from 'react';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

const LocationSearch = () => {
  return (
    <GooglePlacesAutocomplete
      placeholder="Search for your address"
      onPress={(data, details = null) => {
        console.log(data, details);
      }}
      query={{
        key: 'AIzaSyCkhgFcTk5hpsu00njWe3bAAQLcs6Zudrw', 
        language: 'en',
      }}
      styles={{
        textInputContainer: {
          width: '100%',
        },
        textInput: {
          height: 50,
          color: '#5d5d5d',
          fontSize: 16,
        },
        predefinedPlacesDescription: {
          color: '#1faadb',
        },
      }}
    />
  );
};

export default LocationSearch;