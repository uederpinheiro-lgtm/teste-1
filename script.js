// Aguarda o documento carregar completamente
document.addEventListener("DOMContentLoaded", () => {
    
    // Seleciona o botão através do ID dele
    const botaoConhecer = document.getElementById("btn-conhecer");

    // Adiciona um evento de clique ao botão
    botaoConhecer.addEventListener("click", () => {
        
        // Faz a página rolar suavemente até a seção 'pilares'
        document.getElementById("pilares").scrollIntoView({ 
            behavior: "smooth" 
        });

        // Exibe uma mensagem rápida no console do navegador (F12) para testes
        console.log("O usuário quer saber mais sobre sustentabilidade!");
    });
});