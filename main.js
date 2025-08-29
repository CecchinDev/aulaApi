// fetch("https://dog.ceo/api/breeds/image/random")
// .then((response) => response.json())
// .then((data) => console.log(data))
// .catch((error) => console.error("erro ao buscar ps dados", error));

// async/await

setInterval(CarregarUsuarios, 3000); 

let botao = document.getElementById('botao');
let imagem = document.getElementById('imagem');

let intervalo = null;  
let isRunning = false; 

async function carregarImagem() {
    try {
        let response = await fetch('https://dog.ceo/api/breeds/image/random');
        let data = await response.json();
        imagem.src = data.message;
    } catch (error) {
        console.error("Erro ao buscar dados:", error);
    }
}

botao.addEventListener('click', () => {
    if (!isRunning) {
        carregarImagem();
        intervalo = setInterval(carregarImagem, 3000);
        isRunning = true;
        botao.textContent = 'Parar';
    } else {
        clearInterval(intervalo);
        isRunning = false;
        botao.textContent = 'Clique aqui';
    }
});