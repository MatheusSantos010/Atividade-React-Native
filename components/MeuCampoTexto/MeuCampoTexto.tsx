
import { StyleSheet, Text, TextInput, View } from "react-native";

type MeuCampoTexto = { label: string, placeholder: string }
const Texto = ({ label, placeholder }: MeuCampoTexto) => {
    return (
        <View>
            <Text style={style.texto}>{label}</Text>
            <TextInput style={style.input} >{placeholder}</TextInput>
        </View>
    )
};
const style = StyleSheet.create({
    input: {
        backgroundColor: "#003049",
        color: "gray",
        height: 40,
        width: 250,
        padding: 10,
        borderRadius: 8,
    },
    texto: {
        color: "white",
    }
})
export default Texto;