// // Una tienda online gestiona la información de sus productos. Cada producto debe tener:
// // Crear el objeto producto.

// // Detalles (nombre, precio, categoria)
// const producto ={
//     detalles:{
//     nombre: "panda",
//     precio: "15 dolares",
//     categoria: "peluche"
//     },
    

//     inventario:{
//     stock: "40 unidades",
//     proveedor: "Quiminet",
//     ubicacion: "San Jose"

//    },

//     Historial: {
//     fechaIngreso: "29/08/2025",
//     ultimaVenta: "01/09/2025",
//     ventasTotales: 30
//    }
//     }
//     // Mostrar únicamente los detalles.

//     console.log(producto.detalles)
// // Aumentar el stock en 50 unidades.
//     console.log(producto.inventario.stock="50 unidades")
// // Cambiar la categoría a "Electrónica".
//     console.log(producto.detalles.categoria="electronica")
//     console.log(producto.detalles)
// // Extraer el nombre y precio en variables separadas.
//     console.log(producto.detalles.nombre)
//     console.log(producto.detalles.precio)
// // Mostrar el objeto actualizado.
// console.log(producto)


// // Ejercicios

// // Una aplicación móvil necesita gestionar los perfiles de sus usuarios. Se requiere crear un objeto anidado que contenga:
// const PerfilUsuario ={
//     InformacionPersonal:{
//         nombre: "Manuel",
//         edad: "18 años",
//         email: "manuelramos@gmail.com"

//     },
//     Preferencias:{
//         idioma: "español",
//         notificaciones: "silencio",
//         tema: "oscuro"
//     },
//     EstadisticaUso:{
//         fechaIngreso: "9/4/2025",
        
//         ultiAcce: "10/8/2025",
//         ultiAcce: new Date(),
//         numeroSesiones: 10
        
//     }
// }

// // Mostrar cada sección de información por separado.
// console.log(PerfilUsuario.InformacionPersonal)

// console.log(PerfilUsuario.Preferencias)

// console.log(PerfilUsuario.EstadisticaUso)

// // Cambiar el idioma de "español" a "inglés".
// console.log(PerfilUsuario.Preferencias.idioma="ingles")

// // Eliminar una preferencia innecesaria.
// delete PerfilUsuario.Preferencias.tema
// console.log(PerfilUsuario.Preferencias )
// // Extraer el email y el idioma en variables separadas.
// console.log(PerfilUsuario.Preferencias.idioma)
// console.log(PerfilUsuario.InformacionPersonal.email)
// //Perfil actualizado
// console.log(PerfilUsuario)

// Ejercicios

// 2. Una biblioteca maneja información de sus libros:

// Información (titulo, autor, genero)

// Disponibilidad (copias, prestados, ubicacion)

// Registro (fechaPublicacion, fechaIngreso, ultimaRevision)

// Tareas a realizar:

// Crear el objeto libro.

// Mostrar la información del autor.

// Calcular cuántos ejemplares disponibles quedan (copias - prestados).

// Actualizar la ultimaRevision con la fecha actual.

// Cambiar el género del libro.

// Extraer titulo y ubicacion en variables.

// Mostrar el objeto actualizado.

const libro ={
    Informacion:{
        titulo: "Las aventuras de atol",
        autor: "Steff Rayo",
        genero: "Comedia"

    },

    Disponibilidad:{
    copias: 200,
        prestados: 50,
        ubicacion:" mercedes"


    }
}








