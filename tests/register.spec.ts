import { test, expect } from '../fixtures';
import { generateUser } from '../utils/testData';

test.describe('Cadastro - BugBank', () => {
  test('deve cadastrar um novo usuário com sucesso @smoke @register', async ({ registerPage, page }) => {
    const user = generateUser();

    await registerPage.register({
      name: user.name,
      email: user.email,
      password: user.password,
      confirmPassword: user.password,
    });

    await expect(page.locator('#modalText')).toContainText('foi criada com sucesso');
  });

  test('não deve cadastrar com senhas diferentes @register', async ({ registerPage }) => {
    const user = generateUser();

    await registerPage.register({
      name: user.name,
      email: user.email,
      password: user.password,
      confirmPassword: 'SenhaDiferente123',
    });

    // Texto confirmado via Codegen: "As senhas não são iguais."
    await expect(registerPage.page.getByText('As senhas não são iguais.')).toBeVisible();
  });

  test('permite cadastrar duas contas com o mesmo e-mail (comportamento observado) @register', async ({
    registerPage,
    page,
  }) => {
    const user = generateUser();

    await registerPage.register({
      name: user.name,
      email: user.email,
      password: user.password,
      confirmPassword: user.password,
    });
    await expect(page.locator('#modalText')).toContainText('foi criada com sucesso');
    await registerPage.closeSuccessModal();

    await page.getByRole('button', { name: 'Registrar' }).click();
    await registerPage.register({
      name: user.name,
      email: user.email, 
      password: user.password,
      confirmPassword: user.password,
    });

    await expect(page.locator('#modalText')).toContainText('foi criada com sucesso');
  });
});