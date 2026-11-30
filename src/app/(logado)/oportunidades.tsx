
import { useState } from 'react'
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
} from 'react-native'

import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid'
import { ChipClicavel } from '@/components/misc/ChipClicavel'
import { CardOportunidade } from '@/components/misc/CardOportunidade'

import { oportunidadesExemplo } from '@/utils/oportunidadesExemplo'
import { type CategoriaOportunidade } from '@/types/Oportunidade'

import { Cores } from '@/constants/Cores'
import { Fontes } from '@/constants/Fontes'

type Filtro = 'Todos' | CategoriaOportunidade

const CATEGORIAS: Filtro[] = [
    'Todos',
    'Vaga',
    'Estágio',
    'Bolsa',
    'Mentoria',
    'Evento',
]

export default function Oportunidades() {
    const [filtro, setFiltro] = useState<Filtro>('Todos')

    const oportunidadesFiltradas = oportunidadesExemplo.filter(
        (oportunidade) =>
            filtro === 'Todos' || oportunidade.categoria === filtro
    )

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.conteudo}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.cabecalho}>
                <View style={styles.tituloContainer}>
                    <FontAwesomeFreeSolid
                        name="briefcase"
                        size={25}
                        color={Cores.primaria}
                    />

                    <Text style={styles.titulo}>
                        Oportunidades
                    </Text>
                </View>

                <Text style={styles.subtitulo}>
                    Vagas, bolsas, mentorias e eventos para impulsionar sua carreira nas exatas.
                </Text>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filtros}
            >
                {CATEGORIAS.map((categoria) => (
                    <ChipClicavel
                        key={categoria}
                        texto={categoria}
                        cor={Cores.primaria}
                        selecionado={filtro === categoria}
                        onPress={() => setFiltro(categoria)}
                    />
                ))}
            </ScrollView>

            {oportunidadesFiltradas.length === 0 ? (
                <View style={styles.vazio}>
                    <FontAwesomeFreeSolid
                        name="briefcase"
                        size={35}
                        color={Cores.cinza}
                    />

                    <Text style={styles.textoVazio}>
                        Nenhuma oportunidade por aqui ainda...
                    </Text>

                    <Text style={styles.subtextoVazio}>
                        Tente outra categoria ou volte mais tarde.
                    </Text>
                </View>
            ) : (
                <View style={styles.lista}>
                    {oportunidadesFiltradas.map((oportunidade) => (
                        <CardOportunidade
                            key={oportunidade.id}
                            oportunidade={oportunidade}
                        />
                    ))}
                </View>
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
        paddingBottom: 35,
        gap: 22,
    },

    cabecalho: {
        gap: 10,
    },

    tituloContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        fontFamily: Fontes.base,
    },

    titulo: {
        fontFamily: Fontes.base,
        fontSize: Fontes.GG,
        fontWeight: '600',
        color: Cores.primariaEscura,
    },

    subtitulo: {
        fontFamily: Fontes.base,
        fontSize: Fontes.P,
        lineHeight: 21,
        color: Cores.cinza,
    },

    filtros: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingRight: 20,
    },

    lista: {
        gap: 16,
    },

    vazio: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 55,
        gap: 12,
    },

    textoVazio: {
        fontFamily: Fontes.base,
        fontSize: Fontes.P,
        color: Cores.cinza,
        textAlign: 'center',
    },

    subtextoVazio: {
        fontFamily: Fontes.base,
        fontSize: Fontes.PP,
        color: Cores.cinza,
        textAlign: 'center',
    },
})