import { test, expect } from '../fixtures';

test.describe('Login - BugBank', () => {
  test('deve exibir erro ao logar com e-mail inválido @smoke @login', async ({ loginPage }) => {
    await loginPage.login('naoexiste999@bugbank.com', 'SenhaErrada123');
    await loginPage.expectErrorMessage('Usuário ou senha inválido.');
  });

  test('deve exibir erro ao logar com campos vazios @login', async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await loginPage.expectErrorMessage('É campo obrigatório', 2);
  });

  test('não deve permitir login com formato de e-mail inválido @login', async ({ loginPage }) => {
    await loginPage.login('email-sem-arroba', 'Senha@123');

    // Texto confirmado via Codegen: validação inline, mesmo padrão
    // do "É campo obrigatório" — não é modal/toast.
    await loginPage.expectErrorMessage('Formato inválido');
  });
});