// ========================================
// Variables Globales
// ========================================
let productsData = {
    products: [],
    categories: []
};
let currentFilter = 'all';

// ========================================
// Inicialización
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

async function initApp() {
    try {
      
        
        // Cargar datos de productos
        await loadProductsData();
        
        // Inicializar componentes
        initNavigation();
        initSmoothScroll();
        initFeaturedProducts();
        initCategories();
        initGallery();
        initModal();
        initNewsletterForm();
        initScrollAnimations();
        updateFooterYear();
        
        console.log('Aplicación inicializada correctamente');
    } catch (error) {
        console.error('Error al inicializar la aplicación:', error);
        showError('Error al cargar los datos. Por favor, recarga la página.');
    }
}

// ========================================
// Carga de Datos (Sistema Modular)
// ========================================
async function loadProductsData() {
    try {
        
        // 1. Cargar configuración de categorías
      
        const categoriesResponse = await fetch('data/categories.json');
        if (!categoriesResponse.ok) {
            throw new Error(`No se encontró data/categories.json (${categoriesResponse.status})`);
        }
        productsData.categories = await categoriesResponse.json();
      
        
        // 2. Cargar productos de cada categoría
      
        productsData.products = [];
        
        for (const category of productsData.categories) {
            try {
                const response = await fetch(category.dataFile);
                if (!response.ok) {
                    console.warn(`No se encontró ${category.dataFile}`);
                    continue;
                }
                const data = await response.json();
                
                // Agregar el ID de categoría a cada producto y filtrar disponibles
                const productsWithCategory = data.products
                    .filter(product => product.available !== false) // Solo productos disponibles
                    .map(product => ({
                        ...product,
                        category: category.id
                    }));
                
                productsData.products = productsData.products.concat(productsWithCategory);
            } catch (error) {
                console.error(`Error al cargar ${category.name}:`, error);
            }
        }
        
       
        
        if (productsData.products.length === 0) {
            throw new Error('No se pudieron cargar productos');
        }
        
    } catch (error) {
        console.error('Error al cargar productos:', error);
        throw error;
    }
}

// ========================================
// Navegación
// ========================================
function initNavigation() {
    const navToggle = document.querySelector('.navbar-toggler');
    const navMenu = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Cerrar menú al hacer click en un enlace (en móvil)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Cerrar el menú Bootstrap en móvil
            if (navMenu && navMenu.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navMenu);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
            
            // Actualizar enlace activo
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Cambiar estilo del header al hacer scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
        } else {
            header.style.boxShadow = 'var(--shadow-sm)';
        }
    });
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// Productos Destacados
// ========================================
function initFeaturedProducts() {
    if (!productsData || !productsData.products) {
        console.error('No hay datos de productos disponibles');
        return;
    }
    
    const featuredGrid = document.getElementById('featured-grid');
    if (!featuredGrid) return;
    
    // Filtrar productos destacados y disponibles
    const featuredProducts = productsData.products.filter(product => 
        product.featured === true && product.available !== false
    );
    
    featuredGrid.innerHTML = '';
    
    if (featuredProducts.length === 0) {
        featuredGrid.innerHTML = '<p class="error">No hay productos destacados disponibles</p>';
        return;
    }
    
    featuredProducts.forEach(product => {
        const card = createProductCard(product, true);
        featuredGrid.appendChild(card);
    });
}

// ========================================
// Categorías como Botones de Filtro
// ========================================
function initCategories() {
    if (!productsData || !productsData.categories) {
        console.error('No hay datos de categorías disponibles');
        return;
    }
    
    const categoryFilters = document.getElementById('category-filters');
    if (!categoryFilters) return;
    
    categoryFilters.innerHTML = '';
    
    // Botón "Todos"
    const allBtn = document.createElement('button');
    allBtn.className = 'category-btn active';
    allBtn.setAttribute('data-category', 'all');
    
    const totalCount = productsData.products.filter(p => p.available !== false).length;
    
    allBtn.innerHTML = `
        <i class="fas fa-th"></i>
        <span>Todos</span>
        <span class="category-count">${totalCount}</span>
    `;
    
    allBtn.addEventListener('click', () => {
        filterGallery('all');
        updateActiveButton('all');
    });
    
    categoryFilters.appendChild(allBtn);
    
    // Botones de categorías
    productsData.categories.forEach(category => {
        // Contar solo productos disponibles de esta categoría
        const productCount = productsData.products.filter(
            p => p.category === category.id && p.available !== false
        ).length;
        
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.setAttribute('data-category', category.id);
        
        btn.innerHTML = `
            <i class="${category.icon}"></i>
            <span>${category.name}</span>
            <span class="category-count">${productCount}</span>
        `;
        
        btn.addEventListener('click', () => {
            filterGallery(category.id);
            updateActiveButton(category.id);
        });
        
        categoryFilters.appendChild(btn);
    });
}

