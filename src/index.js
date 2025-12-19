const adivinhar = () =>{
    const input = document.querySelector("input").value;
    const palavra = "termo";
    const um = document.querySelector(".um");
    const dois = document.querySelector(".dois");
    const tres = document.querySelector(".tres");
    const quatro = document.querySelector(".quatro");
    const cinco = document.querySelector(".cinco");

    if(input.length < 5){
        alert("uma palavra com cinco letras")
    }else{

    if(input[0] === palavra[0]){
        um.style.backgroundColor = "green"
        um.textContent = palavra[0]
    }
    else if(input[0] === palavra[1] || input[0] === palavra[2] || input[0] === palavra[3] || input[0] === palavra[4]){
        um.style.backgroundColor = "yellow"
        um.textContent = input[0]
    }
    else{
        um.style.backgroundColor = "red"
        um.textContent = input[0]
    }


    if(input[1] === palavra[1]){
        dois.style.backgroundColor = "green"
        dois.textContent = palavra[1]
    }
    else if(input[1] === palavra[0] || input[1] === palavra[2] || input[1] === palavra[3] || input[1] === palavra[4]){
        dois.style.backgroundColor = "yellow"
        dois.textContent = input[1]
    }
    else{
        dois.style.backgroundColor = "red"
        dois.textContent = input[1]
    }


    if(input[2] === palavra[2]){
        tres.style.backgroundColor = "green"
        tres.textContent = palavra[2]
    }
    else if(input[2] === palavra[0] || input[2] === palavra[1] || input[2] === palavra[3] || input[2] === palavra[4]){
        tres.style.backgroundColor = "yellow"
        tres.textContent = input[2]
    }
    else{
        tres.style.backgroundColor = "red"
        tres.textContent = input[2]
    }


    if(input[3] === palavra[3]){
        quatro.style.backgroundColor = "green"
        quatro.textContent = palavra[3]
    }
    else if(input[3] === palavra[0] || input[3] === palavra[1] || input[3] === palavra[2] || input[3] === palavra[4]){
        quatro.style.backgroundColor = "yellow"
        quatro.textContent = input[3]
    }
    else{
        quatro.style.backgroundColor = "red"
        quatro.textContent = input[3]
    }


    if(input[4] === palavra[4]){
        cinco.style.backgroundColor = "green"
        cinco.textContent = palavra[4]
    }
    else if(input[4] === palavra[0] || input[4] === palavra[1] || input[4] === palavra[2] || input[4] === palavra[3]){
        cinco.style.backgroundColor = "yellow"
        cinco.textContent = input[4]
    }
    else{
        cinco.style.backgroundColor = "red"
        cinco.textContent = input[4]
    }
    }

}




// for (let i = 0; i < 5; i++) {
//   console.log(i);
// }