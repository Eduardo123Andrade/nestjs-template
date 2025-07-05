export interface SessionTokenDTO {
  id: string
  token: string
  userId: string
  isValid: boolean
  createdAt: Date
  updatedAt: Date
}
