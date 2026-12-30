import { userService } from '~/services/user.service'
import type { ValidateUserResponse } from '~/types/user'

export const useUserValidation = () => {
  const result = ref<ValidateUserResponse | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const validateUser = async (phone: string) => {
    loading.value = true
    error.value = null
    result.value = null

    try {
      result.value = await userService.validate(phone)
    } catch {
      error.value = 'No se pudo conectar con el servidor'
    } finally {
      loading.value = false
    }
  }

  return {
    result,
    loading,
    error,
    validateUser
  }
}