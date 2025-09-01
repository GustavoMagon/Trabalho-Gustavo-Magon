

(function(){
  const atual = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === atual) a.classList.add('ativo');
  });
})();

// simulação de envio do formulário (apenas visual).

(function(){
  const form = document.querySelector('form[data-somente-visual]');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault(); // impede envio real
    alert('Mensagem enviada (simulação). Obrigado!');
    form.reset();
  });
})();
