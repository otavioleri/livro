function entrar(){
    let email=document.getElementById("email").value;
let senha= document.getElementById("senha").value;
let mensagem= document.getElementById("mensagem");

    if(email==="" || senha==="" ){
        mensagem.innerHTML="deve ser preenchido todos os campos"
        return;
    }


if(senha.length<8){
    mensagem.innerHTML="a senha precisa ter no minimo 8 caracteres"
    return;
}

setTimeout(()=>{
    (window.location.href="livro.html")
},1000);

mensagem.style.color="green";
mensagem.innerHTML= "login feito com sucesso!!";

}

function registrar(){
    window.location.href="registrar.html"
}

function voltar(){
    window.location.href= "index.html"
}

function logar(){
    let email=document.getElementById("email").value;
let senha= document.getElementById("senha").value;
let mensagem= document.getElementById("mensagem");

    if(email==="" || senha==="" ){
        mensagem.innerHTML="deve ser preenchido todos os campos"
        return;
    }


if(senha.length<8){
    mensagem.innerHTML="a senha precisa ter no minimo 8 caracteres"
    return;
}

setTimeout(()=>{
    (window.location.href="livro.html")
},1000);

mensagem.style.color="green";
mensagem.innerHTML= "login feito com sucesso!!";

}

