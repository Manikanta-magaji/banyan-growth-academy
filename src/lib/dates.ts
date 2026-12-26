const format = new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'UTC' });

export const readableDate = (date: Date) => format.format(date);
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
