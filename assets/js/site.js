/* Comportamentos do site: menu no celular, carrossel de depoimentos,
   botão "Copiar código Pix" e listas que abrem e fecham. */

// Menu no celular (botão de três linhas)
document.querySelectorAll('.menu-celular').forEach(function (botao) {
  botao.addEventListener('click', function () {
    var menu = document.getElementById(botao.getAttribute('aria-controls'));
    var aberto = menu.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });
});

// Submenu "Soluções" (abre ao tocar, no celular)
document.querySelectorAll('.submenu > button').forEach(function (botao) {
  botao.addEventListener('click', function () {
    var aberto = botao.parentElement.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });
});

// Carrossel de depoimentos (setas)
document.querySelectorAll('.carrossel').forEach(function (carrossel) {
  var trilho = carrossel.querySelector('.carrossel__trilho');
  var passo = function () { var item = trilho.querySelector('.carrossel__item'); return item ? item.offsetWidth + 18 : 600; };
  var anterior = carrossel.querySelector('.anterior');
  var proxima = carrossel.querySelector('.proxima');
  if (anterior) anterior.addEventListener('click', function () { trilho.scrollBy({ left: -passo(), behavior: 'smooth' }); });
  if (proxima) proxima.addEventListener('click', function () { trilho.scrollBy({ left: passo(), behavior: 'smooth' }); });
});

// Botão "Copiar código Pix": copia o código guardado no atributo data-pix
document.querySelectorAll('[data-copiar-pix]').forEach(function (botao) {
  botao.addEventListener('click', function () {
    var codigo = botao.getAttribute('data-pix') || '';
    var aviso = document.getElementById(botao.getAttribute('data-aviso'));
    if (!codigo) { if (aviso) aviso.textContent = 'Código Pix ainda não cadastrado.'; return; }
    var confirmar = function () { if (aviso) aviso.textContent = 'Código Pix copiado!'; };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(codigo).then(confirmar, function () { copiarAntigo(codigo); confirmar(); });
    } else { copiarAntigo(codigo); confirmar(); }
  });
});
function copiarAntigo(texto) {
  var campo = document.createElement('textarea');
  campo.value = texto; campo.setAttribute('readonly', ''); campo.style.position = 'absolute'; campo.style.left = '-9999px';
  document.body.appendChild(campo); campo.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(campo);
}

// "Ver por ano" / "Fechar" na seção de documentos (Transparência)
document.querySelectorAll('[data-alternar]').forEach(function (botao) {
  var alvo = document.getElementById(botao.getAttribute('data-alternar'));
  var textoAbrir = botao.getAttribute('data-texto-abrir');
  var textoFechar = botao.getAttribute('data-texto-fechar');
  botao.addEventListener('click', function () {
    var abrir = alvo.hidden;
    alvo.hidden = !abrir;
    botao.textContent = abrir ? textoFechar : textoAbrir;
    botao.setAttribute('aria-expanded', abrir ? 'true' : 'false');
  });
});
