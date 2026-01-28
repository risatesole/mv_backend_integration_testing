import { BASE_URL, SIGNUP_ENDPOINT } from '../../env'
import {
  randomEmail,
  randomName,
  randomPassword,
  randomString,
  randomUsername,
} from '../../randomGenerators'
import { signup } from '../../signup'

describe('POST /api/auth/signup - username field', () => {
  test('rejects empty username', async () => {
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

  test('rejects username with spaces', async () => {
    const response = await signup({
      username: 'bad username',
      email: randomEmail(),
      name: randomName(),
      password: randomPassword(),
    })

    expect(response).toEqual({
      status: 400,
      body: {
        success: false,
        message: 'Username must not contain spaces',
      },
    })
  })

  test('rejects username with special characters', async () => {
    const response = await signup({
      username: 'bad@user!',
      email: randomEmail(),
      name: randomName(),
      password: randomPassword(),
    })

    expect(response).toEqual({
      status: 400,
      body: {
        success: false,
        message: 'Username contains invalid characters',
      },
    })
  })

  test('rejects too short username', async () => {
    const response = await signup({
      username: 'ab',
      email: randomEmail(),
      name: randomName(),
      password: randomPassword(),
    })

    expect(response).toEqual({
      status: 400,
      body: {
        success: false,
        message: 'Username must be at least 3 characters long',
      },
    })
  })

  test('accepts valid username', async () => {
    const name = randomName();
    const username = randomUsername();
    const email = randomEmail();


    const response = await signup({
      username: username,
      email: email,
      name: name,
      password: randomPassword(),
    })

    expect(response).toEqual({
      status: 201,
      body: {
        success: true,
        message: 'User created successfully',
        data: {
          userid: expect.any(Number),
          name: name,
          username: username,
          email: email,
        },
      },
    })


  })
})
