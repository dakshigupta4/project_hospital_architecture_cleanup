export async function createUser(data) {
  return demoUserRepository.insertUser(data);
}
