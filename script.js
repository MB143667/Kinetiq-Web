
document.querySelectorAll('.offer-title-box').forEach(titleBox => {
    titleBox.addEventListener('click', () => {
        const offerBox = titleBox.closest('.offer-box');
        offerBox.classList.toggle('active');
    });
});