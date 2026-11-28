import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../BasePage';
import { toMonthYear } from '@utils/dateUtils';
import practiceSites from '@data/practiceSites.json';

/** jQuery UI date picker on the seleniumpractise demo page. */
export class DatePickerPage extends BasePage {
  protected readonly path = practiceSites.calendar.url;

  readonly dateInput: Locator;
  readonly calendarTitle: Locator;
  readonly nextMonthButton: Locator;
  readonly dayLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.dateInput = page.locator('#datepicker');
    this.calendarTitle = page.locator('div.ui-datepicker-title');
    this.nextMonthButton = page.locator('a.ui-datepicker-next');
    this.dayLinks = page.locator('.ui-datepicker-calendar a');
  }

  /** Waits for the HTML only: this blog page keeps loading ads long after the date picker is usable. */
  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }

  /**
   * Opens the calendar popup. The picker opens on focus, and its script may attach after the
   * input is already focused, so blur and click again until the popup appears.
   */
  async openCalendar(): Promise<void> {
    await expect(async () => {
      await this.dateInput.blur();
      await this.ele.click(this.dateInput);
      await expect(this.calendarTitle).toBeVisible({ timeout: 2_000 });
    }).toPass({ timeout: 20_000 });
  }

  /** Opens the calendar, moves forward month by month until the target month, then picks the day. */
  async selectDate(target: Date, maxMonthsToMove: number = 120): Promise<void> {
    const targetMonthYear = toMonthYear(target);
    await this.openCalendar();

    for (let moved = 0; moved <= maxMonthsToMove; moved++) {
      const shownMonthYear = (await this.calendarTitle.textContent())?.replace(/\s+/g, ' ').trim();
      if (shownMonthYear === targetMonthYear) {
        await this.ele.click(this.dayLinks.filter({ hasText: new RegExp(`^${target.getDate()}$`) }));
        return;
      }
      await this.ele.click(this.nextMonthButton);
    }
    throw new Error(`"${targetMonthYear}" not reached within ${maxMonthsToMove} months`);
  }
}
