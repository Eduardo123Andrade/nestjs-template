import { z } from 'zod'

export const EditAuctionSchema = z.object({
  auctionId: z.string().uuid('ID inválido'),
  title: z.string().max(100, 'Quantidade de caracteres superior a 100'),
  description: z.string().max(5000, 'Quantidade de caracteres superior a 5000'),
})
