new WOW({
    animateClass: 'animate__animated',
}).init();

// $(document).ready(function () {
//     $('.multiple-items').slick({
//         dots: true,
//         arrows: true,
//         infinite: true,
//         slidesToShow: 3,
//         slidesToScroll: 3,
//         autoplay: true,
//         autoplaySpeed: 2000
//     });
// });

$('.responsive').slick({
    dots: true,
    infinite: true,
    speed: 300,
    arrows: true,
    slidesToShow: 3,
    slidesToScroll: 3,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [

        {
            breakpoint: 1041,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: false
            }
        }
    ]
});


$(document).ready(function () {
    $('.image-link').magnificPopup({type: 'image'});
    $('.gallery__wrapper').magnificPopup({
        delegate: 'a',
        type: 'image',
        // gallery:{enabled:true} можно включить стрелки в галерее
    });


    document.getElementById('flower-link').addEventListener('click', function (event) {
        event.preventDefault();
        document.getElementById('flowers').classList.remove('hidden');
        document.getElementById('orchids').classList.add('hidden');
        document.getElementById('flower-link').style.borderBottom = '1px solid rgb(148, 182, 96)';
        document.getElementById('orchid-link').style.borderBottom = '1px solid transparent';
    });

    document.getElementById('orchid-link').addEventListener('click', function (event) {
        event.preventDefault();
        document.getElementById('orchids').classList.remove('hidden');
        document.getElementById('flowers').classList.add('hidden');
        document.getElementById('orchid-link').style.borderBottom = '1px solid rgb(148, 182, 96)';
        document.getElementById('flower-link').style.borderBottom = '1px solid transparent';
    });
});

$(document).ready(function () {
    let headerConnectButton = $("#headerConnectButton");
    let footerConnectButton = $("#footerConnectButton");
    let phonePopup = $("#phonePopup");
    let phonePopupClose = $("#closePhonePopup");
    let phoneError = $("#phoneError");
    let phonePopUpInput = $("#phonePopUpInput");
    let callbackForm = $("#callbackForm");
    let thankYouMessage = $("#thankYouMessage");

    headerConnectButton.click(() => {
        phonePopup.css("display", "flex");
        thankYouMessage.hide();
        callbackForm[0].reset();
        phonePopUpInput.css('border-color', '');
    });

    footerConnectButton.click(() => {
        phonePopup.css("display", "flex");
        thankYouMessage.hide();
        callbackForm[0].reset();
        phonePopUpInput.css('border-color', '');
    });

    phonePopupClose.click(() => {
        phonePopup.css("display", "none");
        callbackForm[0].reset();
        thankYouMessage.hide();
    });

//ПОЧЕМУ ОНО ПОДЧЕРКИВАЕТ?

    $("#callbackForm").on("submit", function (event) {
        event.preventDefault();
        let phoneValue = phonePopUpInput.val().trim();

        phoneError.hide();
        phonePopUpInput.css('border-color', '');

        if (phoneValue === "") {
            phoneError.show();
            phonePopUpInput.css('border-color', 'red');
        } else {

            $.ajax({
                method: "POST",
                url: "https://testologia.ru/checkout",
                data: {
                    name: phoneValue,
                }
            })
                .done(function (msg) {
                    if (msg.success === 1) {
                        alert("Ошибка, попробуйте снова.");
                    } else {
                        phonePopUpInput.hide();
                        callbackForm.hide();
                        thankYouMessage.show();
                    }
                });
        }
    });

    let shopButton = $("#shopButton");
    let orderPopup = $("#orderPopup");
    let closeOrderPopup = $("#closeOrderPopup");
    let orderForm = $("#orderForm");
    let orderFormName = $("#orderFormName");
    let orderFormPhone = $("#orderFormPhone");
    let orderDetails = $("#orderDetails");
    let thanksPopup = $("#thanksPopup");
    let closeThanksPopup = $("#closeThanksPopup");
    let popupThanksButton = $("#popupThanksButton");

    shopButton.click(() => {
        orderPopup.css("display", "flex");
        orderForm[0].reset();
        $(".error-message").hide();
    });

    closeOrderPopup.click(() => {
        orderPopup.css("display", "none");
        orderForm[0].reset();
    });


    orderForm.on("submit", function (event) {
        event.preventDefault();

        let nameValue = orderFormName.val().trim();
        let phoneValue = orderFormPhone.val().trim();
        let detailsValue = orderDetails.val().trim();
        let isValid = true;


        $(".error-message").hide();


        if (nameValue === "") {
            orderFormName.next().show();
            orderFormName.css('border-color', 'red');
            isValid = false;
        }
        if (phoneValue === "") {
            orderFormPhone.next().show();
            orderFormPhone.css('border-color', 'red');
            isValid = false;
        }
        if (detailsValue === "") {
            orderDetails.next().show();
            orderDetails.css('border-color', 'red');
            isValid = false;
        }


        if (isValid) {
            $.ajax({
                method: "POST",
                url: "https://testologia.ru/checkout",
                data: {
                    name: nameValue,
                    phone: phoneValue,
                    details: detailsValue,
                }
            })
                .done(function (msg) {
                    if (msg.success === 1) {
                        alert("Ошибка: Неверные данные. Пожалуйста, попробуйте снова.");
                    } else {
                        orderPopup.css("display", "none");
                        thanksPopup.css("display", "flex");
                    }
                });
        }
    });

    closeThanksPopup.click(() => {
        thanksPopup.css("display", "none");
    });

    function closeThanksAndScroll() {
        thanksPopup.css("display", "none");
        $('html, body').animate({
            scrollTop: $('#shop').offset().top
        }, 800);
    }

    popupThanksButton.click(closeThanksAndScroll);
});

document.addEventListener("DOMContentLoaded", function () {
    const burger = document.getElementById("burger");
    const navigation = document.getElementById("navigation");
    const menuClose = document.querySelector(".menu__close");


    burger.addEventListener("click", function () {
        navigation.classList.add("active");
    });


    menuClose.addEventListener("click", function () {
        navigation.classList.remove("active");
    });
});


