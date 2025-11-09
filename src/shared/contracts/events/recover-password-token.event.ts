export class RecoverPasswordTokenEvent {
  constructor(
    public readonly email: string,

    public readonly name: string,

    public readonly token: string
  ) {}
}
