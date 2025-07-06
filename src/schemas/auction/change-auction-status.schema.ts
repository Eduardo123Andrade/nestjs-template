import { z } from 'zod'

export const ChangeAuctionSchema = z.object({
  auctionId: z.string().uuid('ID inválido'),
})
