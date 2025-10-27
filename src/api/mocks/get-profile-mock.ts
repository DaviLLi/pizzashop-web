import { http, HttpResponse } from 'msw'
import { type GetProfileResponse } from '../get-profile'

export const getProfileMock = http.get<never, never, GetProfileResponse>(
  '/me',
  () => {
    return HttpResponse.json({
      id: 'custom-user-id',
      name: 'John Doe',
      email: 'joedoe@example.com',
      phone: '51987654321',
      role: 'manager',
      createdAt: new Date(),
      updatedAt: null,
    })
  }
)
