import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid'
import { Emblemas } from './Emblemas'
import { useSeguir } from '@/hooks/useSeguir'
import { Cores } from '@/constants/Cores'
import { Fontes } from '@/constants/Fontes'

interface CardPerfilProps {
    uid: string
    avatarSrc?: string
    nome: string
    username: string
    verificado?: boolean
    emblemas?: string[]
}

export function CardPerfil({
    uid,
    avatarSrc,
    nome,
    username,
    verificado = false,
    emblemas
}: CardPerfilProps) {

    const {
        seguindo,
        alternarSeguir,
        atualizando,
        ehMeuProprioPerfil
    } = useSeguir(uid)

    const abrirPerfil = () => router.push(`/(logado)/perfil/${username}`)

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.perfil}
                onPress={abrirPerfil}
                activeOpacity={0.7}
            >
                {avatarSrc ? (
                    <Image
                        source={{ uri: avatarSrc }}
                        style={styles.avatar}
                    />
                ) : (
                    <View style={styles.avatarDefault}>
                        <FontAwesomeFreeSolid
                            name="user"
                            size={20}
                            color={Cores.primaria}
                        />
                    </View>
                )}

                <View style={styles.info}>
                    <View style={styles.nomeLinha}>
                        <Text
                            style={styles.nome}
                            numberOfLines={1}
                        >
                            {nome}
                        </Text>

                        {verificado && (
                            <Image
                                source={require('@/assets/images/verificado.png')}
                                style={styles.badgeVerificado}
                            />
                        )}

                        <Emblemas ids={emblemas} />
                    </View>

                    <Text
                        style={styles.username}
                        numberOfLines={1}
                    >
                        @{username}
                    </Text>
                </View>
            </TouchableOpacity>

            {!ehMeuProprioPerfil && (
                <TouchableOpacity
                    style={[
                        styles.btnSeguir,
                        seguindo && styles.ativo,
                        atualizando && styles.desabilitado
                    ]}
                    onPress={alternarSeguir}
                    disabled={atualizando}
                    accessibilityLabel={
                        seguindo ? 'Deixar de seguir' : 'Seguir'
                    }
                    activeOpacity={0.8}
                >
                    <FontAwesomeFreeSolid
                        name={seguindo ? 'user-check' : 'user-plus'}
                        size={16}
                        color={Cores.preto}
                    />
                </TouchableOpacity>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        width: '100%'
    },

    perfil: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },

    info: {
        flex: 1,
        gap: 2
    },

    nomeLinha: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4
    },

    nome: {
        fontFamily: Fontes.base,
        fontSize: Fontes.P,
        color: Cores.preto,
        fontWeight: '500',
        flexShrink: 1
    },

    username: {
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        color: Cores.cinza
    },

    badgeVerificado: {
        width: 16,
        height: 16,
        resizeMode: 'contain'
    },

    avatarDefault: {
        width: 40,
        height: 40,
        borderRadius: 999,
        borderWidth: 2,
        borderColor: Cores.primaria,
        alignItems: 'center',
        justifyContent: 'center'
    },

    avatar: {
        width: 40,
        height: 40,
        borderRadius: 999
    },

    btnSeguir: {
        width: 36,
        height: 36,
        borderRadius: 999,
        backgroundColor: Cores.verde,
        borderWidth: 2,
        borderColor: Cores.preto,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3
    },

    ativo: {
        backgroundColor: Cores.cinza,
        transform: [{ translateY: 3 }],
        elevation: 0
    },

    desabilitado: {
        opacity: 0.5
    }
})