
import { useState, useEffect } from 'react'
import { Cores } from '@/constants/Cores'
import { Fontes } from '@/constants/Fontes'
import {
    Modal,
    View,
    Text,
    TextInput,
    Pressable,
    ScrollView,
    StyleSheet,
    Linking,
    ActivityIndicator,
} from 'react-native'
import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid'
import { useAutenticacao } from '@/hooks/useAutenticacao'
import type { LinksPerfil, LinkLivre } from '@/types/Usuario'

const PREFIXO_GITHUB = 'https://github.com/'
const PREFIXO_LINKEDIN = 'https://www.linkedin.com/in/'
const QTD_LINKS_LIVRES = 3

type ModalLinksProps = {
    aberto: boolean
    fechar: () => void
    links?: LinksPerfil
    ehMeuPerfil: boolean
}

function ehLinkHttps(valor: string) {
    try {
        return new URL(valor).protocol === 'https:'
    } catch {
        return false
    }
}

function linksLivres(links?: LinksPerfil): LinkLivre[] {
    const salvos = links?.outros ?? []

    return Array.from({ length: QTD_LINKS_LIVRES }, (_, i) => ({
        titulo: salvos[i]?.titulo ?? '',
        url: salvos[i]?.url ?? '',
    }))
}

export default function ModalLinks({
    aberto,
    fechar,
    links,
    ehMeuPerfil,
}: ModalLinksProps) {
    const { atualizarLinks } = useAutenticacao()

    const [github, setGithub] = useState('')
    const [linkedin, setLinkedin] = useState('')
    const [livres, setLivres] = useState<LinkLivre[]>(linksLivres())
    const [salvando, setSalvando] = useState(false)
    const [erro, setErro] = useState('')

    useEffect(() => {
        if (aberto) {
            setGithub(links?.github ?? '')
            setLinkedin(links?.linkedin ?? '')
            setLivres(linksLivres(links))
            setErro('')
        }
    }, [aberto, links])

    const alterarLivre = (
        indice: number,
        campo: keyof LinkLivre,
        valor: string
    ) => {
        setLivres(atuais =>
            atuais.map((item, i) =>
                i === indice
                    ? { ...item, [campo]: valor }
                    : item
            )
        )
    }

    const validar = (): string => {
        const gh = github.trim()
        const li = linkedin.trim()

        if (
            gh &&
            (!gh.startsWith(PREFIXO_GITHUB) ||
                gh.length === PREFIXO_GITHUB.length)
        ) {
            return `O link do GitHub deve começar com ${PREFIXO_GITHUB} e conter seu usuário.`
        }

        if (
            li &&
            (!li.startsWith(PREFIXO_LINKEDIN) ||
                li.length === PREFIXO_LINKEDIN.length)
        ) {
            return `O link do LinkedIn deve começar com ${PREFIXO_LINKEDIN} e conter seu perfil.`
        }

        for (let i = 0; i < livres.length; i++) {
            const titulo = livres[i].titulo.trim()
            const url = livres[i].url.trim()

            if (!titulo && !url) continue

            if (!titulo) return `Link livre ${i + 1}: informe um título.`
            if (!url) return `Link livre ${i + 1}: informe o endereço do link.`
            if (!ehLinkHttps(url)) {
                return `Link livre ${i + 1}: o link deve começar com https://`
            }
        }

        return ''
    }

    const salvar = async () => {
        const mensagemErro = validar()

        if (mensagemErro) {
            setErro(mensagemErro)
            return
        }

        setSalvando(true)
        setErro('')

        try {
            const outros = livres
                .map(item => ({
                    titulo: item.titulo.trim(),
                    url: item.url.trim(),
                }))
                .filter(item => item.titulo && item.url)

            const retorno = await atualizarLinks({
                github: github.trim(),
                linkedin: linkedin.trim(),
                outros,
            })

            if (retorno !== 'sucesso') {
                setErro(retorno)
                return
            }

            fechar()
        } catch {
            setErro('Não foi possível salvar os links. Tente novamente.')
        } finally {
            setSalvando(false)
        }
    }

    const itensVisiveis: {
        chave: string
        titulo: string
        url: string
        tipo: 'github' | 'linkedin' | 'outro'
    }[] = []

    if (links?.github) {
        itensVisiveis.push({
            chave: 'github',
            titulo: 'GitHub',
            url: links.github,
            tipo: 'github',
        })
    }

    if (links?.linkedin) {
        itensVisiveis.push({
            chave: 'linkedin',
            titulo: 'LinkedIn',
            url: links.linkedin,
            tipo: 'linkedin',
        })
    }

    links?.outros?.forEach((item, i) => {
        if (item.titulo && item.url) {
            itensVisiveis.push({
                chave: `outro-${i}`,
                titulo: item.titulo,
                url: item.url,
                tipo: 'outro',
            })
        }
    })

    const abrirLink = async (url: string) => {
        if (!ehLinkHttps(url)) return

        try {
            await Linking.openURL(url)
        } catch {
            setErro('Não foi possível abrir este link.')
        }
    }

    return (
        <Modal
            visible={aberto}
            transparent
            animationType="fade"
            onRequestClose={fechar}
            statusBarTranslucent
        >
            <View style={styles.overlay}>
                <Pressable
                    style={StyleSheet.absoluteFill}
                    onPress={fechar}
                    disabled={salvando}
                />

                <View style={styles.container}>
                    <View style={styles.cabecalho}>
                        <Text style={styles.titulo}>
                            {ehMeuPerfil ? 'Editar links' : 'Links'}
                        </Text>

                        <Pressable
                            onPress={fechar}
                            disabled={salvando}
                            style={styles.btnFechar}
                            accessibilityLabel="Fechar"
                        >
                            <FontAwesomeFreeSolid name="times" size={20} color={Cores.preto} />
                        </Pressable>
                    </View>

                    {ehMeuPerfil ? (
                        <>
                            <ScrollView
                                style={styles.scroll}
                                showsVerticalScrollIndicator={false}
                                keyboardShouldPersistTaps="handled"
                            >
                                <View style={styles.formulario}>
                                    <View style={styles.campo}>
                                        <View style={styles.label}>
                                            <FontAwesomeFreeSolid name="link" size={20} color={Cores.preto} />
                                            <Text style={styles.labelTexto}>
                                                GitHub
                                            </Text>
                                        </View>

                                        <TextInput
                                            style={styles.input}
                                            value={github}
                                            onChangeText={setGithub}
                                            editable={!salvando}
                                            placeholder={`${PREFIXO_GITHUB}seu-perfil`}
                                            placeholderTextColor={Cores.cinza}
                                            autoCapitalize="none"
                                            keyboardType="url"
                                            autoCorrect={false}
                                        />
                                    </View>

                                    <View style={styles.campo}>
                                        <View style={styles.label}>
                                            <FontAwesomeFreeSolid name="link" size={20} color={Cores.preto} />
                                            <Text style={styles.labelTexto}>
                                                LinkedIn
                                            </Text>
                                        </View>

                                        <TextInput
                                            style={styles.input}
                                            value={linkedin}
                                            onChangeText={setLinkedin}
                                            editable={!salvando}
                                            placeholder={`${PREFIXO_LINKEDIN}seu-perfil`}
                                            placeholderTextColor={Cores.cinza}
                                            autoCapitalize="none"
                                            keyboardType="url"
                                            autoCorrect={false}
                                        />
                                    </View>

                                    <View style={styles.divisor}>
                                        <View style={styles.linha} />
                                        <Text style={styles.divisorTexto}>
                                            Outros links
                                        </Text>
                                        <View style={styles.linha} />
                                    </View>

                                    {livres.map((item, i) => (
                                        <View
                                            key={i}
                                            style={styles.linkLivre}
                                        >
                                            <View style={styles.label}>
                                                <View style={styles.estrela} />
                                                <Text style={styles.labelTexto}>
                                                    {`Link livre ${i + 1}`}
                                                </Text>
                                            </View>

                                            <TextInput
                                                style={[
                                                    styles.input,
                                                    styles.inputTitulo,
                                                ]}
                                                value={item.titulo}
                                                onChangeText={valor =>
                                                    alterarLivre(i, 'titulo', valor)
                                                }
                                                editable={!salvando}
                                                maxLength={30}
                                                placeholder="Título"
                                                placeholderTextColor={Cores.cinza}
                                            />

                                            <TextInput
                                                style={styles.input}
                                                value={item.url}
                                                onChangeText={valor =>
                                                    alterarLivre(i, 'url', valor)
                                                }
                                                editable={!salvando}
                                                placeholder="https://..."
                                                placeholderTextColor={Cores.cinza}
                                                keyboardType="url"
                                                autoCapitalize="none"
                                                autoCorrect={false}
                                            />
                                        </View>
                                    ))}

                                    <Text style={styles.desc}>
                                        Deixe um campo vazio para remover o link. :)
                                    </Text>

                                    {!!erro && (
                                        <Text style={styles.erroTexto}>
                                            {erro}
                                        </Text>
                                    )}
                                </View>
                            </ScrollView>

                            <View style={styles.acoes}>
                                <Pressable
                                    onPress={fechar}
                                    disabled={salvando}
                                    style={styles.btnCancelar}
                                >
                                    <Text style={styles.textoCancelar}>
                                        Cancelar
                                    </Text>
                                </Pressable>

                                <Pressable
                                    onPress={salvar}
                                    disabled={salvando}
                                    style={[
                                        styles.btnSalvar,
                                        salvando && styles.desabilitado,
                                    ]}
                                >
                                    {salvando ? (
                                        <ActivityIndicator
                                            color={Cores.preto}
                                        />
                                    ) : (
                                        <Text style={styles.textoSalvar}>
                                            Salvar links
                                        </Text>
                                    )}
                                </Pressable>
                            </View>
                        </>
                    ) : itensVisiveis.length === 0 ? (
                        <View style={styles.vazio}>
                            <FontAwesomeFreeSolid name="face-frown" size={20} color={Cores.preto} />

                            <Text style={styles.textoVazio}>
                                Poxa! Parece que não tem links aqui.
                            </Text>
                        </View>
                    ) : (
                        <ScrollView
                            style={styles.listaLinks}
                            showsVerticalScrollIndicator={false}
                        >
                            {itensVisiveis.map(item => (
                                <Pressable
                                    key={item.chave}
                                    onPress={() => abrirLink(item.url)}
                                    style={({ pressed }) => [
                                        styles.itemLink,
                                        pressed && styles.itemLinkPressionado,
                                    ]}
                                >
                                    {item.tipo === 'github' ? (
                                        <FontAwesomeFreeSolid name="link" size={20} color={Cores.preto} />
                                    ) : item.tipo === 'linkedin' ? (
                                        <FontAwesomeFreeSolid name="link" size={20} color={Cores.preto} />
                                    ) : (
                                        <FontAwesomeFreeSolid name="link" size={20} color={Cores.preto} />
                                    )}

                                    <Text
                                        style={styles.itemTitulo}
                                        numberOfLines={1}
                                    >
                                        {item.titulo}
                                    </Text>

                                    <FontAwesomeFreeSolid name="external-link" size={19} color={Cores.cinza} />
                                </Pressable>
                            ))}
                        </ScrollView>
                    )}
                </View>
            </View>
        </Modal>
    )
}

