import { MultipartFile } from '@fastify/multipart'

export const formatMultipartIntoData = (body: any) => {
  const formData: Record<string, any> = {}
  const images: MultipartFile[] = []

  for (const [key, value] of Object.entries(body)) {
    if (Array.isArray(value)) {
      // Se for array (como images), separa arquivos dos campos
      const files = value.filter((item: any) => item.type === 'file')
      const fields = value.filter((item: any) => item.type === 'field')
      
      if (files.length > 0) {
        images.push(...files)
      }
      if (fields.length > 0) {
        formData[key] = fields.map((field: any) => {
          const numValue = Number(field.value)
          return Number.isSafeInteger(numValue) ? numValue : field.value
        })
      }
    } else if (value.type === 'file') {
      images.push(value)
    } else if (value.type === 'field') {
      const numValue = Number(value.value)
      formData[key] = Number.isSafeInteger(numValue) ? numValue : value.value
    }
  }

  return { formData, images }
}
