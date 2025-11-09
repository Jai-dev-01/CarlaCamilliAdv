// Espera todo o conteúdo da página carregar antes de rodar o script
document.addEventListener('DOMContentLoaded', () => {

    /*
    |--------------------------------------------------------------------------
    | LÓGICA DO WHATSAPP
    |--------------------------------------------------------------------------
    | Define a mensagem e o número em um só lugar.
    | O script vai procurar todos os links com a classe 'whatsapp-link'
    | e adicionar o link correto automaticamente.
    */
    
    // --- Configuração do WhatsApp ---
    const seuNumeroWhatsapp = "5575991686176"; // Coloque seu número com o código do país
    const mensagemPadrao = "Olá Dra. Carla Camili Magalhães! Vi seu site e gostaria de agendar uma consulta.";
    const mensagemPlanejamento = "Olá, gostaria de solicitar meu planejamento previdenciário.";
    // ---------------------------------

    // Codifica a mensagem para um formato de URL
    const linkWhatsappPadrao = `https://wa.me/${seuNumeroWhatsapp}?text=${encodeURIComponent(mensagemPadrao)}`;
    const linkWhatsappPlanejamento = `https://wa.me/${seuNumeroWhatsapp}?text=${encodeURIComponent(mensagemPlanejamento)}`;

    // Encontra todos os links que devem ter a mensagem padrão
    const linksPadrao = document.querySelectorAll('.whatsapp-link');
    linksPadrao.forEach(link => {
        link.href = linkWhatsappPadrao;
    });

    // Encontra o link específico do planejamento
    const linkPlanejamento = document.querySelector('.whatsapp-link-planejamento');
    if (linkPlanejamento) {
        linkPlanejamento.href = linkWhatsappPlanejamento;
    }


    /*
    |--------------------------------------------------------------------------
    | LÓGICA DO FORMULÁRIO DE E-MAIL
    |--------------------------------------------------------------------------
    | Envia o formulário em segundo plano (AJAX/Fetch) sem recarregar a página.
    | Mostra mensagens de sucesso ou erro.
    */

    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const formButton = form.querySelector('button[type="submit"]');

    if (form) {
        form.addEventListener('submit', (e) => {
            // Previne o envio padrão (recarregar a página)
            e.preventDefault(); 
            
            const formData = new FormData(form);
            const action = form.getAttribute('action');
            
            // Mostra que está enviando
            formStatus.textContent = "Enviando, por favor aguarde...";
            formStatus.className = 'status-loading';
            formButton.disabled = true;

            // Usa a API Fetch para enviar os dados
            fetch(action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json' // Pede ao Formsubmit para responder com JSON
                }
            })
            .then(response => {
                if (response.ok) {
                    // Sucesso
                    formStatus.textContent = "Mensagem enviada com sucesso! Em breve retornarei.";
                    formStatus.className = 'status-success';
                    form.reset(); // Limpa o formulário
                } else {
                    // Erro no servidor ou no Formsubmit
                    throw new Error('Ocorreu um problema no envio. Tente novamente.');
                }
            })
            .catch(error => {
                // Erro de rede ou o erro que jogamos acima
                formStatus.textContent = "Ocorreu um erro. Por favor, tente novamente ou me chame no WhatsApp.";
                formStatus.className = 'status-error';
            })
            .finally(() => {
                // Re-abilita o botão
                formButton.disabled = false;
            });
        });
    }
});