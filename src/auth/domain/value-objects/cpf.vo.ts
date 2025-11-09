import { InvalidCpfError } from 'src/shared/errors'
import { isCPF } from 'src/auth/utilities'

export class CpfVo {
  private readonly _value: string

  private constructor(cpf: string) {
    this._value = cpf
  }

  public static create(cpf: string): CpfVo {
    if (!isCPF(cpf)) {
      throw new InvalidCpfError('Invalid CPF format')
    }
    // Store CPF without formatting (only digits)
    const cleanCpf = cpf.replace(/\D/g, '')
    return new CpfVo(cleanCpf)
  }

  public static fromPersistence(cpf: string): CpfVo {
    return new CpfVo(cpf)
  }

  get value(): string {
    return this._value
  }

  /**
   * Returns formatted CPF (XXX.XXX.XXX-XX)
   */
  get formatted(): string {
    return this._value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
  }
}