// Actualizar botón activo
function updateActiveButton(categoryId) {
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('data-category') === categoryId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// ========================================
// Galería
// ========================================
// Galería
// ========================================
function initGallery() {
    if (!productsData || !productsData.products) {
        console.error('No hay datos de productos disponibles');
        return;
    }
    
    renderGallery();
}

function renderGallery(filter = 'all') {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    
    // Solo productos disponibles
    let filteredProducts = productsData.products.filter(
        product => product.available !== false
    );
    
    // Aplicar filtro de categoría si no es 'all'
    if (filter !== 'all') {
        filteredProducts = filteredProducts.filter(
            product => product.category === filter
        );
    }
    
    if (filteredProducts.length === 0) {
        galleryGrid.innerHTML = '<p class="error">No se encontraron productos en esta categoría</p>';
        return;
    }
    
    filteredProducts.forEach((product, index) => {
        const card = createProductCard(product, false);
        card.style.animationDelay = `${index * 0.1}s`;
        galleryGrid.appendChild(card);
    });
}

function filterGallery(filter) {
    currentFilter = filter;
    renderGallery(filter);
}

// ========================================
// Crear Tarjeta de Producto
// ========================================
function createProductCard(product, showBadge = false) {
    const col = document.createElement('div');
    col.className = 'col';
    
    const colors = product.colors.map(color => 
        `<span class="color-dot" style="background-color: ${getColorHex(color)}" 
         title="${color}"></span>`
    ).join('');
    
    col.innerHTML = `
        <div class="card h-100 product-card-bootstrap fade-in" 
             data-category="${product.category}" 
             data-product-id="${product.id}"
             style="cursor: pointer;">
            ${showBadge ? '<div class="card-img-overlay p-2"><span class="badge bg-primary product-badge">Destacado</span></div>' : ''}
            <img src="${product.image}" 
                 class="card-img-top" 
                 alt="${product.name}" 
                 loading="lazy"
                 style="aspect-ratio: 3/4; object-fit: cover;"
                 onerror="this.src='https://via.placeholder.com/400x533/8b5cf6/ffffff?text=Imagen+No+Disponible'">
            <div class="card-body p-2">
                <h5 class="card-title product-name fs-6 mb-1">${product.name}</h5>
                <p class="card-text product-description small text-muted mb-2">${product.shortDescription || product.description}</p>
                <div class="product-colors d-flex gap-1 flex-wrap">${colors}</div>
            </div>
        </div>
    `;
    
    // Hacer click para ver imagen ampliada
    col.querySelector('.card').addEventListener('click', () => {
        openModal(product);
    });
    
    return col;
}

// ========================================
// Modal de Imagen
// ========================================
function initModal() {
    // El modal de Bootstrap no necesita inicialización especial
    // Cerrar con tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
            if (modal) {
                modal.hide();
            }
        }
    });
}

function openModal(product) {
    const modalElement = document.getElementById('productModal');
    const modalImage = document.getElementById('modal-image');
    const modalInfo = document.getElementById('modal-info');
    const modalInfoRight = document.getElementById('modal-info-right');
    const modalTitle = document.getElementById('modalProductName');
    
    if (!modalElement || !modalImage || !modalInfo || !modalTitle || !modalInfoRight) return;
    
    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalTitle.textContent = product.name;
    
    const colors = product.colors.map(color => 
        `<span class="color-dot" style="background-color: ${getColorHex(color)}" 
         title="${color}"></span>`
    ).join('');
    
    modalInfo.innerHTML = `
        <p class="product-description">${product.description}</p>
        <div class="d-flex align-items-center gap-2 mt-3">
            <span style="font-size: 0.9rem; color: var(--text-secondary); font-weight: 500;">Colores disponibles:</span>
            <div class="product-colors">${colors}</div>
        </div>
    `;
    
    modalInfoRight.innerHTML = `
        <div class="alert alert-info" style="font-size: 0.9rem;">
            <i class="fas fa-heart"></i> <strong>Este modelo puede ser tuyo tal cual lo ves, o podemos personalizarlo especialmente para ti.</strong> 
            Escríbeme para consultar precio, elegir colores, agregar detalles únicos y conocer el tiempo de entrega. Creemos algo especial para tu Barbie.
        </div>
    `;
    
    // Configurar el formulario de solicitud
    const requestForm = document.getElementById('request-form');
    const requestMessage = document.getElementById('request-message');
    const sendEmailBtn = document.getElementById('send-email-btn');
    
    // Establecer mensaje por defecto
    requestMessage.value = `Hola, me enamore de "${product.name}". ¿Está disponible? Me encantaría saber el precio y cuánto tarda. Espero tu respuesta.`;
    
    // Manejar envío por WhatsApp
    requestForm.onsubmit = (e) => {
        e.preventDefault();
        const message = requestMessage.value.trim();
        
        if (message) {
            // Crear URL de WhatsApp con el mensaje personalizado
            const whatsappNumber = '5930939304413'; // Ecuador: +593 0939304413
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            // Abrir WhatsApp en una nueva ventana
            window.open(whatsappUrl, '_blank');
            
            // Cerrar el modal después de un pequeño retraso
            setTimeout(() => {
                const modal = bootstrap.Modal.getInstance(modalElement);
                if (modal) {
                    modal.hide();
                }
            }, 500);
        }
    };
    
    // Manejar envío por Email
    if (sendEmailBtn) {
        sendEmailBtn.onclick = () => {
            const message = requestMessage.value.trim();
            
            if (message) {
                // Crear URL de mailto
                const email = 'rmvz845@gmail.com';
                const subject = encodeURIComponent(`Me encantó ${product.name}`);
                const body = encodeURIComponent(message);
                const mailtoUrl = `mailto:${email}?subject=${subject}&body=${body}`;
                
                // Abrir cliente de correo
                window.location.href = mailtoUrl;
                
                // Cerrar el modal después de un pequeño retraso
                setTimeout(() => {
                    const modal = bootstrap.Modal.getInstance(modalElement);
                    if (modal) {
                        modal.hide();
                    }
                }, 500);
            }
        };
    }
    
    // Usar Bootstrap Modal
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
}

