
import { StyleSheet } from 'react-native'
import { useAcessibilidade } from '@/contexts/AcessibilidadeContexto'
import { Cores } from '@/constants/Cores'

const CORES_ESCURO = {
    branco: '#1c1a22',
    preto: '#f2f0e8',
    pretoFixo: '#030305',
    cinza: '#9f9ca4',
    cinzaClaro: '#353439',
    primaria: '#b58cf0',
    primariaEscura: '#e0cdfb',
    rosa: '#e8b3b3',
    verde: '#b8dd85'
}

const CORES_CONTRASTE = {
    branco: '#ffffff',
    preto: '#000000',
    cinza: '#4a4a4a',
    rosa: '#ff8a8a',
    verde: '#A6D645'
}

export function useAcessibilidadeEstilos() {
    const {
        tamanhoFonte,
        altoContraste,
        leituraFacilitada,
        modoEscuro
    } = useAcessibilidade()

    const tamanhosFonte = {
        normal: {
            pequeno: 12,
            medio: 14,
            grande: 16,
            titulo: 20
        },
        grande: {
            pequeno: 14,
            medio: 16,
            grande: 18,
            titulo: 22
        },
        'extra-grande': {
            pequeno: 16,
            medio: 18,
            grande: 20,
            titulo: 24
        }
    }

    const cores = altoContraste
        ? CORES_CONTRASTE
        : modoEscuro
            ? CORES_ESCURO
            : Cores

    const estilos = StyleSheet.create({
        textoPequeno: {
            fontSize: tamanhosFonte[tamanhoFonte].pequeno,
            color: cores.preto,
            letterSpacing: leituraFacilitada ? 0.5 : 0,
            lineHeight: leituraFacilitada ? tamanhosFonte[tamanhoFonte].pequeno * 1.6 : undefined
        },
        textoMedio: {
            fontSize: tamanhosFonte[tamanhoFonte].medio,
            color: cores.preto,
            letterSpacing: leituraFacilitada ? 0.5 : 0,
            lineHeight: leituraFacilitada ? tamanhosFonte[tamanhoFonte].medio * 1.6 : undefined
        },
        textoGrande: {
            fontSize: tamanhosFonte[tamanhoFonte].grande,
            color: cores.preto,
            letterSpacing: leituraFacilitada ? 0.5 : 0,
            lineHeight: leituraFacilitada ? tamanhosFonte[tamanhoFonte].grande * 1.6 : undefined
        },
        titulo: {
            fontSize: tamanhosFonte[tamanhoFonte].titulo,
            color: cores.preto,
            letterSpacing: leituraFacilitada ? 0.5 : 0,
            lineHeight: leituraFacilitada ? tamanhosFonte[tamanhoFonte].titulo * 1.6 : undefined
        },
        container: {
            backgroundColor: cores.branco,
            flex: 1
        },
        link: {
            textDecorationLine: 'underline'
        }
    })

    return { estilos, cores }
}
