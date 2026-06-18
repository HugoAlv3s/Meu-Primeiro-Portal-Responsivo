/* =====================================================================
   SINAPSE.IA — script.js
   Cobre os tópicos de JS do roteiro:
   - Variáveis e funções
   - Manipulação do DOM (alterar textos via script)
   - Eventos / callbacks (clique de botão)
   - Validação de formulário + try/catch
   ===================================================================== */

// Espera o HTML inteiro carregar antes de procurar os elementos
document.addEventListener("DOMContentLoaded", function () {

  /* ---------------------------------------------------------------
     1) MENU MOBILE (hambúrguer)
     Demonstra: evento de clique + manipulação do DOM (classList)
  --------------------------------------------------------------- */
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");

  navToggle.addEventListener("click", function () {
    var aberto = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", aberto ? "true" : "false");
  });

  // Fecha o menu automaticamente ao clicar em um link (no celular)
  var linksMenu = navMenu.querySelectorAll("a");
  linksMenu.forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------------------------------------------------------------
     2) BOTÃO "MOSTRAR CONTATOS" (requisito de interatividade)
     Demonstra: evento de clique alterando um elemento da página
  --------------------------------------------------------------- */
  var btnContato = document.getElementById("btn-contato");
  var painelContato = document.getElementById("painel-contato");

  btnContato.addEventListener("click", function () {
    var estaEscondido = painelContato.hasAttribute("hidden");

    if (estaEscondido) {
      painelContato.removeAttribute("hidden");
      btnContato.textContent = "Ocultar contatos";
      btnContato.setAttribute("aria-expanded", "true");
    } else {
      painelContato.setAttribute("hidden", "");
      btnContato.textContent = "Mostrar contatos";
      btnContato.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------------------------------------------------------------
     3) ANO DINÂMICO NO RODAPÉ
     Demonstra: alterar um texto da página via script
  --------------------------------------------------------------- */
  var spanAno = document.getElementById("ano");
  spanAno.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------
     4) VALIDAÇÃO DO FORMULÁRIO DE CADASTRO
     Demonstra: variáveis, funções, manipulação do DOM e try/catch
  --------------------------------------------------------------- */
  var form = document.getElementById("form-cadastro");
  var campoNome = document.getElementById("nome");
  var campoEmail = document.getElementById("email");
  var erroNome = document.getElementById("erro-nome");
  var erroEmail = document.getElementById("erro-email");
  var mensagemSucesso = document.getElementById("sucesso-cadastro");

  // Expressão regular simples para validar formato de e-mail
  var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validarNome(valor) {
    return valor.trim().length > 0;
  }

  function validarEmail(valor) {
    return regexEmail.test(valor.trim());
  }

  // Marca/desmarca um campo como inválido e mostra a mensagem de erro
  function definirErro(campo, elementoErro, mensagem) {
    if (mensagem) {
      campo.classList.add("invalido");
      elementoErro.textContent = mensagem;
    } else {
      campo.classList.remove("invalido");
      elementoErro.textContent = "";
    }
  }

  form.addEventListener("submit", function (evento) {
    evento.preventDefault(); // impede o envio padrão do formulário

    try {
      var nomeValido = validarNome(campoNome.value);
      var emailValido = validarEmail(campoEmail.value);

      definirErro(campoNome, erroNome, nomeValido ? "" : "Por favor, informe seu nome.");
      definirErro(campoEmail, erroEmail, emailValido ? "" : "Informe um e-mail válido (ex: nome@exemplo.com).");

      if (!nomeValido || !emailValido) {
        // Leva o foco para o primeiro campo com problema
        (nomeValido ? campoEmail : campoNome).focus();
        mensagemSucesso.setAttribute("hidden", "");
        return;
      }

      // Cadastro "válido": aqui poderia entrar uma chamada fetch() para uma API real
      var nomeDigitado = campoNome.value.trim();
      mensagemSucesso.textContent = "Cadastro realizado! Bem-vindo(a), " + nomeDigitado + ".";
      mensagemSucesso.removeAttribute("hidden");

      form.reset();
      definirErro(campoNome, erroNome, "");
      definirErro(campoEmail, erroEmail, "");

    } catch (erro) {
      // Em caso de qualquer falha inesperada no script, avisa o usuário
      console.error("Erro ao validar o formulário:", erro);
      mensagemSucesso.textContent = "Ocorreu um erro inesperado. Tente novamente.";
      mensagemSucesso.removeAttribute("hidden");
    }
  });

});
