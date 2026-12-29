/**
 * Ferretería Ukra — Carrito de Compras
 * Persiste en localStorage. Se inyecta en páginas de producto y catálogo.
 */
(function () {
  'use strict';

  const CART_KEY = 'ukra_cart';
  // Digital products: no shipping, delivered by a download link after payment.
  const DIGITAL = new Set(['pack-soldar-acero-inoxidable-electrodo-amperaje-excel', 'pack-rotomartillo-sds-plus-max-broca-arriendo-excel', 'pack-motor-porton-corredera-peso-cremallera-excel', 'pack-ablandador-filtros-agua-dureza-sarro-excel', 'pack-gas-refrigerante-split-fugas-recarga-excel', 'pack-cercos-madera-reja-postes-hormigon-excel', 'pack-liquido-frenos-dot-diagnostico-vencimiento-excel', 'pack-chimenea-gas-empotrada-nicho-ducto-consumo-excel', 'pack-estufa-pellet-potencia-ducto-consumo-excel', 'pack-alisado-hormigon-helicoptero-regla-horario-excel', 'pack-impermeabilizante-ladrillo-vista-litros-diagnostico-excel', 'pack-mampara-ducha-medidas-tipo-sellado-excel', 'pack-lampara-colgante-altura-fijacion-cables-excel', 'pack-porton-seccional-motor-medidas-cotizaciones-excel', 'pack-revestimiento-fachada-siding-fibrocemento-materiales-excel', 'pack-acoples-rapidos-racores-rosca-perfil-fugas-excel', 'pack-pvc-o-ppr-elegir-tuberia-presion-costos-excel', 'pack-iluminacion-exterior-lumenes-solar-ip-excel', 'pack-llave-mezcladora-compatibilidad-flexibles-instalacion-excel', 'pack-termometros-taller-emisividad-calibracion-excel', 'pack-casa-lista-segundo-piso-fierros-de-espera-excel', 'pack-segundo-piso-fierros-de-espera-peso-permiso-excel', 'pack-hidropack-estanque-hidroneumatico-configurador-3d', 'pack-puesta-a-tierra-configurador-3d', 'pack-codigo-colores-cables-configurador-3d', 'pack-bomba-de-calor-aerotermia-ahorro-estanque-excel', 'pack-tabique-metalcon-configurador-3d', 'pack-termitas-xilofagos-diagnostico-inspeccion-excel', 'pack-tablero-electrico-3d-asesor-ia', 'pack-tablero-electrico-configurador-3d', 'pack-cuadro-de-cargas-unilineal-checklist-te1', 'pack-codigo-de-colores-etiquetas-tablero-ric', 'pack-calculadora-techo-de-zinc-excel', 'pack-calculadora-consumo-soldadora-excel', 'pack-soldadura-con-estano-guia-visual-pdf', 'pack-calculadora-de-pastelones-excel', 'pack-regularizacion-ley-del-mono-checklist-dom', 'pack-calculadora-cemento-y-ladrillos-muro-excel', 'pack-dilucion-acido-muriatico-ladrillo-visto-excel', 'pack-comparador-ladrillo-fiscal-princesa-hormigon-celular-excel', 'pack-selector-remaches-pop-excel', 'pack-planilla-fosa-septica-test-percolacion-excel', 'pack-calculadora-radier-armado-malla-excel', 'pack-presupuesto-construccion-casa-excel', 'pack-diagnostico-bomba-agua-no-corta-excel', 'pack-enchufe-seguro-carga-circuito-excel', 'pack-galpon-metalico-dimensiones-cotizaciones-excel', 'pack-revision-enchufes-fase-neutro-tierra-excel', 'pack-calculadora-tabique-metalcon-excel', 'pack-ducha-electrica-circuito-seguro-excel', 'pack-hongos-humedad-diagnostico-repintado-excel', 'pack-muro-contencion-drenaje-supervision-excel', 'pack-impermeabilizacion-radier-capilaridad-excel', 'pack-goteras-techo-zinc-reparacion-mantencion-excel', 'pack-tablero-transferencia-ats-generador-excel', 'pack-tornillos-para-madera-calculadora-excel', 'pack-calefont-no-enciende-diagnostico-mantencion-excel', 'pack-malla-raschel-calculadora-estructura-excel', 'pack-ruido-bomba-agua-diagnostico-succion-excel', 'pack-luces-led-interior-auto-fusible-excel', 'pack-llave-de-paso-instalacion-materiales-excel', 'pack-destapar-canerias-diagnostico-mantencion-excel', 'pack-instalar-calefont-litros-tiro-cotizacion-excel', 'pack-puesta-a-tierra-diagnostico-medicion-excel', 'pack-membrana-asfaltica-techo-materiales-excel', 'pack-termofusion-ppr-tiempos-materiales-excel', 'pack-cubierta-cocina-material-medicion-excel', 'pack-grosor-cable-extension-seccion-caida-excel', 'pack-extractor-aire-bano-cocina-caudal-excel', 'pack-ascensor-salvaescaleras-elegir-cotizar-excel', 'pack-quincho-parrilla-dimensiones-materiales-excel', 'pack-ventanas-termopanel-medicion-valor-u-excel', 'pack-pasto-natural-siembra-semilla-riego-excel', 'pack-melamina-15-18-mm-repisas-despiece-excel', 'pack-termo-electrico-litros-circuito-instalacion-excel', 'pack-aumento-potencia-empalme-demanda-tramite-excel', 'pack-mascara-de-soldar-din-comparador-checklist-excel', 'pack-puerta-blindada-clase-rc-cotizaciones-excel', 'pack-regular-mascara-fotosensible-ajuste-diagnostico-excel', 'pack-control-cascos-de-obra-vencimiento-inspeccion-excel', 'pack-techumbre-pendiente-cerchas-ventilacion-excel', 'pack-puente-de-adherencia-estuco-hormigon-excel', 'pack-chalecos-reflectantes-clase-control-excel', 'pack-construir-piscina-presupuesto-cotizaciones-excel', 'pack-estanque-hidroneumatico-tamano-precarga-excel', 'pack-vidrios-inteligentes-ganancia-solar-ahorro-excel', 'pack-piso-flotante-materiales-instalacion-excel', 'pack-ingletadora-angulos-lista-de-corte-excel', 'pack-diferencial-diagnostico-fuga-circuitos-excel', 'pack-corte-piso-flotante-sin-astillar-excel', 'pack-acceso-vehicular-hormigon-adoquin-cubicacion-excel', 'pack-llaves-allen-torx-medidas-equivalencias-excel', 'pack-paneles-solares-dimensionamiento-ahorro-excel', 'pack-revestimiento-piedra-muros-materiales-excel', 'pack-estanque-agua-potable-capacidad-mantencion-excel', 'pack-muebles-cocina-modulos-planchas-herrajes-excel', 'pack-cambiar-cerradura-bombin-medida-diagnostico-excel', 'pack-multimetro-mediciones-ley-de-ohm-cat-excel', 'pack-bateria-careta-fotosensible-diagnostico-excel', 'pack-tv-ladrillo-hueco-anclajes-fuerza-altura-excel', 'pack-desbrozadora-orilladora-elegir-mezcla-mantencion-excel', 'pack-cordon-paralelo-corriente-artefactos-excel', 'pack-calzado-dielectrico-control-inspeccion-excel', 'pack-control-solar-ventanas-alero-roller-excel', 'pack-perforacion-recta-rpm-casquillo-excel', 'pack-selladores-rosca-teflon-estopa-excel', 'pack-alargadores-carga-carrete-comparar-excel', 'pack-ceramica-piso-materiales-trazado-excel', 'pack-juntas-dilatacion-ceramica-exterior-excel', 'pack-espina-de-pescado-ceramica-trazado-excel', 'pack-ceramica-pared-adhesivo-trazado-excel', 'pack-mantencion-piscina-cloro-ph-excel', 'pack-termosifon-solar-ahorro-instalacion-excel', 'pack-calefont-o-termo-costo-tamano-excel', 'pack-jacuzzi-spa-peso-circuito-agua-excel', 'pack-presion-caudal-agua-fugas-excel', 'pack-horno-empotrado-nicho-circuito-consumo-excel', 'pack-rodamientos-lavadora-diagnostico-repuesto-excel', 'pack-goteras-losa-concreto-diagnostico-materiales-excel', 'pack-puerta-corredera-medidas-herraje-excel', 'pack-radier-autonivelante-niveles-sacos-excel', 'pack-aislacion-cielo-raso-espesor-placas-excel', 'pack-aislacion-acustica-sellado-trasdosado-excel', 'pack-lana-aislante-vidrio-mineral-espesor-excel', 'pack-impermeabilizante-techo-materiales-plan-excel', 'pack-calculo-pintura-casa-litros-envases-excel', 'pack-consumo-estufa-gas-balon-costo-excel', 'pack-instalacion-estufa-lena-canon-materiales-excel', 'pack-aire-acondicionado-portatil-btu-consumo-excel', 'pack-instalacion-split-canerias-cotizacion-excel', 'pack-limpieza-evaporadores-mantencion-split-excel', 'pack-tragaluz-claraboya-tamano-tunel-excel', 'pack-riego-por-goteo-zonas-laterales-excel', 'pack-riego-por-aspersion-cesped-zonas-excel', 'pack-led-bajo-mueble-cocina-transformador-excel', 'pack-preparacion-sismica-anclaje-kit-excel', 'pack-bomba-filtro-piscina-caudal-excel', 'pack-sellado-ventanas-fugas-burletes-excel', 'pack-cableado-red-puntos-materiales-excel', 'pack-cambio-vidrio-ventana-medidas-excel', 'pack-perforar-sin-riesgo-detector-excel', 'pack-rejas-proteccion-ventanas-excel', 'pack-refuerzo-bisagras-puerta-excel', 'pack-closet-a-medida-modulos-excel', 'pack-camaras-seguridad-cobertura-disco-excel', 'pack-regulador-gas-balon-presiones-excel', 'pack-tarugos-pared-carga-tornillo-excel', 'pack-deshumidificador-litros-reales-consumo-excel', 'pack-hormigon-estampado-cubicacion-juntas-excel', 'pack-electrodos-selector-amperaje-consumo-excel', 'pack-escalera-peldanos-trazado-baranda-excel', 'pack-silicona-bano-selector-cartuchos-excel', 'pack-remodelacion-bano-presupuesto-materiales-excel', 'pack-sensor-movimiento-carga-ahorro-excel', 'pack-sello-verde-gas-inspeccion-checklist-excel', 'pack-fuga-llave-de-paso-diagnostico-reparacion-excel', 'pack-cartucho-monocomando-ficha-medidas-excel', 'pack-pistola-impacto-1-compresor-ruido-excel', 'pack-bomba-pozo-profundo-hmt-seleccion-excel', 'pack-net-billing-solar-tramite-boleta-retorno-excel', 'pack-instalacion-lavavajillas-hueco-conexiones-excel', 'pack-pergola-bioclimatica-medidas-viento-cotizaciones-excel', 'pack-elegir-generador-casa-cargas-comparador-excel', 'pack-cerradura-digital-compatibilidad-comparador-excel', 'pack-perfiles-metalcon-selector-recepcion-excel', 'pack-grietas-en-muros-ficha-monitoreo-excel', 'pack-sierra-inmersion-riel-comparador-excel', 'pack-mosquiteros-ventanas-medida-presupuesto-excel', 'pack-pintura-epoxica-pisos-galones-humedad-excel', 'pack-extintores-tipos-ds594-inventario-excel', 'pack-techar-terraza-policarbonato-pendiente-planchas-excel', 'pack-tapacantos-melamina-metros-rollos-plancha-excel', 'pack-arena-revoques-capas-cemento-curado-excel', 'pack-detectores-humo-ubicacion-vencimientos-excel', 'pack-lista-materiales-tablero-electrico-excel', 'pack-cerramiento-terraza-vanos-permisos-cotizaciones-excel', 'pack-separadores-baldosas-junta-cantidades-excel', 'pack-calefaccion-central-radiadores-losa-radiante-excel', 'pack-deck-de-madera-viguetas-tablas-tornillos-excel', 'pack-calefaccion-mas-barata-costo-kwh-comparador-excel', 'pack-kit-gasfiteria-herramientas-ppr-prueba-presion-excel', 'pack-careta-de-soldar-tono-din-comparador-excel', 'pack-careta-fotosensible-marcado-en379-prueba-excel', 'pack-elegir-soldadora-amperaje-ciclo-circuito-excel', 'pack-caldera-mural-potencia-acs-condensacion-excel', 'pack-recepcion-vivienda-nueva-inspeccion-acta-excel', 'pack-licuadora-olor-quemado-diagnostico-excel', 'pack-discos-esmeril-angular-rpm-vencimiento-excel', 'pack-videoportero-timbre-camara-wifi-cableado-excel', 'pack-lijas-secuencia-granos-madera-metal-pared-excel', 'pack-tabique-yeso-carton-tornillos-cargas-juntas-excel', 'pack-motosierra-elegir-cadena-mezcla-mantencion-excel', 'pack-bomba-recirculadora-caudal-retorno-temperatura-excel', 'pack-campana-extractora-caudal-ducto-altura-excel', 'pack-afilar-brocas-hss-rpm-simetria-galga-excel', 'pack-hervidor-electrico-material-tiempo-sarro-excel', 'pack-compresor-aire-caudal-estanque-electricidad-excel', 'pack-ventilador-techo-tamano-altura-anclaje-excel', 'pack-tira-led-12v-fuente-tramos-cable-excel', 'pack-hidrolavadora-presion-caudal-uso-excel', 'pack-dielectrico-vs-antiestatico-selector-compras-excel', 'pack-cocina-a-lena-modelo-lena-instalacion-excel', 'pack-cierrapuertas-hidraulico-tamano-ajuste-excel', 'pack-cerco-electrico-perimetro-letreros-ric11-excel', 'pack-caja-fuerte-hogar-selector-anclaje-inventario-excel', 'pack-pasto-sintetico-despiece-rollos-base-materiales-excel', 'pack-domotica-casa-inteligente-plan-compatibilidad-excel', 'pack-nivel-laser-selector-calibracion-trazado-excel', 'pack-papel-mural-rollos-rapport-panos-excel', 'pack-galpon-metalico-configurador-3d', 'pack-galpon-metalico-3d-asesor-ia', 'asesor-ia-galpones-implementacion-instalada']);
  const isDigital = slug => DIGITAL.has(slug);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // ── Cart data ─────────────────────────────────────────────────────

  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch { return []; }
  }

  function saveCart(cart) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  }

  // Units left per product (from /api/products). Unknown = no limit here; the
  // server checks stock again at checkout.
  const stockLeft = {};
  function rememberStock(p) {
    if (p && p.slug && Number.isInteger(p.stock)) stockLeft[p.slug] = p.stock;
  }
  function stockMsg(n) {
    return n === 1 ? 'Solo queda 1 unidad' : `Solo quedan ${n} unidades`;
  }

  function addToCart(product) {
    const cart = getCart();
    const idx = cart.findIndex(i => i.slug === product.slug);
    const left = stockLeft[product.slug];
    if (left !== undefined && (idx >= 0 ? cart[idx].quantity : 0) >= left) {
      showToast(left > 0 ? `${stockMsg(left)} y ya están en tu carrito` : 'Producto agotado');
      return;
    }
    if (idx >= 0) {
      cart[idx].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    saveCart(cart);
    updateBadge();
    showToast(`${product.name} agregado al carrito`);
  }

  function removeFromCart(slug) {
    const cart = getCart().filter(i => i.slug !== slug);
    saveCart(cart);
    updateBadge();
  }

  function updateQuantity(slug, qty) {
    const cart = getCart();
    const item = cart.find(i => i.slug === slug);
    if (item) {
      item.quantity = Math.max(1, qty);
      saveCart(cart);
    }
    updateBadge();
  }

  function clearCart() {
    try { localStorage.removeItem(CART_KEY); } catch {}
    updateBadge();
  }

  // Shipping settings: defaults, replaced by /api/shipping (set in /admin/).
  // The server recalculates shipping at checkout, so these only drive the display.
  // Flat rate by region (Región Metropolitana or the rest of Chile); no free shipping.
  const shippingCfg = { shipping_rm: 3990, shipping_regiones: 5990 };
  function shippingFor(region) {
    if (!region) return null;
    return /metropolitana/i.test(region) ? shippingCfg.shipping_rm : shippingCfg.shipping_regiones;
  }

  function cartTotal() {
    return getCart().reduce((s, i) => s + i.price * i.quantity, 0);
  }

  // Shipping only applies to physical products
  function physicalTotal() {
    return getCart().filter(i => !isDigital(i.slug)).reduce((s, i) => s + i.price * i.quantity, 0);
  }

  function cartCount() {
    return getCart().reduce((s, i) => s + i.quantity, 0);
  }

  // ── Format helpers ────────────────────────────────────────────────

  function fmt(n) {
    return '$' + n.toLocaleString('es-CL');
  }

  // ── Toast notification ────────────────────────────────────────────

  function showToast(msg) {
    let t = document.getElementById('ukra-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'ukra-toast';
      t.setAttribute('role', 'status');
      t.setAttribute('aria-live', 'polite');
      Object.assign(t.style, {
        position: 'fixed', bottom: '100px', right: '24px', zIndex: '10001',
        background: '#1e1b15', color: '#fff', padding: '14px 22px',
        borderRadius: '12px', fontFamily: 'Inter,system-ui,sans-serif',
        fontSize: '.9rem', fontWeight: '600', boxShadow: '0 8px 28px rgba(0,0,0,.25)',
        transform: 'translateY(20px)', opacity: '0', transition: 'all .3s ease',
        maxWidth: '320px', pointerEvents: 'none',
      });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    requestAnimationFrame(() => {
      t.style.opacity = '1';
      t.style.transform = 'translateY(0)';
    });
    clearTimeout(t._timer);
    t._timer = setTimeout(() => {
      t.style.opacity = '0';
      t.style.transform = 'translateY(20px)';
    }, 2500);
  }

  // ── Floating cart badge ───────────────────────────────────────────

  function createBadge() {
    if (document.getElementById('ukra-cart-btn')) return;
    const btn = document.createElement('a');
    btn.id = 'ukra-cart-btn';
    btn.href = '/checkout/';
    btn.setAttribute('aria-label', 'Ver carrito');
    btn.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg><span id="ukra-cart-count" style="position:absolute;top:-4px;right:-4px;background:#D9381E;color:#fff;font-size:.7rem;font-weight:800;min-width:20px;height:20px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-family:Inter,sans-serif">0</span>`;
    Object.assign(btn.style, {
      position: 'fixed', bottom: '96px', right: '24px', zIndex: '10000',
      width: '56px', height: '56px', borderRadius: '50%',
      background: '#D9381E', display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 4px 16px rgba(0,0,0,.2)', textDecoration: 'none',
      transition: 'transform .2s',
    });
    btn.onmouseenter = () => btn.style.transform = 'scale(1.08)';
    btn.onmouseleave = () => btn.style.transform = 'scale(1)';
    document.body.appendChild(btn);
    updateBadge();
  }

  function updateBadge() {
    const c = cartCount();
    const el = document.getElementById('ukra-cart-count');
    if (el) {
      el.textContent = c;
      el.style.display = c > 0 ? 'flex' : 'none';
    }
    document.querySelectorAll('.ukra-cart-n').forEach(n => {
      n.textContent = c;
      n.style.display = c > 0 ? 'inline-flex' : 'none';
    });
  }

  // ── Cart link in the top navigation menu ──────────────────────────

  function createNavCart() {
    if (document.querySelector('.ukra-nav-cart')) return;
    const list = document.querySelector('header nav ul');
    if (!list) return;
    if (!document.getElementById('ukra-nav-cart-css')) {
      const st = document.createElement('style');
      st.id = 'ukra-nav-cart-css';
      st.textContent = '.ukra-nav-cart{display:flex!important;align-items:center;gap:6px;white-space:nowrap}' +
        '.ukra-nav-cart svg{width:18px;height:18px;flex:none}' +
        '.ukra-nav-cart .ukra-cart-n{background:#D9381E;color:#fff;font-size:.7rem;font-weight:800;min-width:18px;height:18px;padding:0 5px;border-radius:99px;align-items:center;justify-content:center;line-height:1}' +
        '.ukra-nav-cart.ukra-nav-cart--icon .ukra-nav-cart-lbl{display:none}';
      document.head.appendChild(st);
    }
    const li = document.createElement('li');
    li.className = 'ukra-nav-cart-li';
    const a = document.createElement('a');
    a.href = '/checkout/';
    a.className = 'ukra-nav-cart';
    a.setAttribute('aria-label', 'Ver carrito');
    if (window.location.pathname.startsWith('/checkout')) a.setAttribute('aria-current', 'page');
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg><span class="ukra-nav-cart-lbl">Carrito</span><span class="ukra-cart-n" style="display:none">0</span>';
    li.appendChild(a);
    list.appendChild(li);
    updateBadge();
    // On desktop, if the label pushes the cart to a new menu row, show only the icon
    const fit = () => {
      a.classList.remove('ukra-nav-cart--icon');
      const first = list.firstElementChild;
      if (window.innerWidth <= 900 || !first || first === li) return;
      li.style.display = 'none';
      const base = first.getBoundingClientRect().top;
      li.style.display = '';
      const top = first.getBoundingClientRect().top;
      if (top - base > 8 || li.getBoundingClientRect().top - top > 8) a.classList.add('ukra-nav-cart--icon');
    };
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener('load', fit);
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 150); });
  }

  // ── Product page: parse JSON-LD and add button ────────────────────

  // fetch with a timeout so a slow API never blocks the page
  function fetchJSON(url, ms = 6000) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    return fetch(url, { signal: ctrl.signal })
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null)
      .finally(() => clearTimeout(t));
  }

  function initProductPage() {
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    let product = null;
    for (const s of scripts) {
      try {
        const d = JSON.parse(s.textContent);
        if (d['@type'] === 'Product') { product = d; break; }
      } catch {}
    }
    if (!product) return;

    const slug = window.location.pathname.split('/').filter(Boolean).pop();
    const info = {
      slug,
      name: product.name,
      price: parseInt(product.offers?.price || 0),
      image: Array.isArray(product.image) ? product.image[0] : product.image,
    };
    if (!info.price) return;

    function showPrice(price) {
      // Update displayed price on the page
      const priceStrong = document.querySelector('.price-panel strong');
      // Keeps the unit written on the page (e.g. "CLP/mes" in monthly packs).
      if (priceStrong) priceStrong.innerHTML = fmt(price) + ' <small>' + ((priceStrong.querySelector('small') || {}).textContent || 'CLP') + '</small>';
      // Update buy-box price if present
      document.querySelectorAll('.buy-box p strong').forEach(el => {
        const m = el.textContent.match(/\$[\d.,]+\s*(CLP.*)?$/);
        if (m) el.textContent = fmt(price) + ' ' + (m[1] || 'CLP');
      });
    }

    function createCartBtn(fullWidth, status) {
      const isAvailable = status === 'available';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-cart';
      if (isAvailable) {
        btn.innerHTML = '🛒 Agregar al carrito';
        Object.assign(btn.style, {
          background: '#1e1b15', color: '#fff', border: 'none', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          gap: '8px', padding: '13px 22px', borderRadius: '999px',
          fontWeight: '700', fontSize: '.88rem', transition: '.2s',
        });
        if (fullWidth) btn.style.width = '100%', btn.style.marginTop = '10px';
        btn.onmouseenter = () => { btn.style.background = '#333'; btn.style.transform = 'translateY(-1px)'; };
        btn.onmouseleave = () => { btn.style.background = '#1e1b15'; btn.style.transform = 'none'; };
        btn.onclick = (e) => { e.preventDefault(); addToCart({ ...info }); };
      } else {
        const label = status === 'agotado' ? '🔴 Producto Agotado' : '⚫ No Disponible';
        btn.innerHTML = label;
        btn.disabled = true;
        Object.assign(btn.style, {
          background: '#94a3b8', color: '#fff', border: 'none', cursor: 'not-allowed',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          gap: '8px', padding: '13px 22px', borderRadius: '999px',
          fontWeight: '700', fontSize: '.88rem', opacity: '.7',
        });
        if (fullWidth) btn.style.width = '100%', btn.style.marginTop = '10px';
      }
      return btn;
    }

    function setStatus(status) {
      document.querySelectorAll('.btn-cart').forEach(old => {
        old.replaceWith(createCartBtn(old.style.width === '100%', status));
      });
    }

    // 1) Show the cart buttons right away (assume available); the API only refines them.
    document.querySelectorAll('.action-row, .buy-box').forEach(container => {
      if (container.querySelector('.btn-cart')) return;
      container.appendChild(createCartBtn(false, 'available'));
    });
    document.querySelectorAll('.card .btn-wa').forEach(waBtn => {
      const card = waBtn.closest('.card');
      if (!card || card.querySelector('.btn-cart')) return;
      card.appendChild(createCartBtn(true, 'available'));
    });

    // 2) Refresh price/status of the currently selected product from the DB.
    let reqId = 0;
    function refreshFromDB() {
      const id = ++reqId;
      const forSlug = info.slug;
      fetchJSON(`/api/products?slug=${encodeURIComponent(forSlug)}`).then(d => {
        if (!d || id !== reqId || info.slug !== forSlug) return; // stale or failed: keep defaults
        rememberStock(d);
        if (d.price) { info.price = d.price; showPrice(d.price); }
        setStatus(d.status || 'available');
      });
    }

    // 3) Color/variant picker. Markup: <button class="variant-btn" data-slug data-name
    // data-image data-price data-param data-alt>. Each variant is its own DB product
    // (own SKU, price, status) but shares this page, so there is no duplicate URL.
    const vbtns = document.querySelectorAll('.variant-btn');
    function selectVariant(b, updateUrl) {
      vbtns.forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      info.slug = b.dataset.slug;
      info.name = b.dataset.name;
      info.image = b.dataset.image;
      info.price = parseInt(b.dataset.price) || info.price;
      showPrice(info.price);
      setStatus('available');
      const main = document.getElementById('mainShot');
      if (main && b.dataset.image) {
        main.src = b.dataset.image;
        if (b.dataset.alt) main.alt = b.dataset.alt;
        document.querySelectorAll('.thumbs button').forEach(t =>
          t.setAttribute('aria-current', t.dataset.src === b.dataset.image ? 'true' : 'false'));
      }
      const label = document.getElementById('variant-label');
      if (label) label.textContent = b.textContent.trim();
      if (updateUrl) {
        const url = b.dataset.param ? `?color=${b.dataset.param}` : location.pathname;
        history.replaceState(null, '', url);
      }
      refreshFromDB();
    }
    vbtns.forEach(b => b.addEventListener('click', () => selectVariant(b, true)));
    const wanted = new URLSearchParams(location.search).get('color');
    const pre = [...vbtns].find(b => b.dataset.param && b.dataset.param === wanted);
    if (pre) selectVariant(pre, false);
    else refreshFromDB();
  }

  // ── Catalog page: add mini-cart buttons to product cards ───────────

  async function initCatalogPage() {
    // Fetch all products status from DB
    let dbProducts = {};
    const data = await fetchJSON('/api/products');
    if (data) (data.products || []).forEach(p => { dbProducts[p.slug] = p; rememberStock(p); });

    document.querySelectorAll('.card-prod').forEach(card => {
      const link = card.querySelector('.card-prod-title a');
      const priceEl = card.querySelector('.card-prod-price');
      const imgEl = card.querySelector('.card-prod-media img');
      if (!link || !priceEl) return;

      const name = link.textContent.trim();
      const slug = link.getAttribute('href').split('/').filter(Boolean).pop();
      const dbProd = dbProducts[slug];
      const price = dbProd ? dbProd.price : parseInt(priceEl.textContent.replace(/[^\d]/g, ''));
      const image = imgEl ? imgEl.getAttribute('src') : '';
      const status = dbProd ? dbProd.status : 'available';
      if (!price) return;

      // Update displayed price if different from DB
      if (dbProd && dbProd.price) {
        priceEl.textContent = fmt(dbProd.price);
      }

      const media = card.querySelector('.card-prod-media');
      if (!media) return;
      media.style.position = 'relative';

      if (status === 'available') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'card-prod-cart-btn';
        btn.innerHTML = '🛒';
        btn.title = 'Agregar al carrito';
        Object.assign(btn.style, {
          position: 'absolute', top: '8px', right: '8px', zIndex: '5',
          width: '36px', height: '36px', borderRadius: '50%',
          background: '#D9381E', color: '#fff', border: 'none',
          fontSize: '1rem', cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,.15)', transition: '.2s',
        });
        btn.onmouseenter = () => btn.style.transform = 'scale(1.1)';
        btn.onmouseleave = () => btn.style.transform = 'scale(1)';
        btn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          addToCart({ slug, name, price, image });
        };
        media.appendChild(btn);
      } else {
        // Show "Agotado" badge
        const badge = document.createElement('span');
        badge.textContent = status === 'agotado' ? 'Agotado' : 'No disponible';
        Object.assign(badge.style, {
          position: 'absolute', top: '8px', right: '8px', zIndex: '5',
          background: status === 'agotado' ? '#ef4444' : '#64748b',
          color: '#fff', padding: '4px 12px', borderRadius: '999px',
          fontSize: '.72rem', fontWeight: '700', textTransform: 'uppercase',
        });
        media.appendChild(badge);
      }
    });
  }

  // ── Checkout page: render cart and form ────────────────────────────

  function initCheckoutPage() {
    const container = document.getElementById('checkout-cart');
    const form = document.getElementById('checkout-form');
    const totalEl = document.getElementById('checkout-total');
    const emptyEl = document.getElementById('checkout-empty');
    const contentEl = document.getElementById('checkout-content');
    if (!container) return;

    fetch('/api/shipping').then(r => r.ok ? r.json() : null).then(cfg => {
      if (!cfg) return;
      for (const k of ['shipping_rm', 'shipping_regiones']) {
        const n = parseInt(cfg[k]);
        if (!isNaN(n) && n >= 0) shippingCfg[k] = n;
      }
      render();
    }).catch(() => {});
    // Limit quantities to the units left.
    Promise.all(getCart().filter(i => !isDigital(i.slug)).map(i =>
      fetchJSON(`/api/products?slug=${encodeURIComponent(i.slug)}`).then(d => {
        if (!d) return;
        rememberStock(d.status === 'available' ? d : { slug: d.slug, stock: 0 });
        const item = getCart().find(x => x.slug === d.slug);
        const left = stockLeft[d.slug];
        if (item && left > 0 && item.quantity > left) updateQuantity(d.slug, left);
      })
    )).then(() => render());
    // Shipping depends on the region: recalculate when it changes.
    const regSel = document.getElementById('customer_region');
    if (regSel) regSel.addEventListener('change', () => render());

    function render() {
      const cart = getCart();
      if (!cart.length) {
        if (emptyEl) emptyEl.style.display = 'block';
        if (contentEl) contentEl.style.display = 'none';
        return;
      }
      if (emptyEl) emptyEl.style.display = 'none';
      if (contentEl) contentEl.style.display = 'block';

      container.innerHTML = cart.map(item => `
        <div class="cart-item" data-slug="${esc(item.slug)}">
          <img src="${esc(item.image)}" alt="${esc(item.name)}" width="80" height="80" style="object-fit:contain;background:#fff;border-radius:8px;border:1px solid #e2e8f0">
          <div class="cart-item-info">
            <strong>${esc(item.name)}</strong>${isDigital(item.slug) ? ' <small style="color:#16a34a;font-weight:700">· Descarga digital</small>' : ''}
            <span class="cart-item-price">${fmt(item.price)} × ${item.quantity} = ${fmt(item.price * item.quantity)}</span>
            <div class="cart-item-controls">
              <button type="button" class="qty-btn" data-action="minus">−</button>
              <span class="qty-val">${item.quantity}</span>
              <button type="button" class="qty-btn" data-action="plus">+</button>
              <button type="button" class="qty-btn remove" data-action="remove">✕ Quitar</button>
            </div>
            ${stockLeft[item.slug] !== undefined && item.quantity >= stockLeft[item.slug]
              ? `<small style="display:block;margin-top:6px;color:#b91c1c;font-weight:600">${stockLeft[item.slug] > 0 ? stockMsg(stockLeft[item.slug]) : 'Agotado: quítalo para poder pagar'}</small>` : ''}
          </div>
        </div>
      `).join('');

      const subtotal = cartTotal();
      const physical = cart.filter(i => !isDigital(i.slug));
      const digitalOnly = physical.length === 0;
      const regionEl = document.getElementById('customer_region');
      const region = regionEl ? regionEl.value : '';
      // null = region not chosen yet: the total shows without shipping until then.
      const shipping = digitalOnly ? 0 : shippingFor(region);
      // Digital-only orders don't need a delivery address
      ['customer_address', 'customer_comuna', 'customer_region'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const group = el.closest('.form-group');
        if (group) group.style.display = digitalOnly ? 'none' : '';
        el.required = !digitalOnly;
      });
      if (totalEl) totalEl.textContent = fmt(subtotal + (shipping || 0));
      if (typeof refreshPay === 'function') refreshPay(digitalOnly, subtotal + (shipping || 0));
      const subEl = document.getElementById('checkout-subtotal');
      const shipEl = document.getElementById('checkout-shipping');
      const hintEl = document.getElementById('ship-hint');
      if (subEl) subEl.textContent = fmt(subtotal);
      if (shipEl) shipEl.innerHTML = digitalOnly ? '<span class="free">No aplica</span>' : shipping === null ? '<small>Elige tu región</small>' : fmt(shipping);
      const noteEl = document.getElementById('ship-note');
      if (noteEl && digitalOnly) {
        noteEl.textContent = 'Producto digital: recibes el enlace de descarga apenas se confirme el pago.';
      } else if (noteEl) {
        noteEl.textContent = `Envío a la Región Metropolitana: ${fmt(shippingCfg.shipping_rm)}. Resto de las regiones: ${fmt(shippingCfg.shipping_regiones)}.`;
      }
      if (hintEl && digitalOnly) {
        hintEl.className = 'ship-hint';
        hintEl.textContent = '⬇️ Descarga inmediata después del pago';
      } else if (hintEl) {
        hintEl.style.display = shipping === null ? '' : 'none';
        hintEl.className = 'ship-hint pending';
        hintEl.textContent = '🚚 Elige tu región abajo para sumar el envío al total.';
      }

      // Bind controls
      container.querySelectorAll('.qty-btn').forEach(btn => {
        btn.onclick = () => {
          const slug = btn.closest('.cart-item').dataset.slug;
          const action = btn.dataset.action;
          const cart2 = getCart();
          const item = cart2.find(i => i.slug === slug);
          if (!item) return;
          if (action === 'minus' && item.quantity > 1) updateQuantity(slug, item.quantity - 1);
          else if (action === 'plus' && !(item.quantity >= stockLeft[slug])) updateQuantity(slug, item.quantity + 1);
          else if (action === 'remove') removeFromCart(slug);
          render();
        };
      });
    }

    // Payment methods: Mercado Pago shows up when it's configured; PayPal when
    // it's configured AND the cart has only digital products (charged in USD).
    let gateway = 'flow';
    let methods = null;
    const payBox = document.getElementById('pay-methods');
    const payBtn = form ? form.querySelector('button[type="submit"]') : null;
    const payNote = document.getElementById('secure-note-text');
    const PAY = {
      flow: ['Pagar con Flow', 'Pago seguro procesado por Flow.cl — Aceptamos tarjetas de crédito, débito y transferencia'],
      mercadopago: ['Pagar con Mercado Pago', 'Pago seguro procesado por Mercado Pago — Tarjetas de crédito, débito, saldo en Mercado Pago y cuotas'],
      paypal: ['Pagar con PayPal', 'Pago seguro procesado por PayPal — Se cobra en dólares (USD) al valor del dólar observado del día'],
    };
    const setGateway = g => {
      gateway = PAY[g] ? g : 'flow';
      if (payBtn && !payBtn.disabled) payBtn.textContent = PAY[gateway][0];
      if (payNote) payNote.textContent = PAY[gateway][1];
    };
    // While PayPal runs on sandbox credentials it only shows up for testing:
    // open /checkout/?paypal=prueba (remembered for this tab).
    let paypalPrueba = false;
    try {
      if (new URLSearchParams(location.search).get('paypal') === 'prueba') sessionStorage.setItem('paypal_prueba', '1');
      paypalPrueba = sessionStorage.getItem('paypal_prueba') === '1';
    } catch (e) {
      paypalPrueba = new URLSearchParams(location.search).get('paypal') === 'prueba';
    }
    function refreshPay(digitalOnly, total) {
      if (!payBox || !form || !methods) return;
      const ppOk = !!methods.paypal && digitalOnly && (!methods.paypal_sandbox || paypalPrueba);
      const avail = { flow: true, mercadopago: !!methods.mercadopago, paypal: ppOk };
      form.querySelectorAll('input[name="payment_method"]').forEach(r => {
        const label = r.closest('.pay-opt');
        if (label) label.style.display = avail[r.value] ? '' : 'none';
        if (!avail[r.value]) r.checked = false;
      });
      const usdEl = document.getElementById('paypal-usd');
      if (usdEl && avail.paypal && methods.paypal_usd_rate > 0) {
        const usd = Math.ceil(total / methods.paypal_usd_rate * (1 + (methods.paypal_recargo || 0) / 100) * 100) / 100;
        usdEl.textContent = `Cuenta PayPal o tarjeta · total US$${usd.toFixed(2).replace('.', ',')} (se cobra en dólares)`;
      }
      const shown = Object.keys(avail).filter(k => avail[k]);
      payBox.classList.toggle('on', shown.length > 1);
      let checked = form.querySelector('input[name="payment_method"]:checked');
      if (!checked) {
        checked = form.querySelector(`input[name="payment_method"][value="${avail.mercadopago ? 'mercadopago' : 'flow'}"]`);
        if (checked) checked.checked = true;
      }
      setGateway(shown.length > 1 && checked ? checked.value : 'flow');
    }
    render();
    if (payBox && form) {
      form.querySelectorAll('input[name="payment_method"]').forEach(r => { r.onchange = () => setGateway(r.value); });
      fetch('/api/payment-methods').then(r => r.ok ? r.json() : null).then(m => {
        if (!m) return;
        methods = m;
        render();
      }).catch(() => {});
    }

    // Form submit
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const cart = getCart();
        if (!cart.length) return;

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Procesando...';

        const payload = {
          customer_name: form.customer_name.value.trim(),
          customer_email: form.customer_email.value.trim(),
          customer_phone: form.customer_phone.value.trim(),
          customer_address: form.customer_address ? form.customer_address.value.trim() : '',
          customer_comuna: form.customer_comuna.value.trim(),
          customer_region: form.customer_region ? form.customer_region.value.trim() : '',
          items: cart,
          payment_method: gateway,
          paypal_prueba: gateway === 'paypal' && paypalPrueba,
        };

        try {
          const res = await fetch('/api/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await res.json();

          if (!res.ok) {
            throw new Error(data.error || 'Error al procesar la compra');
          }

          // Clear cart and redirect to the payment page (Flow or Mercado Pago)
          clearCart();
          window.location.href = data.paymentUrl;
        } catch (err) {
          alert(err.message || 'Error al conectar con el servidor. Intenta de nuevo.');
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      };
    }
  }

  // ── Order confirmation page ───────────────────────────────────────

  function initOrderPage() {
    const container = document.getElementById('order-detail');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const orderNum = params.get('order');
    const status = params.get('status');
    const error = params.get('error');
    const dl = params.get('dl');

    if (error) {
      container.innerHTML = `<div class="order-status error"><h2>Error en el pago</h2><p>No pudimos procesar tu pago. Por favor intenta de nuevo o contáctanos por WhatsApp.</p><a href="/checkout/" class="btn-back">Volver al carrito</a></div>`;
      return;
    }

    if (!orderNum) {
      container.innerHTML = `<p>No se encontró información de la orden.</p>`;
      return;
    }

    // Fetch order details
    fetch(`/api/order-status?order=${encodeURIComponent(orderNum)}`)
      .then(r => r.json())
      .then(data => {
        if (data.error) {
          container.innerHTML = `<p>${data.error}</p>`;
          return;
        }

        const statusLabels = {
          paid: { text: 'Pago confirmado', cls: 'success', icon: '✓' },
          pending: { text: 'Pago pendiente', cls: 'warning', icon: '⏳' },
          rejected: { text: 'Pago rechazado', cls: 'error', icon: '✕' },
          cancelled: { text: 'Pago cancelado', cls: 'error', icon: '✕' },
        };
        const s = statusLabels[data.status] || statusLabels.pending;

        container.innerHTML = `
          <div class="order-status ${s.cls}">
            <span class="order-icon">${s.icon}</span>
            <h2>${s.text}</h2>
            <p class="order-num">Orden: <strong>${esc(data.order_number)}</strong></p>
          </div>
          ${data.has_digital ? downloadBox(data, dl) : ''}
          ${data.asesor || data.recarga ? asesorBox(data, dl) : ''}
          ${data.servicio && data.status === 'paid' ? `<div style="margin:18px 0;padding:18px;border-radius:14px;border:2px solid #2563EB;background:#EFF6FF;text-align:center"><strong style="font-size:1.05rem">Implementación instalada</strong><p style="margin:8px 0 14px">Te contactaremos por WhatsApp para coordinar la instalación en tu cuenta de Cloudflare. Ten a mano tu logo, colores, datos de contacto y tus cuentas de Cloudflare y OpenRouter.</p><a href="https://wa.me/56993514970?text=${encodeURIComponent('Hola, pagué la implementación del Asesor IA de Galpones. Orden ' + data.order_number)}" target="_blank" rel="noopener" style="display:inline-block;background:#25D366;color:#fff;padding:12px 22px;border-radius:999px;font-weight:800;text-decoration:none">Escribir por WhatsApp</a></div>` : ''}
          <div class="order-products">
            <h3>Productos</h3>
            ${data.products.map(p => `
              <div class="order-product-row">
                <span>${p.slug === 'envio' ? esc(p.name) : `${esc(p.name)} × ${p.quantity}`}</span>
                <strong>${p.slug === 'envio' && !p.price ? 'Gratis' : fmt(p.price * p.quantity)}</strong>
              </div>
            `).join('')}
            <div class="order-total-row">
              <span>Total</span>
              <strong>${fmt(data.total)}</strong>
            </div>
            ${data.paypal_usd ? `<div class="order-product-row"><span>Cobrado en PayPal</span><strong>US$${esc(String(data.paypal_usd).replace('.', ','))}</strong></div>` : ''}
          </div>
          <p class="order-info">Cliente: ${esc(data.customer_name)}<br>Fecha: ${new Date(data.created_at).toLocaleDateString('es-CL', { year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit' })}</p>
          ${data.status === 'paid' && data.has_physical !== false ? '<p class="order-info success-msg">Te contactaremos por email para coordinar el envío.</p>' : ''}
          <a href="/productos/" class="btn-back">Seguir comprando</a>
        `;
      })
      .catch(() => {
        container.innerHTML = `<p>No se pudo cargar la orden. Intenta recargar la página.</p>`;
      });
  }

  function asesorBox(data, dl) {
    const box = 'margin:18px 0;padding:18px;border-radius:14px;border:2px solid #DC2626;background:#FEF2F2;text-align:center';
    const btn = 'display:inline-block;background:#DC2626;color:#fff;padding:13px 24px;border-radius:999px;font-weight:800;text-decoration:none';
    const list = data.asesores && data.asesores.length ? data.asesores : [{ name: 'Asesor IA de Galpones', path: '/asesor-ia-galpones/', compra: true }];
    if (data.renovacion) {
      const a = list[0];
      if (data.status === 'paid') return `<div style="${box}"><strong style="font-size:1.05rem">Renovación confirmada</strong><p style="margin:8px 0 14px">Tu ${a.name} suma 1 mes más de IA. Se activa al abrirlo.</p><a href="${a.path}" style="${btn}">💬 Volver al Asesor IA</a></div>`;
      if (data.status === 'pending') return `<div style="${box};border-color:#f59e0b;background:#fffbeb"><strong>Renovación en espera</strong><p style="margin:8px 0 14px">El mes se activa apenas se confirme el pago.</p><a href="${a.path}" style="${btn}">Volver al Asesor IA</a></div>`;
      return '';
    }
    if (data.recarga) {
      const a = list[0];
      if (data.status === 'paid') return `<div style="${box}"><strong style="font-size:1.05rem">Recarga confirmada</strong><p style="margin:8px 0 14px">Los tokens se suman a tu ${a.name} al abrirlo.</p><a href="${a.path}" style="${btn}">💬 Volver al Asesor IA</a></div>`;
      if (data.status === 'pending') return `<div style="${box};border-color:#f59e0b;background:#fffbeb"><strong>Recarga en espera</strong><p style="margin:8px 0 14px">Se acredita apenas se confirme el pago.</p><a href="${a.path}" style="${btn}">Volver al Asesor IA</a></div>`;
      return '';
    }
    if (data.status !== 'paid' || !dl) return '';
    return list.filter((a) => a.compra !== false).map((a) => {
      const href = `${a.path}#o=${encodeURIComponent(data.order_number)}&t=${encodeURIComponent(dl)}`;
      return `<div style="${box}"><strong style="font-size:1.05rem">Tu ${a.name} está activo</strong>
      <p style="margin:8px 0 14px">Ábrelo desde este botón. Incluye 1 mes de IA desde que lo abres; después lo renuevas desde el mismo asesor y, si no renuevas, sigues con el configurador 3D. El acceso queda guardado en tu navegador; en otro equipo vuelve a esta página o usa este enlace.</p>
      <a href="${href}" style="${btn}">💬 Abrir el ${a.name}</a>
      <p style="margin:12px 0 0;font-size:.85rem;color:#475569">El enlace es personal: no lo compartas.</p></div>`;
    }).join('');
  }

  function downloadBox(data, dl) {
    const box = 'margin:18px 0;padding:18px;border-radius:14px;border:2px solid #16a34a;background:#f0fdf4;text-align:center';
    if (!dl) {
      return `<div style="${box}"><strong>Descarga digital</strong><p style="margin:8px 0 0">Si no ves tu enlace de descarga, escríbenos por <a href="https://wa.me/56993514970">WhatsApp</a> con tu número de orden y te lo enviamos.</p></div>`;
    }
    const href = `/api/download?order=${encodeURIComponent(data.order_number)}&token=${encodeURIComponent(dl)}`;
    if (data.status === 'paid') {
      const names = data.products.filter(p => isDigital(p.slug)).map(p => esc(p.name)).join(' · ');
      return `<div style="${box}"><strong style="font-size:1.05rem">Tu descarga está lista</strong>
        <p style="margin:8px 0 14px">${names}</p>
        <a href="${href}" style="display:inline-block;background:#16a34a;color:#fff;padding:13px 24px;border-radius:999px;font-weight:800;text-decoration:none">⬇️ Descargar (.zip)</a>
        <p style="margin:12px 0 0;font-size:.85rem;color:#475569">Guarda esta página en favoritos: el enlace es personal y puedes volver a usarlo.</p></div>`;
    }
    if (data.status === 'pending') {
      return `<div style="${box};border-color:#f59e0b;background:#fffbeb"><strong>Descarga en espera</strong>
        <p style="margin:8px 0 14px">Tu descarga se habilita apenas se confirme el pago. Guarda esta página y vuelve a intentarlo en unos minutos.</p>
        <a href="${href}" style="display:inline-block;background:#1e1b15;color:#fff;padding:11px 20px;border-radius:999px;font-weight:700;text-decoration:none">Intentar descarga</a></div>`;
    }
    return '';
  }

  // ── "Agregar al carrito" buttons on any page (blog boxes, landings) ──
  // Markup: <button data-add-cart data-slug data-name data-price data-image>
  function initAddCartButtons() {
    document.querySelectorAll('[data-add-cart]').forEach(btn => {
      if (btn._ukraBound) return;
      btn._ukraBound = true;
      btn.addEventListener('click', e => {
        e.preventDefault();
        if (btn.dataset.items) {
          // Bundle button: data-items='[{"slug","name","price","image"}, ...]'
          let items = [];
          try { items = JSON.parse(btn.dataset.items); } catch {}
          items.filter(i => i.slug && parseInt(i.price)).forEach(i => addToCart({ slug: i.slug, name: i.name, price: parseInt(i.price), image: i.image || '' }));
          if (items.length) showToast(`${items.length} productos agregados al carrito`);
        } else {
          const price = parseInt(btn.dataset.price);
          if (!btn.dataset.slug || !price) return;
          addToCart({ slug: btn.dataset.slug, name: btn.dataset.name, price, image: btn.dataset.image || '' });
        }
        if (btn.dataset.goCheckout !== undefined) setTimeout(() => { location.href = '/checkout/'; }, 400);
      });
    });
  }

  // ── Blog: after some time reading (set in /admin/), suggest the article's pack ──

  async function initPackNudge() {
    const src = document.querySelector('button[data-add-cart][data-slug^="pack-"]');
    if (!src || !parseInt(src.dataset.price)) return;
    const slug = src.dataset.slug;
    const KEY = 'ukraPackNudge:' + slug;
    const SNOOZE = 3 * 864e5;
    try { if (Date.now() - Number(localStorage.getItem(KEY) || 0) < SNOOZE) return; } catch {}
    if (getCart().some(i => i.slug === slug)) return;
    // On/off and delay come from /admin/ (Ajustes); defaults: on, 30 s.
    const cfg = await fetchJSON('/api/site-config', 4000);
    if (cfg && cfg.pack_nudge === false) return;
    let DELAY = (cfg && cfg.pack_nudge_seconds > 0 ? cfg.pack_nudge_seconds : 30) * 1000;
    // Second notice: a centered window, counted from the moment the reader closes the first one.
    const second = !cfg || cfg.pack_nudge2 !== false;
    const DELAY2 = (cfg && cfg.pack_nudge2_seconds > 0 ? cfg.pack_nudge2_seconds : 30) * 1000;
    const head2 = (cfg && cfg.pack_nudge2_title) || '¿Te llevas el pack de este artículo?';
    const text2 = (cfg && cfg.pack_nudge2_text) || 'Planilla Excel, guía y checklist listos para usar. Lo descargas apenas pagas.';
    let stage = 1;

    const box = src.closest('section') || src.parentElement;
    const titleEl = box && box.querySelector('h2, h3');
    const title = (titleEl ? titleEl.textContent : src.dataset.name || '').trim();
    const link = (box && box.querySelector('a[href^="/producto/"]')) || null;
    const href = link ? link.getAttribute('href') : '/producto/' + slug;
    const price = parseInt(src.dataset.price);
    let shown = false, done = false, visibleMs = 0, last = Date.now();

    // Don't pop up while the reader is looking at the pack box itself.
    let boxInView = false;
    if (box && 'IntersectionObserver' in window) {
      new IntersectionObserver(es => { boxInView = es[0].isIntersecting; }, { threshold: 0.3 }).observe(box);
    }
    src.addEventListener('click', () => { done = true; remember(); });

    function remember() { try { localStorage.setItem(KEY, String(Date.now())); } catch {} }

    function tick() {
      if (shown || done) return;
      const now = Date.now();
      if (document.visibilityState === 'visible') visibleMs += now - last;
      last = now;
      const cookie = document.querySelector('.cookie-banner.visible');
      if (getCart().some(i => i.slug === slug)) { done = true; return; }
      if (visibleMs >= DELAY && !boxInView && !cookie) (stage === 1 ? show : showModal)();
      else setTimeout(tick, 2000);
    }
    document.addEventListener('visibilitychange', () => { last = Date.now(); });
    setTimeout(tick, 2000);

    function show() {
      shown = true;
      const st = document.createElement('style');
      st.textContent = `
.ukra-nudge{position:fixed;left:24px;bottom:24px;z-index:10001;width:360px;max-width:calc(100vw - 32px);background:#0F172A;color:#E2E8F0;border-radius:16px;box-shadow:0 18px 50px rgba(15,23,42,.35);padding:16px;font-family:Inter,system-ui,sans-serif;transform:translateY(24px);opacity:0;transition:transform .35s ease,opacity .35s ease}
.ukra-nudge.on{transform:none;opacity:1}
.ukra-nudge-x{position:absolute;top:8px;right:8px;width:32px;height:32px;border:none;border-radius:50%;background:rgba(255,255,255,.08);color:#CBD5E1;font-size:18px;line-height:1;cursor:pointer}
.ukra-nudge-x:hover{background:rgba(255,255,255,.16);color:#fff}
.ukra-nudge-row{display:flex;gap:12px;align-items:center;padding-right:28px}
.ukra-nudge img{width:76px;height:76px;border-radius:10px;object-fit:cover;flex-shrink:0;background:#fff}
.ukra-nudge-eb{margin:0 0 4px;font-size:.72rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#F59E0B}
.ukra-nudge-t{margin:0;font-size:.98rem;font-weight:800;line-height:1.3;color:#fff}
.ukra-nudge-p{margin:12px 0 10px;font-size:1.35rem;font-weight:900;color:#fff}
.ukra-nudge-p small{font-size:.75rem;font-weight:600;color:#94A3B8}
.ukra-nudge-buy{display:block;width:100%;border:none;border-radius:999px;background:#D9381E;color:#fff;font-weight:800;font-size:.95rem;padding:11px 16px;cursor:pointer}
.ukra-nudge-buy:hover{background:#B82A13}
.ukra-nudge-more{display:block;text-align:center;margin-top:8px;font-size:.85rem;font-weight:700;color:#F59E0B;text-decoration:none}
@media (max-width:600px){.ukra-nudge{left:8px;right:8px;bottom:8px;width:auto;max-width:none}}`;
      document.head.appendChild(st);
      const el = document.createElement('div');
      el.className = 'ukra-nudge';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-labelledby', 'ukra-nudge-t');
      el.innerHTML = `<button type="button" class="ukra-nudge-x" aria-label="Cerrar">×</button>
<div class="ukra-nudge-row"><img alt="" width="76" height="76">
<div><p class="ukra-nudge-eb">Pack digital para este artículo</p><p class="ukra-nudge-t" id="ukra-nudge-t"></p></div></div>
<p class="ukra-nudge-p">${fmt(price)} <small>CLP · descarga inmediata</small></p>
<button type="button" class="ukra-nudge-buy">⬇️ Comprar nuestro pack digital</button>
<a class="ukra-nudge-more">Ver qué incluye</a>`;
      el.querySelector('img').src = src.dataset.image || '';
      el.querySelector('.ukra-nudge-t').textContent = title;
      el.querySelector('.ukra-nudge-more').href = href;
      document.body.appendChild(el);
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
      const close = () => {
        remember(); el.classList.remove('on'); setTimeout(() => el.remove(), 400); document.removeEventListener('keydown', onKey);
        if (second && !done) { stage = 2; DELAY = DELAY2; visibleMs = 0; last = Date.now(); shown = false; setTimeout(tick, 2000); }
      };
      const onKey = e => { if (e.key === 'Escape') close(); };
      document.addEventListener('keydown', onKey);
      el.querySelector('.ukra-nudge-x').onclick = close;
      el.querySelector('.ukra-nudge-buy').onclick = () => { remember(); src.click(); };
      el.querySelector('.ukra-nudge-more').addEventListener('click', remember);
    }

    function showModal() {
      shown = true;
      const st = document.createElement('style');
      st.textContent = `
.ukra-modal-bg{position:fixed;inset:0;z-index:10002;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.6);opacity:0;transition:opacity .3s ease}
.ukra-modal-bg.on{opacity:1}
.ukra-modal{position:relative;width:440px;max-width:100%;max-height:calc(100vh - 32px);overflow:auto;background:#fff;color:#0F172A;border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.45);font-family:Inter,system-ui,sans-serif;text-align:center;transform:scale(.94) translateY(12px);transition:transform .3s ease}
.ukra-modal-bg.on .ukra-modal{transform:none}
.ukra-modal-x{position:absolute;top:10px;right:10px;width:36px;height:36px;border:none;border-radius:50%;background:rgba(15,23,42,.08);color:#334155;font-size:20px;line-height:1;cursor:pointer;z-index:1}
.ukra-modal-x:hover{background:rgba(15,23,42,.16);color:#0F172A}
.ukra-modal-img{display:block;width:100%;height:210px;object-fit:contain;background:#F1F5F9;border-radius:20px 20px 0 0}
.ukra-modal-in{padding:20px 24px 22px}
.ukra-modal-eb{margin:0 0 6px;font-size:.74rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#D9381E}
.ukra-modal-h{margin:0 0 8px;font-size:1.35rem;font-weight:900;line-height:1.25;color:#0F172A}
.ukra-modal-t{margin:0 0 6px;font-size:.95rem;font-weight:700;color:#334155}
.ukra-modal-txt{margin:0 0 12px;font-size:.92rem;line-height:1.5;color:#475569}
.ukra-modal-p{margin:0 0 14px;font-size:1.6rem;font-weight:900;color:#0F172A}
.ukra-modal-p small{font-size:.78rem;font-weight:600;color:#64748B}
.ukra-modal-buy{display:block;width:100%;border:none;border-radius:999px;background:#D9381E;color:#fff;font-weight:800;font-size:1rem;padding:13px 16px;cursor:pointer}
.ukra-modal-buy:hover{background:#B82A13}
.ukra-modal-more{display:inline-block;margin-top:10px;font-size:.88rem;font-weight:700;color:#D9381E;text-decoration:none}
.ukra-modal-no{display:block;margin:6px auto 0;border:none;background:none;font-size:.82rem;color:#64748B;cursor:pointer;text-decoration:underline}
@media (max-width:600px){.ukra-modal-img{height:160px}.ukra-modal-in{padding:16px 18px 18px}.ukra-modal-h{font-size:1.2rem}}`;
      document.head.appendChild(st);
      const bg = document.createElement('div');
      bg.className = 'ukra-modal-bg';
      bg.innerHTML = `<div class="ukra-modal" role="dialog" aria-modal="true" aria-labelledby="ukra-modal-h">
<button type="button" class="ukra-modal-x" aria-label="Cerrar">×</button>
<img class="ukra-modal-img" alt="">
<div class="ukra-modal-in"><p class="ukra-modal-eb">Pack digital para este artículo</p>
<p class="ukra-modal-h" id="ukra-modal-h"></p><p class="ukra-modal-t"></p><p class="ukra-modal-txt"></p>
<p class="ukra-modal-p">${fmt(price)} <small>CLP · descarga inmediata</small></p>
<button type="button" class="ukra-modal-buy">⬇️ Comprar nuestro pack digital</button>
<a class="ukra-modal-more">Ver qué incluye</a>
<button type="button" class="ukra-modal-no">No, gracias</button></div></div>`;
      const img = bg.querySelector('img');
      if (src.dataset.image) img.src = src.dataset.image; else img.remove();
      bg.querySelector('.ukra-modal-h').textContent = head2;
      bg.querySelector('.ukra-modal-t').textContent = title;
      bg.querySelector('.ukra-modal-txt').textContent = text2;
      bg.querySelector('.ukra-modal-more').href = href;
      const prevFocus = document.activeElement;
      document.body.appendChild(bg);
      requestAnimationFrame(() => requestAnimationFrame(() => bg.classList.add('on')));
      bg.querySelector('.ukra-modal-buy').focus({ preventScroll: true });
      const close = () => {
        remember(); done = true; bg.classList.remove('on'); setTimeout(() => bg.remove(), 350);
        document.removeEventListener('keydown', onKey);
        if (prevFocus && prevFocus.focus) try { prevFocus.focus({ preventScroll: true }); } catch {}
      };
      const onKey = e => { if (e.key === 'Escape') close(); };
      document.addEventListener('keydown', onKey);
      bg.addEventListener('click', e => { if (e.target === bg) close(); });
      bg.querySelector('.ukra-modal-x').onclick = close;
      bg.querySelector('.ukra-modal-no').onclick = close;
      bg.querySelector('.ukra-modal-buy').onclick = () => { close(); src.click(); };
      bg.querySelector('.ukra-modal-more').addEventListener('click', remember);
    }
  }


  // ── Physical product pages: "Síguenos en TikTok" after some time (set in /admin/) ──

  const TIKTOK_URL = 'https://www.tiktok.com/@ferreteriaukra';

  async function initTiktokNudge() {
    const slug = window.location.pathname.split('/').filter(Boolean).pop().replace(/\.html$/, '');
    if (!slug || isDigital(slug) || !document.querySelector('script[type="application/ld+json"]')) return;
    if (![...document.querySelectorAll('script[type="application/ld+json"]')].some(s => /"@type"\s*:\s*"Product"/.test(s.textContent))) return;
    const KEY = 'ukraTiktokNudge', FOLLOW = 'ukraTiktokFollow';
    try { if (Date.now() - Number(localStorage.getItem(FOLLOW) || 0) < 365 * 864e5) return; } catch {}
    // On/off, delay and days before showing it again come from /admin/ (Ajustes); defaults: on, 20 s, 7 days.
    const cfg = await fetchJSON('/api/site-config', 4000);
    if (cfg && cfg.tiktok_nudge === false) return;
    const DELAY = (cfg && cfg.tiktok_nudge_seconds > 0 ? cfg.tiktok_nudge_seconds : 20) * 1000;
    const DAYS = cfg && cfg.tiktok_nudge_days >= 0 ? cfg.tiktok_nudge_days : 7;
    try { if (DAYS > 0 && Date.now() - Number(localStorage.getItem(KEY) || 0) < DAYS * 864e5) return; } catch {}

    // Only time with the tab in view counts.
    let visibleMs = 0, last = Date.now(), shown = false;
    function tick() {
      if (shown) return;
      const now = Date.now();
      if (document.visibilityState === 'visible') visibleMs += now - last;
      last = now;
      if (visibleMs >= DELAY && !document.querySelector('.ukra-modal-bg')) show();
      else setTimeout(tick, 1000);
    }
    document.addEventListener('visibilitychange', () => { last = Date.now(); });
    setTimeout(tick, 1000);

    function show() {
      shown = true;
      const st = document.createElement('style');
      st.textContent = `
.ukra-tt{position:fixed;left:24px;bottom:24px;z-index:10001;width:340px;max-width:calc(100vw - 32px);background:#000;color:#fff;border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.4);padding:18px;font-family:Inter,system-ui,sans-serif;border:1px solid #27272a;transform:translateY(24px);opacity:0;transition:transform .35s ease,opacity .35s ease}
.ukra-tt.on{transform:none;opacity:1}
.ukra-tt-x{position:absolute;top:8px;right:8px;width:32px;height:32px;border:none;border-radius:50%;background:rgba(255,255,255,.1);color:#d4d4d8;font-size:18px;line-height:1;cursor:pointer}
.ukra-tt-x:hover{background:rgba(255,255,255,.2);color:#fff}
.ukra-tt-row{display:flex;gap:14px;align-items:center;padding-right:28px}
.ukra-tt-ico{width:54px;height:54px;border-radius:14px;background:#18181b;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.ukra-tt-ico svg{width:30px;height:30px;fill:#fff;filter:drop-shadow(-2px -2px 0 #25f4ee) drop-shadow(2px 2px 0 #fe2c55)}
.ukra-tt-h{margin:0;font-size:1.08rem;font-weight:800;line-height:1.25}
.ukra-tt-u{margin:2px 0 0;font-size:.88rem;font-weight:600;color:#a1a1aa}
.ukra-tt-p{margin:12px 0 14px;font-size:.9rem;line-height:1.45;color:#d4d4d8}
.ukra-tt-go{display:block;text-align:center;border-radius:999px;background:#fe2c55;color:#fff;font-weight:800;font-size:.95rem;padding:11px 16px;text-decoration:none}
.ukra-tt-go:hover{background:#e11d48}
.ukra-tt-no{display:block;width:100%;margin-top:8px;background:none;border:none;color:#a1a1aa;font-size:.85rem;font-weight:600;cursor:pointer;padding:4px}
@media (max-width:600px){.ukra-tt{left:8px;right:8px;bottom:8px;width:auto;max-width:none}}`;
      document.head.appendChild(st);
      const el = document.createElement('div');
      el.className = 'ukra-tt';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-labelledby', 'ukra-tt-h');
      el.innerHTML = `<button type="button" class="ukra-tt-x" aria-label="Cerrar">×</button>
<div class="ukra-tt-row"><div class="ukra-tt-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></div>
<div><p class="ukra-tt-h" id="ukra-tt-h">Síguenos en TikTok</p><p class="ukra-tt-u">@ferreteriaukra</p></div></div>
<p class="ukra-tt-p">Mira los videos de Ferretería Ukra y entérate de lo nuevo en la tienda.</p>
<a class="ukra-tt-go" href="${TIKTOK_URL}" target="_blank" rel="noopener">Seguir en TikTok</a>
<button type="button" class="ukra-tt-no">Ahora no</button>`;
      document.body.appendChild(el);
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
      const close = () => {
        try { localStorage.setItem(KEY, String(Date.now())); } catch {}
        el.classList.remove('on'); setTimeout(() => el.remove(), 400); document.removeEventListener('keydown', onKey);
      };
      const onKey = e => { if (e.key === 'Escape') close(); };
      document.addEventListener('keydown', onKey);
      el.querySelector('.ukra-tt-x').onclick = close;
      el.querySelector('.ukra-tt-no').onclick = close;
      el.querySelector('.ukra-tt-go').addEventListener('click', () => {
        try { localStorage.setItem(FOLLOW, String(Date.now())); } catch {}
        close();
      });
    }
  }

  // ── Init ──────────────────────────────────────────────────────────

  function init() {
    createBadge();
    createNavCart();
    initAddCartButtons();
    const path = window.location.pathname;
    if (path.startsWith('/producto/')) { initProductPage(); initTiktokNudge(); }
    if (path.startsWith('/productos')) initCatalogPage();
    if (path.startsWith('/checkout')) initCheckoutPage();
    if (path.startsWith('/orden')) initOrderPage();
    if (path.startsWith('/blog/')) initPackNudge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose for external use
  window.UkraCart = { getCart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount };
})();
