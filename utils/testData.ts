
 /* Fábrica de dados de teste.*/
export type TestUser = {
  name: string;
  email: string;
  password: string;
};
 
export function generateUser(): TestUser {
  const timestamp = Date.now();
 
  return {
    name: 'Melissa Goulart',
    email: `melissa.teste.${timestamp}@bugbank.com`,
    // Senha fixa é aceitável aqui: ela não precisa ser única,
    // só o e-mail precisa (é o que o BugBank usa para identificar conta).
    password: 'Senha@123',
  };
}
