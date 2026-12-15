(() => {
    'use strict';

    // =========================================================================
    // 1. INTERNACIONALIZACIÓN (ES / EN / PT-BR)
    // =========================================================================
    const I18N = {
        es: {
            nav_preview: 'Software',
            nav_features: 'Características',
            nav_viewer: 'Visor .JAAM',
            nav_specs: 'Especificaciones',
            nav_contact: 'Contacto',
            nav_open_viewer: 'Abrir .JAAM',
            hero_badge: 'JAAM Electrónica · Ingeniería hecha en Venezuela',
            hero_title: 'Analizador de <span class="text-v">Voltaje</span>, <span class="text-a">Corriente</span> y <span class="text-w">Potencia</span> en Tiempo Real',
            hero_lead: 'POWER JAAM combina medición continua de largo plazo con un <strong>Modo Osciloscopio (OSC)</strong> de hasta <strong>2000 SPS</strong>, Trigger inteligente, cursores de precisión, calibración por canal y sesiones portables <strong>.JAAM</strong>.',
            hero_cta_viewer: 'Abrir Visor de Archivos .JAAM',
            hero_cta_features: 'Ver Características',
            preview_scene_cont: 'Modo Continuo',
            preview_scene_osc: 'Modo OSC + Trigger',
            preview_scene_cursors: 'Cursores V/H',
            mock_stop: 'Detener',
            mock_session_time: 'TIEMPO DE SESIÓN',
            mock_view_control: 'CONTROL DE VISTA',
            mock_usb_connected: 'USB Conectado',
            mock_export: 'EXPORTAR',
            metric_sps: 'Velocidad de muestreo USB',
            metric_range: 'Rango de medición escalable',
            metric_osc: 'Barrido rápido y sincronizado',
            metric_export: 'Exportación y sesiones portables',
            features_eyebrow: 'FUNCIONALIDADES',
            features_title: 'Todo lo que necesitas en tu banco de pruebas',
            features_subtitle: 'Diseñado para técnicos electrónicos, reparación de placas, desarrollo con microcontroladores y análisis de consumo real.',
            feat_1_title: 'Monitoreo V, A y W en Tiempo Real',
            feat_1_desc: 'Visualiza voltaje, corriente y potencia con 4 decimales estables, estadísticas en vivo (Máx, Mín, mAh y mWh) y reconexión USB automática e inteligente.',
            feat_2_title: 'Modo Osciloscopio (OSC) y Trigger',
            feat_2_desc: 'Barrido horizontal de alta velocidad con Trigger en modos AUTO, NORMAL y SINGLE, fuente V, A o dual V/A, flanco de subida/bajada, cálculo de frecuencia/periodo y botón AJUSTAR.',
            feat_3_title: 'Cursores de Medición V CUR y H CUR',
            feat_3_desc: 'Mide intervalos de tiempo exactos (T1, T2, ΔT y 1/ΔT) y diferencias de amplitud (Y1, Y2, ΔV o ΔA) arrastrando cursores directamente sobre la gráfica.',
            feat_4_title: 'Escala Automática y Manual tipo Vernier',
            feat_4_desc: 'Alterna entre autoajuste inteligente o control manual Por División (t/div, V/div, A/div) y Por Rango (hasta 40 V y 6 A) con deslizadores de ajuste fino.',
            feat_5_title: 'Dibujo, Texto e Imágenes en la Gráfica',
            feat_5_desc: 'Documenta fallas directamente sobre la captura con lápiz, flechas, texto a color, rectángulos, elipses e importación de fotos con rotación y recorte integrados.',
            feat_6_title: 'Calibración Independiente por Canal',
            feat_6_desc: 'Ajusta factor de escala, offset, calibración por valor de referencia de un multímetro patrón y ajuste de cero para Voltaje, Corriente y Potencia.',
            feat_7_title: 'Sesiones .JAAM y Exportación HD / 4K',
            feat_7_desc: 'Exporta gráficas en PNG (hasta 2160p), PDF vectorial, datos CSV para Excel y archivos portables .JAAM que conservan muestras, modo OSC y anotaciones.',
            feat_8_title: 'Multipestaña, Atajos y 3 Idiomas',
            feat_8_desc: 'Compara múltiples capturas en pestañas simultáneas, personaliza tus atajos de teclado y cambia al instante entre Español, English y Português (Brasil).',
            viewer_eyebrow: 'VISOR WEB INTERACTIVO',
            viewer_title: 'Visualizador de Archivos .JAAM Online',
            viewer_subtitle: 'Abre cualquier sesión <strong>.jaam</strong> directamente en tu navegador o teléfono sin instalar nada. Todo se procesa localmente en tu dispositivo con privacidad total.',
            drop_title: 'Arrastra tus archivos .JAAM aquí o tócalo para abrir',
            drop_hint: 'Soporta Modo Continuo, Modo Osciloscopio (OSC), cursores y anotaciones. Puedes abrir varios archivos en pestañas.',
            drop_btn_open: 'Abrir .JAAM',
            drop_btn_demo_cont: 'Demo Continuo',
            drop_btn_demo_osc: 'Demo OSC',
            viewer_btn_notes: 'Notas',
            viewer_btn_reset: 'Restablecer',
            hud_freq: 'Frecuencia',
            hud_period: 'Periodo',
            viewer_help: 'PC: Rueda = Zoom · Arrastrar = Mover · Clic derecho = Zoom área · Teléfono: 1 dedo = Mover / medir · 2 dedos = Zoom · Doble toque = Restablecer.',
            stat_vmax: 'V Máx / Mín',
            stat_amax: 'A Máx / Mín',
            stat_wmax: 'Potencia Máx',
            stat_energy: 'Consumo (mAh / mWh)',
            stat_duration: 'Duración',
            stat_samples: 'Muestras',
            specs_eyebrow: 'FICHA TÉCNICA',
            specs_title: 'Especificaciones y Atajos de Productividad',
            specs_tech_title: 'Especificaciones del Sistema',
            spec_k1: 'Velocidad de muestreo',
            spec_k2: 'Canales simultáneos',
            spec_v2: 'Voltaje (V), Corriente (A) y Potencia (W)',
            spec_k3: 'Rango de escala manual',
            spec_v3: '0 – 40 V · hasta 6 A (Por división o Por rango)',
            spec_k4: 'Comunicación USB',
            spec_v4: '2,000,000 baudios · Detección inteligente y reconexión automática',
            spec_k5: 'Modos de gráfica',
            spec_v5: 'Modo Continuo (hasta 360,000 muestras) y Modo Osciloscopio (OSC)',
            spec_k6: 'Formatos soportados',
            spec_k7: 'Idiomas integrados',
            specs_keys_title: 'Atajos de Teclado Integrados',
            sc_record: 'Grabar / Detener',
            sc_osc: 'Activar / desactivar Modo Osciloscopio',
            sc_autoset: 'Ajustar señal (Modo Osciloscopio)',
            sc_h: 'Ajuste automático horizontal',
            sc_v: 'Ajuste automático vertical',
            sc_r: 'Restablecer vista',
            sc_draw: 'Herramientas de dibujo y texto',
            sc_imp: 'Importar sesión .JAAM',
            sc_exp: 'Exportar sesión .JAAM',
            sc_cfg: 'Ajustes / Calibración',
            footer_desc: 'Monitor y analizador gráfico dinámico de voltaje, corriente y potencia en tiempo real.',
            footer_contact_label: 'Contacto y soporte',
            footer_copy: 'Copiar',
            footer_copied: '¡Copiado!',
            footer_origin: 'Hecho en Venezuela 🇻🇪',
            msg_loaded: 'Sesión cargada correctamente:',
            msg_invalid: 'El archivo no es una sesión .JAAM válida:',
            samples_word: 'muestras',
            tab_add_btn: '+ Abrir .JAAM',
            axis_prefix: 'Eje:',
            theme_to_dark: 'Cambiar a modo oscuro',
            theme_to_light: 'Cambiar a modo claro'
        },
        en: {
            nav_preview: 'Software',
            nav_features: 'Features',
            nav_viewer: '.JAAM Viewer',
            nav_specs: 'Specs',
            nav_contact: 'Contact',
            nav_open_viewer: 'Open .JAAM',
            hero_badge: 'JAAM Electrónica · Engineered in Venezuela',
            hero_title: 'Real-Time <span class="text-v">Voltage</span>, <span class="text-a">Current</span> & <span class="text-w">Power</span> Analyzer',
            hero_lead: 'POWER JAAM combines long-term continuous logging with a high-speed <strong>Oscilloscope (OSC) Mode</strong> up to <strong>2000 SPS</strong>, smart Trigger, measurement cursors, per-channel calibration, and portable <strong>.JAAM</strong> sessions.',
            hero_cta_viewer: 'Open Online .JAAM Viewer',
            hero_cta_features: 'Explore Features',
            preview_scene_cont: 'Continuous Mode',
            preview_scene_osc: 'OSC + Trigger',
            preview_scene_cursors: 'V/H Cursors',
            mock_stop: 'Stop',
            mock_session_time: 'SESSION TIME',
            mock_view_control: 'VIEW CONTROL',
            mock_usb_connected: 'USB Connected',
            mock_export: 'EXPORT',
            metric_sps: 'USB sampling rate',
            metric_range: 'Scalable measurement range',
            metric_osc: 'Fast synchronized sweep',
            metric_export: '4K export & portable sessions',
            features_eyebrow: 'CAPABILITIES',
            features_title: 'Everything you need on your electronics workbench',
            features_subtitle: 'Built for electronics repair, board diagnostics, microcontroller development, and accurate power profiling.',
            feat_1_title: 'Real-Time V, A & W Monitoring',
            feat_1_desc: 'Track voltage, current, and power with 4 stable decimals, live statistics (Max, Min, mAh, mWh), and smart automatic USB reconnection.',
            feat_2_title: 'Oscilloscope (OSC) Mode & Trigger',
            feat_2_desc: 'High-speed horizontal sweep with AUTO, NORMAL, and SINGLE Trigger modes, V/A/dual source, rising/falling edges, frequency/period readout, and Autoset.',
            feat_3_title: 'V CUR & H CUR Measurement Cursors',
            feat_3_desc: 'Measure exact time intervals (T1, T2, ΔT, 1/ΔT) and amplitude deltas (Y1, Y2, ΔV or ΔA) by dragging cursors directly across the waveform.',
            feat_4_title: 'Auto & Precision Vernier Manual Scale',
            feat_4_desc: 'Switch between smart auto-scaling and manual Per-Division (t/div, V/div, A/div) or Range mode (up to 40 V and 6 A) with fine vernier sliders.',
            feat_5_title: 'Annotations, Text & Image Import',
            feat_5_desc: 'Document findings directly on captures with freehand pencil, arrows, colored text, shapes, eraser, and image import with rotation and cropping.',
            feat_6_title: 'Independent Per-Channel Calibration',
            feat_6_desc: 'Fine-tune gain factor, offset, reference meter calibration, and zeroing independently for Voltage, Current, and Power.',
            feat_7_title: '.JAAM Sessions & HD / 4K Export',
            feat_7_desc: 'Export charts as PNG (up to 2160p), vector PDF, CSV spreadsheets, and portable .JAAM sessions preserving waveforms, OSC state, and drawings.',
            feat_8_title: 'Multi-Tab, Shortcuts & 3 Languages',
            feat_8_desc: 'Compare multiple sessions in tabs, customize keyboard shortcuts, and switch instantly between Spanish, English, and Brazilian Portuguese.',
            viewer_eyebrow: 'INTERACTIVE WEB VIEWER',
            viewer_title: 'Online .JAAM File Viewer',
            viewer_subtitle: 'Open any <strong>.jaam</strong> session directly on desktop or mobile with zero installation. Everything is processed locally on your device for full privacy.',
            drop_title: 'Drop your .JAAM files here or tap to browse',
            drop_hint: 'Supports Continuous Mode, Oscilloscope (OSC) Mode, cursors, and annotations. Open multiple files in tabs.',
            drop_btn_open: 'Open .JAAM',
            drop_btn_demo_cont: 'Continuous Demo',
            drop_btn_demo_osc: 'OSC Demo',
            viewer_btn_notes: 'Notes',
            viewer_btn_reset: 'Reset',
            hud_freq: 'Frequency',
            hud_period: 'Period',
            viewer_help: 'Desktop: Wheel = Zoom · Drag = Pan · Right-drag = Box zoom · Mobile: 1 finger = Pan / inspect · 2 fingers = Pinch zoom · Double tap = Reset.',
            stat_vmax: 'V Max / Min',
            stat_amax: 'A Max / Min',
            stat_wmax: 'Peak Power',
            stat_energy: 'Energy (mAh / mWh)',
            stat_duration: 'Duration',
            stat_samples: 'Samples',
            specs_eyebrow: 'TECHNICAL SPECS',
            specs_title: 'System Specifications & Shortcuts',
            specs_tech_title: 'System Specifications',
            spec_k1: 'Sampling rates',
            spec_k2: 'Simultaneous channels',
            spec_v2: 'Voltage (V), Current (A) and Power (W)',
            spec_k3: 'Manual scale range',
            spec_v3: '0 – 40 V · up to 6 A (Per division or Range)',
            spec_k4: 'USB communication',
            spec_v4: '2,000,000 baud · Smart detection & auto-reconnect',
            spec_k5: 'Graph modes',
            spec_v5: 'Continuous Mode (up to 360,000 samples) & Oscilloscope (OSC)',
            spec_k6: 'Supported formats',
            spec_k7: 'Built-in languages',
            specs_keys_title: 'Built-in Keyboard Shortcuts',
            sc_record: 'Record / Stop',
            sc_osc: 'Toggle Oscilloscope Mode',
            sc_autoset: 'Fit wave / Autoset (Oscilloscope Mode)',
            sc_h: 'Auto-fit horizontal',
            sc_v: 'Auto-fit vertical',
            sc_r: 'Reset view',
            sc_draw: 'Drawing & text tools',
            sc_imp: 'Import .JAAM session',
            sc_exp: 'Export .JAAM session',
            sc_cfg: 'Settings / Calibration',
            footer_desc: 'Real-time dynamic graphic analyzer and monitor for voltage, current, and power.',
            footer_contact_label: 'Contact & support',
            footer_copy: 'Copy',
            footer_copied: 'Copied!',
            footer_origin: 'Made in Venezuela 🇻🇪',
            msg_loaded: 'Session loaded successfully:',
            msg_invalid: 'Invalid .JAAM session file:',
            samples_word: 'samples',
            tab_add_btn: '+ Open .JAAM',
            axis_prefix: 'Axis:',
            theme_to_dark: 'Switch to dark mode',
            theme_to_light: 'Switch to light mode'
        },
        pt: {
            nav_preview: 'Software',
            nav_features: 'Recursos',
            nav_viewer: 'Visor .JAAM',
            nav_specs: 'Especificações',
            nav_contact: 'Contato',
            nav_open_viewer: 'Abrir .JAAM',
            hero_badge: 'JAAM Electrónica · Engenharia feita na Venezuela',
            hero_title: 'Analisador de <span class="text-v">Tensão</span>, <span class="text-a">Corrente</span> e <span class="text-w">Potência</span> em Tempo Real',
            hero_lead: 'O POWER JAAM une medição contínua de longa duração com um <strong>Modo Osciloscópio (OSC)</strong> de até <strong>2000 SPS</strong>, Trigger inteligente, cursores de precisão, calibração por canal e sessões portáteis <strong>.JAAM</strong>.',
            hero_cta_viewer: 'Abrir Visor de Arquivos .JAAM',
            hero_cta_features: 'Ver Recursos',
            preview_scene_cont: 'Modo Contínuo',
            preview_scene_osc: 'Modo OSC + Trigger',
            preview_scene_cursors: 'Cursores V/H',
            mock_stop: 'Parar',
            mock_session_time: 'TEMPO DE SESSÃO',
            mock_view_control: 'CONTROLE DE VISÃO',
            mock_usb_connected: 'USB Conectado',
            mock_export: 'EXPORTAR',
            metric_sps: 'Taxa de amostragem USB',
            metric_range: 'Faixa de medição escalável',
            metric_osc: 'Varredura rápida sincronizada',
            metric_export: 'Exportação 4K e sessões portáteis',
            features_eyebrow: 'FUNCIONALIDADES',
            features_title: 'Tudo o que você precisa na sua bancada eletrônica',
            features_subtitle: 'Projetado para técnicos em eletrônica, reparo de placas, desenvolvimento com microcontroladores e análise de consumo real.',
            feat_1_title: 'Monitoramento V, A e W em Tempo Real',
            feat_1_desc: 'Visualize tensão, corrente e potência com 4 casas decimais estáveis, estatísticas ao vivo (Máx, Mín, mAh e mWh) e reconexão USB automática inteligente.',
            feat_2_title: 'Modo Osciloscópio (OSC) e Trigger',
            feat_2_desc: 'Varredura horizontal de alta velocidade com Trigger AUTO, NORMAL e SINGLE, fonte V, A ou dual V/A, borda de subida/descida, frequência/período e botão AJUSTAR.',
            feat_3_title: 'Cursores de Medição V CUR e H CUR',
            feat_3_desc: 'Meça intervalos de tempo exatos (T1, T2, ΔT e 1/ΔT) e diferenças de amplitude (Y1, Y2, ΔV ou ΔA) arrastando cursores diretamente sobre o gráfico.',
            feat_4_title: 'Escala Automática e Manual tipo Vernier',
            feat_4_desc: 'Alterne entre ajuste automático inteligente ou controle manual Por Divisão (t/div, V/div, A/div) e Por Faixa (até 40 V e 6 A) com ajuste fino.',
            feat_5_title: 'Desenho, Texto e Imagens no Gráfico',
            feat_5_desc: 'Documente falhas diretamente na captura com lápis, setas, texto colorido, formas geométricas, borracha e importação de fotos com rotação e recorte.',
            feat_6_title: 'Calibração Independente por Canal',
            feat_6_desc: 'Ajuste fator de escala, offset, calibração por referência de multímetro padrão e zeragem independente para Tensão, Corrente e Potência.',
            feat_7_title: 'Sessões .JAAM e Exportação HD / 4K',
            feat_7_desc: 'Exporte gráficos em PNG (até 2160p), PDF vetorial, dados CSV para planilhas e sessões portáteis .JAAM preservando ondas, modo OSC e anotações.',
            feat_8_title: 'Múltiplas Abas, Atalhos e 3 Idiomas',
            feat_8_desc: 'Compare várias capturas em abas simultâneas, personalize atalhos de teclado e alterne na hora entre Español, English e Português (Brasil).',
            viewer_eyebrow: 'VISOR WEB INTERATIVO',
            viewer_title: 'Visualizador de Arquivos .JAAM Online',
            viewer_subtitle: 'Abra qualquer sessão <strong>.jaam</strong> direto no computador ou celular sem instalar nada. Tudo é processado localmente no seu dispositivo com privacidade total.',
            drop_title: 'Arraste seus arquivos .JAAM aqui ou toque para abrir',
            drop_hint: 'Compatível com Modo Contínuo, Modo Osciloscópio (OSC), cursores e anotações. Abra vários arquivos em abas.',
            drop_btn_open: 'Abrir .JAAM',
            drop_btn_demo_cont: 'Demo Contínuo',
            drop_btn_demo_osc: 'Demo OSC',
            viewer_btn_notes: 'Notas',
            viewer_btn_reset: 'Redefinir',
            hud_freq: 'Frequência',
            hud_period: 'Período',
            viewer_help: 'PC: Roda = Zoom · Arrastar = Mover · Botão direito = Zoom área · Celular: 1 dedo = Mover / medir · 2 dedos = Zoom · Toque duplo = Redefinir.',
            stat_vmax: 'V Máx / Mín',
            stat_amax: 'A Máx / Mín',
            stat_wmax: 'Potência Máx',
            stat_energy: 'Consumo (mAh / mWh)',
            stat_duration: 'Duração',
            stat_samples: 'Amostras',
            specs_eyebrow: 'FICHA TÉCNICA',
            specs_title: 'Especificações e Atalhos de Produtividade',
            specs_tech_title: 'Especificações do Sistema',
            spec_k1: 'Taxa de amostragem',
            spec_k2: 'Canais simultâneos',
            spec_v2: 'Tensão (V), Corrente (A) e Potência (W)',
            spec_k3: 'Faixa de escala manual',
            spec_v3: '0 – 40 V · até 6 A (Por divisão ou Por faixa)',
            spec_k4: 'Comunicação USB',
            spec_v4: '2.000.000 bauds · Detecção inteligente e reconexão automática',
            spec_k5: 'Modos de gráfico',
            spec_v5: 'Modo Contínuo (até 360.000 amostras) e Modo Osciloscópio (OSC)',
            spec_k6: 'Formatos suportados',
            spec_k7: 'Idiomas integrados',
            specs_keys_title: 'Atalhos de Teclado Integrados',
            sc_record: 'Gravar / Parar',
            sc_osc: 'Ativar / desativar Modo Osciloscópio',
            sc_autoset: 'Ajustar sinal (Modo Osciloscópio)',
            sc_h: 'Ajuste automático horizontal',
            sc_v: 'Ajuste automático vertical',
            sc_r: 'Redefinir visualização',
            sc_draw: 'Ferramentas de desenho e texto',
            sc_imp: 'Importar sessão .JAAM',
            sc_exp: 'Exportar sessão .JAAM',
            sc_cfg: 'Configurações / Calibração',
            footer_desc: 'Analisador e monitor gráfico dinâmico de tensão, corrente e potência em tempo real.',
            footer_contact_label: 'Contato e suporte',
            footer_copy: 'Copiar',
            footer_copied: 'Copiado!',
            footer_origin: 'Feito na Venezuela 🇻🇪',
            msg_loaded: 'Sessão carregada com sucesso:',
            msg_invalid: 'Arquivo .JAAM inválido:',
            samples_word: 'amostras',
            tab_add_btn: '+ Abrir .JAAM',
            axis_prefix: 'Eixo:',
            theme_to_dark: 'Mudar para modo escuro',
            theme_to_light: 'Mudar para modo claro'
        }
    };

    let currentLang = 'es';
    function tr(key) {
        return (I18N[currentLang] && I18N[currentLang][key]) || I18N.es[key] || key;
    }

    function applyLanguage(lang) {
        currentLang = I18N[lang] ? lang : 'es';
        document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : currentLang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const val = tr(key);
            if (val.includes('<')) el.innerHTML = val;
            else el.textContent = val;
        });
        const sel = document.getElementById('site-lang-select');
        if (sel && sel.value !== currentLang) sel.value = currentLang;
        const axisBtn = document.getElementById('v-hcur-axis');
        const active = getActiveSession();
        if (axisBtn && active) axisBtn.textContent = `${tr('axis_prefix')} ${active.hcurAxis}`;
        updateThemeButtonLabel();
        renderViewerTabs();
    }

    // =========================================================================
    // 1.5 TEMA CLARO / OSCURO CON PERSISTENCIA
    // =========================================================================
    let currentTheme = 'light';
    const themeToggleBtn = document.getElementById('btn-theme-toggle');

    function updateThemeButtonLabel() {
        if (!themeToggleBtn) return;
        const label = currentTheme === 'dark' ? tr('theme_to_light') : tr('theme_to_dark');
        themeToggleBtn.title = label;
        themeToggleBtn.setAttribute('aria-label', label);
    }

    function applyTheme(theme, persist = true) {
        currentTheme = theme === 'dark' ? 'dark' : 'light';
        document.documentElement.dataset.theme = currentTheme;
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', currentTheme === 'dark' ? '#0d121c' : '#f4f6fa');
        if (persist) {
            try { localStorage.setItem('powerjaam_web_theme', currentTheme); } catch {}
        }
        updateThemeButtonLabel();
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
        });
    }

    try {
        const savedTheme = localStorage.getItem('powerjaam_web_theme');
        if (savedTheme === 'dark' || savedTheme === 'light') {
            applyTheme(savedTheme, false);
        } else {
            applyTheme('light', false);
        }
    } catch {
        applyTheme('light', false);
    }

    // =========================================================================
    // 2. MENÚ MÓVIL
    // =========================================================================
    const mobileMenuBtn = document.getElementById('btn-mobile-menu');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    if (mobileMenuBtn && mobileDrawer) {
        const setMenuOpen = open => {
            mobileMenuBtn.setAttribute('aria-expanded', String(open));
            mobileDrawer.hidden = !open;
        };
        mobileMenuBtn.addEventListener('click', () => {
            setMenuOpen(mobileDrawer.hidden);
        });
        mobileDrawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenuOpen(false));
        });
        window.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !mobileDrawer.hidden) setMenuOpen(false);
        });
        window.addEventListener('resize', () => {
            if (window.innerWidth > 820 && !mobileDrawer.hidden) setMenuOpen(false);
        });
    }

    // =========================================================================
    // 3. UTILIDADES MATEMÁTICAS Y DE FORMATO
    // =========================================================================
    const SWEEP_BUCKETS = 2048;

    const watermarkImg = new Image();
    let watermarkReady = false;
    watermarkImg.onload = () => { watermarkReady = true; viewerRender(); };
    watermarkImg.src = 'assets/power-JAAM.svg';

    function getPlotMargins(width) {
        if (width < 520) {
            return { top: 26, right: 44, bottom: 38, left: 44 };
        }
        return { top: 34, right: 64, bottom: 48, left: 64 };
    }

    function clamp(v, min, max) {
        return Math.max(min, Math.min(max, v));
    }

    function getNiceStep(range, targetSteps) {
        if (!Number.isFinite(range) || range <= 0) return 1;
        const rough = range / Math.max(1, targetSteps);
        const exp = Math.floor(Math.log10(rough));
        const pow10 = Math.pow(10, exp);
        const frac = rough / pow10;
        let nice = 1;
        if (frac <= 1.2) nice = 1;
        else if (frac <= 2.2) nice = 2;
        else if (frac <= 2.8) nice = 2.5;
        else if (frac <= 5.5) nice = 5;
        else nice = 10;
        return nice * pow10;
    }

    function formatClock(sec) {
        const s = Math.max(0, Number(sec) || 0);
        const hrs = Math.floor(s / 3600);
        const mins = Math.floor((s % 3600) / 60);
        const rem = Math.floor(s % 60);
        const ms = Math.floor((s % 1) * 1000);
        const pad = (n, d = 2) => String(n).padStart(d, '0');
        return hrs > 0
            ? `${pad(hrs)}:${pad(mins)}:${pad(rem)}.${pad(ms, 3)}`
            : `${pad(mins)}:${pad(rem)}.${pad(ms, 3)}`;
    }

    function formatTimeSmart(sec) {
        if (!Number.isFinite(sec)) return '---';
        const a = Math.abs(sec);
        if (a < 0.001) return `${(sec * 1e6).toFixed(1)} µs`;
        if (a < 1) return `${(sec * 1e3).toFixed(2)} ms`;
        if (a < 60) return `${sec.toFixed(3)} s`;
        return formatClock(sec);
    }

    function formatFreqSmart(hz) {
        if (!Number.isFinite(hz) || hz <= 0) return '---';
        if (hz >= 1e6) return `${(hz / 1e6).toFixed(3)} MHz`;
        if (hz >= 1e3) return `${(hz / 1e3).toFixed(2)} kHz`;
        if (hz >= 10) return `${hz.toFixed(2)} Hz`;
        return `${hz.toFixed(3)} Hz`;
    }

    // =========================================================================
    // 4. VISTA PREVIA EN VIVO DEL SOFTWARE (HERO)
    // =========================================================================
    let heroScene = 'continuous';
    const heroCanvas = document.getElementById('heroPreviewCanvas');
    const heroCtx = heroCanvas ? heroCanvas.getContext('2d') : null;

    function drawHeroPreview(ts) {
        if (!heroCanvas || !heroCtx) return;
        const rect = heroCanvas.getBoundingClientRect();
        if (rect.width > 10 && rect.height > 10) {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const bw = Math.round(rect.width * dpr);
            const bh = Math.round(rect.height * dpr);
            if (heroCanvas.width !== bw || heroCanvas.height !== bh) {
                heroCanvas.width = bw;
                heroCanvas.height = bh;
            }
            heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
            renderHeroScene(heroCtx, rect.width, rect.height, ts * 0.001);
        }
        requestAnimationFrame(drawHeroPreview);
    }

    function renderHeroScene(ctx, w, h, tSec) {
        const compact = w < 520;
        const m = compact
            ? { top: 24, right: 40, bottom: 32, left: 40 }
            : { top: 28, right: 54, bottom: 36, left: 54 };
        const pw = Math.max(10, w - m.left - m.right);
        const ph = Math.max(10, h - m.top - m.bottom);

        ctx.fillStyle = '#0c0c0c';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${compact ? 11 : 13}px Arial, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        const titles = {
            continuous: 'POWER JAAM — Prueba de Fuente 12V',
            osc: 'POWER JAAM — Modo Osciloscopio 2000 SPS',
            cursors: 'POWER JAAM — Cursores V CUR / H CUR'
        };
        ctx.fillText(titles[heroScene], w / 2, 7);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        for (let i = 1; i < 8; i++) {
            const y = m.top + (ph * i) / 8;
            ctx.beginPath(); ctx.moveTo(m.left, y); ctx.lineTo(m.left + pw, y); ctx.stroke();
        }
        for (let i = 1; i < (compact ? 6 : 10); i++) {
            const x = m.left + (pw * i) / (compact ? 6 : 10);
            ctx.beginPath(); ctx.moveTo(x, m.top); ctx.lineTo(x, m.top + ph); ctx.stroke();
        }
        ctx.setLineDash([]);

        if (watermarkReady) {
            ctx.save();
            ctx.globalAlpha = 0.26;
            const wmW = Math.min(pw * 0.44, 210);
            const wmH = wmW * (watermarkImg.height / Math.max(1, watermarkImg.width));
            ctx.drawImage(watermarkImg, m.left + (pw - wmW) / 2, m.top + (ph - wmH) / 2, wmW, wmH);
            ctx.restore();
        }

        ctx.strokeStyle = '#555555';
        ctx.strokeRect(m.left, m.top, pw, ph);

        const isOsc = heroScene === 'osc';
        const yMaxV = isOsc ? 6.0 : 15.0;
        const yMaxA = isOsc ? 2.0 : 3.0;

        ctx.font = `${compact ? 10 : 11}px sans-serif`;
        ctx.textBaseline = 'middle';
        for (let i = 0; i <= 4; i++) {
            const ratio = i / 4;
            const y = m.top + ph - ratio * ph;
            ctx.fillStyle = '#ffff00';
            ctx.textAlign = 'right';
            ctx.fillText((yMaxV * ratio).toFixed(1), m.left - 5, y);
            ctx.fillStyle = '#006aff';
            ctx.textAlign = 'left';
            ctx.fillText((yMaxA * ratio).toFixed(2), m.left + pw + 5, y);
        }

        const N = 220;
        let lastV = 12.0, lastA = 1.48;
        ctx.save();
        ctx.beginPath();
        ctx.rect(m.left, m.top, pw, ph);
        ctx.clip();

        ctx.strokeStyle = '#ffff00';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let k = 0; k <= N; k++) {
            const u = k / N;
            const x = m.left + u * pw;
            let v;
            if (isOsc) {
                const cyc = (u * 4) % 1;
                v = cyc < 0.48 ? 5.02 + Math.sin(u * 60 + tSec * 3) * 0.08 : 0.14 + Math.sin(u * 40) * 0.04;
            } else {
                const wave = Math.sin(u * 10 - tSec * 0.85) * 0.18 + Math.sin(u * 23 - tSec * 1.4) * 0.06;
                const dip = Math.exp(-Math.pow((u - 0.55 + ((tSec * 0.06) % 0.25)) * 10, 2)) * 1.15;
                v = 12.15 + wave - dip;
            }
            lastV = v;
            const y = m.top + ph - (v / yMaxV) * ph;
            if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.strokeStyle = '#006aff';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let k = 0; k <= N; k++) {
            const u = k / N;
            const x = m.left + u * pw;
            let a;
            if (isOsc) {
                const cyc = (u * 4) % 1;
                a = cyc < 0.48
                    ? 1.15 + Math.exp(-cyc * 12) * 0.45 + Math.sin(u * 80 + tSec * 4) * 0.03
                    : 0.12 + Math.exp(-(cyc - 0.48) * 14) * 0.18;
            } else {
                const pulse = Math.exp(-Math.pow((u - 0.55 + ((tSec * 0.06) % 0.25)) * 10, 2)) * 1.35;
                a = 0.88 + Math.sin(u * 14 - tSec * 0.85) * 0.12 + pulse;
            }
            lastA = a;
            const y = m.top + ph - (a / yMaxA) * ph;
            if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        if (isOsc) {
            const trigY = m.top + ph - (2.5 / yMaxV) * ph;
            ctx.strokeStyle = 'rgba(255, 255, 0, 0.85)';
            ctx.lineWidth = 1.2;
            ctx.setLineDash([6, 4]);
            ctx.beginPath(); ctx.moveTo(m.left, trigY); ctx.lineTo(m.left + pw, trigY); ctx.stroke();
            ctx.setLineDash([]);
        }

        if (heroScene === 'cursors') {
            const x1 = m.left + pw * 0.28;
            const x2 = m.left + pw * 0.64;
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1.3;
            ctx.setLineDash([5, 4]);
            ctx.beginPath(); ctx.moveTo(x1, m.top); ctx.lineTo(x1, m.top + ph); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x2, m.top); ctx.lineTo(x2, m.top + ph); ctx.stroke();
            const y1 = m.top + ph * 0.22;
            const y2 = m.top + ph * 0.48;
            ctx.strokeStyle = '#ffe866';
            ctx.beginPath(); ctx.moveTo(m.left, y1); ctx.lineTo(m.left + pw, y1); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(m.left, y2); ctx.lineTo(m.left + pw, y2); ctx.stroke();
            ctx.setLineDash([]);
        }
        ctx.restore();

        ctx.fillStyle = '#ffffff';
        ctx.font = `${compact ? 10 : 12}px Consolas, monospace`;
        ctx.textBaseline = 'top';
        ctx.textAlign = 'center';
        ctx.fillText(isOsc ? 'OSC [AUTO]  8 ms/div · 2000 SPS' : '42.85 mAh · 514.2 mWh', m.left + pw / 2, m.top + ph + 11);

        if (Math.floor(tSec * 8) !== Math.floor((tSec - 0.016) * 8)) {
            const dv = document.getElementById('hero-disp-v');
            const da = document.getElementById('hero-disp-a');
            const dw = document.getElementById('hero-disp-w');
            const ht = document.getElementById('hero-timer');
            if (dv) dv.textContent = `${lastV.toFixed(4)}V`;
            if (da) da.textContent = `${lastA.toFixed(4)}A`;
            if (dw) dw.textContent = `${(lastV * lastA).toFixed(4)}W`;
            if (ht) {
                const secTotal = 102 + Math.floor(tSec);
                const hh = String(Math.floor(secTotal / 3600)).padStart(2, '0');
                const mm = String(Math.floor((secTotal % 3600) / 60)).padStart(2, '0');
                const ss = String(secTotal % 60).padStart(2, '0');
                ht.textContent = `${hh}:${mm}:${ss}`;
            }
        }
    }

    document.querySelectorAll('[data-hero-scene]').forEach(btn => {
        btn.addEventListener('click', () => {
            heroScene = btn.dataset.heroScene;
            document.querySelectorAll('[data-hero-scene]').forEach(b => b.classList.toggle('is-active', b === btn));
            const oscBadge = document.getElementById('hero-osc-badge');
            const tabLabel = document.getElementById('hero-tab-name');
            const pillH = document.getElementById('mock-pill-hcur');
            const pillV = document.getElementById('mock-pill-vcur');
            if (oscBadge) oscBadge.hidden = heroScene !== 'osc';
            if (pillH) pillH.classList.toggle('is-active-cur', heroScene === 'cursors');
            if (pillV) pillV.classList.toggle('is-active-cur', heroScene === 'cursors');
            if (tabLabel) {
                tabLabel.textContent = heroScene === 'osc'
                    ? 'OSC · Señal PWM 50Hz'
                    : heroScene === 'cursors'
                        ? 'Medición Cursores'
                        : 'Fuente 12V · Diagnóstico';
            }
        });
    });

    // =========================================================================
    // 5. MOTOR REAL DEL VISOR DE ARCHIVOS .JAAM (MULTIPESTAÑA + TOUCH)
    // =========================================================================
    const viewerCanvas = document.getElementById('jaamViewerCanvas');
    const vCtx = viewerCanvas ? viewerCanvas.getContext('2d') : null;
    const annotationImgCache = new Map();

    const viewer = {
        sessions: [],
        activeId: null,
        nextId: 1,
        mouseX: -1,
        mouseY: -1,
        dragMode: null, // 'pan' | 'zoomBox' | 'vcur1' | 'vcur2' | 'hcur1' | 'hcur2' | 'pinch'
        dragStart: null,
        pinchStart: null,
        zoomBox: null,
        lastTapTime: 0
    };

    function getActiveSession() {
        return viewer.sessions.find(s => s.id === viewer.activeId) || null;
    }

    function showViewerStatus(msg, isError = false) {
        const el = document.getElementById('viewer-status');
        if (!el) return;
        el.textContent = msg;
        el.classList.toggle('is-error', isError);
        el.hidden = false;
    }

    function isTabOsc(tab) {
        return Boolean(tab && tab.osc && tab.osc.mode === 'osc');
    }

    function extractOscPoints(osc) {
        if (!osc) return [];
        if (osc.samples && Array.isArray(osc.samples.t) && osc.samples.t.length > 0) {
            const s = osc.samples;
            const len = Math.min(s.t.length, s.v.length, s.i.length, s.w ? s.w.length : s.t.length);
            const out = new Array(len);
            for (let k = 0; k < len; k++) {
                const v = Number(s.v[k]) || 0;
                const i = Number(s.i[k]) || 0;
                const w = s.w && Number.isFinite(Number(s.w[k])) ? Number(s.w[k]) : v * i;
                out[k] = {
                    t: Number(s.t[k]) || 0,
                    vMin: v, vMax: v, vAvg: v,
                    iMin: i, iMax: i, iAvg: i,
                    wMin: w, wMax: w, wAvg: w
                };
            }
            return out;
        }
        if (Array.isArray(osc.buckets) && osc.buckets.length > 0) {
            const win = Number(osc.captureWindowSec) || 1;
            return osc.buckets.map(b => {
                const t = (Number(b.b) / (SWEEP_BUCKETS - 1)) * win;
                const vMin = Number(b.vMin) || 0;
                const vMax = Number(b.vMax) || 0;
                const vAvg = Number.isFinite(Number(b.vLast)) ? Number(b.vLast) : (vMin + vMax) * 0.5;
                const iMin = Number(b.iMin) || 0;
                const iMax = Number(b.iMax) || 0;
                const iAvg = Number.isFinite(Number(b.iLast)) ? Number(b.iLast) : (iMin + iMax) * 0.5;
                const wMin = Number(b.wMin) || 0;
                const wMax = Number(b.wMax) || 0;
                const wAvg = Number.isFinite(Number(b.wLast)) ? Number(b.wLast) : vAvg * iAvg;
                return { t, vMin, vMax, vAvg, iMin, iMax, iAvg, wMin, wMax, wAvg };
            }).sort((a, b) => a.t - b.t);
        }
        return [];
    }

    function normalizePoint(p) {
        if (!p || typeof p !== 'object') return null;
        const t = Number(p.t ?? p.timestamp);
        if (!Number.isFinite(t)) return null;
        const vAvg = Number(p.vAvg ?? p.v ?? p.voltage ?? 0);
        const iAvg = Number(p.iAvg ?? p.i ?? p.current ?? 0);
        const wAvg = Number.isFinite(Number(p.wAvg ?? p.w ?? p.power)) ? Number(p.wAvg ?? p.w ?? p.power) : vAvg * iAvg;
        return {
            t,
            vMin: Number.isFinite(Number(p.vMin)) ? Number(p.vMin) : vAvg,
            vMax: Number.isFinite(Number(p.vMax)) ? Number(p.vMax) : vAvg,
            vAvg: Number.isFinite(vAvg) ? vAvg : 0,
            iMin: Number.isFinite(Number(p.iMin)) ? Number(p.iMin) : iAvg,
            iMax: Number.isFinite(Number(p.iMax)) ? Number(p.iMax) : iAvg,
            iAvg: Number.isFinite(iAvg) ? iAvg : 0,
            wMin: Number.isFinite(Number(p.wMin)) ? Number(p.wMin) : wAvg,
            wMax: Number.isFinite(Number(p.wMax)) ? Number(p.wMax) : wAvg,
            wAvg: Number.isFinite(wAvg) ? wAvg : 0
        };
    }

    // Valida y normaliza archivos .JAAM reales (v1, .pj y estructuras exportadas de Power JAAM)
    function parseJAAMText(rawText) {
        const cleaned = String(rawText || '').replace(/^\uFEFF/, '').trim();
        if (!cleaned) throw new Error('El archivo está vacío.');
        const parsed = JSON.parse(cleaned);

        let rawTab = null;
        if (parsed && parsed.format === 'power-jaam-session' && parsed.tab && typeof parsed.tab === 'object') {
            rawTab = parsed.tab;
        } else if (parsed && parsed.tab && typeof parsed.tab === 'object' && (Array.isArray(parsed.tab.data) || parsed.tab.osc)) {
            rawTab = parsed.tab;
        } else if (parsed && typeof parsed === 'object' && (Array.isArray(parsed.data) || parsed.osc)) {
            rawTab = parsed;
        } else {
            throw new Error('No se encontró una sesión Power JAAM válida (format: "power-jaam-session").');
        }

        const tab = JSON.parse(JSON.stringify(rawTab));
        tab.data = Array.isArray(tab.data) ? tab.data.map(normalizePoint).filter(Boolean) : [];
        if (!Array.isArray(tab.annotations)) tab.annotations = [];

        const oscSeries = isTabOsc(tab) ? extractOscPoints(tab.osc) : null;
        const activeSeries = oscSeries || tab.data;

        if (!isTabOsc(tab) && activeSeries.length === 0) {
            throw new Error('La sesión no contiene muestras de voltaje/corriente.');
        }

        // Calcular límites si faltan o son inválidos
        let minT = Infinity, maxT = -Infinity;
        let minV = Infinity, maxV = -Infinity;
        let minA = Infinity, maxA = -Infinity;
        let minW = Infinity, maxW = -Infinity;
        for (let k = 0; k < activeSeries.length; k++) {
            const p = activeSeries[k];
            if (p.t < minT) minT = p.t;
            if (p.t > maxT) maxT = p.t;
            if (p.vMin < minV) minV = p.vMin;
            if (p.vMax > maxV) maxV = p.vMax;
            if (p.iMin < minA) minA = p.iMin;
            if (p.iMax > maxA) maxA = p.iMax;
            if (p.wMin < minW) minW = p.wMin;
            if (p.wMax > maxW) maxW = p.wMax;
        }

        if (isTabOsc(tab)) {
            const capWin = Number(tab.osc.captureWindowSec);
            tab.xMin = Number.isFinite(tab.xMin) ? tab.xMin : 0;
            tab.xMax = Number.isFinite(tab.xMax) && tab.xMax > tab.xMin
                ? tab.xMax
                : (Number.isFinite(capWin) && capWin > 0 ? capWin : Math.max(0.01, maxT));
        } else {
            if (!Number.isFinite(tab.xMin) || !Number.isFinite(tab.xMax) || tab.xMax <= tab.xMin) {
                tab.xMin = Number.isFinite(minT) ? minT : 0;
                tab.xMax = Number.isFinite(maxT) && maxT > tab.xMin ? maxT : tab.xMin + 1;
            }
        }

        const ensureRange = (minKey, maxKey, dataMin, dataMax, fallbackMax) => {
            if (!Number.isFinite(tab[minKey]) || !Number.isFinite(tab[maxKey]) || tab[maxKey] <= tab[minKey]) {
                const lo = Number.isFinite(dataMin) ? Math.min(0, dataMin) : 0;
                const hi = Number.isFinite(dataMax) ? Math.max(fallbackMax * 0.2, dataMax * 1.15) : fallbackMax;
                tab[minKey] = lo;
                tab[maxKey] = hi > lo ? hi : lo + fallbackMax;
            }
        };
        ensureRange('yMinV', 'yMaxV', minV, maxV, 6);
        ensureRange('yMinA', 'yMaxA', minA, maxA, 1);
        ensureRange('yMinW', 'yMaxW', minW, maxW, 10);

        return { tab, series: activeSeries, rawSession: parsed };
    }

    function computeSessionStats(tab, series) {
        let maxV = -Infinity, minV = Infinity;
        let maxA = -Infinity, minA = Infinity;
        let maxW = -Infinity;
        let mah = 0, mwh = 0;

        for (let k = 0; k < series.length; k++) {
            const p = series[k];
            if (p.vMax > maxV) maxV = p.vMax;
            if (p.vMin < minV) minV = p.vMin;
            if (p.iMax > maxA) maxA = p.iMax;
            if (p.iMin < minA) minA = p.iMin;
            if (p.wMax > maxW) maxW = p.wMax;
            if (k > 0) {
                const dtH = Math.max(0, p.t - series[k - 1].t) / 3600;
                mah += ((p.iAvg + series[k - 1].iAvg) * 0.5) * dtH * 1000;
                mwh += ((p.wAvg + series[k - 1].wAvg) * 0.5) * dtH * 1000;
            }
        }
        if (series.length === 0) {
            maxV = minV = maxA = minA = maxW = 0;
        }
        const duration = series.length > 1
            ? Math.max(0, series[series.length - 1].t - series[0].t)
            : (Number(tab.simTime) || 0);

        return { maxV, minV, maxA, minA, maxW, mah, mwh, duration, count: series.length };
    }

    function addOrActivateSession(rawText, fileName, { silentStatus = false, replaceDemo = false } = {}) {
        const { tab, series, rawSession } = parseJAAMText(rawText);
        const savedCursors = tab.cursors && typeof tab.cursors === 'object' ? tab.cursors : null;

        const session = {
            id: viewer.nextId++,
            fileName: fileName || `${tab.name || 'Sesion'}.jaam`,
            tab,
            series,
            rawSession,
            initialView: {
                xMin: tab.xMin, xMax: tab.xMax,
                yMinV: tab.yMinV, yMaxV: tab.yMaxV,
                yMinA: tab.yMinA, yMaxA: tab.yMaxA,
                yMinW: tab.yMinW, yMaxW: tab.yMaxW
            },
            showV: tab.showV !== false,
            showA: tab.showA !== false,
            showW: tab.showW === true,
            showAnnotations: true,
            vcurEnabled: Boolean(savedCursors?.vcurEnabled),
            hcurEnabled: Boolean(savedCursors?.hcurEnabled),
            hcurAxis: savedCursors?.hcurAxis === 'A' ? 'A' : 'V',
            t1Ratio: Number.isFinite(savedCursors?.t1Ratio) ? clamp(savedCursors.t1Ratio, 0, 1) : 0.25,
            t2Ratio: Number.isFinite(savedCursors?.t2Ratio) ? clamp(savedCursors.t2Ratio, 0, 1) : 0.72,
            y1Ratio: Number.isFinite(savedCursors?.y1Ratio) ? clamp(savedCursors.y1Ratio, 0, 1) : 0.25,
            y2Ratio: Number.isFinite(savedCursors?.y2Ratio) ? clamp(savedCursors.y2Ratio, 0, 1) : 0.72,
            stats: computeSessionStats(tab, series),
            isDemo: Boolean(replaceDemo)
        };

        // Si el usuario abre un archivo real y solo estaba el demo inicial, mantener ordenado sin llenar de demos duplicados
        if (!replaceDemo) {
            viewer.sessions = viewer.sessions.filter(s => !s.isDemo);
        } else {
            viewer.sessions = viewer.sessions.filter(s => s.fileName !== session.fileName);
        }

        viewer.sessions.push(session);
        activateSession(session.id);

        if (!silentStatus) {
            showViewerStatus(`✅ ${tr('msg_loaded')} ${session.fileName} (${session.stats.count.toLocaleString()} ${tr('samples_word')})`, false);
        }
        return session;
    }

    function activateSession(sessionId) {
        viewer.activeId = sessionId;
        viewer.zoomBox = null;
        viewer.mouseX = -1;
        viewer.mouseY = -1;
        const s = getActiveSession();
        if (!s) return;

        const tab = s.tab;
        const colorV = tab.colorV || '#FFFF00';
        const colorA = tab.colorA || '#006aff';
        const colorW = tab.colorW || '#f02a23';

        document.getElementById('dot-v').style.background = colorV;
        document.getElementById('dot-a').style.background = colorA;
        document.getElementById('dot-w').style.background = colorW;
        document.getElementById('viewer-disp-v').style.color = colorV;
        document.getElementById('viewer-disp-a').style.color = colorA;
        document.getElementById('viewer-disp-w').style.color = colorW;

        document.getElementById('v-toggle-v').classList.toggle('is-active', s.showV);
        document.getElementById('v-toggle-a').classList.toggle('is-active', s.showA);
        document.getElementById('v-toggle-w').classList.toggle('is-active', s.showW);
        document.getElementById('v-toggle-ann').classList.toggle('is-active', s.showAnnotations);
        document.getElementById('v-toggle-vcur').classList.toggle('is-active', s.vcurEnabled);
        document.getElementById('v-toggle-hcur').classList.toggle('is-active', s.hcurEnabled);

        const axisBtn = document.getElementById('v-hcur-axis');
        if (axisBtn) {
            axisBtn.hidden = !s.hcurEnabled;
            axisBtn.textContent = `${tr('axis_prefix')} ${s.hcurAxis}`;
        }

        const badge = document.getElementById('viewer-mode-badge');
        const oscMode = isTabOsc(tab);
        badge.textContent = oscMode ? 'MODO OSC' : 'CONTINUO';
        badge.classList.toggle('is-osc', oscMode);
        document.getElementById('viewer-file-name').textContent = s.fileName;

        const oscHud = document.getElementById('viewer-osc-hud');
        if (oscMode) {
            oscHud.hidden = false;
            document.getElementById('viewer-osc-state').textContent = String(tab.osc.triggerState || 'TRIG').toUpperCase();
            document.getElementById('viewer-osc-freq').textContent = formatFreqSmart(tab.osc.measuredFreq);
            document.getElementById('viewer-osc-period').textContent = tab.osc.measuredPeriod > 0
                ? formatTimeSmart(tab.osc.measuredPeriod)
                : '---';
        } else {
            oscHud.hidden = true;
        }

        const st = s.stats;
        document.getElementById('stat-v').textContent = `${st.maxV.toFixed(4)} V / ${st.minV.toFixed(4)} V`;
        document.getElementById('stat-a').textContent = `${st.maxA.toFixed(4)} A / ${st.minA.toFixed(4)} A`;
        document.getElementById('stat-w').textContent = `${st.maxW.toFixed(4)} W`;
        document.getElementById('stat-energy').textContent = `${st.mah.toFixed(2)} mAh · ${st.mwh.toFixed(2)} mWh`;
        document.getElementById('stat-duration').textContent = formatTimeSmart(st.duration);
        document.getElementById('stat-samples').textContent = st.count.toLocaleString();

        const last = s.series[s.series.length - 1] || { vAvg: 0, iAvg: 0, wAvg: 0 };
        updateViewerDisplays(last.vAvg, last.iAvg, last.wAvg);
        renderViewerTabs();
        updateViewerCursorHUDs();
        viewerRender();
    }

    function closeSession(sessionId) {
        if (viewer.sessions.length <= 1) return;
        const idx = viewer.sessions.findIndex(s => s.id === sessionId);
        if (idx < 0) return;
        viewer.sessions.splice(idx, 1);
        if (viewer.activeId === sessionId) {
            const next = viewer.sessions[Math.max(0, idx - 1)];
            if (next) activateSession(next.id);
        } else {
            renderViewerTabs();
        }
    }

    function renderViewerTabs() {
        const bar = document.getElementById('viewer-tabs-bar');
        if (!bar) return;
        bar.innerHTML = '';

        viewer.sessions.forEach(s => {
            const item = document.createElement('div');
            item.className = `viewer-tab-item${s.id === viewer.activeId ? ' is-active' : ''}`;
            item.setAttribute('role', 'tab');
            item.setAttribute('aria-selected', String(s.id === viewer.activeId));

            const label = document.createElement('span');
            label.textContent = s.tab.name || s.fileName;
            item.appendChild(label);

            if (viewer.sessions.length > 1) {
                const closeBtn = document.createElement('button');
                closeBtn.type = 'button';
                closeBtn.className = 'viewer-tab-close';
                closeBtn.textContent = '×';
                closeBtn.setAttribute('aria-label', 'Cerrar pestaña');
                closeBtn.addEventListener('click', e => {
                    e.stopPropagation();
                    closeSession(s.id);
                });
                item.appendChild(closeBtn);
            }

            item.addEventListener('click', () => activateSession(s.id));
            bar.appendChild(item);
        });

        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'viewer-tab-add';
        addBtn.textContent = tr('tab_add_btn');
        addBtn.addEventListener('click', () => document.getElementById('jaam-file-input')?.click());
        bar.appendChild(addBtn);
    }

    function updateViewerDisplays(v, a, w) {
        document.getElementById('viewer-disp-v').textContent = `${(Number(v) || 0).toFixed(4)}V`;
        document.getElementById('viewer-disp-a').textContent = `${(Number(a) || 0).toFixed(4)}A`;
        document.getElementById('viewer-disp-w').textContent = `${(Number(w) || 0).toFixed(4)}W`;
    }

    function updateViewerCursorHUDs() {
        const s = getActiveSession();
        const vHud = document.getElementById('viewer-vcur-hud');
        const hHud = document.getElementById('viewer-hcur-hud');
        if (!s) return;

        const tab = s.tab;
        vHud.hidden = !s.vcurEnabled;
        hHud.hidden = !s.hcurEnabled;

        if (s.vcurEnabled) {
            const t1 = tab.xMin + s.t1Ratio * (tab.xMax - tab.xMin);
            const t2 = tab.xMin + s.t2Ratio * (tab.xMax - tab.xMin);
            const dt = Math.abs(t2 - t1);
            document.getElementById('viewer-vcur-t1').textContent = formatTimeSmart(t1);
            document.getElementById('viewer-vcur-t2').textContent = formatTimeSmart(t2);
            document.getElementById('viewer-vcur-dt').textContent = formatTimeSmart(dt);
            document.getElementById('viewer-vcur-freq').textContent = dt > 1e-9 ? formatFreqSmart(1 / dt) : '---';
        }
        if (s.hcurEnabled) {
            const isA = s.hcurAxis === 'A';
            const yMin = isA ? tab.yMinA : tab.yMinV;
            const yMax = isA ? tab.yMaxA : tab.yMaxV;
            const y1 = yMax - s.y1Ratio * (yMax - yMin);
            const y2 = yMax - s.y2Ratio * (yMax - yMin);
            const dy = Math.abs(y2 - y1);
            const fmt = val => isA ? `${val.toFixed(4)} A` : `${val.toFixed(3)} V`;
            document.getElementById('viewer-hcur-tag').textContent = isA ? 'A' : 'V';
            document.getElementById('viewer-hcur-dlabel').textContent = isA ? 'ΔA' : 'ΔV';
            document.getElementById('viewer-hcur-y1').textContent = fmt(y1);
            document.getElementById('viewer-hcur-y2').textContent = fmt(y2);
            document.getElementById('viewer-hcur-dy').textContent = fmt(dy);
        }
    }

    // Compatible 100% con el formato real de drawingTools.js (`locked` + `anchorPoints[{time, voltage}]` o `points[{x, y}]`)
    function getAnnotationPointsPx(ann, tab, width, height, margin, plotW, plotH) {
        const xSpan = Math.max(1e-9, tab.xMax - tab.xMin);
        const ySpan = Math.max(1e-9, tab.yMaxV - tab.yMinV);

        if (ann.locked && Array.isArray(ann.anchorPoints) && ann.anchorPoints.length > 0) {
            return ann.anchorPoints.map(pt => ({
                x: margin.left + ((pt.time - tab.xMin) / xSpan) * plotW,
                y: margin.top + ((tab.yMaxV - pt.voltage) / ySpan) * plotH
            }));
        }
        if (Array.isArray(ann.anchors) && ann.anchors.length > 0) {
            return ann.anchors.map(pt => ({
                x: margin.left + (((pt.time ?? pt.t) - tab.xMin) / xSpan) * plotW,
                y: margin.top + ((tab.yMaxV - (pt.voltage ?? pt.v)) / ySpan) * plotH
            }));
        }
        if (Array.isArray(ann.points) && ann.points.length > 0) {
            return ann.points.map(pt => ({ x: pt.x * width, y: pt.y * height }));
        }
        return [];
    }

    function renderAnnotations(ctx, session, width, height, margin, plotW, plotH) {
        const tab = session.tab;
        if (!session.showAnnotations || !Array.isArray(tab.annotations) || tab.annotations.length === 0) return;

        for (const ann of tab.annotations) {
            const pts = getAnnotationPointsPx(ann, tab, width, height, margin, plotW, plotH);
            if (pts.length === 0) continue;

            ctx.save();
            ctx.strokeStyle = ann.color || '#ff3b30';
            ctx.fillStyle = ann.color || '#ff3b30';
            ctx.lineWidth = ann.lineWidth || 2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            const first = pts[0];
            const last = pts[pts.length - 1];

            if (ann.type === 'image' && pts.length > 1 && typeof ann.src === 'string') {
                let img = annotationImgCache.get(ann.src);
                if (!img) {
                    img = new Image();
                    img.onload = () => viewerRender();
                    img.src = ann.src;
                    annotationImgCache.set(ann.src, img);
                }
                if (img.complete && img.naturalWidth > 0) {
                    const left = Math.min(first.x, last.x);
                    const top = Math.min(first.y, last.y);
                    const w = Math.max(4, Math.abs(last.x - first.x));
                    const h = Math.max(4, Math.abs(last.y - first.y));
                    const cx = left + w / 2;
                    const cy = top + h / 2;
                    const rot = Number(ann.rotation) || 0;

                    // Formato real de crop en drawingTools.js: { x, y, width, height }
                    const c = ann.crop || {};
                    const cropX = Number.isFinite(c.x) ? clamp(c.x, 0, 0.99) : clamp(c.left || 0, 0, 0.99);
                    const cropY = Number.isFinite(c.y) ? clamp(c.y, 0, 0.99) : clamp(c.top || 0, 0, 0.99);
                    const cropW = Number.isFinite(c.width) ? clamp(c.width, 0.01, 1 - cropX) : clamp((c.right ?? 1) - cropX, 0.01, 1 - cropX);
                    const cropH = Number.isFinite(c.height) ? clamp(c.height, 0.01, 1 - cropY) : clamp((c.bottom ?? 1) - cropY, 0.01, 1 - cropY);

                    ctx.translate(cx, cy);
                    if (rot) ctx.rotate(rot);
                    ctx.drawImage(
                        img,
                        cropX * img.naturalWidth, cropY * img.naturalHeight,
                        cropW * img.naturalWidth, cropH * img.naturalHeight,
                        -w / 2, -h / 2, w, h
                    );
                }
            } else if (ann.type === 'text' && typeof ann.text === 'string') {
                const fs = ann.fontSize || 16;
                ctx.font = `600 ${fs}px "Segoe UI", Arial, sans-serif`;
                ctx.textAlign = 'left';
                ctx.textBaseline = 'top';
                ann.text.split(/\r?\n/).forEach((line, idx) => {
                    ctx.fillText(line, first.x, first.y + idx * fs * 1.3);
                });
            } else if (ann.type === 'pencil') {
                ctx.beginPath();
                ctx.moveTo(first.x, first.y);
                for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
                if (pts.length === 1) {
                    ctx.arc(first.x, first.y, (ann.lineWidth || 2) / 2, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.stroke();
                }
            } else if (pts.length > 1) {
                const drawArrowHead = (from, to) => {
                    const ang = Math.atan2(to.y - from.y, to.x - from.x);
                    const len = 11;
                    ctx.beginPath();
                    ctx.moveTo(to.x, to.y);
                    ctx.lineTo(to.x - len * Math.cos(ang - 0.45), to.y - len * Math.sin(ang - 0.45));
                    ctx.moveTo(to.x, to.y);
                    ctx.lineTo(to.x - len * Math.cos(ang + 0.45), to.y - len * Math.sin(ang + 0.45));
                    ctx.stroke();
                };
                if (ann.type === 'line' || ann.type === 'arrow' || ann.type === 'doubleArrow') {
                    ctx.beginPath();
                    ctx.moveTo(first.x, first.y);
                    ctx.lineTo(last.x, last.y);
                    ctx.stroke();
                    if (ann.type === 'arrow' || ann.type === 'doubleArrow') drawArrowHead(first, last);
                    if (ann.type === 'doubleArrow') drawArrowHead(last, first);
                } else if (ann.type === 'rectangle') {
                    ctx.strokeRect(Math.min(first.x, last.x), Math.min(first.y, last.y), Math.abs(last.x - first.x), Math.abs(last.y - first.y));
                } else if (ann.type === 'ellipse' || ann.type === 'filledCircle') {
                    ctx.beginPath();
                    ctx.ellipse(
                        (first.x + last.x) / 2, (first.y + last.y) / 2,
                        Math.max(1, Math.abs(last.x - first.x) / 2),
                        Math.max(1, Math.abs(last.y - first.y) / 2),
                        0, 0, Math.PI * 2
                    );
                    if (ann.type === 'filledCircle') ctx.fill();
                    else ctx.stroke();
                }
            }
            ctx.restore();
        }
    }

    // Curva envolvente min/max: conserva picos rápidos incluso con 360,000 muestras
    function drawEnvelopeSeries(ctx, series, minKey, maxKey, avgKey, minVal, maxVal, color, margin, plotW, plotH, xMin, xMax) {
        if (series.length === 0) return;
        const xSpan = Math.max(1e-9, xMax - xMin);
        const ySpan = Math.max(1e-9, maxVal - minVal);

        let lo = 0, hi = series.length - 1;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (series[mid].t < xMin) lo = mid + 1;
            else hi = mid - 1;
        }
        const start = Math.max(0, lo - 1);

        lo = start; hi = series.length - 1;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (series[mid].t <= xMax) lo = mid + 1;
            else hi = mid - 1;
        }
        const end = Math.min(series.length - 1, lo + 1);
        const count = end - start + 1;
        if (count <= 0) return;

        ctx.strokeStyle = color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();

        // Si hay más puntos que píxeles, agrupar por columna de píxel preservando min y max
        if (count > plotW * 2.5) {
            const buckets = Math.max(60, Math.floor(plotW));
            const bucketSize = count / buckets;
            let moved = false;
            for (let b = 0; b < buckets; b++) {
                const i0 = start + Math.floor(b * bucketSize);
                const i1 = Math.min(end, start + Math.floor((b + 1) * bucketSize));
                let bMin = Infinity, bMax = -Infinity, sumT = 0, n = 0;
                for (let k = i0; k <= i1; k++) {
                    const p = series[k];
                    if (p[minKey] < bMin) bMin = p[minKey];
                    if (p[maxKey] > bMax) bMax = p[maxKey];
                    sumT += p.t;
                    n++;
                }
                if (n === 0 || !Number.isFinite(bMin)) continue;
                const x = margin.left + ((sumT / n - xMin) / xSpan) * plotW;
                const yHi = margin.top + plotH - ((bMax - minVal) / ySpan) * plotH;
                const yLo = margin.top + plotH - ((bMin - minVal) / ySpan) * plotH;
                if (!moved) {
                    ctx.moveTo(x, yHi);
                    if (Math.abs(yLo - yHi) > 0.5) ctx.lineTo(x, yLo);
                    moved = true;
                } else {
                    ctx.lineTo(x, yHi);
                    if (Math.abs(yLo - yHi) > 0.5) ctx.lineTo(x, yLo);
                }
            }
        } else {
            let moved = false;
            for (let k = start; k <= end; k++) {
                const p = series[k];
                const val = p[avgKey];
                if (!Number.isFinite(val)) continue;
                const x = margin.left + ((p.t - xMin) / xSpan) * plotW;
                const y = margin.top + plotH - ((val - minVal) / ySpan) * plotH;
                if (!moved) { ctx.moveTo(x, y); moved = true; }
                else ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
    }

    function drawTriggerLine(ctx, lvl, yMin, yMax, color, label, margin, plotW, plotH) {
        const y = margin.top + plotH - ((lvl - yMin) / Math.max(1e-6, yMax - yMin)) * plotH;
        if (y < margin.top - 2 || y > margin.top + plotH + 2) return;
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(margin.left, y); ctx.lineTo(margin.left + plotW, y); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = color;
        ctx.fillRect(margin.left + plotW - 24, y - 8, 22, 16);
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 10px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, margin.left + plotW - 13, y);
        ctx.restore();
    }

    function viewerRender(includeOverlay = true) {
        const session = getActiveSession();
        if (!viewerCanvas || !vCtx || !session) return;
        const rect = viewerCanvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const bw = Math.round(rect.width * dpr);
        const bh = Math.round(rect.height * dpr);
        if (viewerCanvas.width !== bw || viewerCanvas.height !== bh) {
            viewerCanvas.width = bw;
            viewerCanvas.height = bh;
        }

        const width = rect.width;
        const height = rect.height;
        const compact = width < 520;
        const margin = getPlotMargins(width);
        const plotW = Math.max(10, width - margin.left - margin.right);
        const plotH = Math.max(10, height - margin.top - margin.bottom);
        const tab = session.tab;
        const series = session.series;

        vCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        vCtx.fillStyle = '#0c0c0c';
        vCtx.fillRect(0, 0, width, height);

        // Título superior
        vCtx.fillStyle = '#ffffff';
        vCtx.font = `bold ${compact ? 13 : 16}px Arial, sans-serif`;
        vCtx.textAlign = 'center';
        vCtx.textBaseline = 'top';
        vCtx.fillText(tab.title || tab.name || 'POWER JAAM', width / 2, compact ? 7 : 10);

        // Ejes Y y rejilla
        const rangeV = Math.max(1e-6, tab.yMaxV - tab.yMinV);
        const rangeA = Math.max(1e-6, tab.yMaxA - tab.yMinA);
        const stepV = getNiceStep(rangeV, compact ? 5 : 8);
        const stepA = getNiceStep(rangeA, compact ? 5 : 8);

        vCtx.setLineDash([3, 3]);
        vCtx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
        vCtx.lineWidth = 1;

        const tickFont = `${compact ? 11 : 12.5}px sans-serif`;
        const firstV = Math.ceil(tab.yMinV / stepV) * stepV;
        for (let val = firstV; val <= tab.yMaxV + stepV * 0.05; val += stepV) {
            if (val < tab.yMinV - 1e-9 || val > tab.yMaxV + 1e-9) continue;
            const y = margin.top + plotH - ((val - tab.yMinV) / rangeV) * plotH;
            vCtx.beginPath(); vCtx.moveTo(margin.left, y); vCtx.lineTo(margin.left + plotW, y); vCtx.stroke();
            vCtx.fillStyle = tab.colorV || '#FFFF00';
            vCtx.font = tickFont;
            vCtx.textAlign = 'right';
            vCtx.textBaseline = 'middle';
            vCtx.fillText(val.toFixed(stepV < 0.1 ? 3 : (compact ? 1 : 2)), margin.left - 6, y);
        }

        const firstA = Math.ceil(tab.yMinA / stepA) * stepA;
        for (let val = firstA; val <= tab.yMaxA + stepA * 0.05; val += stepA) {
            if (val < tab.yMinA - 1e-9 || val > tab.yMaxA + 1e-9) continue;
            const y = margin.top + plotH - ((val - tab.yMinA) / rangeA) * plotH;
            vCtx.fillStyle = tab.colorA || '#006aff';
            vCtx.font = tickFont;
            vCtx.textAlign = 'left';
            vCtx.textBaseline = 'middle';
            vCtx.fillText(val.toFixed(stepA < 0.1 ? 3 : 2), margin.left + plotW + 6, y);
        }

        // Eje X
        const timeSpan = Math.max(1e-6, tab.xMax - tab.xMin);
        const stepT = getNiceStep(timeSpan, compact ? 5 : 10);
        const firstT = Math.ceil(tab.xMin / stepT) * stepT;
        for (let tVal = firstT; tVal <= tab.xMax + stepT * 0.05; tVal += stepT) {
            if (tVal < tab.xMin - 1e-9 || tVal > tab.xMax + 1e-9) continue;
            const x = margin.left + ((tVal - tab.xMin) / timeSpan) * plotW;
            vCtx.beginPath(); vCtx.moveTo(x, margin.top); vCtx.lineTo(x, margin.top + plotH); vCtx.stroke();
            vCtx.fillStyle = '#cccccc';
            vCtx.font = `${compact ? 10.5 : 12}px sans-serif`;
            vCtx.textAlign = 'center';
            vCtx.textBaseline = 'top';
            vCtx.fillText(isTabOsc(tab) ? formatTimeSmart(tVal) : formatClock(tVal), x, margin.top + plotH + 7);
        }
        vCtx.setLineDash([]);

        if (!compact) {
            vCtx.save();
            vCtx.fillStyle = tab.colorV || '#FFFF00';
            vCtx.font = 'bold 12px sans-serif';
            vCtx.translate(15, margin.top + plotH / 2);
            vCtx.rotate(-Math.PI / 2);
            vCtx.textAlign = 'center';
            vCtx.fillText('Volt (V)', 0, 0);
            vCtx.restore();

            vCtx.save();
            vCtx.fillStyle = tab.colorA || '#006aff';
            vCtx.font = 'bold 12px sans-serif';
            vCtx.translate(width - 14, margin.top + plotH / 2);
            vCtx.rotate(Math.PI / 2);
            vCtx.textAlign = 'center';
            vCtx.fillText('Amp (A)', 0, 0);
            vCtx.restore();
        }

        // Marca de agua oficial
        if (watermarkReady) {
            vCtx.save();
            vCtx.globalAlpha = 0.22;
            const wmW = Math.min(plotW * 0.42, 230);
            const wmH = wmW * (watermarkImg.height / Math.max(1, watermarkImg.width));
            vCtx.drawImage(watermarkImg, margin.left + (plotW - wmW) / 2, margin.top + (plotH - wmH) / 2, wmW, wmH);
            vCtx.restore();
        }

        // Área recortada de trazado
        vCtx.save();
        vCtx.beginPath();
        vCtx.rect(margin.left, margin.top, plotW, plotH);
        vCtx.clip();

        if (session.showV) drawEnvelopeSeries(vCtx, series, 'vMin', 'vMax', 'vAvg', tab.yMinV, tab.yMaxV, tab.colorV || '#FFFF00', margin, plotW, plotH, tab.xMin, tab.xMax);
        if (session.showA) drawEnvelopeSeries(vCtx, series, 'iMin', 'iMax', 'iAvg', tab.yMinA, tab.yMaxA, tab.colorA || '#006aff', margin, plotW, plotH, tab.xMin, tab.xMax);
        if (session.showW) drawEnvelopeSeries(vCtx, series, 'wMin', 'wMax', 'wAvg', tab.yMinW, tab.yMaxW, tab.colorW || '#f02a23', margin, plotW, plotH, tab.xMin, tab.xMax);

        // Líneas de Trigger (V, A o dual V/A)
        if (isTabOsc(tab) && tab.osc.triggerEnabled) {
            const src = tab.osc.triggerSource || 'V';
            if (src === 'V' || src === 'VA') {
                const lvlV = Number.isFinite(tab.osc.triggerLevelV) ? tab.osc.triggerLevelV : tab.osc.triggerLevel;
                drawTriggerLine(vCtx, lvlV, tab.yMinV, tab.yMaxV, tab.colorV || '#FFFF00', src === 'VA' ? 'TV' : 'T', margin, plotW, plotH);
            }
            if (src === 'A' || src === 'VA') {
                const lvlA = Number.isFinite(tab.osc.triggerLevelA) ? tab.osc.triggerLevelA : tab.osc.triggerLevel;
                drawTriggerLine(vCtx, lvlA, tab.yMinA, tab.yMaxA, tab.colorA || '#006aff', src === 'VA' ? 'TA' : 'T', margin, plotW, plotH);
            }
        }

        // Anotaciones guardadas en el archivo .JAAM
        renderAnnotations(vCtx, session, width, height, margin, plotW, plotH);

        // Cursores V CUR y H CUR
        if (includeOverlay && session.vcurEnabled) {
            [session.t1Ratio, session.t2Ratio].forEach((r, idx) => {
                const cx = margin.left + r * plotW;
                vCtx.strokeStyle = '#38bdf8';
                vCtx.lineWidth = 1.5;
                vCtx.setLineDash([5, 4]);
                vCtx.beginPath(); vCtx.moveTo(cx, margin.top); vCtx.lineTo(cx, margin.top + plotH); vCtx.stroke();
                vCtx.setLineDash([]);
                vCtx.fillStyle = '#0ea5e9';
                vCtx.fillRect(cx - 12, margin.top + 2, 24, 17);
                vCtx.fillStyle = '#ffffff';
                vCtx.font = 'bold 10px Arial, sans-serif';
                vCtx.textAlign = 'center';
                vCtx.textBaseline = 'middle';
                vCtx.fillText(idx === 0 ? 'T1' : 'T2', cx, margin.top + 10.5);
            });
        }
        if (includeOverlay && session.hcurEnabled) {
            const hColor = session.hcurAxis === 'A' ? (tab.colorA || '#006aff') : (tab.colorV || '#FFFF00');
            [session.y1Ratio, session.y2Ratio].forEach((r, idx) => {
                const cy = margin.top + r * plotH;
                vCtx.strokeStyle = hColor;
                vCtx.lineWidth = 1.5;
                vCtx.setLineDash([5, 4]);
                vCtx.beginPath(); vCtx.moveTo(margin.left, cy); vCtx.lineTo(margin.left + plotW, cy); vCtx.stroke();
                vCtx.setLineDash([]);
                vCtx.fillStyle = hColor;
                vCtx.fillRect(margin.left + 2, cy - 8.5, 24, 17);
                vCtx.fillStyle = '#000000';
                vCtx.font = 'bold 10px Arial, sans-serif';
                vCtx.textAlign = 'center';
                vCtx.textBaseline = 'middle';
                vCtx.fillText(idx === 0 ? 'Y1' : 'Y2', margin.left + 14, cy);
            });
        }

        // Recuadro de zoom con clic derecho
        if (includeOverlay && viewer.zoomBox) {
            const zb = viewer.zoomBox;
            vCtx.fillStyle = 'rgba(136, 192, 208, 0.22)';
            vCtx.strokeStyle = 'rgba(136, 192, 208, 0.9)';
            vCtx.lineWidth = 1;
            const zx = Math.min(zb.x1, zb.x2);
            const zy = Math.min(zb.y1, zb.y2);
            vCtx.fillRect(zx, zy, Math.abs(zb.x2 - zb.x1), Math.abs(zb.y2 - zb.y1));
            vCtx.strokeRect(zx, zy, Math.abs(zb.x2 - zb.x1), Math.abs(zb.y2 - zb.y1));
        }

        vCtx.restore();

        // Borde del área de gráfica
        vCtx.strokeStyle = '#555555';
        vCtx.lineWidth = 1;
        vCtx.strokeRect(margin.left, margin.top, plotW, plotH);

        // Crosshair y tooltip al pasar ratón o tocar
        if (includeOverlay &&
            viewer.mouseX >= margin.left && viewer.mouseX <= margin.left + plotW &&
            viewer.mouseY >= margin.top && viewer.mouseY <= margin.top + plotH) {

            vCtx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
            vCtx.lineWidth = 0.8;
            vCtx.beginPath();
            vCtx.moveTo(viewer.mouseX, margin.top);
            vCtx.lineTo(viewer.mouseX, margin.top + plotH);
            vCtx.moveTo(margin.left, viewer.mouseY);
            vCtx.lineTo(margin.left + plotW, viewer.mouseY);
            vCtx.stroke();

            const hoverT = tab.xMin + ((viewer.mouseX - margin.left) / plotW) * timeSpan;
            let closest = null;
            if (series.length > 0) {
                let lo = 0, hi = series.length - 1, best = 0, bestDiff = Infinity;
                while (lo <= hi) {
                    const mid = (lo + hi) >> 1;
                    const diff = Math.abs(series[mid].t - hoverT);
                    if (diff < bestDiff) { bestDiff = diff; best = mid; }
                    if (series[mid].t < hoverT) lo = mid + 1;
                    else hi = mid - 1;
                }
                closest = series[best];
            }

            const vVal = closest ? closest.vAvg : 0;
            const iVal = closest ? closest.iAvg : 0;
            const wVal = closest ? closest.wAvg : 0;
            updateViewerDisplays(vVal, iVal, wVal);

            const lines = [
                { text: isTabOsc(tab) ? formatTimeSmart(closest ? closest.t : hoverT) : formatClock(closest ? closest.t : hoverT), color: '#e4e8f0' }
            ];
            if (session.showV) lines.push({ text: `${vVal.toFixed(4)} V`, color: tab.colorV || '#FFFF00' });
            if (session.showA) lines.push({ text: `${iVal.toFixed(4)} A`, color: tab.colorA || '#006aff' });
            if (session.showW) lines.push({ text: `${wVal.toFixed(4)} W`, color: tab.colorW || '#f02a23' });

            vCtx.font = `bold ${compact ? 12 : 13}px Arial, sans-serif`;
            const maxW = Math.max(...lines.map(l => vCtx.measureText(l.text).width));
            const pad = 8;
            const lh = compact ? 16 : 18;
            const boxW = maxW + pad * 2;
            const boxH = lines.length * lh + pad;
            let bx = viewer.mouseX + 12;
            let by = viewer.mouseY + 12;
            if (bx + boxW > margin.left + plotW) bx = viewer.mouseX - boxW - 12;
            if (by + boxH > margin.top + plotH) by = viewer.mouseY - boxH - 12;
            bx = clamp(bx, margin.left + 4, margin.left + plotW - boxW - 4);
            by = clamp(by, margin.top + 4, margin.top + plotH - boxH - 4);

            vCtx.fillStyle = 'rgba(10, 12, 16, 0.92)';
            vCtx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
            vCtx.fillRect(bx, by, boxW, boxH);
            vCtx.strokeRect(bx, by, boxW, boxH);

            vCtx.textAlign = 'left';
            vCtx.textBaseline = 'top';
            lines.forEach((l, idx) => {
                vCtx.fillStyle = l.color;
                vCtx.fillText(l.text, bx + pad, by + pad / 2 + idx * lh);
            });
        }
    }

    function zoomAroundCenter(factor) {
        const s = getActiveSession();
        if (!s) return;
        const t = s.tab;
        const midX = (t.xMin + t.xMax) * 0.5;
        const newSpan = clamp((t.xMax - t.xMin) * factor, 0.0005, 360000);
        t.xMin = midX - newSpan * 0.5;
        t.xMax = midX + newSpan * 0.5;
        updateViewerCursorHUDs();
        viewerRender();
    }

    function fitSessionX() {
        const s = getActiveSession();
        if (!s) return;
        if (isTabOsc(s.tab)) {
            s.tab.xMin = 0;
            s.tab.xMax = Number(s.tab.osc.captureWindowSec) || s.initialView.xMax;
        } else if (s.series.length > 1) {
            s.tab.xMin = s.series[0].t;
            s.tab.xMax = Math.max(s.series[0].t + 0.01, s.series[s.series.length - 1].t);
        } else {
            s.tab.xMin = s.initialView.xMin;
            s.tab.xMax = s.initialView.xMax;
        }
        updateViewerCursorHUDs();
        viewerRender();
    }

    function fitSessionY() {
        const s = getActiveSession();
        if (!s || s.series.length === 0) return;
        const st = s.stats;
        const padV = Math.max(0.2, (st.maxV - st.minV) * 0.14);
        const padA = Math.max(0.05, (st.maxA - st.minA) * 0.14);
        s.tab.yMinV = Math.min(0, st.minV - padV);
        s.tab.yMaxV = Math.max(s.tab.yMinV + 0.5, st.maxV + padV);
        s.tab.yMinA = Math.min(0, st.minA - padA);
        s.tab.yMaxA = Math.max(s.tab.yMinA + 0.2, st.maxA + padA);
        s.tab.yMinW = 0;
        s.tab.yMaxW = Math.max(1, st.maxW * 1.15);
        updateViewerCursorHUDs();
        viewerRender();
    }

    function resetSessionView() {
        const s = getActiveSession();
        if (!s || !s.initialView) return;
        Object.assign(s.tab, s.initialView);
        updateViewerCursorHUDs();
        viewerRender();
    }

    // =========================================================================
    // 6. INTERACCIONES DE MOUSE + TÁCTIL (TELÉFONOS Y TABLETS)
    // =========================================================================
    if (viewerCanvas) {
        const hitTestCursor = (mx, my, rect, hitRadius) => {
            const s = getActiveSession();
            if (!s) return null;
            const margin = getPlotMargins(rect.width);
            const plotW = Math.max(10, rect.width - margin.left - margin.right);
            const plotH = Math.max(10, rect.height - margin.top - margin.bottom);
            if (s.vcurEnabled) {
                const x1 = margin.left + s.t1Ratio * plotW;
                const x2 = margin.left + s.t2Ratio * plotW;
                if (Math.abs(mx - x1) <= hitRadius) return 'vcur1';
                if (Math.abs(mx - x2) <= hitRadius) return 'vcur2';
            }
            if (s.hcurEnabled) {
                const y1 = margin.top + s.y1Ratio * plotH;
                const y2 = margin.top + s.y2Ratio * plotH;
                if (Math.abs(my - y1) <= hitRadius) return 'hcur1';
                if (Math.abs(my - y2) <= hitRadius) return 'hcur2';
            }
            return null;
        };

        const beginPan = (mx, my) => {
            const s = getActiveSession();
            if (!s) return;
            const t = s.tab;
            viewer.dragMode = 'pan';
            viewer.dragStart = {
                mx, my,
                xMin: t.xMin, xMax: t.xMax,
                yMinV: t.yMinV, yMaxV: t.yMaxV,
                yMinA: t.yMinA, yMaxA: t.yMaxA,
                yMinW: t.yMinW, yMaxW: t.yMaxW
            };
        };

        const applyPointerMove = (mx, my, rect) => {
            const s = getActiveSession();
            if (!s) return;
            const margin = getPlotMargins(rect.width);
            const plotW = Math.max(10, rect.width - margin.left - margin.right);
            const plotH = Math.max(10, rect.height - margin.top - margin.bottom);

            viewer.mouseX = mx;
            viewer.mouseY = my;

            if (viewer.dragMode === 'vcur1') {
                s.t1Ratio = clamp((mx - margin.left) / plotW, 0, 1);
                updateViewerCursorHUDs();
            } else if (viewer.dragMode === 'vcur2') {
                s.t2Ratio = clamp((mx - margin.left) / plotW, 0, 1);
                updateViewerCursorHUDs();
            } else if (viewer.dragMode === 'hcur1') {
                s.y1Ratio = clamp((my - margin.top) / plotH, 0, 1);
                updateViewerCursorHUDs();
            } else if (viewer.dragMode === 'hcur2') {
                s.y2Ratio = clamp((my - margin.top) / plotH, 0, 1);
                updateViewerCursorHUDs();
            } else if (viewer.dragMode === 'zoomBox' && viewer.zoomBox) {
                viewer.zoomBox.x2 = clamp(mx, margin.left, margin.left + plotW);
                viewer.zoomBox.y2 = clamp(my, margin.top, margin.top + plotH);
            } else if (viewer.dragMode === 'pan' && viewer.dragStart) {
                const dx = mx - viewer.dragStart.mx;
                const dy = my - viewer.dragStart.my;
                const st = viewer.dragStart;
                const dt = (dx / plotW) * (st.xMax - st.xMin);
                s.tab.xMin = st.xMin - dt;
                s.tab.xMax = st.xMax - dt;

                const dv = (dy / plotH) * (st.yMaxV - st.yMinV);
                const da = (dy / plotH) * (st.yMaxA - st.yMinA);
                const dw = (dy / plotH) * (st.yMaxW - st.yMinW);
                s.tab.yMinV = st.yMinV + dv; s.tab.yMaxV = st.yMaxV + dv;
                s.tab.yMinA = st.yMinA + da; s.tab.yMaxA = st.yMaxA + da;
                s.tab.yMinW = st.yMinW + dw; s.tab.yMaxW = st.yMaxW + dw;
                updateViewerCursorHUDs();
            }
            viewerRender();
        };

        // --- Eventos Mouse ---
        viewerCanvas.addEventListener('contextmenu', e => e.preventDefault());

        viewerCanvas.addEventListener('mousedown', e => {
            const s = getActiveSession();
            if (!s) return;
            const rect = viewerCanvas.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;

            if (e.button === 2) {
                viewer.dragMode = 'zoomBox';
                viewer.zoomBox = { x1: mx, y1: my, x2: mx, y2: my };
                return;
            }
            if (e.button !== 0) return;

            const cur = hitTestCursor(mx, my, rect, 10);
            if (cur) { viewer.dragMode = cur; return; }
            beginPan(mx, my);
        });

        window.addEventListener('mousemove', e => {
            const s = getActiveSession();
            if (!s) return;
            const rect = viewerCanvas.getBoundingClientRect();
            if (!viewer.dragMode && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) {
                return;
            }
            applyPointerMove(e.clientX - rect.left, e.clientY - rect.top, rect);
        });

        window.addEventListener('mouseup', () => {
            const s = getActiveSession();
            if (viewer.dragMode === 'zoomBox' && viewer.zoomBox && s) {
                const rect = viewerCanvas.getBoundingClientRect();
                const margin = getPlotMargins(rect.width);
                const plotW = Math.max(10, rect.width - margin.left - margin.right);
                const plotH = Math.max(10, rect.height - margin.top - margin.bottom);
                const zb = viewer.zoomBox;
                if (Math.abs(zb.x2 - zb.x1) > 10 && Math.abs(zb.y2 - zb.y1) > 10) {
                    const t = s.tab;
                    const rx1 = clamp((Math.min(zb.x1, zb.x2) - margin.left) / plotW, 0, 1);
                    const rx2 = clamp((Math.max(zb.x1, zb.x2) - margin.left) / plotW, 0, 1);
                    const ry1 = clamp((Math.min(zb.y1, zb.y2) - margin.top) / plotH, 0, 1);
                    const ry2 = clamp((Math.max(zb.y1, zb.y2) - margin.top) / plotH, 0, 1);
                    const xSpan = t.xMax - t.xMin;
                    t.xMin = t.xMin + rx1 * xSpan;
                    t.xMax = t.xMin + (rx2 - rx1) * xSpan;

                    const zoomY = (min, max) => {
                        const span = max - min;
                        return [max - ry2 * span, max - ry1 * span];
                    };
                    [t.yMinV, t.yMaxV] = zoomY(t.yMinV, t.yMaxV);
                    [t.yMinA, t.yMaxA] = zoomY(t.yMinA, t.yMaxA);
                    [t.yMinW, t.yMaxW] = zoomY(t.yMinW, t.yMaxW);
                    updateViewerCursorHUDs();
                }
                viewer.zoomBox = null;
                viewerRender();
            }
            viewer.dragMode = null;
            viewer.dragStart = null;
        });

        viewerCanvas.addEventListener('mouseleave', () => {
            if (!viewer.dragMode) {
                viewer.mouseX = -1;
                viewer.mouseY = -1;
                viewerRender();
            }
        });

        viewerCanvas.addEventListener('wheel', e => {
            const s = getActiveSession();
            if (!s) return;
            e.preventDefault();
            const rect = viewerCanvas.getBoundingClientRect();
            const margin = getPlotMargins(rect.width);
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;
            const plotW = Math.max(10, rect.width - margin.left - margin.right);
            const plotH = Math.max(10, rect.height - margin.top - margin.bottom);
            const factor = e.deltaY < 0 ? 0.85 : 1.18;
            const t = s.tab;

            if (!e.shiftKey) {
                const anchorX = clamp((mx - margin.left) / plotW, 0, 1);
                const pivotT = t.xMin + anchorX * (t.xMax - t.xMin);
                const newSpan = clamp((t.xMax - t.xMin) * factor, 0.0005, 360000);
                t.xMin = pivotT - anchorX * newSpan;
                t.xMax = t.xMin + newSpan;
            }
            if (e.shiftKey || e.ctrlKey) {
                const anchorY = clamp(1 - (my - margin.top) / plotH, 0, 1);
                const scaleAxis = (min, max) => {
                    const pivot = min + anchorY * (max - min);
                    const span = Math.max(0.01, (max - min) * factor);
                    return [pivot - anchorY * span, pivot + (1 - anchorY) * span];
                };
                [t.yMinV, t.yMaxV] = scaleAxis(t.yMinV, t.yMaxV);
                [t.yMinA, t.yMaxA] = scaleAxis(t.yMinA, t.yMaxA);
                [t.yMinW, t.yMaxW] = scaleAxis(t.yMinW, t.yMaxW);
            }
            updateViewerCursorHUDs();
            viewerRender();
        }, { passive: false });

        // --- Eventos Táctiles (1 dedo pan/cursor, 2 dedos pinch-zoom, doble toque reset) ---
        viewerCanvas.addEventListener('touchstart', e => {
            const s = getActiveSession();
            if (!s) return;
            e.preventDefault();
            const rect = viewerCanvas.getBoundingClientRect();

            if (e.touches.length === 2) {
                const t0 = e.touches[0];
                const t1 = e.touches[1];
                const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
                const midX = ((t0.clientX + t1.clientX) * 0.5) - rect.left;
                viewer.dragMode = 'pinch';
                viewer.pinchStart = {
                    dist: Math.max(10, dist),
                    midX,
                    xMin: s.tab.xMin,
                    xMax: s.tab.xMax
                };
                return;
            }

            if (e.touches.length === 1) {
                const now = Date.now();
                if (now - viewer.lastTapTime < 280) {
                    viewer.lastTapTime = 0;
                    resetSessionView();
                    return;
                }
                viewer.lastTapTime = now;

                const touch = e.touches[0];
                const mx = touch.clientX - rect.left;
                const my = touch.clientY - rect.top;
                viewer.mouseX = mx;
                viewer.mouseY = my;

                const cur = hitTestCursor(mx, my, rect, 24);
                if (cur) {
                    viewer.dragMode = cur;
                } else {
                    beginPan(mx, my);
                }
                viewerRender();
            }
        }, { passive: false });

        viewerCanvas.addEventListener('touchmove', e => {
            const s = getActiveSession();
            if (!s) return;
            e.preventDefault();
            const rect = viewerCanvas.getBoundingClientRect();

            if (e.touches.length === 2 && viewer.dragMode === 'pinch' && viewer.pinchStart) {
                const t0 = e.touches[0];
                const t1 = e.touches[1];
                const dist = Math.max(10, Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY));
                const scale = viewer.pinchStart.dist / dist;
                const margin = getPlotMargins(rect.width);
                const plotW = Math.max(10, rect.width - margin.left - margin.right);
                const anchorX = clamp((viewer.pinchStart.midX - margin.left) / plotW, 0, 1);
                const baseSpan = viewer.pinchStart.xMax - viewer.pinchStart.xMin;
                const pivotT = viewer.pinchStart.xMin + anchorX * baseSpan;
                const newSpan = clamp(baseSpan * scale, 0.0005, 360000);
                s.tab.xMin = pivotT - anchorX * newSpan;
                s.tab.xMax = s.tab.xMin + newSpan;
                updateViewerCursorHUDs();
                viewerRender();
                return;
            }

            if (e.touches.length === 1) {
                const touch = e.touches[0];
                applyPointerMove(touch.clientX - rect.left, touch.clientY - rect.top, rect);
            }
        }, { passive: false });

        viewerCanvas.addEventListener('touchend', e => {
            if (e.touches.length === 0) {
                viewer.dragMode = null;
                viewer.dragStart = null;
                viewer.pinchStart = null;
            }
        });
    }

    // =========================================================================
    // 7. GENERADORES DE SESIONES DEMO .JAAM (FORMATO REAL v1)
    // =========================================================================
    function createContinuousDemoJAAM() {
        const data = [];
        const totalSec = 24;
        const n = 960;
        for (let k = 0; k <= n; k++) {
            const t = (k / n) * totalSec;
            let v, i;
            if (t < 1.2) {
                const ramp = 1 - Math.exp(-t * 4.2);
                v = 12.1 * ramp;
                i = 2.4 * Math.exp(-Math.pow((t - 0.55) * 4, 2)) + 0.45 * ramp;
            } else if (t > 9 && t < 15.5) {
                v = 11.78 + Math.sin(t * 9) * 0.05;
                i = 1.85 + Math.sin(t * 7) * 0.08 + (t > 12 && t < 12.6 ? 0.62 : 0);
            } else {
                v = 12.06 + Math.sin(t * 4) * 0.03;
                i = 0.62 + Math.sin(t * 3) * 0.04;
            }
            const w = v * i;
            data.push({
                t: Number(t.toFixed(4)),
                vMin: v - 0.02, vMax: v + 0.02, vAvg: v,
                iMin: i - 0.01, iMax: i + 0.01, iAvg: i,
                wMin: w - 0.1, wMax: w + 0.1, wAvg: w
            });
        }
        return {
            format: 'power-jaam-session',
            version: 1,
            exportedAt: new Date().toISOString(),
            tab: {
                name: 'Arranque Fuente 12V',
                title: 'Prueba de Carga 12V · Arranque y Transitorio',
                colorV: '#ffff00',
                colorA: '#006aff',
                colorW: '#f02a23',
                showV: true,
                showA: true,
                showW: false,
                xMin: 0, xMax: 24,
                yMinV: 0, yMaxV: 15,
                yMinA: 0, yMaxA: 3,
                yMinW: 0, yMaxW: 35,
                simTime: 24,
                data,
                annotations: [
                    {
                        type: 'arrow',
                        color: '#ff5c5c',
                        lineWidth: 2,
                        locked: true,
                        points: [{ x: 0.2, y: 0.15 }, { x: 0.1, y: 0.25 }],
                        anchorPoints: [{ time: 3.6, voltage: 13.8 }, { time: 0.75, voltage: 12.2 }]
                    },
                    {
                        type: 'text',
                        color: '#ffd866',
                        fontSize: 13,
                        text: 'Pico de arranque (2.6A)',
                        locked: true,
                        points: [{ x: 0.22, y: 0.12 }],
                        anchorPoints: [{ time: 3.8, voltage: 14.3 }]
                    },
                    {
                        type: 'text',
                        color: '#6bb8ff',
                        fontSize: 13,
                        text: 'Carga nominal 1.85A',
                        locked: true,
                        points: [{ x: 0.45, y: 0.18 }],
                        anchorPoints: [{ time: 10.2, voltage: 13.5 }]
                    }
                ]
            }
        };
    }

    function createOscDemoJAAM() {
        const win = 0.01;
        const count = 400;
        const t = [], v = [], i = [], w = [];
        const freq = 500;
        for (let k = 0; k < count; k++) {
            const tk = (k / (count - 1)) * win;
            const cyc = (tk * freq) % 1;
            const vk = cyc < 0.5
                ? 5.04 + Math.exp(-cyc * 35) * 0.28 * Math.sin(cyc * 90)
                : 0.08 - Math.exp(-(cyc - 0.5) * 35) * 0.08;
            const ik = cyc < 0.5
                ? 1.42 * (1 - Math.exp(-cyc * 14)) + 0.18
                : 0.16 + 1.24 * Math.exp(-(cyc - 0.5) * 18);
            t.push(tk);
            v.push(vk);
            i.push(ik);
            w.push(vk * ik);
        }
        return {
            format: 'power-jaam-session',
            version: 1,
            exportedAt: new Date().toISOString(),
            tab: {
                name: 'OSC PWM 500Hz',
                title: 'Captura Modo Osciloscopio · PWM 5V @ 500Hz',
                colorV: '#ffff00',
                colorA: '#006aff',
                colorW: '#f02a23',
                showV: true,
                showA: true,
                showW: false,
                xMin: 0, xMax: win,
                yMinV: 0, yMaxV: 6,
                yMinA: 0, yMaxA: 2,
                yMinW: 0, yMaxW: 10,
                simTime: win,
                data: [],
                osc: {
                    mode: 'osc',
                    captureWindowSec: win,
                    triggerEnabled: true,
                    triggerMode: 'auto',
                    triggerSource: 'V',
                    triggerEdge: 'rising',
                    triggerLevel: 2.5,
                    triggerLevelV: 2.5,
                    triggerLevelA: 0.8,
                    triggerPosRatio: 0.5,
                    triggerState: 'TRIG',
                    measuredFreq: freq,
                    measuredPeriod: 1 / freq,
                    samples: { t, v, i, w }
                },
                annotations: []
            }
        };
    }

    // =========================================================================
    // 8. CARGA DE ARCHIVOS .JAAM Y CONTROLES DE LA BARRA
    // =========================================================================
    function handleFiles(fileList) {
        if (!fileList || fileList.length === 0) return;
        Array.from(fileList).forEach(file => {
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    addOrActivateSession(String(reader.result || ''), file.name, { silentStatus: false, replaceDemo: false });
                } catch (err) {
                    showViewerStatus(`❌ ${tr('msg_invalid')} ${file.name} — ${err.message || err}`, true);
                }
            };
            reader.onerror = () => {
                showViewerStatus(`❌ ${tr('msg_invalid')} ${file.name}`, true);
            };
            reader.readAsText(file);
        });
    }

    const dropzone = document.getElementById('jaam-dropzone');
    const fileInput = document.getElementById('jaam-file-input');
    const viewerShell = document.getElementById('jaam-viewer-shell');

    if (dropzone && fileInput) {
        dropzone.addEventListener('click', e => {
            if (e.target.closest('button')) return;
            fileInput.click();
        });
        dropzone.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInput.click();
            }
        });
        [dropzone, viewerShell].forEach(target => {
            if (!target) return;
            target.addEventListener('dragover', e => {
                e.preventDefault();
                dropzone.classList.add('is-dragover');
            });
            target.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
            target.addEventListener('drop', e => {
                e.preventDefault();
                dropzone.classList.remove('is-dragover');
                if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files);
            });
        });
        fileInput.addEventListener('change', () => {
            if (fileInput.files?.length) handleFiles(fileInput.files);
            fileInput.value = '';
        });
    }

    document.getElementById('btn-pick-jaam')?.addEventListener('click', () => fileInput?.click());
    document.getElementById('btn-demo-cont')?.addEventListener('click', () => {
        addOrActivateSession(JSON.stringify(createContinuousDemoJAAM()), 'Demo_Arranque_12V.jaam', { silentStatus: false, replaceDemo: true });
    });
    document.getElementById('btn-demo-osc')?.addEventListener('click', () => {
        addOrActivateSession(JSON.stringify(createOscDemoJAAM()), 'Demo_PWM_500Hz_OSC.jaam', { silentStatus: false, replaceDemo: true });
    });

    // Toggles de canales
    ['V', 'A', 'W'].forEach(ch => {
        const btn = document.getElementById(`v-toggle-${ch.toLowerCase()}`);
        btn?.addEventListener('click', () => {
            const s = getActiveSession();
            if (!s) return;
            const key = `show${ch}`;
            s[key] = !s[key];
            btn.classList.toggle('is-active', s[key]);
            viewerRender();
        });
    });

    // Zoom y ajuste rápido (muy cómodo en teléfono y PC)
    document.getElementById('v-zoom-in')?.addEventListener('click', () => zoomAroundCenter(0.75));
    document.getElementById('v-zoom-out')?.addEventListener('click', () => zoomAroundCenter(1.33));
    document.getElementById('v-fit-x')?.addEventListener('click', fitSessionX);
    document.getElementById('v-fit-y')?.addEventListener('click', fitSessionY);
    document.getElementById('v-reset-view')?.addEventListener('click', resetSessionView);

    // Cursores
    document.getElementById('v-toggle-vcur')?.addEventListener('click', e => {
        const s = getActiveSession();
        if (!s) return;
        s.vcurEnabled = !s.vcurEnabled;
        e.currentTarget.classList.toggle('is-active', s.vcurEnabled);
        updateViewerCursorHUDs();
        viewerRender();
    });

    document.getElementById('v-toggle-hcur')?.addEventListener('click', e => {
        const s = getActiveSession();
        if (!s) return;
        s.hcurEnabled = !s.hcurEnabled;
        e.currentTarget.classList.toggle('is-active', s.hcurEnabled);
        const axisBtn = document.getElementById('v-hcur-axis');
        if (axisBtn) {
            axisBtn.hidden = !s.hcurEnabled;
            axisBtn.textContent = `${tr('axis_prefix')} ${s.hcurAxis}`;
        }
        updateViewerCursorHUDs();
        viewerRender();
    });

    document.getElementById('v-hcur-axis')?.addEventListener('click', e => {
        const s = getActiveSession();
        if (!s) return;
        s.hcurAxis = s.hcurAxis === 'V' ? 'A' : 'V';
        e.currentTarget.textContent = `${tr('axis_prefix')} ${s.hcurAxis}`;
        updateViewerCursorHUDs();
        viewerRender();
    });

    // Notas y exportación (.PNG / .CSV / .JAAM / Fullscreen)
    document.getElementById('v-toggle-ann')?.addEventListener('click', e => {
        const s = getActiveSession();
        if (!s) return;
        s.showAnnotations = !s.showAnnotations;
        e.currentTarget.classList.toggle('is-active', s.showAnnotations);
        viewerRender();
    });

    document.getElementById('v-export-png')?.addEventListener('click', () => {
        const s = getActiveSession();
        if (!viewerCanvas || !s) return;
        viewerRender(false);
        const link = document.createElement('a');
        const base = s.fileName.replace(/\.[^.]+$/, '');
        link.download = `${base}.png`;
        link.href = viewerCanvas.toDataURL('image/png');
        link.click();
        viewerRender(true);
    });

    document.getElementById('v-export-csv')?.addEventListener('click', () => {
        const s = getActiveSession();
        if (!s) return;
        const rows = ['Tiempo(s),Voltaje(V),Corriente(A),Potencia(W)'];
        for (const p of s.series) {
            rows.push(`${p.t.toFixed(6)},${p.vAvg.toFixed(4)},${p.iAvg.toFixed(4)},${p.wAvg.toFixed(4)}`);
        }
        const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const base = s.fileName.replace(/\.[^.]+$/, '');
        link.download = `${base}.csv`;
        link.href = url;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    document.getElementById('v-download-jaam')?.addEventListener('click', () => {
        const s = getActiveSession();
        if (!s) return;
        const payload = s.rawSession && s.rawSession.format === 'power-jaam-session'
            ? s.rawSession
            : { format: 'power-jaam-session', version: 1, exportedAt: new Date().toISOString(), tab: s.tab };
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/octet-stream' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const base = s.fileName.replace(/\.[^.]+$/, '');
        link.download = `${base}.jaam`;
        link.href = url;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    document.getElementById('v-fullscreen')?.addEventListener('click', () => {
        if (!viewerShell) return;
        if (!document.fullscreenElement) viewerShell.requestFullscreen?.();
        else document.exitFullscreen?.();
    });

    // Copiar correo en el footer
    document.getElementById('btn-copy-email')?.addEventListener('click', async e => {
        const btn = e.currentTarget;
        try {
            await navigator.clipboard.writeText('powerjaamvzla@gmail.com');
            btn.textContent = tr('footer_copied');
            setTimeout(() => { btn.textContent = tr('footer_copy'); }, 1800);
        } catch {
            window.location.href = 'mailto:powerjaamvzla@gmail.com';
        }
    });

    // Selector de idioma del sitio
    document.getElementById('site-lang-select')?.addEventListener('change', e => {
        applyLanguage(e.target.value);
    });

    // ResizeObserver para redibujar al rotar el teléfono o cambiar pantalla completa
    if (viewerCanvas && typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(() => viewerRender()).observe(viewerCanvas.parentElement);
    }
    window.addEventListener('resize', () => viewerRender());

    // Arranque inicial
    applyLanguage('es');
    addOrActivateSession(JSON.stringify(createContinuousDemoJAAM()), 'Demo_Arranque_12V.jaam', { silentStatus: true, replaceDemo: true });
    requestAnimationFrame(drawHeroPreview);
})();
