const estudiante ={
    nombre: "Juan",
    apellido: "Cruz",
    edad: "27 años",
    fecha: new Date("8/08/2025"),
    direccion: {
        pais: "El Salvador",
        calle: "Los Almedrados",
        numCasa: 27
    }


}
//acceso al objetos por punto
console.log(estudiante) //Todo el objeto
console.log(estudiante.direccion)//acceder solo al objeto direccion

//acceso por corchete al objeto
console.log(estudiante['direccion']);

//agregar nueva propiedad
estudiante.colorOjos="azules";
console.log(estudiante)

//agregar una propiedad al objeto anidado
estudiante.direccion.postal=503;

//modificamos Propiedad
estudiante.direccion.numCasa=20
console.log(estudiante.direccion)

//Eliminamos propiedades del objeto anidado
delete estudiante.direccion.numCasa
console.log(estudiante.direccion)


