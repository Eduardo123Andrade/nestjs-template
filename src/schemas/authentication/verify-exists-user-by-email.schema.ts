import { z } from 'zod'

export const VerifyExistsUserByEmailSchema = z.object({
  email: z.email({ message: 'Email inválido' }).nonempty({ message: 'Email é obrigatório' }),
})
