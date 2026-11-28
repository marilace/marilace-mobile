import { useRef, useState } from 'react'
import {
    ActivityIndicator, 
    FlatList, 
    Image, 
    KeyboardAvoidingView, 
    Modal,
    Platform, 
    Pressable, 
    StyleSheet, 
    Text, 
    TextInput, 
    View,
} from 'react-native'
import { router } from 'expo-router'
import { Cores } from '@/constants/Cores'
import { Fontes } from '@/constants/Fontes'
import { useComentarios, useCriarComentario, useCurtidaComentario } from '@/hooks/useComentarios'
import { useAutenticacao } from '@/hooks/useAutenticacao'
import { formatarTempo } from '@/utils/formatarTempo'
import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid'
import type { ComentarioTipo, ComentarioComRespostas } from '@/types/Comentario'

type ModalComentariosProps = {
    aberto: boolean
    postId: string
    authorId: string
    fechar: () => void
}

type AlvoResposta = {
    itemId: string
    raizId: string
    authorId: string
    username: string
}

function BotaoCurtirComentario({ postId, comentario }: { postId: string; comentario: ComentarioTipo }) {
    const { curtido, alternarCurtida } = useCurtidaComentario(postId, comentario.id, comentario.authorId)

    return (
        <Pressable
            style={styles.btnAcao}
            onPress={alternarCurtida}
            accessibilityRole="button"
            accessibilityLabel="Curtir comentário"
            accessibilityState={{ selected: curtido }}
            hitSlop={6}
        >
            <FontAwesomeFreeSolid
                name="star"
                size={16}
                color={curtido ? Cores.primaria : Cores.cinza}
            />

            {comentario.likesCount > 0 && (
                <Text style={styles.textoAcao}>
                    {comentario.likesCount}
                </Text>
            )}
        </Pressable>
    )
}

