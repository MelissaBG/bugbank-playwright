import { Page, Locator, expect, test } from '@playwright/test';
export class LoginPage {
  readonly page: Page;
  readonly form: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    this.page = page;


    this.form = page.locator('form').filter({
      has: page.getByRole('button', { name: 'Acessar' }),
    });

    this.emailInput = this.form.getByPlaceholder('Informe seu e-mail');
    this.passwordInput = this.form.getByPlaceholder('Informe sua senha');
    this.loginButton = this.form.getByRole('button', { name: 'Acessar' });
    this.registerButton = this.form.getByRole('button', { name: 'Registrar' });
  }

  async goto() {
    await test.step('Navegar até a página de login', async () => {
      await this.page.goto('/');
    });
  }

  async login(email: string, password: string) {
    await test.step(`Fazer login com e-mail "${email}"`, async () => {
      await this.emailInput.fill(email);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    });
  }
  async expectErrorMessage(message: string, count: number = 1) {
    await test.step(`Verificar mensagem de erro: "${message}"`, async () => {
      await expect(this.page.getByText(message)).toHaveCount(count);
    });
  }

  async goToRegister() {
    await this.registerButton.click();
  }
}