export function randomString(length = 8) {
  return Math.random()
    .toString(36)
    .slice(2, 2 + length)
}

export function randomUsername() {
  return `user_${randomString(6)}`
}

export function randomEmail() {
  return `user_${randomString(6)}@example.com`
}

export function randomName() {
  return `User ${randomString(5)}`
}

export function randomPassword() {
  return `${randomString(6)}A@9`
}
