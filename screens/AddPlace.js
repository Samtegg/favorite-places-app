import { Alert } from "react-native";
import PlaceForm from "../components/Places/PlaceForm";
import { insertPlace } from "../util/database";

function AddPlace({ navigation }) {
  async function createPlaceHandler(place) {
    try {
      const response = await insertPlace(place);
      console.log(response);
    } catch (error) {
      Alert.alert("Could not save place", error.message);
      return;
    }

    navigation.navigate("AllPlaces");
  }

  return <PlaceForm onCreatePlace={createPlaceHandler} />;
}

export default AddPlace;
