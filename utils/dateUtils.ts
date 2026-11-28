/** A date `monthsAhead` months from today, on the given day of that month. */
export function futureDate(monthsAhead: number, day: number): Date {
  const date = new Date();
  date.setDate(1); // avoid month overflow (e.g. 31 Jan + 1 month)
  date.setMonth(date.getMonth() + monthsAhead);
  date.setDate(day);
  return date;
}

/** "June 2027": the format jQuery UI shows in its calendar header. */
export function toMonthYear(date: Date): string {
  return date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
}

/** "06/18/2027": the format jQuery UI writes into the date input. */
export function toUsDate(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${mm}/${dd}/${date.getFullYear()}`;
}
