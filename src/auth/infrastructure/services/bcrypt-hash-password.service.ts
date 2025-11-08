import { Injectable } from '@nestjs/common'
import { IHashPassword } from 'src/auth/domain/interfaces/hash-password.interface'
import bcrypt from 'bcrypt'

@Injectable()
export class BcryptHashPassword implements IHashPassword {
  private readonly SALTS_NUMBER = 10
  async hash(plainPassword: string): Promise<string> {
    const salts = await bcrypt.genSalt(this.SALTS_NUMBER)
    const hashedPassword = await bcrypt.hash(plainPassword, salts)
    return hashedPassword
  }
  async compare(
    hashedPassword: string,
    plainPassword: string
  ): Promise<boolean> {
    const result = await bcrypt.compare(plainPassword, hashedPassword)
    return result
  }
}
