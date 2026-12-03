tailwind.config = {
    safelist: ['bg-pixel-teal', 'bg-pixel-gold', 'bg-pixel-orange', 'bg-pixel-light'],
    theme: {
        extend: {
            colors: {
                brand: 'var(--color-brand)',
                'brand-dark': 'var(--color-brand-dark)',
                'accent-red': 'var(--color-accent-red)',
                cream: 'var(--color-cream)',
                ink: 'var(--color-ink)',
                'project-background': 'var(--color-project-background)',
                paper: 'var(--color-paper)',
                'off-white': 'var(--color-off-white)',
                'white-token': 'var(--color-white)',
                'black-token': 'var(--color-black)',
                'white-10': 'var(--color-white-10)',
                'white-25': 'var(--color-white-25)',
                'white-55': 'var(--color-white-55)',
                'white-60': 'var(--color-white-60)',
                'paper-overlay': 'var(--color-paper-overlay)',
                'capabilities-divider': 'var(--color-capabilities-divider)',
                'project-hover': 'var(--color-project-hover)',
                'sales-gradient-start': 'var(--color-sales-gradient-start)',
                'sales-gradient-end': 'var(--color-sales-gradient-end)',
                'customer-gradient-start': 'var(--color-customer-gradient-start)',
                'customer-gradient-end': 'var(--color-customer-gradient-end)',
                'dashboard-badge': 'var(--color-dashboard-badge)',
                'dashboard-arrow': 'var(--color-dashboard-arrow)',
                'dashboard-border': 'var(--color-dashboard-border)',
                'dashboard-paper': 'var(--color-dashboard-paper)',
                'dashboard-ink': 'var(--color-dashboard-ink)',
                'dashboard-brand': 'var(--color-dashboard-brand)',
                'dashboard-muted': 'var(--color-dashboard-muted)',
                'dashboard-divider': 'var(--color-dashboard-divider)',
                'dashboard-border-light': 'var(--color-dashboard-border-light)',
                'dashboard-grid': 'var(--color-dashboard-grid)',
                'sales-bar': 'var(--color-sales-bar)',
                'demo-stamp': 'var(--color-demo-stamp)',
                'demo-stamp-border': 'var(--color-demo-stamp-border)',
                'device-frame': 'var(--color-device-frame)',
                'device-ink': 'var(--color-device-ink)',
                'device-screen-start': 'var(--color-device-screen-start)',
                'device-screen-end': 'var(--color-device-screen-end)',
                'device-notch': 'var(--color-device-notch)',
                'customer-stat': 'var(--color-customer-stat)',
                'customer-bar': 'var(--color-customer-bar)',
                'customer-legend': 'var(--color-customer-legend)',
                'floating-stat-border': 'var(--color-floating-stat-border)',
                'floating-stat': 'var(--color-floating-stat)',
                'floating-stat-ink': 'var(--color-floating-stat-ink)',
                'floating-stat-bar': 'var(--color-floating-stat-bar)',
                'floating-stat-bar-alt': 'var(--color-floating-stat-bar-alt)',
                'pixel-teal': 'var(--color-pixel-teal)',
                'pixel-gold': 'var(--color-pixel-gold)',
                'pixel-orange': 'var(--color-pixel-orange)',
                'pixel-light': 'var(--color-pixel-light)'
            },
            fontFamily: {
                body: 'var(--font-body)',
                display: 'var(--font-display)',
                heading: 'var(--font-heading)',
                ui: 'var(--font-ui)',
                dashboard: 'var(--font-dashboard)',
                'quote-mark': 'var(--font-quote-mark)'
            },
            fontSize: {
                quote: 'var(--type-quote)',
                'capabilities-heading': 'var(--type-capabilities-heading)',
                'projects-heading': 'var(--type-projects-heading)',
                'capability-title': 'var(--type-capability-title)',
                'project-title': 'var(--type-project-title)',
                'body-copy': 'var(--type-body-copy)'
            },
            lineHeight: {
                copy: 'var(--line-height-copy)',
                description: 'var(--line-height-project-description)'
            },
            spacing: {
                'section-block': 'var(--space-section-block)',
                'capabilities-inline': 'var(--space-capabilities-inline)',
                'project-inline': 'var(--space-project-inline)',
                'testimonial-block': 'var(--space-testimonial-block)',
                'testimonial-inline': 'var(--space-testimonial-inline)',
                'capability-list-top': 'var(--space-capability-list-top)',
                'project-header-bottom': 'var(--space-project-header-bottom)',
                'project-grid-gap': 'var(--space-project-grid-gap)',
                'project-section-bottom': 'var(--space-project-section-bottom)',
                'project-grid-gap-mobile': 'var(--space-project-grid-gap-mobile)',
                'project-header-gap-mobile': 'var(--space-project-header-gap-mobile)',
                'project-card-gap-mobile': 'var(--space-project-card-gap-mobile)'
            },
            borderRadius: {
                'token-sm': 'var(--radius-sm)',
                'token-md': 'var(--radius-md)',
                'token-lg': 'var(--radius-lg)',
                'token-pill': 'var(--radius-pill)'
            },
            boxShadow: {
                menu: 'var(--shadow-menu)',
                dashboard: 'var(--shadow-project-dashboard)',
                'project-stamp': 'var(--shadow-project-stamp)',
                'floating-stat': 'var(--shadow-floating-stat)'
            },
            backgroundImage: {
                'sales-dashboard': 'linear-gradient(140deg, var(--color-sales-gradient-start), var(--color-sales-gradient-end))',
                'customer-dashboard': 'linear-gradient(140deg, var(--color-customer-gradient-start), var(--color-customer-gradient-end))',
                'phone-screen': 'linear-gradient(160deg, var(--color-device-screen-start), var(--color-device-screen-end))',
                'chart-grid': 'repeating-linear-gradient(to bottom, transparent 0, transparent 24%, var(--color-dashboard-grid) 25%)'
            },
            screens: {
                'max-760': { raw: '(max-width: 760px)' },
                'max-420': { raw: '(max-width: 420px)' },
                'max-360': { raw: '(max-width: 360px)' },
                short: { raw: '(max-height: 700px)' },
                'very-short': { raw: '(max-height: 500px)' }
            }
        }
    }
};
