const inputSom = document.querySelector('#som');
const inputUsd = document.querySelector('#usd');
const inputCny = document.querySelector('#cny');

const converter = (data, input) => {
    input.oninput = () => {
        const val = input.value;

        if (val === '') {
            inputSom.value = inputUsd.value = inputCny.value = '';
            return;
        }
        let som = val;
        if (input.id === 'usd') som = val * data.usd;
        if (input.id === 'cny') som = val * data.cny;

        if (input.id !== 'som') inputSom.value = Number(som).toFixed(2);
        if (input.id !== 'usd') inputUsd.value = (som / data.usd).toFixed(2);
        if (input.id !== 'cny') inputCny.value = (som / data.cny).toFixed(2);
    };
};
const getCurrency = () => {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', '../data/converter.json');
        xhr.setRequestHeader('Content-type', 'application/json');

        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                const data = JSON.parse(xhr.response);
                resolve(data);
            } else {
                reject(new Error(`Ошибка сервера: ${xhr.status}`));
            }
        };

        xhr.onerror = () => reject(new Error('Сетевая ошибка'));
        xhr.send();
    });
};

getCurrency()
    .then((data) => {
        converter(data, inputSom, inputUsd, inputCny)
        converter(data, inputUsd, inputCny, inputSom)
        converter(data, inputCny, inputUsd, inputSom)
    })
    .catch((error) => {
        console.error('Ошибка загрузки валют:', error.message);
    });


// Card-switcher hw
const BASE_API = 'https://jsonplaceholder.typicode.com'
const btnNext = document.querySelector('#btn-next');
const btnPrev = document.querySelector('#btn-prev');
const card  = document.querySelector('.card');

const cardsSwitcher =  () => {

    let id = 1

    const btn = () => {
        fetch(`${BASE_API}/todos/${id}`)
        .then(response => response.json())
        .then(data => {

            const color = data.completed ? 'green' : 'red';
            const text = data.completed ? 'completed' : 'in progress';

            card.innerHTML = `
            <p>${data.title}</p>
            <p style="color: ${color}">${text}</p>
            <span>${data.id}</span>

            `;
        })
    }

    btn()

    btnNext.onclick = () => {
        id++
        if (id > 200) id =1
        btn()
    }
    btnPrev.onclick = () => {
        id--
        if (id < 1) id = 200
        btn()
    }
}

cardsSwitcher()

fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data => {
        console.log(data)
    })

































// btnNext.onclick = () => {
//     id++
//     fetch(`${BASE_API}/todos/${id}`)
//         .then(response => response.json())
//         .then(data => {
//
//             const color = data.completed ? 'green' : 'red';
//             const text = data.completed ? 'completed' : 'in progress';
//
//             card.innerHTML = `
//             <p>${data.title}</p>
//             <p style="color: ${color}">${text}</p>
//             <span>${data.id}</span>
//
//             `;
//         })