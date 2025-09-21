import { z } from 'zod'

export const VerifyExistsUserByEmailSchema = z.object({
  email: z.string({ message: 'Email é obrigatório' }).email({ message: 'Email inválido' }),
})
