import { z } from 'zod'

export const UnActiveAuctionSchema = z.object({
  auctionId: z.string().uuid('ID inválido'),
  auctionItemId: z.string().uuid('ID inválido'),
})
