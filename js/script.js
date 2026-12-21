$(document).ready(function () {
    // VARIABLE Y FUNCIÓN PRINCIPAL
    let especieActual = "gatos";



    const especieGuardada = localStorage.getItem("especieElegida");
    if (especieGuardada) {
        cambiarEspecie(especieGuardada);
    }

    // LIBRERÍA TYPED.JS Y CARRUSEL
    if ($("#typed").length) {
        var typed = new Typed("#typed", {
            stringsElement: '#typed-strings',
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 500,
            startDelay: 1000,
            loop: true
        });
    }

    if ($("#carrusel_patrocinadores").length) {
        cargarPatrocinadores();
    }



    // MENÚ HAMBURGUESA
    $("#btn-hamburguesa").on("click", function () {
        $("#buttom_navegacion").slideToggle();
        $(this).toggleClass("abierto");
    });

    // ACORDEÓN
    $(".acordeon__titulo").on("click", function () {
        var contenido = $(this).next();
        $(".acordeon__contenido").not(contenido).slideUp();
        $(".acordeon__titulo").not(this).removeClass("abierto");

        contenido.slideToggle("slow");
        $(this).toggleClass("abierto");
    });

    // VALIDACIÓN FORMULARIO
    $("#form-apadrinar").on("submit", function (e) {
        e.preventDefault();

        const nombre = $("#nombre").val().trim();
        const email = $("#email").val().trim();
        const tel = $("#tel").val().trim();

        if (nombre === "" || email === "" || tel === "") {
            alert("¡Ups! Por favor, rellena el formulario para apadrinar.");
        } else {
            $("#refuerzo").fadeIn().css("display", "flex");
        }
    });

    // EVENTOS DE CAMBIO DE ESPECIE
    $("#modal-bienvenida button").on("click", function () {
        const elegida = $(this).data("especie");
        cambiarEspecie(elegida);
        $("#modal-bienvenida").fadeOut();
    });

    $("#btn-especie-header, #btn-especie-footer").on("click", function () {
        const siguiente = (especieActual === "gatos") ? "perros" : "gatos";
        cambiarEspecie(siguiente);
    });


    // LLAMADA A LAS IMÁGENES
    if ($("#galeria_peluditos").length) {
        cargarPeludos(especieActual, "");
    }

    function cambiarEspecie(nuevaEspecie) {
    especieActual = nuevaEspecie;

        if (especieActual === "perros") {
            $("body").addClass("tema-perros");
            $("#btn-especie-header, #btn-especie-footer").text("GATITOS");
            $("#filtro").html(`
                <option value="">Todas las razas</option>
                <option value="beagle">Beagle</option>
                <option value="pug">Pug</option>
                <option value="husky">Husky</option>
                <option value="boxer">Boxer</option>
            `);
        } else {
            $("body").removeClass("tema-perros");
            $("#btn-especie-header, #btn-especie-footer").text("PERRITOS");
            $("#filtro").html(`
                <option value="">Elige una etiqueta</option>
                <option value="cute">cute (monos)</option>
                <option value="orange">orange (naranjas)</option>
                <option value="black">black (negros)</option>
                <option value="white">white (blancos)</option>
                <option value="calico">calico (tricolor)</option>
                <option value="sleeping">sleeping (durmiendo)</option>
            `);
        }

        $(".img-tema").each(function () {
            var rutaNueva = (especieActual === "perros") ? $(this).attr("data-perros") : $(this).attr("data-gatos");
            $(this).attr("src", rutaNueva);
        });

        localStorage.setItem("especieElegida", nuevaEspecie);

        if ($("#galeria_peluditos").length) {
            cargarPeludos(especieActual, "");
        }

    }


    // LLAMADA A LAS IMÁGENES-EN CASO DE QUE SE CAMBIE DE TEMA
    $("#filtro").on("change", function () {
        var valorFiltro = $(this).val();
        cargarPeludos(especieActual, valorFiltro);
    });


    // ABRIR POP-UP DE DETALLE AL PULSAR EN CUALQUIER FOTO DE ANIMAL
    $("#galeria_peluditos").on("click", ".tarjeta-peludo", function (e) {
        e.preventDefault(); // Evita que si hay un enlace <a> recargue o salte arriba

        var indice = $(this).attr("data-index");
        var peludo = listaActualPeludos[indice];

        console.log("Clic en peludo:", indice, peludo); 

        if (peludo && document.getElementById("modal_detalle")) {
            $("#modal-foto").attr("src", peludo.foto).attr("alt", peludo.nombre);
            $("#modal-nombre").text(peludo.nombre);
            $("#modal-edad").text("Edad: " + peludo.edad);
            $("#modal-extra").text(peludo.datoExtra);
            $("#modal-gustos").text("Gustos: " + peludo.gustos);

            document.getElementById("modal_detalle").showModal();
        }
    });

    // CERRAR POP-UP (pulsando en la X o fuera de la tarjeta)
    $("#cerrar_pop_up").on("click", function () {
        document.getElementById("modal_detalle").close();
    });

});
