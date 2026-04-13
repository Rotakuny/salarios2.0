function calcularPromedio(){
    const mensaje = document.createElement("p")
    mensaje.classList = "mensaje";
    const contenedor = document.getElementById("contenedor");
    
    try{

        contenedor.innerHTML = "";
        let n1 = parseFloat(document.getElementById("nota1").value);
        let n2 = parseFloat(document.getElementById("nota2").value);
        let n3 = parseFloat(document.getElementById("nota3").value);
        let n4 = parseFloat(document.getElementById("nota4").value);
        if(!n1 || !n2 || !n3 || !n4) {
            mensaje.textContent = "*Hay notas vacias";
            contenedor.appendChild(mensaje);
            return
        }
        
        let promedio = (n1+n2+n3+n4)/4;
        
        
        //titulo1
        const titulo1 = document.createElement("p");
        titulo1.textContent = "El promedio es:";
        titulo1.classList = "titulo";
        //promediow
        const promedioP = document.createElement("p");
        promedioP.textContent = `${promedio}`;
        //titulo2
        const titulo2 = document.createElement("p");
        titulo2.textContent = "Estado:";
        titulo2.classList = "titulo";
        //estado
        const estadoP = document.createElement("p");
        //verificar que estilo tendra
        if(promedio > 71){
            promedioP.classList = "salarioP";
            estadoP.textContent = "Aprobado";
            estadoP.classList = "salarioP"
        }
        else{
            promedioP.classList = "descuentoP";
            estadoP.textContent = "Reprobado";
            estadoP.classList = "descuentoP";
        }
        
        contenedor.appendChild(titulo1);
        contenedor.appendChild(promedioP);
        contenedor.appendChild(titulo2);
        contenedor.appendChild(estadoP);


    }catch (err){
        mensaje.textContent = `*Ha ocurrido un error: ${err}`;
        contenedor.appendChild(mensaje);
    }
}

function limpiarCampos(){
    try{
        document.getElementById("nota1").value = "";
        document.getElementById("nota2").value = "";
        document.getElementById("nota3").value = "";
        document.getElementById("nota4").value = "";
        document.getElementById("contenedor").innerHTML= "";
        document.getElementById("nota1").focus();
    }catch(err){
        console.log(err);
    }
}