/*      ------ Instrucciones -----
     Crear un programa en Javascript que realice lo siguiente:

    * Debe solicitar al usuario 3 números por prompt y guardarlos en sus respectivas variables.
    * Debe analizar los números, identificar cual es el número mayor, el número del centro y el número menor.
    * Debe imprimir los números por consola o por el DOM ordenados de mayor a menor, y de menor a mayor.
    * Debe ser capaz de identificar si los números son iguales e imprimir un mensaje por consola o por el DOM diciendo que los números son iguales.
*/


function ordenarNumeros() {
    
    document.getElementById("alert").textContent = " " ;
    // Solicitar al usuario 3 números
    let num1 = parseFloat(prompt("Ingrese el primer número:"));
    let num2 = parseFloat(prompt("Ingrese el segundo número:"));
    let num3 = parseFloat(prompt("Ingrese el tercer número:"));
    // Validar que los inputs sean números válidos
    if ((!isNaN(num1) && isFinite(num1)) && (!isNaN(num2) && isFinite(num2)) && (!isNaN(num3) && isFinite(num3))) {
        console.log(num1 + " es un número válido.");
        console.log("El valor numérico es: " + num1);
    } else {
        console.log(num1 + " NO es un número válido o es infinito.");
        // Mostrar en el DOM
        document.getElementById("alert").textContent = "No es un número válido o es infinito. Intenta de nuevo.";
        document.getElementById("numeros-input").textContent = ` `;
        document.getElementById("mayor-display").textContent = ` `;
        document.getElementById("menor-display").textContent = ` `;
        return;
    }
    
    // Mostrar en el DOM
    document.getElementById("numeros-input").textContent = `${num1}, ${num2}, ${num3}`;

    // Verificar si los números son iguales
    if (num1 === num2 && num2 === num3) { // Todos los números son iguales
        console.log("Los números son iguales.");
        document.getElementById("alert").textContent = `Los números son iguales. Prueba con otros números.`;
        document.getElementById("mayor-display").textContent = `${num1}, ${num2}, ${num3}`;
        document.getElementById("menor-display").textContent = `${num3}, ${num2}, ${num1}`;
        return;
    } else if (num1 === num2 || num1 === num3 || num2 === num3) { // Al menos dos números son iguales
        console.log("Dos números son iguales.");
        document.getElementById("alert").textContent = "Dos números son iguales." ;
    }

    // Ordenar los números de mayor a menor
    let mayor, medio, menor;
    if (num1 >= num2 && num1 >= num3) { 
        mayor = num1;
        if (num2 >= num3) {
            medio = num2;
            menor = num3;
        } else {
            medio = num3;
            menor = num2;
        }
    } else if (num2 >= num1 && num2 >= num3) {
        mayor = num2;
        if (num1 >= num3) {
            medio = num1;
            menor = num3;
        } else {
            medio = num3;
            menor = num1;
        }
    } else {
        mayor = num3;
        if (num1 >= num2) {
            medio = num1;
            menor = num2;
        } else {
            medio = num2;
            menor = num1;
        }
    }

    // Imprimir los números ordenados de mayor a menor y de menor a mayor
    console.log("Ordenados de mayor a menor:", mayor, medio, menor);
    console.log("Ordenados de menor a mayor:", menor, medio, mayor);
    // Mostrar en el DOM
    document.getElementById("mayor-display").textContent = `${mayor}, ${medio}, ${menor}`;
    document.getElementById("menor-display").textContent = `${menor}, ${medio}, ${mayor}`;
}
ordenarNumeros();

