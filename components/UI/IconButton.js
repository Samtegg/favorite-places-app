import { Pressable, StyleSheet } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';


function IconButton({icon, size, color, onPress}) {
    return <Pressable style={({pressed}) => pressed ? [styles.button, styles.pressed] : styles.button}>
        <Ionicons name={icon} size={size} color={color} onPress={onPress} />
    </Pressable>
}

const styles = StyleSheet.create({
    button: {
        padding: 8,
        margin: 4,
        justifyContent: 'center',
        alignItems: 'center'
    },
    pressed: {
        opacity: 0.7
    }
})

export default IconButton