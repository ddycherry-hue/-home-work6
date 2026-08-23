const gmailInput = document.getElementById("gmail_input");
const gmailResult = document.getElementById("gmail_result");
const gmailButton = document.getElementById("gmail_button");

const validGmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener("click", () => {
    const value = gmailInput.value.trim();
    if (value.length < 3 || validGmail.test(gmailInput.value.trim())) {
        gmailResult.innerText = 'Valid';
        gmailResult.style.color = 'green';
    } else {
        gmailResult.innerText = 'Invalid';
        gmailResult.style.color = 'red';
    }
});

// const childBlock = document.querySelector(".child_block");
//
// let position = 0;
//
// const move = () => {
//     position++;
//     childBlock.style.left = `${position}px`;
//
//     if (position < 447) {
//         requestAnimationFrame(move);
//     }
// };
//
// move();

const childBlock = document.querySelector(".child_block");
const parentBlock = document.querySelector(".parent_block");


let positionX = 0, positionY = 0

const maxWidth = parentBlock.clientWidth - childBlock.offsetWidth;
const maxHeight = parentBlock.clientHeight - childBlock.offsetHeight;


const moveBlock = () => {
    if(positionX < maxWidth && positionY === 0) positionX++
    else if (positionX === maxWidth && positionY < maxHeight) positionY++;
    else if (positionY === maxHeight && positionX > 0) positionX--;
    else if (positionX === 0 && positionY > 0) positionY--;

    childBlock.style.left = `${positionX}px`;
    childBlock.style.top = `${positionY}px`;

    requestAnimationFrame(moveBlock)
}
moveBlock();

const interval = document.querySelector(".interval");
const reset = document.querySelector("#reset");
const stop = document.querySelector("#stop");
const start = document.querySelector("#start");

let counter = 0;
let timer = null;

start.onclick = () => {
    if (timer !== null) return
    timer = setInterval(() => {
        counter++
        interval.textContent = counter;
    }, 500)
}

stop.onclick = () => {
    clearInterval(timer);
    timer = null;
}

reset.onclick = () => {
    clearInterval(timer);
    timer = null;

    counter = 0
    interval.textContent = counter;
}

const charactersContainer = document.querySelector('.characters-list');
const getBtn = document.querySelector('#get-characters-btn');

getBtn.addEventListener('click', () => {
    const request = new XMLHttpRequest();
    request.open('GET', '../data/characters.json');
    request.setRequestHeader('Content-type', 'application/json');
    request.send();

    request.addEventListener('load', () => {
        charactersContainer.innerHTML = '';
        const data = JSON.parse(request.response);

        data.characters.forEach(character => {
            const card = document.createElement('div');
            card.classList.add('character-card');

            card.innerHTML = `
                <img src="${character.photo}" alt="${character.name}">
                <h3>${character.name}</h3>
                <p><b>Affiliation:</b> ${character.affiliation}</p>
                <p><b>Role:</b> ${character.role}</p>
                <p><b>Status:</b> ${character.status}</p>
                
                <button class="more-info-btn">Подробнее</button>
                
                <div class="more-info" style="display: none; margin-top: 10px; padding: 10px; background: #f5f5f5; border-radius: 5px;">
                    <p><b>Age:</b> ${character.age || 'Unknown'}</p>
                    <p><b>Weapon/Skills:</b> ${character.skills || 'None'}</p>
                    <p><b>Bio:</b> ${character.bio || 'No additional info available.'}</p>
                </div>
            `;

            const infoBtn = card.querySelector('.more-info-btn');
            const moreInfoBlock = card.querySelector('.more-info');

            infoBtn.addEventListener('click', () => {
                if (moreInfoBlock.style.display === 'none') {
                    moreInfoBlock.style.display = 'block';
                    infoBtn.textContent = 'Скрыть';
                } else {
                    moreInfoBlock.style.display = 'none';
                    infoBtn.textContent = 'Подробнее';
                }
            });

            charactersContainer.append(card);
        });
    });
});

