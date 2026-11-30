import { type FontAwesomeFreeSolidIconName } from '@react-native-vector-icons/fontawesome-free-solid'
import { type OportunidadeTipo } from '@/types/Oportunidade'
import { Cores } from '@/constants/Cores'

export const ICONE_CATEGORIA: Record<OportunidadeTipo['categoria'], FontAwesomeFreeSolidIconName> = {
    'Vaga': 'briefcase',
    'Estágio': 'graduation-cap',
    'Bolsa': 'award',
    'Mentoria': 'users',
    'Evento': 'calendar-days',
}

export const COR_CATEGORIA: Record<OportunidadeTipo['categoria'], string> = {
    'Vaga': Cores.primaria,
    'Estágio': Cores.verde,
    'Bolsa': Cores.rosa,
    'Mentoria': Cores.primariaEscura,
    'Evento': Cores.cinza,
}