import { BASE_URL, SIGNUP_ENDPOINT } from '../../env'
import {
  randomEmail,
  randomName,
  randomPassword,
  randomString,
  randomUsername,
} from '../../randomGenerators'
import { signup } from '../../signup'

describe('POST /api/auth/signup - validation errors', () => {
  test('rejects all empty fields', async () => {
    const response = await signup({
      username: '',
      email: '',
      name: '',
      password: '',
    })

    expect(response).toEqual({
      status: 400,
      body: {
        success: false,
        message: 'Missing fields: name, email, username, password',
      },
    })
  })

  test('rejects missing username', async () => {
    const response = await signup({
      username: '',
      email: randomEmail(),
      name: randomName(),
      password: randomPassword(),
    })

    expect(response).toEqual({
      status: 400,
      body: {
        success: false,
        message: 'Missing fields: username',
      },
    })
  })

  test('rejects missing email', async () => {
    const response = await signup({
      username: randomUsername(),
      email: '',
      name: randomName(),
      password: randomPassword(),
    })

    expect(response).toEqual({
      status: 400,
      body: {
        success: false,
        message: 'Missing fields: email',
      },
    })
  })

  test('rejects missing name', async () => {
    const response = await signup({
      username: randomUsername(),
      email: randomEmail(),
      name: '',
      password: randomPassword(),
    })

    expect(response).toEqual({
      status: 400,
      body: {
        success: false,
        message: 'Missing fields: name',
      },
    })
  })

  test('rejects missing password', async () => {
    const response = await signup({
      username: randomUsername(),
      email: randomEmail(),
      name: randomName(),
      password: '',
    })

    expect(response).toEqual({
      status: 400,
      body: {
        success: false,
        message: 'Missing fields: password',
      },
    })
  })
})
