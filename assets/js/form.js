// Validação e envio do formulário para WhatsApp
document.getElementById("formContato").addEventListener("submit", function (e) {
  e.preventDefault();

  // Captura dos valores dos campos
  const nome = document.getElementById("nome").value.trim();
  const empresa = document.getElementById("empresa").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const servico = document.getElementById("servico");
  const servicoTexto = servico.options[servico.selectedIndex].text;
  const mensagem = document.getElementById("mensagem").value.trim();

  // Validação básica
  if (!nome || !email || !mensagem) {
    alert("Por favor, preencha todos os campos obrigatórios (*).");
    return;
  }

  // Montagem da mensagem formatada para WhatsApp
  let mensagemWhatsApp = `*NOVO CONTATO - DIGITALIZA AÍ*%0A%0A`;
  mensagemWhatsApp += `👤 *Nome:* ${encodeURIComponent(nome)}%0A`;
  
  if (empresa) {
    mensagemWhatsApp += `🏢 *Empresa:* ${encodeURIComponent(empresa)}%0A`;
  }
  
  mensagemWhatsApp += `📧 *E-mail:* ${encodeURIComponent(email)}%0A`;
  
  if (telefone) {
    mensagemWhatsApp += `📱 *Telefone:* ${encodeURIComponent(telefone)}%0A`;
  }
  
  mensagemWhatsApp += `🎯 *Serviço de Interesse:* ${encodeURIComponent(servicoTexto)}%0A%0A`;
  mensagemWhatsApp += `💬 *Mensagem:*%0A${encodeURIComponent(mensagem)}`;

  // Número do WhatsApp (44) 3421-5400
  const numeroWhatsApp = "554434215400";
  
  // URL completa do WhatsApp
  const urlWhatsApp = `https://api.whatsapp.com/send/?phone=${numeroWhatsApp}&text=${mensagemWhatsApp}&type=phone_number&app_absent=0`;
  
  // Abre o WhatsApp em nova aba
  window.open(urlWhatsApp, "_blank");
  
  // Limpa o formulário após 1 segundo
  setTimeout(() => {
    document.getElementById("formContato").reset();
    alert("Você será redirecionado para o WhatsApp. Caso não abra automaticamente, clique no link que apareceu em uma nova aba.");
  }, 1000);
});

// Máscara para telefone
document.getElementById("telefone").addEventListener("input", function (e) {
  let value = e.target.value.replace(/\D/g, "");
  if (value.length > 11) value = value.substring(0, 11);

  if (value.length > 10) {
    value = value.replace(/^(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  } else if (value.length > 6) {
    value = value.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  } else if (value.length > 2) {
    value = value.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
  } else if (value.length > 0) {
    value = value.replace(/^(\d*)/, "($1");
  }

  e.target.value = value;
});