export const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    container: {
        width: '100%',
        maxWidth: 500,
        maxHeight: '85%',
        backgroundColor: Cores.branco,
        borderRadius: 28,
        borderWidth: 2,
        borderColor: Cores.cinza,
        padding: 22,
        gap: 18,
    },

    cabecalho: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    titulo: {
        fontFamily: Fontes.logo,
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: 1,
        color: Cores.primaria,
    },

    btnFechar: {
        padding: 5,
        borderRadius: 999,
    },

    scroll: {
        flexGrow: 0,
    },

    formulario: {
        gap: 16,
        paddingBottom: 5,
    },

    campo: {
        gap: 7,
    },

    label: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
    },

    labelTexto: {
        fontFamily: Fontes.base,
        fontSize: 14,
        fontWeight: '700',
        color: Cores.primaria,
    },

    input: {
        width: '100%',
        fontFamily: Fontes.base,
        fontSize: 13,
        color: Cores.preto,
        backgroundColor: Cores.branco,
        borderWidth: 2,
        borderColor: Cores.cinza,
        borderRadius: 15,
        paddingHorizontal: 13,
        paddingVertical: 11,
    },

    inputTitulo: {
        fontWeight: '600',
    },

    divisor: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginVertical: 5,
    },

    linha: {
        flex: 1,
        borderTopWidth: 1.5,
        borderStyle: 'dashed',
        borderColor: Cores.cinza,
    },

    divisorTexto: {
        fontFamily: Fontes.base,
        fontSize: 13,
        fontWeight: '600',
        color: Cores.cinza,
    },

    linkLivre: {
        gap: 7,
    },

    estrela: {
        width: 8,
        height: 8,
        borderRadius: 2,
        backgroundColor: Cores.primaria,
        transform: [{ rotate: '45deg' }],
    },

    desc: {
        fontFamily: Fontes.base,
        fontSize: 11,
        color: Cores.cinza,
    },

    erroTexto: {
        fontFamily: Fontes.base,
        fontSize: 12,
        fontWeight: '600',
        color: Cores.rosa,
        backgroundColor: 'rgba(255, 203, 203, 0.3)',
        padding: 10,
        borderRadius: 12,
        overflow: 'hidden',
    },

    acoes: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 10,
        marginTop: 2,
    },

    btnCancelar: {
        paddingVertical: 11,
        paddingHorizontal: 15,
        borderRadius: 999,
    },

    textoCancelar: {
        fontFamily: Fontes.base,
        fontSize: 13,
        fontWeight: '600',
        color: Cores.cinza,
    },

    btnSalvar: {
        backgroundColor: Cores.verde,
        borderWidth: 2,
        borderColor: Cores.preto,
        paddingVertical: 11,
        paddingHorizontal: 20,
        borderRadius: 999,
        elevation: 4,
    },

    textoSalvar: {
        fontFamily: Fontes.base,
        fontSize: 13,
        fontWeight: '700',
        color: Cores.preto,
    },

    desabilitado: {
        opacity: 0.6,
    },

    listaLinks: {
        flexGrow: 0,
    },

    itemLink: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 13,
        paddingHorizontal: 15,
        borderRadius: 999,
        borderWidth: 2,
        borderColor: Cores.cinza,
        backgroundColor: Cores.branco,
        marginBottom: 11,
    },

    itemLinkPressionado: {
        backgroundColor: Cores.verde,
        borderColor: Cores.preto,
    },

    itemTitulo: {
        flex: 1,
        fontFamily: Fontes.base,
        fontSize: 14,
        fontWeight: '600',
        color: Cores.cinza,
    },

    vazio: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        paddingVertical: 25,
    },

    textoVazio: {
        fontFamily: Fontes.base,
        fontSize: 14,
        fontWeight: '500',
        color: Cores.cinza,
        textAlign: 'center',
    },
})