export function ModalComentarios({ aberto, postId, authorId, fechar }: ModalComentariosProps) {
    const { usuario } = useAutenticacao()
    const { comentarios, carregando } = useComentarios(aberto ? postId : undefined)
    const { criarComentario, enviando } = useCriarComentario(postId, authorId)

    const [texto, setTexto] = useState('')
    const [erro, setErro] = useState('')

    const [alvoResposta, setAlvoResposta] = useState<AlvoResposta | null>(null)
    const [textoResposta, setTextoResposta] = useState('')

    const fecharModal = () => {
        setTexto('')
        setErro('')
        setAlvoResposta(null)
        setTextoResposta('')
        fechar()
    }

    const enviar = async () => {
        if (!texto.trim()) return
        setErro('')
        try {
            await criarComentario(texto)
            setTexto('')
        } catch (e) {
            setErro('Não foi possível enviar o comentário. Tente novamente.')
        }
    }

    const abrirResposta = (item: ComentarioTipo, raizId: string) => {
        setAlvoResposta({
            itemId: item.id,
            raizId,
            authorId: item.authorId,
            username: item.authorUsername
        })

        setTextoResposta('')
        setErro('')
    }

    const cancelarResposta = () => {
        setAlvoResposta(null)
        setTextoResposta('')
    }

    const enviarResposta = async () => {
        if (!alvoResposta || !textoResposta.trim() || enviando) return

        setErro('')

        try {
            await criarComentario(textoResposta.trim(), {
                parentId: alvoResposta.raizId,
                respostaParaAuthorId: alvoResposta.authorId,
                respostaParaUsername: alvoResposta.username
            })

            cancelarResposta()
        } catch (e) {
            setErro('Não foi possível enviar a resposta. Tente novamente.')
        }
    }

    const abrirPerfil = (username: string) => {
        fecharModal()
        router.push({
            pathname: '/perfil/[username]',
            params: { username },
        })
    }


    const renderAvatar = (
        fotoURL: string | null,
        tamanho: number = 34
    ) => {
        if (fotoURL) {
            return (
                <Image
                    source={{ uri: fotoURL }}
                    style={{
                        width: tamanho,
                        height: tamanho,
                        borderRadius: tamanho / 2
                    }}
                />
            )
        }

        return (
            <View
                style={[
                    styles.avatarDefault,
                    {
                        width: tamanho,
                        height: tamanho,
                        borderRadius: tamanho / 2
                    }
                ]}
            >
                <FontAwesomeFreeSolid
                    name="user"
                    size={tamanho * 0.42}
                    color={Cores.primaria}
                />
            </View>
        )
    }


    const renderCaixaResposta = () => {
        if (!alvoResposta) return null

        return (
            <View style={styles.caixaResposta}>
                <View style={styles.linhaResposta}>
                    <Text style={styles.respondendoLabel}>
                        Respondendo a @{alvoResposta.username}
                    </Text>

                    <Pressable
                        onPress={cancelarResposta}
                        hitSlop={8}
                    >
                        <Text style={styles.btnCancelarResposta}>
                            Cancelar
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.capsulaInput}>
                    <TextInput
                        style={styles.inputResposta}
                        placeholder={`Responder a @${alvoResposta.username}...`}
                        placeholderTextColor={Cores.cinza}
                        value={textoResposta}
                        onChangeText={setTextoResposta}
                        multiline
                        maxLength={300}
                        editable={!enviando}
                        autoFocus
                    />

                    <Pressable
                        style={[
                            styles.btnEnviar,
                            (!textoResposta.trim() || enviando) &&
                                styles.btnEnviarDesabilitado
                        ]}
                        onPress={enviarResposta}
                        disabled={!textoResposta.trim() || enviando}
                        accessibilityLabel="Enviar resposta"
                    >
                        <FontAwesomeFreeSolid
                            name="paper-plane"
                            size={16}
                            color={Cores.preto}
                        />
                    </Pressable>
                </View>
            </View>
        )
    }
    
    const renderComentario = (item: ComentarioTipo, raizId: string, resposta: boolean = false) => {
        return(
            <View 
                key={item.id}
                style={[
                    styles.comentario,
                    resposta && styles.comentarioResposta
            ]}>
                <Pressable onPress={() => abrirPerfil(item.authorUsername)}>
                    {renderAvatar(
                        item.authorPhotoURL,
                        resposta ? 30 : 34
                    )}
                </Pressable>

                <View style={styles.blocoComentario}>
                    <View style={styles.bolha}>
                        <View style={styles.linhaAutor}>
                            <Text style={styles.nome}>
                                {item.authorDisplayName}
                            </Text>

                            <Text style={styles.meta}>
                                @{item.authorUsername} · {formatarTempo(item.createdAt)}
                            </Text>
                        </View>

                        <Text style={styles.texto}>
                            {item.respostaParaUsername && (
                                <Text style={styles.mencao}>
                                    @{item.respostaParaUsername}{' '}
                                </Text>
                            )}

                            {item.text}
                        </Text>
                    </View>

                    <View style={styles.acoesComentario}>
                        <BotaoCurtirComentario
                            postId={postId}
                            comentario={item}
                        />

                        <Pressable
                            style={styles.btnAcao}
                            onPress={() => abrirResposta(item, raizId)}
                            hitSlop={6}
                        >
                            <FontAwesomeFreeSolid
                                name="reply"
                                size={16}
                                color={Cores.cinza}
                            />

                            <Text style={styles.textoAcao}>
                                Responder
                            </Text>
                        </Pressable>
                    </View>

                    {alvoResposta?.itemId === item.id && (
                        renderCaixaResposta()
                    )}

                    {!resposta &&
                        (item as ComentarioComRespostas).respostas?.length > 0 && (
                            <View style={styles.listaRespostas}>
                                {(item as ComentarioComRespostas).respostas.map(
                                    (respostaItem) =>
                                        renderComentario(
                                            respostaItem,
                                            raizId,
                                            true
                                        )
                                )}
                            </View>
                        )}
                </View>
            </View>
        )
    }

    return (
        <Modal visible={aberto} transparent animationType="slide" onRequestClose={fecharModal}>
            <Pressable style={styles.overlay} onPress={fecharModal} />

            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View style={styles.puxador} />

                <View style={styles.cabecalho}>
                    <Text style={styles.titulo}>Comentários</Text>
                    <Pressable onPress={fecharModal} accessibilityLabel="Fechar" hitSlop={10}>
                        <FontAwesomeFreeSolid name="xmark" size={20} color={Cores.preto} />
                    </Pressable>
                </View>

                {carregando ? (
                    <View style={styles.loading}>
                        <ActivityIndicator
                            size="large"
                            color={Cores.primaria}
                        />

                        <Text style={styles.mensagemVazio}>
                            Carregando comentários...
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={comentarios}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) =>
                            renderComentario(item, item.id)
                        }
                        contentContainerStyle={[
                            styles.lista,
                            comentarios.length === 0 &&
                                styles.listaVazia
                        ]}
                        ListEmptyComponent={
                            <View style={styles.vazio}>
                                <FontAwesomeFreeSolid
                                    name="comment"
                                    size={32}
                                    color={Cores.cinza}
                                />

                                <Text style={styles.mensagemVazio}>
                                    Ainda não há comentários.
                                    Seja a primeira a comentar!
                                </Text>
                            </View>
                        }
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    />
                )}

                {erro ? <Text style={styles.erroTexto}>{erro}</Text> : null}

                <View style={styles.containerInput}>
                    {renderAvatar(
                        usuario?.photoURL ?? null,
                        34
                    )}

                    <View style={styles.capsulaInput}>
                        <TextInput
                            style={styles.inputComentario}
                            placeholder="Escreva um comentário..."
                            placeholderTextColor={Cores.cinza}
                            value={texto}
                            onChangeText={setTexto}
                            editable={!enviando}
                            multiline
                            maxLength={300}
                            returnKeyType="default"
                        />

                        <Pressable
                            style={[
                                styles.btnEnviar,
                                (!texto.trim() || enviando) &&
                                    styles.btnEnviarDesabilitado
                            ]}
                            onPress={enviar}
                            disabled={!texto.trim() || enviando}
                            accessibilityLabel="Enviar comentário"
                        >
                            <FontAwesomeFreeSolid
                                name="paper-plane"
                                size={16}
                                color={Cores.preto}
                            />
                        </Pressable>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: { 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.5)' 
    },
    container: {
        maxHeight: '85%',
        minHeight: 300,
        backgroundColor: Cores.branco, 
        borderTopLeftRadius: 24, 
        borderTopRightRadius: 24,
        paddingHorizontal: 20, 
        paddingTop: 10, 
        paddingBottom: Platform.OS === 'ios' ? 24 : 16
    },
    puxador: { 
        alignSelf: 'center', 
        width: 40, 
        height: 4, 
        borderRadius: 999, 
        backgroundColor: Cores.cinza, 
        marginBottom: 12 
    },
    cabecalho: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingBottom: 12, 
        marginBottom: 8 
    },
    titulo: { 
        fontFamily: Fontes.logo, 
        fontSize: Fontes.XG, 
        color: Cores.primaria
    },
    loading: { 
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 32,
        gap: 10
    },
    vazio: { 
        alignItems: 'center', 
        justifyContent: 'center',
        gap: 8, 
        paddingVertical: 24
    },
    mensagemVazio: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.PP, 
        color: Cores.cinza, 
        textAlign: 'center', 
        maxWidth: 260 
    },
    lista: { 
        gap: 14, 
        paddingVertical: 8
    },
    listaVazia: {
        flexGrow: 1,
        justifyContent: 'center'
    },
    comentario: { 
        flexDirection: 'row', 
        gap: 10, 
        alignItems: 'flex-start'
    },
    comentarioResposta: {
        marginTop: 12
    },
    blocoComentario: {
        flex: 1
    },
    avatarDefault: { 
        borderWidth: 2, 
        borderColor: Cores.primaria, 
        alignItems: 'center', 
        justifyContent: 'center' 
    },
    bolha: { 
        backgroundColor: 'rgba(0,0,0,0.03)', 
        borderRadius: 14, 
        padding: 10 
    },
    linhaAutor: { 
        flexDirection: 'row', 
        flexWrap: 'wrap', 
        alignItems: 'center',
        gap: 6, 
        marginBottom: 4 
    },
    nome: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.PP, 
        fontWeight: '600', 
        color: Cores.preto
    },
    meta: { 
        fontFamily: Fontes.base, 
        fontSize: 11, 
        color: Cores.cinza 
    },
    texto: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.PP, 
        color: Cores.preto, 
        lineHeight: 20
    },
    mencao: {
        fontFamily: Fontes.base,
        fontWeight: '600',
        color: Cores.primaria
    },
    acoesComentario: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 18,
        paddingHorizontal: 6,
        paddingTop: 8
    },
    btnAcao: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    textoAcao: {
        fontFamily: Fontes.base,
        fontSize: 11,
        color: Cores.cinza,
        fontWeight: '600'
    },
    listaRespostas: {
        marginLeft: 8,
        marginTop: 4,
        paddingLeft: 10,
        borderLeftWidth: 2,
        borderLeftColor: Cores.cinza
    },
    caixaResposta: {
        marginTop: 10,
        gap: 8
    },
    linhaResposta: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    respondendoLabel: {
        fontFamily: Fontes.base,
        fontSize: 11,
        color: Cores.primariaEscura,
        fontWeight: '700'
    },
    btnCancelarResposta: {
        fontFamily: Fontes.base,
        fontSize: 11,
        color: Cores.erro
    },
    capsulaInput: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 8,
        borderWidth: 2,
        borderColor: Cores.cinza,
        borderRadius: 999,
        padding: 6,
    },
    inputResposta: {
        flex: 1,
        maxHeight: 90,
        minHeight: 36,
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        color: Cores.preto,
        paddingVertical: 8
    },
    erroTexto: { 
        fontFamily: Fontes.base, 
        fontSize: Fontes.PP, 
        color: Cores.erro, 
        marginBottom: 6 
    },
    containerInput: { 
        flexDirection: 'row', 
        alignItems: 'flex-start', 
        gap: 10, 
        paddingTop: 10, 
        borderTopWidth: 2, 
        borderTopColor: Cores.cinza 
    },
    inputComentario: { 
        flex: 1, 
        maxHeight: 90, 
        minHeight: 36,
        fontFamily: Fontes.base, 
        fontSize: Fontes.PP, 
        color: Cores.preto, 
        paddingVertical: 8 
    },
    btnEnviar: { 
        width: 38, 
        height: 38, 
        borderRadius: 19, 
        alignItems: 'center', 
        justifyContent: 'center', 
        backgroundColor: Cores.verde, 
        borderWidth: 2, 
        borderColor: Cores.preto 
    },
    btnEnviarDesabilitado: { 
        opacity: 0.5
    },
})