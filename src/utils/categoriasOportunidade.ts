import { 
    IconBriefcase, 
    IconSchool, 
    IconAward, 
    IconUsers, 
    IconCalendarEvent 
} from '@tabler/icons-react-native'
import { type OportunidadeTipo } from '@/types/Oportunidade'
import { Cores } from '@/constants/Cores'

export const ICONE_CATEGORIA: Record<OportunidadeTipo['categoria'], typeof IconBriefcase> = {
    'Vaga': IconBriefcase,
    'Estágio': IconSchool,
    'Bolsa': IconAward,
    'Mentoria': IconUsers,
    'Evento': IconCalendarEvent,
}

export const COR_CATEGORIA: Record<OportunidadeTipo['categoria'], string> = {
    'Vaga': Cores.primaria,
    'Estágio': Cores.verde,
    'Bolsa': Cores.rosa,
    'Mentoria': Cores.primariaEscura,
    'Evento': Cores.cinza,
}