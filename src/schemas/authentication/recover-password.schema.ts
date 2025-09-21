import { z } from 'zod'

export const RecoverPasswordSchema = z.object({
  email: z.email({ message: 'Email inválido' }).nonempty({ message: 'Email obrigatorio' }),
  token: z
    .string()
    // TODO - corrigir mensagem - resposta vindo em ingles
    .length(6, { message: 'Token deve ter 6 digitos' })
    .nonempty()
    .refine((data) => !Number.isSafeInteger(data), {
      message: 'Token inválido',
      path: ['token'],
    }),
  password: z
    .string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 'Senha deve conter pelo menos uma letra maiúscula, uma minúscula, um número e um caractere especial'),
  confirmPassword: z.string(),
})
