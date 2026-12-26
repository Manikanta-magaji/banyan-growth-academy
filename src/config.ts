import { conceal } from './lib/conceal';

export const site = {
  name: 'Banyan Growth Academy',
  city: 'Bengaluru',
  whatsappMessage: "Hi, I'd like to know about a session for...",
};

// Kept in pieces so that simple bots scanning a public repository do not find them.
const emailParts = ['banyancareersolutions', 'gmail.com'];
const mobileParts = ['91', '95352', '87704'];
const whatsappParts = mobileParts;

const email = emailParts.join('@');
const whatsappUrl = `https://wa.me/${whatsappParts.join('')}?text=${encodeURIComponent(site.whatsappMessage)}`;

/** Encoded for the page. src/lib/reveal.ts decodes a value only when a visitor asks for it. */
export const contact = [
  { label: 'Show email address', text: conceal(email), href: conceal(`mailto:${email}`) },
  {
    label: 'Show mobile number',
    text: conceal(`+${mobileParts.join(' ')}`),
    href: conceal(`tel:+${mobileParts.join('')}`),
  },
];

/** Spread onto a link. Until it is pressed, the link points to the contact details in the footer. */
export const whatsappLink = { href: '#contact', 'data-concealed-href': conceal(whatsappUrl) };
