import { reveal } from './conceal';

// pointerdown comes before click, so opening in a new tab and long-pressing work too.
for (const type of ['pointerdown', 'click']) {
  document.addEventListener(type, (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-concealed-href]');
    if (!link) return;
    link.href = reveal(link.dataset.concealedHref!);
    delete link.dataset.concealedHref;
  });
}

document.querySelectorAll<HTMLButtonElement>('button[data-concealed-href]').forEach((button) => {
  button.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = reveal(button.dataset.concealedHref!);
    link.textContent = reveal(button.dataset.concealedText!);
    button.replaceWith(link);
    link.focus();
  });
});
