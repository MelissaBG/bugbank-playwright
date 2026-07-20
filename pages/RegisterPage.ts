import { Page, Locator, expect, test } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  readonly form: Locator;
  readonly emailInput: Locator;
  readonly nameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly addBalanceToggle: Locator;
  readonly registerButton: Locator;
  readonly backToLoginLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.form = page.locator('form').filter({
      has: page.getByRole('textbox', { name: 'Informe seu Nome' }),
    });

    this.emailInput = this.form.getByPlaceholder('Informe seu e-mail');
    this.nameInput = this.form.getByRole('textbox', { name: 'Informe seu Nome' });
    this.passwordInput = this.form.getByPlaceholder('Informe sua senha');
    this.confirmPasswordInput = this.form.getByRole('textbox', {
      name: 'Informe a confirmação da senha',
    });
    this.addBalanceToggle = page.locator('#toggleAddBalance');

    this.registerButton = this.form.getByRole('button', { name: 'Cadastrar' });

    this.backToLoginLink = page.getByRole('link', { name: 'Voltar ao login' });
  }

  async goto() {
    await test.step('Abrir a tela de cadastro', async () => {
      await this.page.goto('/');
      await this.page.getByRole('button', { name: 'Registrar' }).click();
    });
  }

  async register(params: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    withBalance?: boolean;
  }) {
    await test.step(`Cadastrar usuário com e-mail "${params.email}"`, async () => {
      await this.emailInput.fill(params.email);
      await this.nameInput.fill(params.name);
      await this.passwordInput.fill(params.password);
      await this.confirmPasswordInput.fill(params.confirmPassword);

      if (params.withBalance) {
        await this.addBalanceToggle.click();
      }

      await this.registerButton.click();
    });
  }

  async closeSuccessModal() {
    await test.step('Fechar modal de sucesso do cadastro', async () => {
      await this.page.getByRole('link', { name: 'x' }).click();
    });
  }
}