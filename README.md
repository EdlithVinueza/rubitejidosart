#  Vestidos Mágicos - Catálogo Online de Vestidos Tejidos para Barbie

Sitio web profesional y responsive para promocionar y vender vestidos tejidos a mano para muñecas Barbie. Sistema modular 100% dinámico con interfaz moderna y fácil de mantener sin tocar código.

> **Desarrollado por:** Edlith Vinueza |  Programadora

---

##  Tabla de Contenidos

- [Características](#-características)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Cómo Agregar Productos](#-cómo-agregar-productos)
- [Cómo Crear Nueva Categoría](#-cómo-crear-nueva-categoría)
- [Cómo Desactivar un Producto](#-cómo-desactivar-un-producto)
- [Cómo Eliminar un Producto](#-cómo-eliminar-un-producto)
- [Mensajes Personalizados](#-mensajes-personalizados)
- [Variables CSS y Colores](#-variables-css-y-colores)
- [Desarrollo](#-desarrollo)

---

##  Características

- **Sistema Modular 100% Dinámico**: Agrega categorías y productos sin tocar código
- **Bootstrap 5**: Framework responsive profesional
- **Colores en Hexadecimal**: Cada producto define sus colores directamente
- **Galería Filtrable**: Filtros dinámicos por categorías
- **WhatsApp y Email Personalizados**: Contacto directo desde cada producto
- **Productos Destacados**: Sección especial para productos seleccionados
- **Responsive Design**: Optimizado para móviles, tablets y escritorio

---

##  Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño moderno con variables CSS
- **JavaScript ES6+**: Sistema modular
- **Bootstrap 5.3**: Framework responsive
- **Font Awesome 6.4.0**: Iconos profesionales
- **Google Fonts**: Playfair Display y Poppins

---

##  Estructura del Proyecto

```
Pagina/
├── index.html                     # Página principal
├── css/
│   └── styles.css                 # Estilos personalizados
├── js/
│   └── main.js                    # Lógica de la aplicación
├── data/                          # Sistema modular de datos
│   ├── categories.json            # Configuración de categorías
│   ├── naturaleza-flores.json     # Productos: Naturaleza y Flores
│   ├── paisajes-horizontes.json   # Productos: Paisajes y Horizontes
│   ├── gala-elegancia.json        # Productos: Gala y Elegancia
│   ├── peliculas.json             # Productos: Inspiración de Películas
│   └── otros-disenos.json         # Productos: Otros Diseños
├── images/                        # Imágenes de productos
│   ├── gala_elegancia/
│   ├── naturaleza_flores/
│   ├── paisajes_horizontes/
│   ├── peliculas/
│   ├── otros_disenos/
│   └── logo/
└── README.md                      # Este archivo
```

### Orden y Estructura de JSON

**1. Archivo `data/categories.json`**

Define todas las categorías (el orden determina cómo aparecen en la web):

```json
[
  {
    "id": "naturaleza-flores",
    "name": "Naturaleza y Flores",
    "description": "Vestidos inspirados en jardines y flores",
    "icon": "fa-leaf",
    "dataFile": "data/naturaleza-flores.json"
  }
]
```

**2. Archivos de productos** (ej: `data/gala-elegancia.json`)

Cada categoría tiene su archivo con productos (el orden determina cómo aparecen en la galería):

```json
{
  "products": [
    {
      "id": 1,
      "name": "Gala Imperial",
      "shortDescription": "Elegancia imperial tejida",
      "description": "Vestido de gala con cuello halter...",
      "colors": ["#FFD700", "#FFFDD0", "#FFFFFF"],
      "image": "images/gala_elegancia/gala-imperial.jpg",
      "featured": true,
      "available": true
    }
  ]
}
```

**Campos del producto:**
- `id`: Número único
- `name`: Nombre del vestido
- `colors`: Array de colores hexadecimales
- `image`: Ruta de la imagen
- `featured`: Si es destacado (opcional, por defecto false)
- `available`: Si está disponible (opcional, por defecto true)

---

## Cómo Agregar Productos

### Paso a Paso

1. **Guarda la imagen** en la carpeta correspondiente:
   - Ejemplo: `images/gala_elegancia/vestido-nueva.jpg`
   - Usa nombres sin espacios (usa guiones: `-`)

2. **Abre el archivo JSON** de la categoría:
   - Naturaleza y Flores: `data/naturaleza-flores.json`
   - Paisajes: `data/paisajes-horizontes.json`
   - Gala: `data/gala-elegancia.json`
   - Películas: `data/peliculas.json`
   - Otros: `data/otros-disenos.json`

3. **Agrega el producto** al final del array (no olvides la coma):

```json
{
  "id": 6,
  "name": "Noche Estrellada",
  "shortDescription": "Sofisticación en azul medianoche",
  "description": "Vestido de gala en azul con detalles plateados",
  "colors": ["#191970", "#C0C0C0", "#000080"],
  "image": "images/gala_elegancia/noche-estrellada.jpg",
  "featured": false,
  "available": true
}
```

4. **Guarda y recarga** el navegador (F5)

### Campos del Producto

- **id**: Siguiente número disponible
- **name**: Nombre del vestido
- **colors**: Array de colores hexadecimales (ej: `["#FF0000", "#FFFFFF"]`)
- **image**: Ruta completa de la imagen
- **featured**: `true` para destacados, `false` para normal
- **available**: `true` para mostrar, `false` para ocultar


##  Cómo Crear Nueva Categoría

1. **Crea carpeta de imágenes**: `images/nueva_categoria/`

2. **Crea archivo JSON**: `data/nueva-categoria.json`
   ```json
   {
     "products": [
       {
         "id": 1,
         "name": "Primer Vestido",
         "colors": ["#FFD700"],
         "price": 5.00,
         "image": "images/nueva_categoria/vestido-1.jpg",
         "featured": false,
         "available": true
       }
     ]
   }
   ```

3. **Registra en `data/categories.json`**:
   ```json
   [
     {
       "id": "nueva-categoria",
       "name": "Nueva Categoría",
       "description": "Descripción de la categoría",
       "icon": "fa-star",
       "dataFile": "data/nueva-categoria.json"
     }
   ]
   ```

4. **Guarda y recarga** (F5)

---

##  Cómo Desactivar un Producto

Para ocultar un producto sin eliminarlo (ej: vendido):

1. Abre el archivo JSON de la categoría
2. Busca el producto por su `id`
3. Cambia `"available": true` por `"available": false`
4. Guarda y recarga

```json
{
  "id": 5,
  "name": "Vestido Vendido",
  "available": false
}
```

---

##  Cómo Eliminar un Producto

Para eliminar permanentemente un producto:

1. Abre el archivo JSON de la categoría
2. Busca el producto completo (desde `{` hasta `}`)
3. **Elimina todo el objeto** incluyendo la coma anterior o posterior
4. Guarda y recarga

**Antes:**
```json
{
  "products": [
    {
      "id": 1,
      "name": "Vestido A"
    },
    {
      "id": 2,
      "name": "Vestido B"
    },
    {
      "id": 3,
      "name": "Vestido C"
    }
  ]
}
```

**Después** (eliminando el producto con id 2):
```json
{
  "products": [
    {
      "id": 1,
      "name": "Vestido A"
    },
    {
      "id": 3,
      "name": "Vestido C"
    }
  ]
}
```

 **Importante**: Verifica que la sintaxis JSON sea correcta después de eliminar (comas correctas).

---

##  Mensajes Personalizados

### WhatsApp

**Botón flotante** (`index.html`):
```html
<a href="https://wa.me/5930939304413?text=Hola!%20Me%20interesan%20los%20vestidos">
```

**Desde productos** (`js/main.js`):
```javascript
const whatsappNumber = '5930939304413';
const message = `Hola! Me interesa el vestido "${product.name}"`;
```

### Email

**Enlaces mailto** (`index.html`):
```html
<a href="mailto:rmvz845@gmail.com?subject=Consulta&body=Hola!%20Me%20interesa...">
```

**Desde productos** (`js/main.js`):
```javascript
const email = 'rmvz845@gmail.com';
const subject = encodeURIComponent(`Consulta sobre ${product.name}`);
```

---

##  Variables CSS y Colores

### Colores Principales

En `css/styles.css`:

```css
:root {
    --primary-color: #e91e63;      /* Rosa principal */
    --primary-light: #f8bbd0;       /* Rosa claro */
    --secondary-color: #ff6b9d;     /* Rosa suave */
    --accent-color: #ff9800;        /* Naranja */
}
```

### Colores de Productos

En archivos JSON, usa códigos hexadecimales:

```json
"colors": ["#FF0000", "#FFFFFF", "#FFD700"]
```

**Colores comunes:**
- Rojo: `#FF0000`
- Rosa: `#FFB6C1`
- Azul: `#0000FF`
- Verde: `#00FF00`
- Amarillo: `#FFFF00`
- Blanco: `#FFFFFF`
- Negro: `#000000`
- Dorado: `#FFD700`


---

##  Desarrollo

**Desarrollado por:** Edlith Alejandra Vinueza Zambrano 

-  Programadora
-  Email: edlithvinueza@gmail.com | eavinuezaz1@uce.edu.ec
-  WhatsApp: +593 95 994 1370 (Ecuador)
-  Tecnologías: HTML5, CSS3, JavaScript ES6+, Bootstrap 5









