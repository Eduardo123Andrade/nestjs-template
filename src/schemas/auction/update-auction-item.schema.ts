// validateEditAuctionItemSchemaBody

import { z } from 'zod'

export const UpdateAuctionItemSchema = z.object({
  id: z.string().uuid('ID inválido'),
  auctionId: z.string().uuid('ID inválido'),
  categoryId: z.string().uuid('ID inválido'),
  subcategoryId: z.string().uuid('ID inválido'),
  name: z.string().max(100, 'Quantidade de caracteres superior a 100'),
  description: z.string().max(5000, 'Quantidade de caracteres superior a 5000'),
  initialValue: z.number().min(1, 'Valor inicial é obrigatório'),
  imagesToDelete: z.array(z.uuid()).min(0),
  images: z.array(z.any()).min(0),
})
