import { z } from 'zod'

export const CancelAuctionSchema = z.object({
  auctionId: z.string().uuid('ID inválido'),
})
