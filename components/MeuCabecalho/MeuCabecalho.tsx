import { Image, StyleSheet, View } from "react-native"
type MeuCabecalhoProps = { uri_imagem: string }

const MeuCabecalho = ({ uri_imagem }: MeuCabecalhoProps) => {
    return (
        <View style={style.container}>
            <Image style={style.imagem} source={{ uri: uri_imagem }} />
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        height: 90,
        width: 390,
        backgroundColor: "#1A212F",
        justifyContent: "center",
        alignItems: "center"
    },
    imagem: {
        width: 40,
        height: 40,
    }
})
export default MeuCabecalho;