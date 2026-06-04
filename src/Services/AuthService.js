
import axios from 'axios'
import { jwtDecode } from 'jwt-decode'

export const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function login({ email, password }) {
  const { data } = await client.post('/login', {
    email,
    password,
  })

  return data.token || data.Token
}

export function decodeToken(token) {
  const decoded = jwtDecode(token)

  return {
    id:
      decoded.nameid ||
      decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],

    email:
      decoded.email ||
      decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'],

    role:
      decoded.role ||
      decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'],

    exp: decoded.exp,
    raw: decoded,
  }
}