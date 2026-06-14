/**
 * ============================================================
 * SOCIAL LINKS PROFILE — index.js
 * Interatividade leve: clique nos links sociais
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    const socialLinks = document.querySelectorAll('.profile-card__link');

    /**
     * Adiciona um handler de clique em cada link social.
     * Registra no console qual plataforma foi acessada.
     * Útil para analytics ou debug.
     */
    socialLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const platform = link.getAttribute('data-platform') || link.textContent.trim();

            // Log para console (substitua por chamada de analytics se necessário)
            console.log(`🔗 Social link clicked: ${platform}`);

            // Opcional: se quiser rastrear com Google Analytics ou similar
            // gtag('event', 'social_click', { platform });

            // O link segue normalmente (comportamento padrão)
            // event.preventDefault() só se quiser controlar manualmente
        });
    });

});