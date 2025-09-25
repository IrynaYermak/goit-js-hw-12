import iziToast from 'izitoast';
import { getImagesByQuery } from './js/pixabay-api';
import {
  createGallery,
  galleryView,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
  loadBtn,
} from './js/render-functions';

const form = document.querySelector('.form');
export const container = document.querySelector('.gallery');

let page = 1;
let totalPage = 1;

form.addEventListener('submit', showGallery);
loadBtn.addEventListener('click', clickLoad);

async function showGallery(event) {
  event.preventDefault();
  clearGallery(container);
  page = 1;

  const query = event.target.elements['search-text'].value.trim();
  if (query === '') {
    iziToast.error(fillText());
    return;
  }
  showLoader();
  await getImagesByQuery(query, page)
    .then(({ hits, totalHits }) => {
      if (hits.length === 0) {
        iziToast.info(infoText());
        return;
      }
      container.insertAdjacentHTML('beforeend', createGallery(hits));
      galleryView.refresh();

      scrollPage();

      totalPage = Math.ceil(totalHits / 15);

      if (page < totalPage) {
        localStorage.setItem('queryWord', query);
        showLoadMoreButton();
      } else {
        hideLoadMoreButton();
      }
    })
    .catch(error => {
      iziToast.error(errorText(error));
    })
    .finally(() => {
      hideLoader();
      form.reset();
    });
}

async function clickLoad(event) {
  page += 1;
  const query = localStorage.getItem('queryWord');
  showLoader();
  loadBtn.setAttribute('disabled', 'true');
  await getImagesByQuery(query, page)
    .then(({ hits, totalHits }) => {
      container.insertAdjacentHTML('beforeend', createGallery(hits));
      galleryView.refresh();

      scrollPage();

      if (page >= totalPage) {
        hideLoadMoreButton();
        localStorage.removeItem('queryWord');
        iziToast.error(endText());
        // page = 1;
      }
    })
    .catch(error => {
      iziToast.error(errorText(error));
    })
    .finally(() => {
      hideLoader();
      loadBtn.removeAttribute('disabled', 'folse');
    });
}

// --- scroll function----

function scrollPage() {
  const card = document.querySelector('.gallery-item');
  if (!card) return;

  const cardHeight = card.getBoundingClientRect().height;

  window.scrollBy({
    top: cardHeight * 2,
    behavior: 'smooth',
  });
}

//-- text fo iziToast--

function errorText(error) {
  const errorText = {
    title: 'Error',
    message: `Oops.. something goes wrong, error : ${error.status} !`,
    position: 'center',
    timeout: 5000,
    progressBar: false,
    close: false,
    icon: '',
    messageColor: 'white',
    titleColor: 'white',
  };
  return errorText;
}

function infoText() {
  const infoText = {
    message:
      'Sorry, there are no images matching your search query. Please try again!',
    position: 'center',
    timeout: 5000,
    progressBar: false,
    close: false,
    icon: '',
    messageColor: 'white',
  };
  return infoText;
}

function fillText() {
  const fillText = {
    message: 'Sorry, you need to fill searсh query',
    position: 'topRight',
    timeout: 5000,
    progressBar: false,
    close: false,
    icon: '',
    messageColor: 'white',
  };
  return fillText;
}

function endText() {
  const endText = {
    message: `We're sorry, but you've reached the end of search results.`,
    position: 'center',
    timeout: 5000,
    progressBar: false,
    close: false,
    icon: '',
    messageColor: 'white',
  };
  return endText;
}
