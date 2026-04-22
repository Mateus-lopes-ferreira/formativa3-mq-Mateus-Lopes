// Arquivo de script para a GalaxyTours
// Objetivo: Validar o carregamento do sistema e arquitetura do projeto

document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 GalaxyTours: Sistemas de navegação carregados com sucesso!");
    console.log("📱 Monitorando pontos de quebra: 768px (Tablet) e 480px (Mobile).");
    

    const planetas = document.querySelectorAll('.card-pacote');
    if (planetas.length > 0) {
        console.log(`✅ ${planetas.length} destinos espaciais prontos para reserva.`);
    }
});