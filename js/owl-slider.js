// Our-Booths-Section

$(document).ready(function() {
    $("#bestseller-slider-1, #bestseller-slider-2, #bestseller-slider-3, #bestseller-slider-4").owlCarousel({
        items: 2,
        loop: true,
        center: true,
        autoplay: true,
        mouseDrag: false,
        margin: 20,
        dots: false,
        nav: true,
        autoplayTimeout: 3000,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 2,
            },
            1000: {
                items: 2,
            }
        }
    });
    $(".bestseller-content .owl-prev").html('<i class="far fa-angle-left"></i>');
    $(".bestseller-content .owl-next").html('<i class="far fa-angle-right"></i>');
});


// TABS
// TABS


// Our-Booths-Section

// Reviews-Slider

$(document).ready(function() {
    $("#reviews-slider").owlCarousel({
        items: 2,
        loop: true,
        center: false,
        autoplay: true,
        margin: 20,
        dots: true,
        nav: false,
        autoplayTimeout: 3000,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 2,
            },
            1000: {
                items: 2,
            }
        }
    });
});


// Reviews-Slider


// Suggested-Products-Slider

$(document).ready(function() {
    $("#suggested-slider, #suggested-slider-2, #suggested-slider-3").owlCarousel({
        items: 4,
        loop: true,
        center: false,
        autoplay: true,
        margin: 20,
        dots: false,
        nav: true,
        autoplayTimeout: 3000,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 3,
            },
            1000: {
                items: 4,
            }
        }
    });
    $(".services-page .owl-prev, .about-wrap .owl-prev").html('<i class="far fa-angle-left"></i>');
    $(".services-page .owl-next, .about-wrap .owl-next").html('<i class="far fa-angle-right"></i>');
});


// Suggested-Products-Slider


// Booth-Detail-Slider

$(document).ready(function() {
    $("#booth-detail-slider").owlCarousel({
        items: 1,
        loop: true,
        center: false,
        autoplay: true,
        margin: 20,
        dots: false,
        nav: true,
        autoplayTimeout: 3000,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 3,
            },
            1000: {
                items: 1,
            }
        }
    });
    $("#booth-detail-slider .owl-prev").html('<i class="far fa-angle-left"></i>');
    $("#booth-detail-slider .owl-next").html('<i class="far fa-angle-right"></i>');
});


// Booth-Detail-Slider



// Experience-Center-Slider

$(document).ready(function() {
    $("#experience-center-slider").owlCarousel({
        items: 1,
        loop: true,
        center: false,
        autoplay: true,
        margin: 10,
        dots: false,
        nav: true,
        autoplayTimeout: 3000,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 1,
            },
            1000: {
                items: 1,
            }
        }
    });
    $("#experience-center-slider .owl-prev").html('<i class="far fa-angle-left"></i>');
    $("#experience-center-slider .owl-next").html('<i class="far fa-angle-right"></i>');
});


// Experience-Center-Slider




// Insta-Slider

$(document).ready(function() {
    $("#insta-slider").owlCarousel({
        items: 6,
        loop: true,
        center: true,
        autoplay: true,
        margin: 20,
        dots: false,
        nav: false,
        autoplayTimeout: 3000,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 2,
                margin: 10,
            },
            600: {
                items: 4,
            },
            1000: {
                items: 6,
            }
        }
    });
});


// Insta-Slider