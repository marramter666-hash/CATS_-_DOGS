$(document).ready(function () {
    // VARIABLE Y FUNCIÓN PRINCIPAL
    let especieActual = "gatos";

    function cambiarEspecie(nuevaEspecie) {
        especieActual = nuevaEspecie;

        if (especieActual === "perros") {
            $("body").addClass("tema-perros");
            $("#btn-especie-header, #btn-especie-footer").text("GATITOS");
        } else {
            $("body").removeClass("tema-perros");
            $("#btn-especie-header, #btn-especie-footer").text("PERRITOS");
        }

        $(".img-tema").each(function () {
            const rutaNueva = (especieActual === "perros") ? $(this).data("perros") : $(this).data("gatos");
            $(this).attr("src", rutaNueva);
        });

        localStorage.setItem("especieElegida", nuevaEspecie);
    }




    const especieGuardada = localStorage.getItem("especieElegida");
    if (especieGuardada) {
        cambiarEspecie(especieGuardada);
    }

    // LIBRERÍA TYPED.JS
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

    // LIBRERIA SWIPER
    // const swiper = new Swiper('.swiper', {
    //         loop: true,
    //         spaceBetween: 24,
    //         slidesPerView: 1.2,
    //         autoplay: {
    //             delay: 2500,
    //             disableOnInteraction: false
    //         },
    //         breakpoints: {
    //             768: { slidesPerView: 2.2 }, 
    //             1024: { slidesPerView: 3.3 }  
    //         }
    //     });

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
});
