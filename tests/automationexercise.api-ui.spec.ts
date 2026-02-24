import { test } from '@playwright/test';
import { AutomationExerciseApi } from '../api/AutomationExerciseApi';
import { CartPage } from '../pages/CartPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { buildUser } from '../utils/userFactory';

test('Practical task test', async ({ page, request }) => {
  const api = new AutomationExerciseApi(request);
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  const user = buildUser();

  await api.createUser(user);

  await homePage.open();
  await homePage.expectVisible();

  await homePage.goToLogin();
  await loginPage.login(user.email, user.password);
  await loginPage.expectLoggedInAs(user.name);

  await homePage.goToProducts();
  await productsPage.expectLoaded();

  const firstProduct = await productsPage.readProduct(0);
  const secondProduct = await productsPage.readProduct(1);

  await productsPage.addProduct(0, true);
  await productsPage.addProduct(1, false);

  await cartPage.expectProductsCount(2);
  await cartPage.expectProduct(firstProduct, 1);
  await cartPage.expectProduct(secondProduct, 1);

  await api.deleteUser(user.email, user.password);
});
