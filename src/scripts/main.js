'use strict';

const tree = document.querySelector('.tree');
const allHeaderText = document.querySelectorAll('li');

allHeaderText.forEach((li) => {
  const textNode = Array.from(li.childNodes).find(
    (node) =>
      node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '',
  );

  if (!textNode) {
    return;
  }

  const span = document.createElement('span');

  span.textContent = textNode.textContent.trim();
  li.prepend(span);
  textNode.remove();
});

tree.addEventListener('click', (e) => {
  if (e.target.tagName !== 'SPAN') {
    return;
  }

  const parentLi = e.target.closest('li');
  const childList = parentLi?.querySelector('ul');

  if (!childList) {
    return;
  }

  childList.hidden = !childList.hidden;
});
