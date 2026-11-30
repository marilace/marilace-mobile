import { router } from 'expo-router'
import { useState } from 'react'
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { useLocalSearchParams } from 'expo-router'

import { 
    IconHelp, 
    IconLink, 
    IconMoodConfused, 
    IconUser, 
    IconUserCheck, 
    IconUserEdit, 
    IconUserPlus 
} from '@tabler/icons-react-native'

import { Post } from '@/components/post/Post'
import { Emblemas } from '@/components/misc/Emblemas'
import { ModalLinks } from '@/components/modais/ModalLinks'
import { CabecalhoTela } from '@/components/misc/CabecalhoTela'

import { Cores } from '@/constants/Cores'
import { Fontes } from '@/constants/Fontes'

import { usePerfil } from '@/hooks/usePerfil'
import { usePublicacoesDoUsuario } from '@/hooks/usePublicacoes'
import { useAutenticacao } from '@/hooks/useAutenticacao'
import { useSeguir } from '@/hooks/useSeguir'

import { formatarTempo } from '@/utils/formatarTempo'

const FUNDO_PADRAO = 'https://i.imgur.com/6vAOHB9.png'

type Aba = 'postagens' | 'sobre'

export default function Perfil() {
    const { username } = useLocalSearchParams<{ username: string }>()
    const { perfil, carregando, naoEncontrado } = usePerfil(username)
    const { publicacoes, carregando: carregandoPosts } = usePublicacoesDoUsuario(perfil?.uid)
    const { seguindo, alternarSeguir, atualizando, ehMeuProprioPerfil } = useSeguir(perfil?.uid)

    const [modalLinksAberto, setModalLinksAberto] = useState(false)
    const [aba, setAba] = useState<Aba>('postagens')

    const abrirEdicao = () => router.push('/(logado)/editar-perfil')

    if (carregando) {
        return (
            <SafeAreaView style={styles.tela}>
                <ActivityIndicator style={styles.loading} color={Cores.primaria} />
            </SafeAreaView>
        )
    }

    if (naoEncontrado || !perfil) {
        return (
            <SafeAreaView style={styles.tela}>
                <View style={styles.vazio}>
                    <IconHelp size={48} color={Cores.primaria} />
                    <Text style={styles.vazioTexto}>Perfil não encontrado.</Text>
                </View>
            </SafeAreaView>
        )
    }

    const Cabecalho = () => (
        <View>
            {perfil.bannerURL ? (
                <Image source={{ uri: perfil.bannerURL }} style={styles.fundo} />
            ) : (
                <Image source={{ uri: FUNDO_PADRAO }} style={styles.fundo} />
            )}

            <View style={styles.avatarLinha}>
                {perfil.photoURL ? (
                    <Image source={{ uri: perfil.photoURL }} style={styles.avatar} />
                ) : (
                    <View style={styles.avatarPadrao}>
                        <IconUser size={40} color={Cores.primaria} />
                    </View>
                )}

                <View style={styles.seguidores}>
                    <Text style={styles.seguidoresTexto}>
                        <Text style={styles.seguidoresNumero}>{perfil.followersCount ?? 0}</Text> seguidores
                    </Text>
                    <Text style={styles.seguidoresTexto}>
                        <Text style={styles.seguidoresNumero}>{perfil.followingCount ?? 0}</Text> seguindo
                    </Text>
                </View>
            </View>

            <View style={styles.infoPerfil}>
                <View style={styles.nomeEmblemas}>
                    <Text style={[
                        styles.nome, 
                        perfil.admin && { 
                            color: Cores.primariaEscura
                        }
                    ]}>
                        {perfil.nome}
                    </Text>
                    {perfil.verificado && (
                        <Image source={require('@/assets/images/verificado.png')} style={styles.verificado}/>
                    )}
                    <Emblemas ids={perfil.emblemas} />
                    {perfil.pronomes && (
                        <Text style={styles.pronomes}>
                            ({perfil.pronomes})
                        </Text>
                    )}
                </View>
                <Text style={styles.username}>@{perfil.username}</Text>

                {!!perfil.bio && <Text style={styles.bio}>{perfil.bio}</Text>}
                <Pressable  style={styles.btnLinks} onPress={() => setModalLinksAberto(true)}>
                    <IconLink size={12} color={Cores.cinza} strokeWidth={2.5}/>
                    <Text style={styles.btnLinksTexto}>Ver Links</Text>
                </Pressable>

                {ehMeuProprioPerfil ? (
                    <Pressable style={styles.btnEditar} onPress={abrirEdicao}>
                        <IconUserEdit size={16} color={Cores.preto} />
                        <Text style={styles.btnSeguirTexto}>Editar perfil</Text>
                    </Pressable>
                ) : (
                    <Pressable
                    style={[styles.btnSeguir, seguindo && styles.btnSeguirAtivo]}
                    onPress={alternarSeguir}
                    disabled={atualizando}
                    >
                        {seguindo ? (
                            <IconUserCheck size={16} color={Cores.preto}/>
                        ) : (
                            <IconUserPlus size={16} color={Cores.preto} />
                        )}
                        <Text style={styles.btnSeguirTexto}>
                            {seguindo ? 'Seguindo' : 'Seguir'}
                        </Text>
                    </Pressable>
                )}
            </View>

            <View style={styles.abas}>
                <Pressable onPress={() => setAba('postagens')}>
                    <Text style={[styles.aba, aba === 'postagens' && styles.abaAtiva]}>
                        Postagens
                    </Text>
                </Pressable>
            </View>
        </View>
    )

    return (
        <SafeAreaView style={styles.tela}>
            <StatusBar style="dark" />
            <CabecalhoTela titulo='Perfil'/>

            {carregandoPosts ? (
                <>
                    <Cabecalho />
                    <ActivityIndicator style={styles.loading} color={Cores.primaria} />
                </>
            ) : (
                <FlatList
                data={publicacoes}
                keyExtractor={(post) => post.id}
                ListHeaderComponent={Cabecalho}
                ItemSeparatorComponent={() => <View style={styles.separador} />}
                ListEmptyComponent={
                    <View style={styles.vazio}>
                        <IconMoodConfused size={40} color={Cores.cinza} />
                        <Text style={styles.vazioTexto}>Nada aqui ainda!</Text>
                    </View>
                }
                renderItem={({ item: post }) => (
                    <Post
                    postId={post.id}
                    authorId={post.authorId}
                    avatarSrc={post.authorPhotoURL}
                    nome={post.authorDisplayName}
                    username={post.authorUsername}
                    emblemas={post.authorEmblemas}
                    tempo={formatarTempo(post.createdAt)}
                    conteudo={post.text}
                    imagemUrl={post.imageURL}
                    curtidas={post.likesCount}
                    comentarios={post.commentsCount}
                    compartilhamentos={0}
                    />
                )}
                />
            )}
            <ModalLinks
            aberto={modalLinksAberto}
            fechar={() => setModalLinksAberto(false)}
            links={perfil.links}
            ehMeuPerfil={ehMeuProprioPerfil}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    tela: { 
        flex: 1, 
        backgroundColor: Cores.branco,
        marginBottom: 72,
    },
    loading: { 
        marginTop: 32
    },
    fundo: { 
        width: '100%', 
        height: 140 
    },
    avatarLinha: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginTop: -48,
        paddingHorizontal: 16,
    },
    avatar: { 
        width: 96, 
        height: 96, 
        borderRadius: 48, 
        borderWidth: 4, 
        borderColor: Cores.branco 
    },
    avatarPadrao: {
        width: 96,
        height: 96,
        borderRadius: 48,
        borderWidth: 4,
        borderColor: Cores.branco,
        backgroundColor: Cores.branco,
        alignItems: 'center',
        justifyContent: 'center',
    },
    seguidores: { 
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-end', 
        gap: 8, 
        paddingBottom: 8,
    },
    seguidoresTexto: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.PP, 
        color: Cores.primaria 
    },
    seguidoresNumero: { 
        color: Cores.preto, 
        fontWeight: '700' 
    },
    infoPerfil: { 
        paddingHorizontal: 16, 
        marginTop: 12, 
        gap: 6 
    },
    nomeEmblemas: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        gap: 6 
    },
    nome: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.M, 
        fontWeight: '700', 
        color: Cores.preto 
    },
    verificado:{
        width: 16,
        height: 16,
    },
    pronomes: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.P, 
        color: Cores.cinza 
    },
    username: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.P, 
        color: Cores.cinza 
    },
    bio: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.P, 
        color: Cores.preto, 
        marginTop: 4 
    },
    btnLinks:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: 90,
        gap: 8,
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 999,
        borderWidth: 2,
        borderColor: Cores.cinza,
        backgroundColor: Cores.branco,
        marginTop: 8,
    },
    btnLinksTexto: {
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        fontWeight: '600',
        color: Cores.cinza
    },
    btnSeguir: {
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: 8,
        alignSelf: 'flex-start', 
        marginTop: 12, 
        paddingVertical: 8, 
        paddingHorizontal: 24,
        borderRadius: 999, 
        borderWidth: 2, 
        borderColor: Cores.preto, 
        backgroundColor: Cores.verde,
    },
    btnSeguirAtivo: { 
        backgroundColor: Cores.cinza 
    },
    btnEditar: {
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: 8,
        alignSelf: 'flex-start', 
        marginTop: 12, 
        paddingVertical: 8, 
        paddingHorizontal: 24,
        borderRadius: 999, 
        borderWidth: 2, 
        borderColor: Cores.preto, 
        backgroundColor: Cores.cinza,
    },
    btnSeguirTexto: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.PP, 
        fontWeight: '700', 
        color: Cores.preto 
    },
    abas: {
        flexDirection: 'row', 
        justifyContent: 'space-around', 
        marginTop: 32, 
        marginBottom: 12,
        paddingBottom: 10,
    },
    aba: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.P, 
        fontWeight: '600', 
        color: Cores.primaria 
    },
    abaAtiva: { 
        color: Cores.primariaEscura 
    },
    separador: { 
        height: 1, 
        backgroundColor: Cores.cinzaClaro
    },
    vazio: { 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: 8, 
        paddingVertical: 48 
    },
    vazioTexto: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.P, 
        color: Cores.cinza
    },
    sobre: {
        paddingHorizontal: 16, 
        paddingBottom: 32 
    },
    sobreTitulo: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.M, 
        fontWeight: '700', 
        color: Cores.preto, 
        marginBottom: 12 
    },
    listaEmblemas: { 
        flexDirection: 'row', 
        flexWrap: 'wrap', 
        gap: 8 
    },
})