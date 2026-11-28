import { test as base } from '@playwright/test';
import { Elementutil } from '@utils/Elementutil';
// OpenCart store
import { HomePage } from '@pages/HomePage';
import { RegisterPage } from '@pages/RegisterPage';
import { AccountSuccessPage } from '@pages/AccountSuccessPage';
import { LoginPage } from '@pages/LoginPage';
import { ForgottenPasswordPage } from '@pages/ForgottenPasswordPage';
import { AccountPage } from '@pages/AccountPage';
import { SearchResultsPage } from '@pages/SearchResultsPage';
import { CartPage } from '@pages/CartPage';
// Practice sites
import { BasicAuthPage } from '@pages/practice/BasicAuthPage';
import { ContextMenuPage } from '@pages/practice/ContextMenuPage';
import { CricbuzzPage } from '@pages/practice/CricbuzzPage';
import { CustomDropdownsPage } from '@pages/practice/CustomDropdownsPage';
import { DatePickerPage } from '@pages/practice/DatePickerPage';
import { DialogsPage } from '@pages/practice/DialogsPage';
import { DoubleClickPage } from '@pages/practice/DoubleClickPage';
import { DragAndDropPage } from '@pages/practice/DragAndDropPage';
import { FileUploadPage } from '@pages/practice/FileUploadPage';
import { FramesetPage } from '@pages/practice/FramesetPage';
import { FreeCrmPage } from '@pages/practice/FreeCrmPage';
import { MultipleFileUploadPage } from '@pages/practice/MultipleFileUploadPage';
import { NewWindowPage } from '@pages/practice/NewWindowPage';
import { NestedIframesPage } from '@pages/practice/NestedIframesPage';
import { OrangeHrmContactPage } from '@pages/practice/OrangeHrmContactPage';
import { PaginatedTablePage } from '@pages/practice/PaginatedTablePage';
import { PlaywrightDevPage } from '@pages/practice/PlaywrightDevPage';
import { ShadowDomPage } from '@pages/practice/ShadowDomPage';
import { SvgDemoPage } from '@pages/practice/SvgDemoPage';
import { WebTablePage } from '@pages/practice/WebTablePage';

type PageFixtures = {
  ele: Elementutil;
  // OpenCart store
  homePage: HomePage;
  registerPage: RegisterPage;
  accountSuccessPage: AccountSuccessPage;
  loginPage: LoginPage;
  forgottenPasswordPage: ForgottenPasswordPage;
  accountPage: AccountPage;
  searchResultsPage: SearchResultsPage;
  cartPage: CartPage;
  // Practice sites
  basicAuthPage: BasicAuthPage;
  contextMenuPage: ContextMenuPage;
  cricbuzzPage: CricbuzzPage;
  customDropdownsPage: CustomDropdownsPage;
  datePickerPage: DatePickerPage;
  dialogsPage: DialogsPage;
  doubleClickPage: DoubleClickPage;
  dragAndDropPage: DragAndDropPage;
  fileUploadPage: FileUploadPage;
  framesetPage: FramesetPage;
  freeCrmPage: FreeCrmPage;
  multipleFileUploadPage: MultipleFileUploadPage;
  newWindowPage: NewWindowPage;
  nestedIframesPage: NestedIframesPage;
  orangeHrmContactPage: OrangeHrmContactPage;
  paginatedTablePage: PaginatedTablePage;
  playwrightDevPage: PlaywrightDevPage;
  shadowDomPage: ShadowDomPage;
  svgDemoPage: SvgDemoPage;
  webTablePage: WebTablePage;
};

/**
 * Project-wide `test`: Playwright's test plus ready-made page objects.
 * Specs import { test, expect } from here instead of '@playwright/test'.
 */
export const test = base.extend<PageFixtures>({
  ele: async ({ page }, use) => use(new Elementutil(page)),

  homePage: async ({ page }, use) => use(new HomePage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  accountSuccessPage: async ({ page }, use) => use(new AccountSuccessPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  forgottenPasswordPage: async ({ page }, use) => use(new ForgottenPasswordPage(page)),
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  searchResultsPage: async ({ page }, use) => use(new SearchResultsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),

  basicAuthPage: async ({ page }, use) => use(new BasicAuthPage(page)),
  contextMenuPage: async ({ page }, use) => use(new ContextMenuPage(page)),
  cricbuzzPage: async ({ page }, use) => use(new CricbuzzPage(page)),
  customDropdownsPage: async ({ page }, use) => use(new CustomDropdownsPage(page)),
  datePickerPage: async ({ page }, use) => use(new DatePickerPage(page)),
  dialogsPage: async ({ page }, use) => use(new DialogsPage(page)),
  doubleClickPage: async ({ page }, use) => use(new DoubleClickPage(page)),
  dragAndDropPage: async ({ page }, use) => use(new DragAndDropPage(page)),
  fileUploadPage: async ({ page }, use) => use(new FileUploadPage(page)),
  framesetPage: async ({ page }, use) => use(new FramesetPage(page)),
  freeCrmPage: async ({ page }, use) => use(new FreeCrmPage(page)),
  multipleFileUploadPage: async ({ page }, use) => use(new MultipleFileUploadPage(page)),
  newWindowPage: async ({ page }, use) => use(new NewWindowPage(page)),
  nestedIframesPage: async ({ page }, use) => use(new NestedIframesPage(page)),
  orangeHrmContactPage: async ({ page }, use) => use(new OrangeHrmContactPage(page)),
  paginatedTablePage: async ({ page }, use) => use(new PaginatedTablePage(page)),
  playwrightDevPage: async ({ page }, use) => use(new PlaywrightDevPage(page)),
  shadowDomPage: async ({ page }, use) => use(new ShadowDomPage(page)),
  svgDemoPage: async ({ page }, use) => use(new SvgDemoPage(page)),
  webTablePage: async ({ page }, use) => use(new WebTablePage(page)),
});

export { expect } from '@playwright/test';
