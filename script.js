// Datos de los planes
const planesData = {
    'esencial': {
        nombre: 'Esencial',
        precio: 69.00,
        seguroVidaNatural: '$200,000.00',
        seguroVidaAccidental: '$200,000.00',
        gastosFunerarios: '$35,000.00',
        title: 'Plan Esencial'
    },
    'esencial-plus': {
        nombre: 'Esencial+',
        precio: 119.00,
        seguroVidaNatural: '$500,000.00',
        seguroVidaAccidental: '$500,000.00',
        gastosFunerarios: '$50,000.00',
        title: 'Plan Esencial+'
    }
};

// Variables globales
let planActual = 'esencial-plus';
let cantidad = 50;

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Establecer fecha actual
    const fechaActual = new Date();
    const opciones = { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric' 
    };
    document.getElementById('currentDate').textContent = 
        fechaActual.toLocaleDateString('es-ES', opciones);
    
    // Configurar event listeners
    setupEventListeners();
    
    // Actualizar vista inicial
    actualizarVista();
});

function setupEventListeners() {
    // Botones de plan
    document.querySelectorAll('.plan-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos los botones
            document.querySelectorAll('.plan-btn').forEach(b => b.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Actualizar plan actual
            planActual = this.dataset.plan;
            
            // Actualizar vista
            actualizarVista();
        });
    });
    
    // Campo de cantidad
    document.getElementById('cantidad').addEventListener('input', function() {
        cantidad = parseInt(this.value) || 1;
        if (cantidad < 1) {
            cantidad = 1;
            this.value = 1;
        }
        if (cantidad > 1000) {
            cantidad = 1000;
            this.value = 1000;
        }
        actualizarCalculos();
    });
    
    // Botón de PDF
    document.getElementById('generatePDF').addEventListener('click', generarPDF);
}

function actualizarVista() {
    const plan = planesData[planActual];
    
    // Actualizar nombre del plan en la tabla
    document.getElementById('planName').textContent = plan.nombre;
    
    // Actualizar precio unitario
    document.getElementById('precioUnitario').textContent = `$${plan.precio.toFixed(2)}`;
    
    // Actualizar tarjeta del plan
    actualizarTarjetaPlan(plan);
    
    // Actualizar cálculos
    actualizarCalculos();
}

function actualizarTarjetaPlan(plan) {
    const planCard = document.getElementById('planCard');
    
    planCard.innerHTML = `
        <div class="plan-title">${plan.title}</div>
        <div class="plan-content">
            <img src="logo-pum-original-usuario.png" alt="PUM! Logo" class="plan-logo">
            
            <div class="coverage-section">
                <div class="coverage-title">
                    <span>Seguro de Vida</span>
                    <span>📋</span>
                </div>
                <ul class="coverage-list">
                    <li>Muerte Natural <span class="coverage-amount">${plan.seguroVidaNatural}</span></li>
                    <li>Muerte Accidental <span class="coverage-amount">${plan.seguroVidaAccidental}</span></li>
                    <li>Gastos Funerarios <span class="coverage-amount">${plan.gastosFunerarios}</span></li>
                </ul>
            </div>
            
            <div class="assistance-section">
                <div class="assistance-title">
                    <span>Asistencias</span>
                    <span>🌐</span>
                </div>
                <ul class="assistance-list">
                    <li>Estudio laboratorio</li>
                    <li>Limpieza dental</li>
                    <li>Examen de la vista</li>
                    <li>Dos envíos de ambulancia</li>
                </ul>
            </div>
        </div>
    `;
}

