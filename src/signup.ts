import { BASE_URL, SIGNUP_ENDPOINT } from './env'

export async function signup(body: {
  name: string
  username: string
  email: string
  password: string
}) {
  const res = await fetch(`${BASE_URL}${SIGNUP_ENDPOINT}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  const json = await res.json()

  return {
    status: res.status,
    body: json,
  }
}
