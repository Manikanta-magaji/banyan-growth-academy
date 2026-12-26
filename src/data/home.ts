export const hero = {
  headline: 'Helping students grow with clarity.',
  subtext:
    'Career counselling, handwriting analysis and graphotherapy for students and parents in Bengaluru.',
  button: 'Talk to us on WhatsApp',
};

export const concerns = [
  'My child’s handwriting is hard to read.',
  'We’re not sure which stream to choose.',
  'I don’t know what I’m good at.',
];

export const services = [
  {
    icon: 'compass',
    name: 'Career counselling',
    description:
      'Explore interests and strengths, and plan the next step in stream, course or career.',
  },
  {
    icon: 'magnifier',
    name: 'Handwriting analysis',
    description: 'A way to reflect on habits and personality, talked through together.',
  },
  {
    icon: 'pen',
    name: 'Graphotherapy',
    description: 'Regular guided exercises to practise writing habits.',
  },
] as const;

export const steps = [
  { name: 'Send a message', detail: 'Write to us on WhatsApp. A line or two is enough.' },
  { name: 'Share your concern', detail: 'Tell us what is on your mind, or your child’s.' },
  { name: 'Attend a session', detail: 'We talk it through together.' },
  { name: 'Get next steps', detail: 'We agree on what to try next.' },
];

export const founder = {
  name: 'Madhuri Magaji',
  bio: 'Madhuri Magaji is a Certified Career Counsellor and Certified Grapho Therapist with over 4 years of experience.',
};

// An answer that starts with TODO triggers a reminder each time the site is built.
export const questions = [
  { question: 'What ages do you work with?', answer: 'TODO: add the ages or classes.' },
  { question: 'How long is a session?', answer: 'TODO: add the usual session length.' },
  { question: 'How many sessions will we need?', answer: 'TODO: add the usual number of sessions.' },
  { question: 'What are the fees?', answer: 'TODO: add the fees, or how to ask about them.' },
  { question: 'How are sessions held?', answer: 'TODO: add how sessions are held.' },
];

export const closing = {
  heading: 'Have a question? We’re happy to talk.',
  link: 'Message us on WhatsApp',
};
