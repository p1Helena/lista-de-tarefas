$(document).ready(function() {
    $('form').on('submit', function(e) {
        e.preventDefault();

        const tarefaNova = $('#tarefa-nova').val();
        const novoItem = $('<li></li>').text(tarefaNova);

        $('ul').append(novoItem);

        $('#tarefa-nova').val('');
    });

    $('ul').on('click', 'li', function(){
        $(this).toggleClass('completed');
    }) 
});