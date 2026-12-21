function cargarPatrocinadores() {
   // console.log("Estas pidiendo un gato aleatorio");
   $("#estado").text("Cargando...");

   var $contenedor = $("#carrusel_patrocinadores");

   $contenedor.html('<p class="estado-api">Cargando patrocinadores...</p>');

   try {
    var respuesta = await fetch("https://randomuser.me/");

    if (!respuesta.ok) {
        throw new Error("Error al conectar con RandomUser");
    }


    var datos = await respuesta.json();

    datos.results.forEach(function (usuario, index) {
            var nombreCompleto = usuario.name.first + " " + usuario.name.last;
            var ciudad = usuario.location.city;
            var foto = usuario.picture.large;
            var comentario = testimonios[index % testimonios.length];

            var tarjetaHTML = `
                <div class="swiper-slide tarjeta-patrocinador">
                    <div class="patrocinador-cabecera">
                        <img src="${foto}" alt="${nombreCompleto}">
                        <div>
                            <h4>${nombreCompleto}</h4>
                            <p class="patrocinador-ciudad">${ciudad}</p>
                        </div>
                    </div>
                    <p class="patrocinador-texto">"${comentario}"</p>
                </div>
            `;

            $contenedor.append(tarjetaHTML);

            // .catch(function() {
            //     $("#estado").text("No se ha podeido cargar.");
            // })  

        });

    }
//    fetch("https://randomuser.me/")
//       .then(function(response) {
//          return response.json();
//       })
//       .then(function(data) {
//          console.log(data); //Toda la respuesta
//          // concole.log(data.url); // Aqui se ve la imagen del gato

//          var img_gato = data.url;
//          $("#gato").attr("src", img_gato);

//          if (data.tags.length > 0) {
//             $("#etiquetas").text("Etiquetas: " + data.tags.join(","));
//          } else {
//             $("#etiquetas").text("Este gato no esta etiquetado.");
//          }
//       })


//       .catch(function() {
//          $("#estado").text("No se ha podeido cargar.");
//       })

}