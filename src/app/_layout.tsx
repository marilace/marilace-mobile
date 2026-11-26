import { Cores } from "@/constants/Cores";
import { Fontes } from "@/constants/Fontes";
import { AutenticacaoProvider } from "@/contexts/AutenticacaoContexto";
import { useAutenticacao } from "@/hooks/useAutenticacao";
import {
  autenticacao,
  FirebaseError,
  signInWithEmailAndPassword,
} from "@/services/Firebase";

//TODO: substituir pelo tabler icons (a mesma q o web)
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid";

import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import { AcessibilidadeProvider } from "@/contexts/AcessibilidadeContexto";

SplashScreen.preventAutoHideAsync();

function Validacoes() {
  const { usuario, carregando } = useAutenticacao();
  
  const segments = useSegments();
  const router = useRouter();

  const [fontes] = useFonts({
    MoonbaseAlpha: require("@/assets/fonts/MoonbaseAlpha-Regular.otf"),
    Outfit: require("@/assets/fonts/Outfit-VariableFont_wght.ttf"),
  });

  useEffect(() => {
    if (fontes && !carregando) {
      SplashScreen.hideAsync();
    }
  }, [fontes, carregando]);

  useEffect(() => {
    if (!fontes || !carregando) return;
    const grupoProtegido = segments[0] === "(logado)";

    if (!usuario && grupoProtegido) {
      router.replace("/"); //usuario nao logado: redireciona p/ login

    } else if (usuario && !grupoProtegido) {
      router.replace("/(logado)/home"); //usuario logado: forum
    }
  }, [usuario, fontes, carregando, segments]);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="registro" />
        <Stack.Screen name="sobre" />
      </Stack>
    </SafeAreaProvider>
  );
}

export default function RootLayout() {
  return (
    <AcessibilidadeProvider>
      <AutenticacaoProvider>
        <Validacoes />
      </AutenticacaoProvider>
    </AcessibilidadeProvider>

  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 50,
    backgroundColor: Cores.branco,
  },
  erro: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    gap: 8,
  },
  erroMensagem: {
    color: Cores.preto,
    fontFamily: Fontes.base,
    fontSize: Fontes.G,
    textAlign: "center",
    maxWidth: 400,
  },
});
