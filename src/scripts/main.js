'use strict';

const items = document.querySelectorAll('li');
const friutsTree = document.querySelector('.tree');

items.forEach((item) => {
  const wrapperName = document.createElement('span');

  wrapperName.append(item.firstChild);
  item.prepend(wrapperName);
});

friutsTree.addEventListener('click', (e) => {
  if (e.target.tagName !== 'SPAN') {
    return;
  }

  const childList = e.target.nextElementSibling;

  if (!childList) {
    return;
  }

  childList.hidden = !childList.hidden;
});
