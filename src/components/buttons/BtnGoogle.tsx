import { router } from "expo-router";
import { useRef, useState } from "react";
import { 
    Alert,
    Pressable, 
    StyleSheet, 
    Text, 
    View
} from "react-native";

import { Cores } from "@/constants/Cores";
import { Fontes } from "@/constants/Fontes";

import { useAutenticacao } from "@/hooks/useAutenticacao";

export function BtnGoogle() {
    const { validarUsuario, autenticarComGoogle } = useAutenticacao();
    const [autenticandoGoogle, setAutenticandoGoogle] = useState(false);
    const googleLoginEmAndamento = useRef(false);

    const entrarComGoogle = async () => {
        if (googleLoginEmAndamento.current) return;

        googleLoginEmAndamento.current = true;
        setAutenticandoGoogle(true);

        try {
            const resultado = await autenticarComGoogle();

            if (resultado === "Sucesso!") {
                router.replace("/(logado)/home");
            } else {
                Alert.alert("Atenção", resultado);
            }
        } finally {
            googleLoginEmAndamento.current = false;
            setAutenticandoGoogle(false);
        }
    };

    return (
        <View style={styles.sombra}>
            <Pressable
                onPress={entrarComGoogle}
                style={styles.btnGoogle}
                disabled={autenticandoGoogle}
            >
                <Text style={styles.texto}>
                    {autenticandoGoogle ? "Conectando..." : "Entrar com Google"}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    sombra: {
        alignSelf: "center",
        backgroundColor: Cores.preto,
        borderRadius: 999,
        paddingBottom: 4,
    },
    btnGoogle: {
        backgroundColor: Cores.branco,
        borderWidth: 3,
        borderColor: Cores.preto,
        borderRadius: 999,
        paddingVertical: 8,
        paddingHorizontal: 24,
        alignItems: "center",
    },
    texto: {
        color: Cores.preto,
        fontFamily: Fontes.base,
        fontSize: Fontes.M,
        fontWeight: 700,
    },
})
