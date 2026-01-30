$(document).ready(function () {
    $("a").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            var body = $("html, body");
            body.stop().animate({ scrollTop: $(hash).offset().top }, 1000, 'swing');
        }
    });
    $(document).on('click', '.currencies-block', function () {
        if ($(this).hasClass('active')) return;

        const rate = 70;
        const currency = $(this).attr('id'); // rub или usd
        const wrapper = $(this).closest('.tariff-inner');

        wrapper.find('.currencies-block').removeClass('active');
        $(this).addClass('active');

        wrapper.find('.old-price, .new-price').each(function () {
            const basePrice = parseFloat($(this).data('price'));
            let result;

            if (currency === 'usd') {
                result = Math.round(basePrice / rate);
                $(this).text(result + ' $');
            } else {
                result = basePrice;
                $(this).text(result + ' ₽');
            }
        });
    });

});