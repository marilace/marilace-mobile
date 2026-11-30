import { 
    createContext, 
    useContext, 
    useEffect, 
    useState, 
    type ReactNode 
} from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

export type TamanhoFonte = 'normal' | 'grande' | 'extra-grande'

interface AcessibilidadeConfig {
    tamanhoFonte: TamanhoFonte
    altoContraste: boolean
    reduzirMovimento: boolean
    leituraFacilitada: boolean
    sublinharLinks: boolean
    indicadorFoco: boolean
    modoEscuro: boolean
}

type ChaveBooleana = Exclude<keyof AcessibilidadeConfig, 'tamanhoFonte'>

interface AcessibilidadeContextoTipo extends AcessibilidadeConfig {
    definirTamanhoFonte: (tamanho: TamanhoFonte) => void
    alternar: (chave: ChaveBooleana) => void
    restaurarPadrao: () => void
}

const CONFIG_PADRAO: AcessibilidadeConfig = {
    tamanhoFonte: 'normal',
    altoContraste: false,
    reduzirMovimento: false,
    leituraFacilitada: false,
    sublinharLinks: false,
    indicadorFoco: false,
    modoEscuro: false
}

const CHAVE_STORAGE = 'marilace_acessibilidade'

const AcessibilidadeContexto = createContext<AcessibilidadeContextoTipo | undefined>(undefined)

export function AcessibilidadeProvider({ children }: { children: ReactNode }) {

    const [config, setConfig] = useState<AcessibilidadeConfig>(CONFIG_PADRAO)
    const [carregado, setCarregado] = useState(false)

    // recupera as configurações salvas
    useEffect(() => {
        async function carregarConfiguracoes() {
            try {
                const salvo = await AsyncStorage.getItem(CHAVE_STORAGE)

                if (salvo) {
                    setConfig({ ...CONFIG_PADRAO, ...JSON.parse(salvo) })
                }
            } catch (erro) {
                console.log('Erro ao carregar acessibilidade:', erro)
            } finally {
                setCarregado(true)
            }
        }

        carregarConfiguracoes()
    }, [])

    // salva as configurações toda vez q forem alteradas
    useEffect(() => {
        if (!carregado) return

        async function salvarConfiguracoes() {
            try {
                await AsyncStorage.setItem(CHAVE_STORAGE, JSON.stringify(config))
            } catch (erro) {
                console.log('Erro ao salvar acessibilidade:', erro)
            }
        }

        salvarConfiguracoes()
    }, [config, carregado])

    const definirTamanhoFonte = (tamanho: TamanhoFonte) => {
        setConfig(atual => ({ ...atual, tamanhoFonte: tamanho }))
    }

    const alternar = (chave: ChaveBooleana) => {
        setConfig(atual => ({ ...atual, [chave]: !atual[chave] }))
    }

    const restaurarPadrao = () => {
        setConfig(CONFIG_PADRAO)
    }

    if (!carregado) return null

    return (
        <AcessibilidadeContexto.Provider
            value={{
                ...config,
                definirTamanhoFonte,
                alternar,
                restaurarPadrao
            }}
        >
            {children}
        </AcessibilidadeContexto.Provider>
    )
}

// hook p/ acessar as configurações
export function useAcessibilidade() {
    const contexto = useContext(AcessibilidadeContexto)

    if (contexto === undefined) {
        throw new Error('useAcessibilidade precisa estar dentro de um <AcessibilidadeProvider>')
    }

    return contexto
}
