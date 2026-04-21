import {
  saveToLocalStorage,
  loadFromLocalStorage,
} from './localstorage-interface.js';
import localStorageInterface from './localstorage-interface.js';

console.log(saveToLocalStorage);
console.log(loadFromLocalStorage);
console.log(localStorageInterface);

const refs = {
  lsReadBtn: document.querySelector('.js-read-ls-btn'),
};

const product = {
  title: 'Apple',
  price: 100,
  quantity: 3,
};

saveToLocalStorage('product-info', product);

const onLsReadBtnClick = event => {
  const productFromLS = loadFromLocalStorage('product-info');

  console.log(productFromLS);
};

refs.lsReadBtn.addEventListener('click', onLsReadBtnClick);
