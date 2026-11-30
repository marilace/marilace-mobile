import { 
    FlatList, 
    Image,
    Pressable, 
    StyleSheet, 
    Text, 
    View 
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { router } from 'expo-router'

import { 
    IconChevronRight, 
    IconUser, 
    IconAccessible, 
    IconUserCog, 
    IconBell, 
    IconShieldLock, 
    IconHelp 
} from '@tabler/icons-react-native'

import { CabecalhoTela } from '@/components/misc/CabecalhoTela'

import { Cores } from '@/constants/Cores'
import { Fontes } from '@/constants/Fontes'

import { useAutenticacao } from '@/hooks/useAutenticacao'

const SECOES = [
    { rota: 'acessibilidade', icone: 'universal-access', titulo: 'Acessibilidade', descricao: 'Personalize o MariLace do seu jeito' },
    { rota: 'conta', icone: 'user-gear', titulo: 'Conta', descricao: 'Dados de acesso e segurança' },
    { rota: 'notificacoes', icone: 'bell', titulo: 'Notificações', descricao: 'Como você quer ser avisada' },
    { rota: 'privacidade', icone: 'shield-halved', titulo: 'Privacidade', descricao: 'Quem pode ver suas informações' },
    { rota: 'sobre', icone: 'circle-info', titulo: 'Sobre o sistema', descricao: 'Versão, redes e documentos' },
] as const

export default function ConfiguracoesIndex() {
    const { usuario } = useAutenticacao()
    const abrirPerfil = () => router.push(`/perfil/${usuario?.username}`)
    const abrirConfigAcessibilidade = () => router.push('/(logado)/configuracoes/acessibilidade')
    const abrirConfigConta = () => router.push('/(logado)/configuracoes/conta')
    const abrirConfigNotificacoes = () => router.push('/(logado)/configuracoes/notificacoes')
    const abrirConfigPrivacidade = () => router.push('/(logado)/configuracoes/privacidade')
    const abrirConfigSobre = () => router.push('/(logado)/configuracoes/sobre')

    return (
        <SafeAreaView style={styles.tela}>
            <StatusBar style="dark" />
            <CabecalhoTela titulo="Configurações" />
            <Pressable style={styles.cardPerfil} onPress={abrirPerfil}>
                <View style={styles.avatarPerfil}>
                    {usuario?.photoURL ? (
                        <Image
                            source={{ uri: usuario.photoURL }}
                            style={styles.fotoPerfil}
                        />
                    ) : (
                        <IconUser
                            size={24}
                            color={Cores.primaria}
                        />
                    )}
                </View>

                <View style={styles.textosPerfil}>
                    <Text style={styles.nomePerfil}>
                        {usuario?.nome || 'Meu perfil'}
                    </Text>
                    <Text style={styles.usernamePerfil}>
                        @{usuario?.username}
                    </Text>
                </View>

                <IconChevronRight
                    size={14}
                    color={Cores.cinza}
                />
            </Pressable>

            <View style={styles.lista}>

                <Pressable
                style={styles.item}
                onPress={abrirConfigAcessibilidade}
                >
                    <View style={styles.iconWrapper}>
                        <IconAccessible size={24} color={Cores.preto} />
                    </View>
                    <View style={styles.textos}>
                        <Text style={styles.itemTitulo}>Acessibilidade</Text>
                    </View>
                    <IconChevronRight size={14} color={Cores.cinza} />
                </Pressable>

                <View style={styles.separador}/>

                <Pressable
                style={styles.item}
                onPress={abrirConfigConta}
                >
                    <View style={styles.iconWrapper}>
                        <IconUserCog size={24} color={Cores.preto} />
                    </View>
                    <View style={styles.textos}>
                        <Text style={styles.itemTitulo}>Conta</Text>
                    </View>
                    <IconChevronRight size={14} color={Cores.cinza} />
                </Pressable>

                <View style={styles.separador}/>

                <Pressable
                style={styles.item}
                onPress={abrirConfigNotificacoes}
                >
                    <View style={styles.iconWrapper}>
                        <IconBell size={24} color={Cores.preto} />
                    </View>
                    <View style={styles.textos}>
                        <Text style={styles.itemTitulo}>Notificações</Text>
                    </View>
                    <IconChevronRight size={14} color={Cores.cinza} />
                </Pressable>

                <View style={styles.separador}/>

                <Pressable
                style={styles.item}
                onPress={abrirConfigPrivacidade}
                >
                    <View style={styles.iconWrapper}>
                        <IconShieldLock size={24} color={Cores.preto} />
                    </View>
                    <View style={styles.textos}>
                        <Text style={styles.itemTitulo}>Privacidade</Text>
                    </View>
                    <IconChevronRight size={14} color={Cores.cinza} />
                </Pressable>

                <View style={styles.separador}/>

                <Pressable
                style={styles.item}
                onPress={abrirConfigSobre}
                >
                    <View style={styles.iconWrapper}>
                        <IconHelp size={24} color={Cores.preto} />
                    </View>
                    <View style={styles.textos}>
                        <Text style={styles.itemTitulo}>Sobre</Text>
                    </View>
                    <IconChevronRight size={14} color={Cores.cinza} />
                </Pressable>
            </View>

        </SafeAreaView>
    )
}

export const configStyles = StyleSheet.create({
    tela: { 
        flex: 1, 
        backgroundColor: Cores.branco 
    },
    conteudo: { 
        padding: 20, 
        paddingBottom: 40 
    },
    categoria: {
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        color: Cores.primaria,
        marginTop: 20,
        marginBottom: 4,
    },
    linkAcao: {
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        fontWeight: '700',
        color: Cores.primariaEscura,
    },
})

const styles = StyleSheet.create({
    tela: { 
        flex: 1, 
        backgroundColor: Cores.branco 
    },
    cardPerfil: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginHorizontal: 16,
        marginTop: 12,
        marginBottom: 8,
        padding: 16,
        backgroundColor: Cores.branco,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Cores.cinzaClaro
    },
    avatarPerfil: {
        width: 52,
        height: 52,
        borderRadius: 999,
        backgroundColor: Cores.rosa,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    fotoPerfil: {
        width: '100%',
        height: '100%',
        borderRadius: 999,
    },
    textosPerfil: {
        flex: 1,
        gap: 4,
    },
    nomePerfil: {
        fontFamily: Fontes.base,
        fontSize: Fontes.M,
        fontWeight: '700',
        color: Cores.preto,
    },
    usernamePerfil: {
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        color: Cores.cinza,
    },
    lista: { 
        padding: 16 
    },
    separador: { 
        height: 1, 
        backgroundColor: Cores.cinzaClaro
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        padding: 10,
        borderRadius: 20,
    },
    iconWrapper: {
        width: 40,
        height: 40,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textos: { 
        flex: 1
    },
    itemTitulo: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.P, 
        fontWeight: '600', 
        color: Cores.preto 
    },
})