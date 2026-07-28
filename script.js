document.addEventListener('DOMContentLoaded', () => {
   const form = document.getElementById('form-contato');


   form.addEventListener('submit', (e) => {
       // Impede a página de recarregar
       e.preventDefault();


       // Pega os valores digitados
       const nome = document.getElementById('nome').value;
       const email = document.getElementById('email').value;


       // Exibe uma mensagem de sucesso elegante
       alert(`Obrigado pelo contato, ${nome}! Sua mensagem sobre agricultura sustentável foi enviada com sucesso. Responderemos em breve no e-mail: ${email}.`);


       // Limpa o formulário
       form.reset();
   });
});