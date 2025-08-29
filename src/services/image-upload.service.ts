import { emailService } from './email.service'
import fs from 'fs'
import { pipeline } from 'node:stream/promises'
import { resolve } from 'node:path'
import prisma from '@/lib/prisma'
import { MultipartFile } from '@fastify/multipart'

const saveImageFiles = async (files: MultipartFile[]): Promise<string[]> => {
  const savedPaths: string[] = []
  const fileApiUrl = process.env.FILE_API_URL || 'http://localhost:3001'

  for (const file of files) {
    const _filename = String(file.filename)
    const cleanFileName = _filename.replace(/[^a-zA-Z0-9.]/g, '')
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}-${cleanFileName}`
    const fileUrl = `${fileApiUrl}/uploads/${fileName}`

    const fileBuffer = await file.toBuffer()
    console.log(`${fileApiUrl}/upload`)
    const response = await fetch(`${fileApiUrl}/upload`, {
      method: 'POST',
      body: fileBuffer,
      headers: {
        'Content-Type': file.mimetype,
        'X-Filename': fileName,
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to upload ${fileName}`)
    }

    savedPaths.push(fileUrl)
  }

  return savedPaths
}

const deleteImageFile = async (filename: string): Promise<boolean> => {
  const fileApiUrl = process.env.FILE_API_URL || 'http://localhost:3001'

  const response = await fetch(`${fileApiUrl}/delete/${filename}`, {
    method: 'DELETE',
  })

  return response.ok
}

export const ImageUploadService = {
  saveImageFiles,
  deleteImageFile,
}
