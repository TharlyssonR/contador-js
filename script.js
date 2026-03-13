const numero = document.querySelector(".numero");
const botaoMais = document.querySelector(".mais");
const botaoMenos = document.querySelector(".menos");

let valor = 0

botaoMais.addEventListener("click", function(){
    valor++;
    numero.textContent = valor;

}
);

botaoMenos.addEventListener("click", function(){
    valor--;
    numero.textContent = valor;
});