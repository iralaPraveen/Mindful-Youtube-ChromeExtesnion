// src/utils/dom.js
function el(tag, options = {}) {
  const node = document.createElement(tag);
  Object.assign(node, options);
  return node;
}

function append(parent, ...children) {
  children.forEach(c => parent.appendChild(c));
}

function cls(node, ...classNames) {
  node.classList.add(...classNames);
  return node;
}
