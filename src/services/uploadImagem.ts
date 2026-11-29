import * as FileSystem from 'expo-file-system/legacy'

export async function enviarImagem(uri: string): Promise<string> {
    const formData = new FormData()

    formData.append('file', {
        uri,  // caminho local do arquivo no celular
        type: 'image/jpeg', // tipo do arquivo
        name: 'upload.jpg', // nome do arquivo
    } as any)
    formData.append('upload_preset', process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET as string)

    const resposta = await FileSystem.uploadAsync(
        `https://api.cloudinary.com/v1_1/${process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        uri,
        {
            httpMethod: 'POST',
            uploadType: FileSystem.FileSystemUploadType.MULTIPART,
            fieldName: 'file',
            parameters: { upload_preset: process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET as string },
        }
    )

    if (resposta.status !== 200) {
        console.error('Cloudinary respondeu:', resposta.status, resposta.body)
        throw new Error('Falha ao enviar a imagem.')
    }

    return JSON.parse(resposta.body).secure_url
}

export async function enviarFotoGoogle(photoURL: string): Promise<string> {
    const uri = `${FileSystem.cacheDirectory}foto-google.jpg`
    const resposta = await FileSystem.downloadAsync(photoURL, uri)

    if (resposta.status !== 200) {
        throw new Error('Não foi possível obter a foto do Google.')
    }

    return await enviarImagem(resposta.uri)
}