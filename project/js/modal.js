window.addEventListener("load", () => {
    window.scrollTo(0, 0);
});
const modal = document.querySelector('.modal')
const modalBtn = document.querySelector('#btn-get')
const body = document.querySelector('body')
const closeModal = document.querySelector('.modal_close ')

 const openModal = () => {
    modal.style.display = 'block'
    body.style.overflow = 'hidden'
}


const close = () => {
    modal.style.display = 'none'
    body.style.overflow = 'auto'
}

closeModal.onclick = close
modalBtn.onclick = openModal

modal.onclick = (event) => {
    event.target.classList.contains('modal') && close()
}

setTimeout(openModal, 1000 * 10)

let isOpen = false

const bottomMarker = document.getElementById("page-bottom");

// Создаем наблюдатель
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Если нижняя точка появилась на экране
        if (entry.isIntersecting) {
            modal.style.display = "block"; // Показываем окно
            observer.unobserve(bottomMarker); // Перестаем следить (чтобы открылось только 1 раз)
        }
    });
});

observer.observe(bottomMarker);