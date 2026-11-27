export async function enviarImagem(uri: string): Promise<string> {
    const formData = new FormData()

    formData.append('file', {
        uri,  // caminho local do arquivo no celular
        type: 'image/jpeg', // tipo do arquivo
        name: 'upload.jpg', // nome do arquivo
    } as any)
    formData.append('upload_preset', process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET as string)

    const resposta = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: 'POST', body: formData }
    )

    if (!resposta.ok) {
        throw new Error('Falha ao enviar a imagem.')
    }

    const dados = await resposta.json()

    return dados.secure_url
}

import * as FileSystem from 'expo-file-system/legacy'

export async function enviarFotoGoogle(photoURL: string): Promise<string> {
    const uri = `${FileSystem.cacheDirectory}foto-google.jpg`

    const resposta = await FileSystem.downloadAsync(photoURL, uri)

    if (resposta.status !== 200) {
        throw new Error('Não foi possível obter a foto do Google.')
    }

    return await enviarImagem(resposta.uri)
}