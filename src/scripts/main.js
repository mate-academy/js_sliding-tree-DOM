'use strict';

const items = document.querySelectorAll('li');
const friutsTree = document.querySelector('.tree');

items.forEach((item) => {
  const wrapperName = document.createElement('span');

  if (item.querySelector('ul')) {
    wrapperName.append(item.firstChild);
    item.prepend(wrapperName);
  }
});

friutsTree.addEventListener('click', (e) => {
  if (e.target.tagName !== 'SPAN') {
    return;
  }
  e.target.nextElementSibling.hidden = !e.target.nextElementSibling.hidden;
});