function actualizarCalculos() {
    const plan = planesData[planActual];
    const precioUnitario = plan.precio;
    
    // Calcular totales
    const totalLinea = precioUnitario * cantidad;
    const subtotal = totalLinea;
    const iva = subtotal * 0.16;
    const totalMensual = subtotal + iva;
    
    // Actualizar elementos en la página
    document.getElementById('totalLinea').textContent = `$${totalLinea.toLocaleString('es-MX', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('subtotal').textContent = `$${subtotal.toLocaleString('es-MX', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('iva').textContent = `$${iva.toLocaleString('es-MX', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('totalMensual').textContent = `$${totalMensual.toLocaleString('es-MX', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
}

function generarPDF() {
    // Obtener datos del formulario
    const contacto = document.getElementById('contacto').value || '';
    const empresa = document.getElementById('empresa').value || '';
    const correo = document.getElementById('correo').value || '';
    const telefono = document.getElementById('telefono').value || '';
    
    const plan = planesData[planActual];
    const precioUnitario = plan.precio;
    const totalLinea = precioUnitario * cantidad;
    const subtotal = totalLinea;
    const iva = subtotal * 0.16;
    const totalMensual = subtotal + iva;
    
    // Crear nuevo documento PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Configurar fuente
    doc.setFont('helvetica');
    
    // === HEADER SECTION ===
    // Fondo del header (gris claro)
    doc.setFillColor(248, 249, 250);
    doc.rect(0, 0, 210, 60, 'F');
    
    // Logo con fondo blanco (simulado)
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(20, 15, 60, 30, 3, 3, 'F');
    
    // Texto del logo
    doc.setFontSize(24);
    doc.setTextColor(0, 188, 212); // Celeste
    doc.text('PUM!', 25, 35);
    doc.setFontSize(8);
    doc.setTextColor(26, 54, 93); // Azul marino
    doc.text('PROTEGER | UNIFICAR | MEJORAR', 25, 42);
    
    // Información del header (derecha)
    doc.setFontSize(20);
    doc.setTextColor(26, 54, 93);
    doc.text('Cotización', 150, 25);
    doc.setFontSize(12);
    doc.setTextColor(102, 102, 102);
    const fecha = new Date().toLocaleDateString('es-ES');
    doc.text(fecha, 150, 35);
    doc.text('Modalidad de pago', 150, 42);
    doc.setTextColor(0, 0, 0);
    doc.text('Mensual', 150, 48);
    
    // Línea separadora
    doc.setDrawColor(224, 224, 224);
    doc.line(20, 60, 190, 60);
    
    // === DATOS DEL CLIENTE ===
    let yPos = 75;
    doc.setFontSize(16);
    doc.setTextColor(26, 54, 93);
    doc.text('Datos del cliente', 20, yPos);
    
    // Línea bajo el título
    doc.setDrawColor(0, 188, 212);
    doc.setLineWidth(2);
    doc.line(20, yPos + 2, 60, yPos + 2);
    doc.setLineWidth(0.5);
    
    yPos += 15;
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    
    // Grid de datos del cliente
    if (contacto) {
        doc.setTextColor(26, 54, 93);
        doc.text('Contacto:', 20, yPos);
        doc.setTextColor(0, 0, 0);
        doc.text(contacto, 50, yPos);
    }
    
    if (empresa) {
        doc.setTextColor(26, 54, 93);
        doc.text('Empresa:', 110, yPos);
        doc.setTextColor(0, 0, 0);
        doc.text(empresa, 140, yPos);
    }
    
    yPos += 10;
    
    if (correo) {
        doc.setTextColor(26, 54, 93);
        doc.text('Correo:', 20, yPos);
        doc.setTextColor(0, 0, 0);
        doc.text(correo, 50, yPos);
    }
    
    if (telefono) {
        doc.setTextColor(26, 54, 93);
        doc.text('Teléfono:', 110, yPos);
        doc.setTextColor(0, 0, 0);
        doc.text(telefono, 140, yPos);
    }
    
    yPos += 20;
    
    // === SELECTOR DE PLAN ===
    doc.setFontSize(16);
    doc.setTextColor(26, 54, 93);
    doc.text('Plan Seleccionado:', 20, yPos);
    
    yPos += 15;
    
    // Botón del plan seleccionado
    if (planActual === 'esencial') {
        doc.setFillColor(0, 188, 212);
        doc.roundedRect(20, yPos - 8, 50, 12, 2, 2, 'F');
        doc.setTextColor(255, 255, 255);
        doc.text('Esencial ($200,000)', 22, yPos - 2);
    } else {
        doc.setFillColor(0, 188, 212);
        doc.roundedRect(20, yPos - 8, 55, 12, 2, 2, 'F');
        doc.setTextColor(255, 255, 255);
        doc.text('Esencial+ ($500,000)', 22, yPos - 2);
    }
    
    yPos += 20;
    
    // === TABLA DE COTIZACIÓN ===
    // Header de tabla
    doc.setFillColor(26, 54, 93);
    doc.rect(20, yPos, 170, 12, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text('PLAN', 25, yPos + 8);
    doc.text('CANTIDAD', 60, yPos + 8);
    doc.text('PRECIO UNITARIO', 100, yPos + 8);
    doc.text('TOTAL', 150, yPos + 8);
    
    yPos += 12;
    
    // Fila de datos
    doc.setFillColor(255, 255, 255);
    doc.rect(20, yPos, 170, 12, 'F');
    doc.setDrawColor(224, 224, 224);
    doc.rect(20, yPos, 170, 12, 'S');
    
    doc.setTextColor(0, 0, 0);
    doc.text(plan.nombre, 25, yPos + 8);
    doc.text(cantidad.toString(), 65, yPos + 8);
    doc.text(`$${precioUnitario.toFixed(2)}`, 105, yPos + 8);
    doc.text(`$${totalLinea.toLocaleString('es-MX', {minimumFractionDigits: 2})}`, 150, yPos + 8);
    
    yPos += 25;
    
    // === SECCIÓN DE PLAN Y TOTALES ===
    // Tarjeta del plan (izquierda)
    doc.setFillColor(26, 54, 93);
    doc.roundedRect(20, yPos, 80, 80, 3, 3, 'F');
    
    // Título del plan
    doc.setFillColor(154, 230, 112); // Color verde #9AE670
    doc.roundedRect(20, yPos, 80, 15, 3, 3, 'F');
    doc.setTextColor(26, 54, 93);
    doc.setFontSize(14);
    doc.text(plan.title, 25, yPos + 10);
    
    // Contenido del plan
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(25, yPos + 20, 70, 55, 2, 2, 'F');
    
    // Logo pequeño en la tarjeta
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(30, yPos + 25, 25, 12, 2, 2, 'F');
    doc.setFontSize(10);
    doc.setTextColor(0, 188, 212);
    doc.text('PUM!', 32, yPos + 32);
    
    // Detalles del seguro
    doc.setFontSize(11);
    doc.setTextColor(26, 54, 93);
    doc.text('Seguro de Vida', 30, yPos + 42);
    
    doc.setFontSize(9);
    doc.setTextColor(0, 0, 0);
    doc.text(`• Muerte Natural    ${plan.seguroVidaNatural}`, 30, yPos + 48);
    doc.text(`• Muerte Accidental ${plan.seguroVidaAccidental}`, 30, yPos + 52);
    doc.text(`• Gastos Funerarios ${plan.gastosFunerarios}`, 30, yPos + 56);
    
    doc.setFontSize(10);
    doc.setTextColor(26, 54, 93);
    doc.text('Asistencias', 30, yPos + 62);
    doc.setFontSize(8);
    doc.setTextColor(0, 0, 0);
    doc.text('• Estudio laboratorio  • Limpieza dental', 30, yPos + 66);
    doc.text('• Examen de la vista   • Dos envíos ambulancia', 30, yPos + 70);
    
    // Sección de totales (derecha)
    const totalsX = 110;
    
    // Fondo de totales
    doc.setFillColor(248, 249, 250);
    doc.roundedRect(totalsX, yPos, 70, 40, 3, 3, 'F');
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    
    // Líneas de totales
    doc.text('SUBTOTAL', totalsX + 5, yPos + 10);
    doc.text(`$${subtotal.toLocaleString('es-MX', {minimumFractionDigits: 2})}`, totalsX + 45, yPos + 10);
    
    doc.text('IVA', totalsX + 5, yPos + 18);
    doc.text(`$${iva.toLocaleString('es-MX', {minimumFractionDigits: 2})}`, totalsX + 45, yPos + 18);
    
    // Línea separadora
    doc.setDrawColor(0, 188, 212);
    doc.setLineWidth(2);
    doc.line(totalsX + 5, yPos + 22, totalsX + 65, yPos + 22);
    doc.setLineWidth(0.5);
    
    // Total final
    doc.setFontSize(14);
    doc.setTextColor(26, 54, 93);
    doc.text('Total mensual', totalsX + 5, yPos + 32);
    doc.text(`$${totalMensual.toLocaleString('es-MX', {minimumFractionDigits: 2})}`, totalsX + 45, yPos + 32);
    
    // Datos de pago
    yPos += 50;
    doc.setFillColor(248, 249, 250);
    doc.roundedRect(totalsX, yPos, 70, 25, 3, 3, 'F');
    
    doc.setFontSize(10);
    doc.setTextColor(26, 54, 93);
    doc.text('Beneficiario:', totalsX + 5, yPos + 6);
    doc.setTextColor(0, 0, 0);
    doc.text('REBRIUM S.A. DE C.V.', totalsX + 30, yPos + 6);
    
    doc.setTextColor(26, 54, 93);
    doc.text('Institución:', totalsX + 5, yPos + 11);
    doc.setTextColor(0, 0, 0);
    doc.text('BBVA', totalsX + 30, yPos + 11);
    
    doc.setTextColor(26, 54, 93);
    doc.text('No. Cuenta:', totalsX + 5, yPos + 16);
    doc.setTextColor(0, 0, 0);
    doc.text('0123396789', totalsX + 30, yPos + 16);
    
    doc.setTextColor(26, 54, 93);
    doc.text('CLABE:', totalsX + 5, yPos + 21);
    doc.setTextColor(0, 0, 0);
    doc.text('012580001233967896', totalsX + 20, yPos + 21);
    
    // Guardar PDF
    const nombreArchivo = `Cotizacion_PUM_${plan.nombre}_${fecha.replace(/\//g, '-')}.pdf`;
    doc.save(nombreArchivo);
}

