'use strict';

const tree = document.querySelector('.tree');
const listItems = tree.querySelectorAll('li');

listItems.forEach((li) => {
  const textNode = Array.from(li.childNodes).find(
    (node) =>
      node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0,
  );

  if (!textNode) {
    return;
  }

  const span = document.createElement('span');

  span.textContent = textNode.textContent.trim();

  li.replaceChild(span, textNode);
});

tree.addEventListener('click', (clickEvent) => {
  const target = clickEvent.target;

  if (!(target instanceof HTMLSpanElement)) {
    return;
  }

  const parentLi = target.closest('li');
  const subTree = parentLi ? parentLi.querySelector('ul') : null;

  if (!subTree) {
    return;
  }

  subTree.style.display = subTree.style.display === 'none' ? '' : 'none';
});
