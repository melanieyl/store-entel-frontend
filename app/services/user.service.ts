import type { ValidateUserResponse } from '~/types/user'

export const userService = {
  validate(phone: string) {
    const { $api } = useNuxtApp()

    return $api<ValidateUserResponse>('/users/validate', {
      method: 'POST',
      body: {
        phone
      }
    })
  }
}