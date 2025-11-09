import { registerDecorator, ValidationOptions } from 'class-validator'
import { isCPF } from 'src/auth/utilities'

export function IsCPF(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isCPF',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: {
        validate(value: string) {
          return isCPF(value)
        },
        defaultMessage() {
          return 'CPF must be a valid Brazilian CPF'
        },
      },
    })
  }
}
