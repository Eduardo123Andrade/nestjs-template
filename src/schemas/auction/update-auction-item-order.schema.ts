import { z } from 'zod'

export const UpdateAuctionItemsOrderSchema = z.object({
  auctionId: z.string().uuid('ID inválido'),
  items: z.array(
    z.object({
      id: z.string().uuid('ID inválido'),
      position: z.number().min(1, 'Ordem é obrigatória'),
    }),
  ),
})
