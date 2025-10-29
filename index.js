const filterButtons = document.querySelectorAll('.filter-buttons button');
const images = document.querySelectorAll('.fillter-images a');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.value;
        filterImages(value);
    });
});

filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        document.querySelector('.filter-buttons .active').classList.remove('active');
        e.target.classList.add('active');
    });
});


function filterImages(value) {
    images.forEach(image => {
        if (value === 'all') {
            image.style.display = 'block';
        } else if (image.querySelector('img').dataset.value === value) {
            image.style.display = 'block';
        } else {
            image.style.display = 'none';
        }
    });
}
document.addEventListener('DOMContentLoaded', () => {
    filterImages('all');
});

