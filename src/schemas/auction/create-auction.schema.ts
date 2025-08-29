import { z } from 'zod'

export const CreateAuctionSchema = z.object({
  title: z.string().max(100, 'Quantidade de caracteres superior a 100'),
  releaseDate: z
    .string()
    .refine((date) => {
      const _parsedDate = Date.parse(date)
      return !Number.isNaN(_parsedDate)
    }, 'Formato de data inválido')
    .transform((date) => new Date(date)),
  finishDate: z
    .string()
    .refine((date) => {
      const _parsedDate = Date.parse(date)
      return !Number.isNaN(_parsedDate)
    }, 'Formato de data inválido')
    .transform((date) => new Date(date)),
  description: z.string().max(5000, 'Quantidade de caracteres superior a 5000'),
})
