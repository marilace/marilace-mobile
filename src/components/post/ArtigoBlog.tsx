import { useState } from 'react'
import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native'

import { 
    IconBookmark, 
    IconBookmarkFilled, 
    IconStar, 
    IconStarFilled 
} from '@tabler/icons-react-native'

import { Fontes } from '@/constants/Fontes'
import { Cores } from '@/constants/Cores'

import { useSalvo } from '@/hooks/useSalvos'

interface ArtigoBlogProps {
    id: string
    src: string
    titulo: string
    descricao: string
}

export function ArtigoBlog({
    id,
    src,
    titulo,
    descricao,
}: ArtigoBlogProps) {
    const { salvo, alternarSalvo, salvando } = useSalvo(id, 'artigo')

    const [favorito, setFavorito] = useState(false)

    return (
        <View style={styles.card}>
            <Image
            source={{ uri: src }}
            style={styles.cardImg}
            resizeMode="cover"
            />

            <View style={styles.cardInfo}>
                <View style={styles.cardTexto}>
                    <Text
                    style={styles.titulo}
                    numberOfLines={3}
                    >
                        {titulo}
                    </Text>

                    <Text
                    style={styles.descricao}
                    numberOfLines={5}
                    >
                        "{descricao}"
                    </Text>
                </View>

                <View style={styles.cardIcones}>
                    <Pressable
                    style={({ pressed }) => [
                        styles.iconBtn,
                        pressed && styles.iconBtnPressed,
                    ]}
                    onPress={alternarSalvo}
                    disabled={salvando}
                    accessibilityLabel="Salvar artigo"
                    accessibilityRole="button"
                    >
                        {salvo ? (
                            <IconBookmarkFilled size={20} color={Cores.primariaEscura}/>
                        ) : (
                            <IconBookmark size={20} color={Cores.preto}/>
                        )}
                    </Pressable>

                    <Pressable
                    style={({ pressed }) => [
                        styles.iconBtn,
                        pressed && styles.iconBtnPressed,
                    ]}
                    onPress={() => setFavorito(!favorito)}
                    accessibilityLabel="Favoritar artigo"
                    accessibilityRole="button"
                    >
                        {favorito ? (
                            <IconStarFilled size={20} color={Cores.primaria}/>
                        ) : (
                            <IconStar size={20} color={Cores.preto}/>
                        )}
                    </Pressable>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        width: 400,
        maxWidth: '100%',
        backgroundColor: Cores.branco,
        borderRadius: 16,
        padding: 8,
        overflow: 'hidden',
    },
    cardImg: {
        width: '100%',
        height: 200,
        borderRadius: 8,
    },
    cardInfo: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 8,
        padding: 16,
    },
    cardTexto: {
        flex: 1,
    },
    titulo: {
        marginBottom: 6,
        fontFamily: Fontes.base,
        fontSize: Fontes.G,
        fontWeight: '700',
        color: Cores.preto,
    },
    descricao: {
        fontFamily: Fontes.base,
        fontSize: Fontes.P,
        lineHeight: 18,
        color: Cores.cinza,
    },
    cardIcones: {
        flexDirection: 'column',
        gap: 10,
        flexShrink: 0,
    },
    iconBtn: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
    },
    iconBtnPressed: {
        opacity: 0.6,
        transform: [{ scale: 0.92 }],
    },
})