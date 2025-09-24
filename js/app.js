// Log de eventos del modal y manejo de botón
$(function(){
  var $btn = $('#btnModal');
  var $modal = $('#registroModal');

  $modal.on('show.bs.modal', function(){
    console.log('Modal: show.bs.modal (comienza a abrirse)');
    $btn.prop('disabled', true).addClass('disabled btn-danger').removeClass('btn-success');
  });

  $modal.on('shown.bs.modal', function(){
    console.log('Modal: shown.bs.modal (terminó de abrirse)');
  });

  $modal.on('hide.bs.modal', function(){
    console.log('Modal: hide.bs.modal (comienza a ocultarse)');
  });

  $modal.on('hidden.bs.modal', function(){
    console.log('Modal: hidden.bs.modal (terminó de ocultarse)');
    $btn.prop('disabled', false).removeClass('disabled btn-danger').addClass('btn-success');
  });

  $('#btnEnviar').on('click', function(){
    console.log('Enviando formulario...');
    $modal.modal('hide');
  });
});
