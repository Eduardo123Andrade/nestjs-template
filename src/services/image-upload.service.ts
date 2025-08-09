import fs from 'fs'
import { pipeline } from 'node:stream/promises'
import { resolve } from 'node:path'
import prisma from '@/lib/prisma'
import { MultipartFile } from '@fastify/multipart'

const saveImageFiles = async (files: MultipartFile[]): Promise<string[]> => {
  const directory = resolve(__dirname, '..', '..', 'uploads')
  if (!fs.existsSync(directory)) fs.mkdirSync(directory, { recursive: true })

  const savedPaths: string[] = []

  for (const file of files) {
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}-${file.filename}`
    const filePath = resolve(directory, fileName)
    const relativePath = `uploads/${fileName}`

    console.log(file.filename)

    await pipeline(file.file, fs.createWriteStream(filePath))
    savedPaths.push(relativePath)
  }

  return savedPaths
}

export const ImageUploadService = {
  saveImageFiles,
}
