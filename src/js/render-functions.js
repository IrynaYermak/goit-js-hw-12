import SimpleLightbox from 'simplelightbox';

export const loadBtn = document.querySelector('.load');
const loader = document.querySelector('.loader');

export const galleryView = new SimpleLightbox('.gallery a', {
  captions: true,
  captionsData: 'alt',
  captionsDelay: 250,
  captionPosition: 'bottom',
});

export function createGallery(images) {
  return images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes = 0,
        views = 0,
        comments = 0,
        downloads = 0,
      }) => `<li class="gallery-item">
  <a href="${largeImageURL}" class="link" target="_blank">
  <img src="${webformatURL}" alt="${tags}" width="360" /></a>
  <ul class="description-list">
    
  <li class="description-item">
      <h3 class="description-title">Likes</h3>
        <p class="description-text">${likes}</p>
    </li>
    
  <li class="description-item">
    <h3 class="description-title">Views</h3>
      <p class="description-text">${views}</p>
  </li>
  <li class="description-item">
    <h3 class="description-title">Comments</h3>
      <p class="description-text">${comments}</p>
  </li>
  <li class="description-item">
    <h3 class="description-title">Downloads</h3>
      <p class="description-text">${downloads}</p>
  </li>
</ul>
</li>`
    )
    .join('');
}

export function clearGallery(container) {
  container.innerHTML = '';
}

export function showLoader() {
  if (!loader.classList.contains('visible')) {
    loader.classList.add('visible');
  }
}

export function hideLoader() {
  if (loader.classList.contains('visible')) {
    loader.classList.remove('visible');
  }
}

export function showLoadMoreButton() {
  if (!loadBtn.classList.contains('visible')) {
    loadBtn.classList.add('visible');
  }
}

export function hideLoadMoreButton() {
  if (loadBtn.classList.contains('visible')) {
    loadBtn.classList.remove('visible');
  }
}