function closeModal() {
    const modalElement = document.getElementById('productModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) {
        modal.hide();
    }
}

// ========================================
// Utilidades
// ========================================
function getCategoryName(categoryId) {
    if (!productsData || !productsData.categories) return categoryId;
    
    const category = productsData.categories.find(cat => cat.id === categoryId);
    return category ? category.name : categoryId;
}

function getColorHex(color) {
    // Los colores vienen directamente en formato hexadecimal o gradiente desde cada JSON
    if (color.startsWith('#') || color.startsWith('linear-gradient')) {
        return color;
    }
    
    // Color por defecto si no es un formato válido
    return '#8b5cf6';
}

// ========================================
// Newsletter
// ========================================
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]').value;
            
            if (email) {
                // Aquí puedes integrar con un servicio de email marketing
                alert(`¡Gracias por suscribirte! Te enviaremos nuestras novedades a ${email}`);
                form.reset();
            }
        });
    }
}

// ========================================
// Animaciones de Scroll
// ========================================
function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        }
    );
    
    // Observar elementos que deben animarse
    const animatedElements = document.querySelectorAll('.fade-in');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// ========================================
// Manejo de Errores
// ========================================
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = message;
    
    // Añadir después del hero
    const hero = document.querySelector('.hero');
    if (hero && hero.nextSibling) {
        hero.parentNode.insertBefore(errorDiv, hero.nextSibling);
    }
}

// ========================================
// Funciones de Ayuda para Desarrollo
// ========================================

// Función para agregar un nuevo producto (usar en consola)
function addProduct(categoryId, productData) {
    const category = productsData.categories.find(cat => cat.id === categoryId);
    if (!category) {
        console.error(`Categoría "${categoryId}" no encontrada`);
        console.log('Categorías disponibles:', productsData.categories.map(c => c.id));
        return;
    }
    
    console.log(`Para agregar un producto a la categoría "${category.name}", agrega este objeto al archivo ${category.dataFile}:`);
    console.log(JSON.stringify(productData, null, 2));
}

// Función para ver todos los productos cargados (usar en consola)
function showProducts() {
    if (productsData && productsData.products) {
        console.table(productsData.products.map(p => ({
            id: p.id,
            nombre: p.name,
            categoría: getCategoryName(p.category),
            colores: p.colors.join(', '),
            destacado: p.featured ? '' : ''
        })));
    } else {
        console.error('No hay productos cargados');
    }
}

// Función para ver todas las categorías (usar en consola)
function showCategories() {
    if (productsData && productsData.categories) {
        console.table(productsData.categories.map(c => ({
            id: c.id,
            nombre: c.name,
            archivo: c.dataFile,
            productos: productsData.products.filter(p => p.category === c.id).length
        })));
    } else {
        console.error('No hay categorías cargadas');
    }
}

// ========================================
// Actualizar año del footer automáticamente
// ========================================
function updateFooterYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
        console.log(`Año actualizado a: ${new Date().getFullYear()}`);
    }
}

// Exponer funciones útiles para desarrollo
window.devTools = {
    addProduct,
    showProducts,
    showCategories,
    filterGallery,
    getProductsData: () => productsData
};
