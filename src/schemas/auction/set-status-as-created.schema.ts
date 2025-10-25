import { z } from 'zod'

export const SetStatusAsCreatedSchema = z.object({
  auctionId: z.uuid(),
})
