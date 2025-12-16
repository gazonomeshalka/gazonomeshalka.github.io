document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('form-btn');
    const modal = document.getElementById('modal-step-2');
    const closeBtn = document.querySelector('.modal-btn-back');
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('header nav');

    openBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.showModal();
    });

    closeBtn.addEventListener('click', () => {
        modal.close();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.close();
        }
    });

    burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    });
});
