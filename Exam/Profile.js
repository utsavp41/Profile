const bio = document.querySelector('.bio');
bio.addEventListener('click', () => {
    bio.insertAdjacentText('beforeend', ' More content…');
});