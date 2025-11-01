$(function() {
    $('#yes').click(function(event) {
        $('.btn-groups').hide();
        modal('Yeahhh bé hết buồn và tha lỗi choi anh ròi nè', function() {
            $('.page_one').addClass('hide');
            $('.page_two').removeClass('hide');
            // typeWrite();
            fireworks();

        });
    });
    $('#no').click(function(event) {
        $('.btn-groups').hide();
        modal('Bé oiii 😢', A);
    });
});

function A() {
    modal('Anh yêu em rất nhiều', B);
}

function B() {
    modal('Rất rất nhìuu lunn 🥰', C);
}

function C() {
    modal('Bé tha lỗi cho anh nhoo...😭', D);
}

function D() {
    modal('Anh xin lỗi đã làm bé buồn và mệt nhiều 😖', E);
}

function E() {
    modal(' 🥺', F);
}

function F() {
    modal('Nhaaaa ', G);
}

function G() {
    modal('Ngoann xinhh iuuu tụa anh', function() {
        fireworks();
    });
}

function fireworks() {
    $('.page_one').addClass('hide');
    initAnimate();
}

function modal(content, callback) {
    var tpl = '<div class="container">'+
        '<div class="mask"></div>'+
        '<div class="modal">'+
        '<p>'+ content +'</p>'+
        '<button type="button" id="confirm" class="confirm">🥺</button>'+
        '</div>'+
        '</div>';
    $('body').append(tpl);
    $(document).on('click', '.confirm', function() {
        $('.container').remove();
        callback();
    });
}
