const regexPatternsCalculator = {
    onlyNumbers: /^[0-9]+$/
};

function validar() {
    const n1 = document.getElementById("numero1").value;
    const n2 = document.getElementById("numero2").value;

    if (!regexPatternsCalculator.onlyNumbers.test(n1) || !regexPatternsCalculator.onlyNumbers.test(n2)) {
        alert("¡Error! Solo se permiten números enteros. Revisa que no haya letras o espacios.");
        return false;
    }
    return true;
}


function suma() {
    if (validar()) {
     const n1= parseFloat(document.getElementById("numero1").value);
     const n2= parseFloat(document.getElementById("numero2").value);
     const resultado = n1 + n2;
    
     document.getElementById("resultado").innerHTML = "RESULTADO: " + resultado;
    }  
}

function resta() {
    if (validar()) {
     const n1= parseFloat(document.getElementById("numero1").value);
     const n2= parseFloat(document.getElementById("numero2").value);
     const resultado = n1 - n2;
 
     document.getElementById("resultado").innerHTML = "RESULTADO: " + resultado;
    }
}

function division() {
    if (validar()) {
     const n1= parseFloat(document.getElementById("numero1").value);
     const n2= parseFloat(document.getElementById("numero2").value);
     const resultado = n1 / n2;

     document.getElementById("resultado").innerHTML = "RESULTADO: " + resultado;
    }
}   

function multiplicacion() {
    if (validar()) {
     const n1= parseFloat(document.getElementById("numero1").value);
     const n2= parseFloat(document.getElementById("numero2").value);
     const resultado = n1 * n2;

     document.getElementById("resultado").innerHTML = "RESULTADO: " + resultado;
    }
}