import { registerDecorator, ValidationOptions } from 'class-validator'
import { isOlder } from 'src/auth/utilities'

export function IsOlder(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isOlder',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: {
        validate(value: Date) {
          return isOlder(new Date(value))
        },
      },
    })
  }
}
