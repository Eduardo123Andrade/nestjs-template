import { emailService } from './email.service'
import fs from 'fs'
import { pipeline } from 'node:stream/promises'
import { resolve } from 'node:path'
import prisma from '@/lib/prisma'
import { MultipartFile } from '@fastify/multipart'

const saveImageFiles = async (files: MultipartFile[]): Promise<string[]> => {
  const savedPaths: string[] = []
  const fileServerUrl = process.env.FILE_SERVER_URL || 'http://localhost:9000'
  const fileApiUrl = process.env.FILE_API_URL || 'http://localhost:3001'
  
  for (const file of files) {
    const _filename = String(file.filename)
    const cleanFileName = _filename.replace(/[^a-zA-Z0-9.]/g, '')
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}-${cleanFileName}`
    const fileUrl = `${fileServerUrl}/uploads/${fileName}`
    
    const fileBuffer = await file.toBuffer()
    const response = await fetch(`${fileApiUrl}/upload`, {
      method: 'POST',
      body: fileBuffer,
      headers: {
        'Content-Type': file.mimetype,
        'X-Filename': fileName
      }
    })
    
    if (!response.ok) {
      throw new Error(`Failed to upload ${fileName}`)
    }
    
    savedPaths.push(fileUrl)
  }

  return savedPaths
}

export const ImageUploadService = {
  saveImageFiles,
}
