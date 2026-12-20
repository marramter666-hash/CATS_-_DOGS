$(document).ready(function () {
    var typed = new Typed("#typed", {
        stringsElement: '#typed-strings',
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 500,
        startDelay: 1000,
        loop: true,
    });

})


//MENÚ HAMBURGESA
$("#btn-hamburguesa").on("click", function () {
    $("#buttom_navegacion").slideToggle();
    $(this).toggleClass("abierto");
});



// ACORDEÓN
$(".acordeon__titulo").on("click", function() {

    // console.log($(this).next());

    var contenido = $(this).next();

    $(".acordeon__contenido").not(contenido).slideUp();
    $(".acordeon__titulo").not(this).removeClass("abierto");

    
    contenido.slideToggle("slow");
    $(this).toggleClass("abierto");
})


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


})