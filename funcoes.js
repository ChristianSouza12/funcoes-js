// FUNÇÕES
// BASICAMENTE É UM BLOCO DE CÓDIGO QUE PRECISAMOS CHAMAR PARA SER EXECUTADAS
// PODE OU NÃO RECEBER PARÂMETROS
// PODE OU NÃO RETORNAR DADOS

function gerarNome(){
    const nome = "Christian"
    const sobrenome = " Souza"
    const idade = 27

    console.log("Nome : " , nome + sobrenome)
    console.log("Idade : " + idade)
}
gerarNome() 
console.log("-------------------------------------------------------")


// Gerando nomes pelos parâmetros

function gerarNome2(nome2, sobrenome2, idade2){
    console.log("Nome : " , nome2 + sobrenome2)
    console.log("Idade : " + idade2)

}
gerarNome2("Christian2", " Souza2" , 27)

console.log("-------------------------------------------------------")
// usando o return

function gerarNome3(nome3,sobrenome3){
    return("Nome: " + nome3 + sobrenome3)
}
console.log(gerarNome3("Christian3", " Souza3"))

console.log("-------------------------------------------------------")
// usando o return 2
function gerarNome4(nome4,sobrenome4){
    return "Nome:" + nome4 + sobrenome4
}

const nomeGerado = gerarNome4("Christiann", " Souzaa")
console.log(nomeGerado)

