
import { useEffect, useState } from 'react'
import {
    View,
    Text,
    TextInput,
    ScrollView,
    Pressable,
    ActivityIndicator,
    StyleSheet,
} from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid'
import { ChipClicavel } from '@/components/misc/ChipClicavel'
import { CardPerfil } from '@/components/misc/CardPerfil'
import { CardOportunidade } from '@/components/misc/CardOportunidade'
import { Post } from '@/components/post/Post'
import { ArtigoBlog } from '@/components/post/ArtigoBlog'

import { usePesquisa } from '@/hooks/usePesquisa'
import { formatarTempo } from '@/utils/formatarTempo'

import { Cores } from '@/constants/Cores'
import { Fontes } from '../../constants/Fontes';

type Filtro = 'tudo' | 'pessoas' | 'posts' | 'artigos' | 'oportunidades'

export default function Pesquisa() {
    const { q } = useLocalSearchParams<{ q?: string }>()

    const [termo, setTermo] = useState(
        typeof q === 'string' ? q : ''
    )

    const [filtro, setFiltro] = useState<Filtro>('tudo')

    useEffect(() => {
        setTermo(typeof q === 'string' ? q : '')
    }, [q])

    const {
        usuarios,
        publicacoes,
        artigos,
        oportunidades,
        carregando,
        termoValido,
    } = usePesquisa(termo)

    const total =
        usuarios.length +
        publicacoes.length +
        artigos.length +
        oportunidades.length

    const exibe = (secao: Filtro) =>
        filtro === 'tudo' || filtro === secao

    const filtros: { texto: string; valor: Filtro }[] = [
        { texto: 'Tudo', valor: 'tudo' },
        { texto: `Pessoas (${usuarios.length})`, valor: 'pessoas' },
        { texto: `Posts (${publicacoes.length})`, valor: 'posts' },
        { texto: `Artigos (${artigos.length})`, valor: 'artigos' },
        {
            texto: `Oportunidades (${oportunidades.length})`,
            valor: 'oportunidades',
        },
    ]

    const limparPesquisa = () => {
        setTermo('')
        setFiltro('tudo')
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.conteudo}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.cabecalho}>
                <Text style={styles.titulo}>
                    <FontAwesomeFreeSolid
                        name="magnifying-glass"
                        size={24}
                        color={Cores.primaria}
                    />
                    Pesquisa
                </Text>

                <Text style={styles.subtitulo}>
                    Encontre pessoas, publicações, artigos e oportunidades no MariLace.
                </Text>
            </View>

            <View style={styles.barraPesquisa}>
                <FontAwesomeFreeSolid
                    name="magnifying-glass"
                    size={17}
                    color={Cores.cinza}
                />

                <TextInput
                    style={styles.input}
                    placeholder="O que você está procurando?"
                    placeholderTextColor={Cores.cinza}
                    value={termo}
                    onChangeText={setTermo}
                    autoCapitalize="none"
                    autoCorrect={false}
                    returnKeyType="search"
                />

                {termo.length > 0 && (
                    <Pressable
                        onPress={limparPesquisa}
                        hitSlop={10}
                    >
                        <FontAwesomeFreeSolid
                            name="circle-xmark"
                            size={17}
                            color={Cores.cinza}
                        />
                    </Pressable>
                )}
            </View>

            {!termoValido && (
                <View style={styles.vazio}>
                    <View style={styles.iconeVazio}>
                        <FontAwesomeFreeSolid
                            name="magnifying-glass"
                            size={28}
                            color={Cores.primaria}
                        />
                    </View>

                    <Text style={styles.tituloVazio}>
                        O que você quer encontrar?
                    </Text>

                    <Text style={styles.textoVazio}>
                        Digite pelo menos 2 letras para pesquisar pessoas,
                        posts, artigos e oportunidades.
                    </Text>
                </View>
            )}

            {termoValido && (
                <>
                    <View style={styles.resultadoCabecalho}>
                        <Text style={styles.resultadoTitulo}>
                            Resultados para
                        </Text>

                        <Text style={styles.termoPesquisado}>
                            "{termo.trim()}"
                        </Text>
                    </View>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.filtros}
                    >
                        {filtros.map((f) => (
                            <ChipClicavel
                                key={f.valor}
                                texto={f.texto}
                                cor={Cores.primaria}
                                selecionado={filtro === f.valor}
                                onPress={() => setFiltro(f.valor)}
                            />
                        ))}
                    </ScrollView>

                    {carregando && (
                        <View style={styles.carregando}>
                            <ActivityIndicator
                                size="large"
                                color={Cores.primaria}
                            />

                            <Text style={styles.textoCarregando}>
                                Pesquisando...
                            </Text>
                        </View>
                    )}

                    {!carregando && total === 0 && (
                        <View style={styles.vazio}>
                            <View style={styles.iconeVazio}>
                                <FontAwesomeFreeSolid
                                    name="face-frown"
                                    size={28}
                                    color={Cores.primaria}
                                />
                            </View>

                            <Text style={styles.tituloVazio}>
                                Nada encontrado por aqui...
                            </Text>

                            <Text style={styles.textoVazio}>
                                Confira a escrita ou tente outras palavras.
                            </Text>
                        </View>
                    )}

                    {!carregando && exibe('pessoas') && usuarios.length > 0 && (
                        <View style={styles.secao}>
                            <View style={styles.tituloSecao}>
                                <FontAwesomeFreeSolid
                                    name="users"
                                    size={19}
                                    color={Cores.primaria}
                                />

                                <Text style={styles.textoTituloSecao}>
                                    Pessoas
                                </Text>

                                <Text style={styles.quantidade}>
                                    {usuarios.length}
                                </Text>
                            </View>

                            <View style={styles.lista}>
                                {usuarios.map((u) => (
                                    <CardPerfil
                                        key={u.uid}
                                        uid={u.uid}
                                        avatarSrc={u.photoURL}
                                        nome={u.nome ?? ''}
                                        username={u.username ?? ''}
                                        emblemas={u.emblemas}
                                    />
                                ))}
                            </View>
                        </View>
                    )}

                    {!carregando && exibe('posts') && publicacoes.length > 0 && (
                        <View style={styles.secao}>
                            <View style={styles.tituloSecao}>
                                <FontAwesomeFreeSolid
                                    name="newspaper"
                                    size={19}
                                    color={Cores.primaria}
                                />

                                <Text style={styles.textoTituloSecao}>
                                    Posts
                                </Text>

                                <Text style={styles.quantidade}>
                                    {publicacoes.length}
                                </Text>
                            </View>

                            <View style={styles.lista}>
                                {publicacoes.map((post) => (
                                    <Post
                                        key={post.id}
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
                                ))}
                            </View>
                        </View>
                    )}

                    {!carregando && exibe('artigos') && artigos.length > 0 && (
                        <View style={styles.secao}>
                            <View style={styles.tituloSecao}>
                                <FontAwesomeFreeSolid
                                    name="book-open"
                                    size={19}
                                    color={Cores.primaria}
                                />

                                <Text style={styles.textoTituloSecao}>
                                    Artigos
                                </Text>

                                <Text style={styles.quantidade}>
                                    {artigos.length}
                                </Text>
                            </View>

                            <View style={styles.lista}>
                                {artigos.map((artigo) => (
                                    <ArtigoBlog
                                        key={artigo.id}
                                        id={artigo.id}
                                        src={artigo.imagemURL}
                                        titulo={artigo.titulo}
                                        descricao={artigo.descricao}
                                    />
                                ))}
                            </View>
                        </View>
                    )}

                    {!carregando && exibe('oportunidades') && oportunidades.length > 0 && (
                        <View style={styles.secao}>
                            <View style={styles.tituloSecao}>
                                <FontAwesomeFreeSolid
                                    name="briefcase"
                                    size={19}
                                    color={Cores.primaria}
                                />

                                <Text style={styles.textoTituloSecao}>
                                    Oportunidades
                                </Text>

                                <Text style={styles.quantidade}>
                                    {oportunidades.length}
                                </Text>
                            </View>

                            <View style={styles.lista}>
                                {oportunidades.map((o) => (
                                    <CardOportunidade
                                        key={o.id}
                                        oportunidade={o}
                                    />
                                ))}
                            </View>
                        </View>
                    )}
                </>
            )}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Cores.branco,
    },

    conteudo: {
        padding: 20,
        paddingBottom: 80,
        gap: 22,
    },

    cabecalho: {
        gap: 10,
    },

    titulo: {
        fontFamily: Fontes.base,
        fontSize: Fontes.GG,
        fontWeight: '600',
        color: Cores.primariaEscura,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
    },

    subtitulo: {
        fontFamily: Fontes.base,
        fontSize: Fontes.P,
        lineHeight: 21,
        color: Cores.cinza,
    },

    barraPesquisa: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: Cores.branco,
        borderWidth: 2,
        borderColor: Cores.cinza,
        borderRadius: 999,
        paddingHorizontal: 15,
        height: 50,
    },

    input: {
        flex: 1,
        fontFamily: Fontes.base,
        fontSize: Fontes.P,
        color: Cores.preto,
        paddingVertical: 0,
    },

    resultadoCabecalho: {
        display: 'flex',
        flexDirection: 'row',
        gap: 4,
    },

    resultadoTitulo: {
        fontFamily: Fontes.base,
        fontSize: Fontes.M,
        fontWeight: '600',
        color: Cores.primariaEscura,
    },

    termoPesquisado: {
        fontFamily: Fontes.base,
        fontSize: Fontes.M,
        fontWeight: '600',
        color: Cores.primaria,
    },

    filtros: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingRight: 20,
    },

    secao: {
        gap: 14,
    },

    tituloSecao: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 9,
    },

    textoTituloSecao: {
        fontFamily: Fontes.base,
        fontSize: Fontes.G,
        fontWeight: '600',
        color: Cores.preto,
    },

    quantidade: {
        fontFamily: Fontes.base,
        fontSize: Fontes.P,
        color: Cores.cinza,
    },

    lista: {
        gap: 15,
    },

    carregando: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 45,
        gap: 12,
    },

    textoCarregando: {
        fontFamily: Fontes.base,
        fontSize: Fontes.M,
        color: Cores.cinza,
    },

    vazio: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingVertical: 45,
        gap: 12,
    },

    iconeVazio: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 5,
    },

    tituloVazio: {
        fontFamily: Fontes.base,
        fontSize: Fontes.G,
        fontWeight: '700',
        color: Cores.preto,
        textAlign: 'center',
    },

    textoVazio: {
        fontFamily: Fontes.base,
        fontSize: Fontes.P,
        maxWidth: 300,
        lineHeight: 20,
        color: Cores.cinza,
        textAlign: 'center',
    },
})
