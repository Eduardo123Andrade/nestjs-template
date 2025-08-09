import { MultipartFile } from '@fastify/multipart'

export const formatMultipartIntoData = async (parts: AsyncIterableIterator<any>) => {
  const formData: Record<string, any> = {}
  const images: MultipartFile[] = []

  for await (const part of parts) {
    if (part.type === 'file') {
      images.push(part)
    } else {
      const numValue = Number(part.value)
      const processedValue = Number.isSafeInteger(numValue) ? numValue : part.value
      
      if (formData[part.fieldname]) {
        formData[part.fieldname] = Array.isArray(formData[part.fieldname]) 
          ? [...formData[part.fieldname], processedValue]
          : [formData[part.fieldname], processedValue]
      } else {
        formData[part.fieldname] = processedValue
      }
    }
  }

  return { formData, images }
}
