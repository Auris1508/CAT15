const form=document.getElementById("formInvercion")
const resultado=Document.getElementById("Resultado")

const tasa = .02;

form.addEventListener("submit",function(event){

    const capital = parseFloat(document.getElementById("capital").value)

    const ganancia = capital+tasa;
    const total = capital+ganancia;

    resultado.textContent= `Su ganancia es mas serca de $ ${ganancia.toFixed(2)}
    y el total en la cuenta sera ${total.toFixed(2)}.`
});