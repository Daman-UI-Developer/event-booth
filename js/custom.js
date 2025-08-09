// Contact-Drop-Icon
$(document).ready(function() {
    $('.step-contact select').click(function(e) {
        $(this).toggleClass("drop-up-icon");
    });
});

// Contact-Drop-Icon

// All-Popup

$("#sharedetails-popup").on('show.bs.modal', function(e) {
    $("#backdrop-popup").modal("hide");
});



$("#sharedetails-submitted-popup").on('show.bs.modal', function(e) {
    $("#sharedetails-popup").modal("hide");
});


$(document).on('hidden.bs.modal', '.modal', function() {
    $('body').toggleClass('modal-open', $('.modal').hasClass('show'));
});




// All-Popup

// Scroll Top To Bottom
$(document).on('click', '#scrollToTop', function() {
    $('html,body').animate({
        scrollTop: 0
    }, 500);
    return false;
});
$(document).scroll(function(e) {
    var scrollPos = $(this).scrollTop();
    if (scrollPos < 100) {
        $('#scrollToTop').addClass('scroll-hide');
    } else {
        $('#scrollToTop').removeClass('scroll-hide');
    }
});
// Scroll Top To Bottom


// Our Photo Booths


$(document).ready(function() {

    $('#click-left').click(function() {
        event.preventDefault();
        $('.nav-tabs').animate({
            scrollLeft: "-=10000px"
        }, "slow");
        $('#click-left').hide('slow');
    });

    $('#click-right').click(function() {
        event.preventDefault();
        $('.nav-tabs').animate({
            scrollLeft: "+=100px"
        }, "slow");
        if ($('.nav-tabs').scrollLeft() >= 10) {
            $('#click-left').show('slow');
        } else {
            $('#click-left').hide('slow');
        }
    });

});

// Our Photo Booths



// MOBILE-MENU

$(document).ready(function() {

    // MOSTRANDO Y OCULTANDO MENU
    $('#button-menu, #button-mob-menu').click(function() {
        if ($('#button-menu').attr('class') == 'fal fa-equals') {

            $('.navegacion').css({
                'width': '100%',
                'background': 'rgba(0,0,0,.5)'
            }); // Mostramos al fondo transparente
            $('#button-menu').removeClass('fal fa-equals').addClass('fal fa-times'); // Agregamos el icono X
            $('.navegacion .menu').css({
                'left': '0px'
            }); // Mostramos el menu

        } else {

            $('.navegacion').css({
                'width': '0%',
                'background': 'rgba(0,0,0,.0)'
            }); // Ocultamos el fonto transparente
            $('#button-menu').removeClass('fal fa-times').addClass('fal fa-equals'); // Agregamos el icono del Menu
            $('.navegacion .submenu').css({
                'left': '-820px'
            }); // Ocultamos los submenus
            $('.navegacion .menu').css({
                'left': '-820px'
            }); // Ocultamos el Menu

        }
    });

    // MOSTRANDO SUBMENU
    $('.navegacion .menu > .item-submenu a').click(function() {

        var positionMenu = $(this).parent().attr('menu'); // Buscamos el valor del atributo menu y lo guardamos en una variable
        console.log(positionMenu);

        $('.item-submenu[menu=' + positionMenu + '] .submenu').css({
            'left': '0px'
        }); // Mostramos El submenu correspondiente

    });

    // OCULTANDO SUBMENU
    $('.navegacion .submenu li.go-back').click(function() {

        $(this).parent().css({
            'left': '-820px'
        }); // Ocultamos el submenu

    });

});

// MOBILE-MENU



// FAQ-SECTION
jQuery('.panel-heading').click(function(e) {
    jQuery('.panel-collapse').collapse('hide');
});

// FAQ-SECTION



// Product-Filter

$(document).ready(function() {

    $(".web-filter-btn").click(function(event) {
        $(".products-pg-inner-left a").toggleClass("bg-color");
        $(".products-pg-filters").toggle("fast");
        event.stopPropagation();
    });

    $('.web-filter-btn').click(function() {
        $('.products-in').toggleClass('products-in-2');
    })
});


// Product-Filter





// Product-Detail


// $(document).ready(function() {
//     $("#pro-slider").owlCarousel({
//         items: 5,
//         loop: false,
//         autoplay: false,
//         margin: 0,
//         dots: false,
//         mouseDrag: false,
//         nav: true,
//         animateIn: 'fadeIn',
//         animateOut: 'fadeOut',
//         autoplayTimeout: 3000,
//         autoplaySpeed: 1,
//         responsive: {
//             0: {
//                 items: 3,
//                 margin: 10,
//             },
//             600: {
//                 items: 3,
//                 margin: 10,
//             },
//             1000: {
//                 items: 5,
//                 margin: 10,
//             }
//         }
//     });
// });

// function zoom(e) {
//     var zoomer = e.currentTarget;
//     e.offsetX ? offsetX = e.offsetX : offsetX = e.touches[0].pageX
//     e.offsetY ? offsetY = e.offsetY : offsetX = e.touches[0].pageX
//     x = offsetX / zoomer.offsetWidth * 100
//     y = offsetY / zoomer.offsetHeight * 100
//     zoomer.style.backgroundPosition = x + '% ' + y + '%';
// }

// $(document).ready(function() {
//     $('.image-list').click(function() {
//         $('.image-list').removeClass('image-list-bdr');
//         $(this).addClass('image-list-bdr');
//     });
// });


const sliderMainImage = document.getElementById("product-main-image");
const sliderImageList = document.getElementsByClassName("image-list");
console.log(sliderImageList);

sliderImageList[0].onclick = function() {
    sliderMainImage.src = sliderImageList[0].src;
    console.log(sliderMainImage.src);
};

sliderImageList[1].onclick = function() {
    sliderMainImage.src = sliderImageList[1].src;
    console.log(sliderMainImage.src);
};

sliderImageList[2].onclick = function() {
    sliderMainImage.src = sliderImageList[2].src;
    console.log(sliderMainImage.src);
};

sliderImageList[3].onclick = function() {
    sliderMainImage.src = sliderImageList[3].src;
    console.log(sliderMainImage.src);
};
sliderImageList[4].onclick = function() {
    sliderMainImage.src = sliderImageList[4].src;
    console.log(sliderMainImage.src);
};
sliderImageList[5].onclick = function() {
    sliderMainImage.src = sliderImageList[5].src;
    console.log(sliderMainImage.src);
};





// Product-Detail