let menu = true;
let respostas = 0;

while(menu == true){
    respostas = Number(prompt("(1) inserir produtos\n(2) listas produto\n(3) sair "));
    switch (respostas){
        case 1: 
        alert("Voce escolhe adição um produto.")
        respostas = 0 
    break;
     case 2:
        alert("Voce escolheu listar os produtos.")
    respostas= 0
    break;
     case 3: 
    menu = false
    break;
       default:
        alert("Voce não escolheu uma opção valida. ")
        break;

    }
}
