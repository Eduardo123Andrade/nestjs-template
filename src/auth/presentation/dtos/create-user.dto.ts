import { Type } from 'class-transformer'
import { IsEmail, IsPhoneNumber, IsString, Matches } from 'class-validator'
import { IsOlder, IsCPF } from '../validators'
import { ApiProperty } from '@nestjs/swagger'

const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,64}$/

export class CreateUserDto {
  @IsString()
  @ApiProperty({
    description: 'First name of the user',
    example: 'John',
    type: String,
  })
  public name: string

  @IsString()
  @IsCPF()
  @ApiProperty({
    description: 'CPF (Brazilian tax ID) of the user',
    example: '11144477735',
    type: String,
  })
  public cpf: string

  @IsEmail()
  @ApiProperty({
    description: 'Email address of the user',
    example: 'teste@teste.com',
    type: String,
  })
  public email: string

  @IsString()
  @IsPhoneNumber('BR', { message: 'Phone number format is invalid.' }) // Exemplo de validação BR
  @ApiProperty({
    description: 'Phone number of the user',
    example: '+5511999999999',
    type: String,
  })
  public phone: string

  @IsString()
  @Matches(STRONG_PASSWORD_REGEX, {
    message: 'Password must meet complexity requirements.',
  })
  @ApiProperty({
    description:
      'Password of the user. Must be 8-64 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.',
    example: 'StrongP@ss123',
    type: String,
  })
  public password: string

  @Type(() => Date)
  @IsOlder()
  @ApiProperty({
    description: 'Birthday of the user. User must be at least 18 years old.',
    example: '2000-01-01T00:00:00.000Z',
    type: String,
    format: 'date',
  })
  public birthday: Date
}
