// Reversed base64: enough to stop simple crawlers, but not encryption.
const reverse = (value: string) => [...value].reverse().join('');

export const conceal = (value: string) => reverse(btoa(value));
export const reveal = (value: string) => atob(reverse(value));
