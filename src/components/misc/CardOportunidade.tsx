
import { View, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native'
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid";
import { Chip } from '@/components/misc/Chip'
import { type OportunidadeTipo } from '@/types/Oportunidade'
import { ICONE_CATEGORIA, COR_CATEGORIA } from '@/utils/categoriasOportunidade'
import { Cores } from '@/constants/Cores'
import { Fontes } from '@/constants/Fontes'

interface CardOportunidadeProps {
    oportunidade: OportunidadeTipo
}

export function CardOportunidade({ oportunidade }: CardOportunidadeProps) {
    const cor = COR_CATEGORIA[oportunidade.categoria]
    const icone = ICONE_CATEGORIA[oportunidade.categoria]

    const abrirLink = () => {
        if (oportunidade.link && oportunidade.link !== '#') {
            Linking.openURL(oportunidade.link)
        }
    }

    return (
        <View style={styles.card}>
            <View style={styles.topo}>
                <View style={[styles.iconeCategoria, { backgroundColor: cor }]}>
                    <FontAwesomeFreeSolid
                        name={icone}
                        size={20}
                        color={Cores.preto}
                    />
                </View>

                <View style={styles.chip}>
                    <Chip texto={oportunidade.categoria} cor={cor} />
                </View>
            </View>

            <Text style={styles.titulo}>
                {oportunidade.titulo}
            </Text>

            <Text style={styles.instituicao}>
                {oportunidade.instituicao}
            </Text>

            <Text style={styles.descricao}>
                {oportunidade.descricao}
            </Text>

            <View style={styles.tags}>
                {oportunidade.tags.map((tag) => (
                    <View key={tag} style={styles.tag}>
                        <Text style={styles.textoTag}>{tag}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.informacoes}>
                <View style={styles.infoItem}>
                    <FontAwesomeFreeSolid
                        name="location-dot"
                        size={13}
                        color={Cores.cinza}
                    />

                    <Text style={styles.infoTexto}>
                        {oportunidade.modalidade}
                        {oportunidade.local ? ` · ${oportunidade.local}` : ''}
                    </Text>
                </View>

                {oportunidade.prazo && (
                    <View style={styles.infoItem}>
                        <FontAwesomeFreeSolid
                            name="clock"
                            size={13}
                            color={Cores.cinza}
                        />

                        <Text style={styles.infoTexto}>
                            {oportunidade.prazo}
                        </Text>
                    </View>
                )}
            </View>

            <TouchableOpacity
                style={styles.botao}
                onPress={abrirLink}
                activeOpacity={0.8}
            >
                <Text style={styles.textoBotao}>Saiba mais</Text>

                <FontAwesomeFreeSolid
                    name="arrow-up-right-from-square"
                    size={13}
                    color={Cores.preto}
                />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Cores.branco,
        borderRadius: 24,
        padding: 18,
        borderWidth: 2,
        borderColor: Cores.cinza,
        gap: 12,
    },

    topo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    iconeCategoria: {
        width: 44,
        height: 44,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: Cores.preto,
    },

    chip: {
        alignItems: 'flex-end',
    },

    titulo: {
        fontFamily: Fontes.base,
        fontSize: Fontes.M,
        fontWeight: '700',
        color: Cores.preto,
    },

    instituicao: {
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        fontWeight: '600',
        color: Cores.primariaEscura,
        marginTop: -7,
    },

    descricao: {
        fontFamily: Fontes.base,
        fontSize: Fontes.P,
        lineHeight: 21,
        color: Cores.preto,
    },

    tags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 7,
    },

    tag: {
        backgroundColor: Cores.branco,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: Cores.cinza,
    },

    textoTag: {
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        color: Cores.cinza,
        fontWeight: '600',
    },

    informacoes: {
        gap: 9,
        paddingTop: 5,
    },

    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    infoTexto: {
        flex: 1,
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        color: Cores.cinza,
    },

    botao: {
        backgroundColor: Cores.verde,
        borderRadius: 999,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 9,
        marginTop: 8,
        borderWidth: 2,
        borderColor: Cores.preto
    },

    textoBotao: {
        fontFamily: Fontes.base,
        fontWeight: '700',
        fontSize: Fontes.P,
        color: Cores.preto,
    },
})
