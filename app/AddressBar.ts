// utils/addressUtils.ts
import * as Location from 'expo-location';
import { Region } from 'react-native-maps';

/**
 * Performs geocoding for a given address string and updates region and address state.
 * @param addressInput The address string to geocode
 * @param setRegion Function to update map region state
 * @param setAddress Function to update display address state
 */
export const handleAddressSearch = async (
  addressInput: string,
  setRegion: (region: Region) => void,
  setAddress: (address: string) => void
) => {
  try {
    const geocodedLocations = await Location.geocodeAsync(addressInput);

    if (geocodedLocations.length > 0) {
      const { latitude, longitude } = geocodedLocations[0];
      const newRegion: Region = {
        latitude,
        longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };
      
      setRegion(newRegion);

      const reverseGeocode = await Location.reverseGeocodeAsync({ latitude, longitude });

      

      if (reverseGeocode.length > 0) {
        const g = reverseGeocode[0];
        const addressParts = [
          g.name,
          g.street,
          g.city,
          g.region,
          g.country,
        ].filter(Boolean);

        setAddress(addressParts.join(', '));
      } else {
        setAddress('Address not found');
      }
    } else {
      alert('Address not found.');
    }
  } catch (error) {
    console.error('Geocoding error:', error);
    alert('Failed to find location for address.');
  }


};
export default handleAddressSearch;