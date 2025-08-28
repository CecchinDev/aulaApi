// fetch("https://dog.ceo/api/breeds/image/random")
// .then((response) => response.json())
// .then((data) => console.log(data))
// .catch((error) => console.error("erro ao buscar ps dados", error));

// async/await

async function CarregarUsuarios() {
    try {
        let response = await fetch('https://dog.ceo/api/breeds/image/random');
        let data = await response.json();
        console.log(data);

        let my_dog = document.getElementById('my_dog');
        my_dog.src = data.message;

    } catch (error) {
        console.error("Erro ao buscar os dados", error);
    }
}


let botao = document.getElementById('botao');
botao.addEventListener('click', function() {
    botao.disabled = true;
    botao.textContent = "Carregando..."; 

    CarregarUsuarios();
});

setInterval(CarregarUsuarios, 3000); 