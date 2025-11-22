

function dispara(){
    const username = document.getElementById("username");
    const botao = document.getElementById("botao");
    const dados = document.getElementById("dados");
    const unsernameTexto = username.value;
    console.log(unsernameTexto)

    fetch(`https://api.github.com/users/${username.value}`).then((resposta) => {
        if(resposta.status == 404){
            throw new Error("Usuário indisponível");
        }
        resposta.json().then( res => dados.textContent = res.name)
        .catch(err => console.log(err))
    })
}