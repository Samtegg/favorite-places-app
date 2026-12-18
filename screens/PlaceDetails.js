import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import OutlinedButton from "../components/UI/OutlinedButton";
import { Colors } from "../constants/colors";
import { useEffect, useState } from "react";
import { fetchPlaceDetails } from "../util/database";

function PlaceDetails({ route, navigation }) {
  function showOnMapHandler() {
    navigation.navigate('Map', {
      initialLat: fetchedPlace.location.lat,
      initialLng: fetchedPlace.location.lng
    });
  }

  const [fetchedPlace, setFetchedPlace] = useState();
  const [errorMessage, setErrorMessage] = useState();

  const selectedPlaceId = route.params.placeId;

  useEffect(() => {
    async function loadPlaceData() {
      try {
        console.log("[PlaceDetails] loading id:", selectedPlaceId, typeof selectedPlaceId);
        const place = await fetchPlaceDetails(selectedPlaceId);
        console.log("[PlaceDetails] result:", place);
        if (!place) {
          setErrorMessage(`No place found with id ${selectedPlaceId}.`);
          return;
        }
        setFetchedPlace(place);
        navigation.setOptions({ title: place.title });
      } catch (error) {
        console.warn("Could not load place:", error.message);
        setErrorMessage(error.message);
      }
    }

    loadPlaceData();
  }, [selectedPlaceId, navigation]);

  if (!fetchedPlace) {
    return (
      <View style={styles.fallback}>
        <Text>{errorMessage ?? "Loading place data..."}</Text>
      </View>
    );
  }

  return (
    <ScrollView>
      <Image style={styles.image} source={{ uri: fetchedPlace.imageUri }} />
      <View style={styles.locationContainer}>
        <View style={styles.addressContainer}>
          <Text style={styles.address}>{fetchedPlace.address}</Text>
        </View>
        <OutlinedButton icon="map" onPress={showOnMapHandler}>
          View on Map
        </OutlinedButton>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fallback: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
   image: {
    height: "35%",
    minHeight: 300,
  },
  locationContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  addressContainer: {
    padding: 20,
  },
  address: {
    color: Colors.primary500,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default PlaceDetails;
