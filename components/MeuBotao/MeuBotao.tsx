import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

type MeuBotaoProps = { title: string }

const MeuBotao = ({ title }: MeuBotaoProps) => {
    return (
        <View>
            <TouchableOpacity style={style.botao} onPress={() => { }}><Text style={style.texto}>{title}</Text></TouchableOpacity>
        </View>
    )
}
const style = StyleSheet.create({
    botao: {
        height: 50,
        width: 200,
        backgroundColor: "#0D99FF",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 4,
        marginTop: 70,
    },
    texto: {
        color: "white",
        fontWeight: "bold",
    }
})
export default MeuBotao;