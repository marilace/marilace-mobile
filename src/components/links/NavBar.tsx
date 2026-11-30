import { Pressable, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { router, usePathname } from 'expo-router'

import { 
    IconClipboardSmile, 
    IconHome, 
    IconNews, 
    IconPencilStar, 
    IconSearch 
} from '@tabler/icons-react-native'

import { Cores } from '@/constants/Cores'

export function NavBar() {
    const insets = useSafeAreaInsets()
    const pathname = usePathname()

    const abrirInicio = () => router.push('/(logado)/home')
    const abrirNovoPost = () => router.push('/(logado)/novo-post')
    const abrirBlog = () => router.push('/(logado)/blog')
    const abrirPesquisar = () => router.push('/(logado)/pesquisar')
    const abrirOportunidades = () => router.push('/(logado)/oportunidades')

    return (
        <View style={[ styles.barra, { paddingBottom: insets.bottom } ]} >

            <Pressable
            onPress={abrirInicio}
            hitSlop={10}
            accessibilityLabel="Início"
            >
                <IconHome
                size={30}
                color={
                    pathname === '/home'
                        ? Cores.branco
                        : Cores.preto
                }
                />
            </Pressable>

            <Pressable
            onPress={abrirPesquisar}
            hitSlop={10}
            accessibilityLabel="Pesquisar"
            >
                <IconSearch
                size={30}
                color={
                    pathname === '/pesquisar'
                        ? Cores.branco
                        : Cores.preto
                }
                />
            </Pressable>

            <View style={styles.sombra}>
                <Pressable
                onPress={abrirNovoPost}
                style={({ pressed }) => [ styles.botaoNovo, pressed && { transform: [{ scale: 0.95 }] }]}
                accessibilityLabel="Nova publicação"
                >
                    <IconPencilStar
                    size={28}
                    />
                </Pressable>
            </View>

            <Pressable
            onPress={abrirBlog}
            hitSlop={10}
            accessibilityLabel="Blog"
            >
                <IconNews
                size={30}
                color={
                    pathname === '/blog'
                        ? Cores.branco
                        : Cores.preto
                }
                />
            </Pressable>

            <Pressable
            onPress={abrirOportunidades}
            hitSlop={10}
            accessibilityLabel="Oportunidades"
            >
                <IconClipboardSmile
                size={30}
                color={
                    pathname === '/oportunidades'
                        ? Cores.branco
                        : Cores.preto
                }
                />
            </Pressable>
            
        </View>
    )
}

const styles = StyleSheet.create({
    barra: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingTop: 14,
        backgroundColor: Cores.primaria,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
    },
    botaoNovo: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: Cores.verde,
        borderWidth: 3,
        borderColor: Cores.preto,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sombra: {
        alignSelf: 'center',
        backgroundColor: Cores.preto,
        borderRadius: 999,
        paddingBottom: 4,
        width: 'auto',
        marginBottom: 4,
    },
})