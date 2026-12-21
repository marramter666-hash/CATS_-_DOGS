function cargarPatrocinadores() {
   var $contenedor = $("#carrusel_patrocinadores");

    var testimonios = [
        "Apadrinar a Espinaca ha sido lo mejor del año, cada mes me mandan fotos suyas.",
        "Un proyecto precioso y súper transparente con las facturas del refugio.",
        "Aunque no puedo tener mascotas en mi piso, así siento que ayudo de verdad.",
        "Fui a conocer a mi peludito en una jornada de puertas abiertas y fue mágico.",
        "Muy fácil de usar y el equipo del refugio es un encanto.",
        "Recomendado al 100%, saber que tienen comida y mimos gracias a esto no tiene precio."
    ];

   $contenedor.html('<p class="estado-api">Cargando patrocinadores...</p>');

   fetch("https://randomuser.me/api/?results=6&nat=es")
        .then(function (response) {
                return response.json();
        })
        .then(function (datos) {
            console.log(datos);
            $contenedor.empty();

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
            });
                
            
            const swiper = new Swiper('.swiper', {
                    loop: true,
                    spaceBetween: 24,
                    slidesPerView: 1.2,
                    autoplay: {
                        delay: 2500,
                        disableOnInteraction: false
                    },
                    breakpoints: {
                        768: { slidesPerView: 2.2 }, 
                        1024: { slidesPerView: 3.3 }  
                    }
                });

        })

        .catch(function () {
            $contenedor.html('<p class="estado-api error">No se han podido cargar los patrocinadores.</p>');
        });












        var perfilesPeluditos = []
        var listaActualPeluditos = []

        function cargarPeluditos(especie, filtro) {
            var $galeria = $("#galeria_peluditos")

            $galeria.html('<p class="estado-api">Cargando peluditos...</p>');

            var url = "";
            if (especie === "gatos") {
                 if (filtro && filtro !== "") {
                    url = " " + filtro + "&limit=8";
                } else {
                    var salto = Math.floor(Math.random() * 100);
                    url = " " + salto;
                }
            } else {
                if (filtro && filtro !== "") {
                    url = " " + filtro + "/images/random/8";
                } else {
                    url = " ";
                }
            }
        }

        fetch(url)
            .then(function(response) {
                return response.json();
            })
            .then(function(datos) {
                console.log(datos);
                listaActualPeluditos = [];


                if (especie === "gatos") {
                    datos.forEach(function (gato, index) {
                        var perfil = perfilesPeluditos[index % perfilesPeluditos.length];
                        var idGato = gato.id || gato._id;
                        var etiquetas = (gato.tags && gato.tags.length > 0) ? gato.tags.join(", ") : "Cariñoso";

                        listaActualPeluditos.push({
                            nombre: perfil.nombre,
                            edad: perfil.edad,
                            gustos: perfil.gustos,
                            foto: " " + idGato,
                            datoExtra: "Etiquetas: " + etiquetas
                        });
                    });
                } else {
                    datos.message.forEach(function(urlFoto, index) {
                        var perfil = perfilesPeluditos[index % perfilesPeluditos.length];
                        var partes = urlFoto.split("/");
                        var raza = pasrtes [4] ? partes[4].replace("-", " ") : "Mestizo";

                        listaActualPeludos.push({
                            nombre: perfil.nombre,
                            edad: perfil.edad,
                            gustos: perfil.gustos,
                            foto: urlFoto,
                            datoExtra: "Raza: " + raza
                        });
                    })
                }

                if (listaActualPeludos.length === 0) {
                    $galeria.html('<p class="estado-api">No hemos encontrado peluditos con ese filtro.</p>');
                    return;
                }


                $galeria.empty();
                listaActualPeludos.forEach(function (peludo, index) {
                    var tarjeta = `
                        <div class="tarjeta-peludo" data-index="${index}">
                            <img src="${peludo.foto}" alt="${peludo.nombre}">
                        </div>
                    `;
                    $galeria.append(tarjeta);
                });
            })
            .catch(function () {
                // Estado 3: Error
                $galeria.html('<p class="estado-api error">Ha habido un error al conectar con el refugio :(</p>');
            });
}