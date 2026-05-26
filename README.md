# Vittura — Portal del motor

Proyecto web estático para el **Proyecto Intermodular** (DAM1). Revista digital de coches en modo oscuro, publicada en **GitHub Pages** sin backend.

## Estructura del proyecto

```
Pagina-Javier/
│
├── index.html                       # Entrada: redirige a pages/index.html
│
├── pages/                           # Páginas HTML del portal
│   ├── index.html                   # Portada: hero y noticias
│   ├── coches.html                  # Reviews de coches
│   ├── comunidad.html               # Recursos y enlaces del motor
│   ├── login.html                   # Acceso simulado al club
│   ├── contacto.html                # Formulario de contacto
│   └── articulos/                   # Noticias completas
│       ├── motores-sinteticos.html
│       ├── compactos-deportivos.html
│       └── etiquetas-dgt.html
│
├── assets/                          # Recursos estáticos
│   ├── css/
│   │   └── main.css                 # Estilos modo oscuro
│   ├── js/
│   │   └── main.js                  # Login simulado y formulario
│   └── images/
│       ├── golf.jpg
│       ├── audi.jpeg
│       └── porsche.jpg
│
└── README.md
```

## Navegación

| Enlace | Ruta |
|--------|------|
| Inicio | `pages/index.html` |
| Reviews | `pages/coches.html` |
| Comunidad | `pages/comunidad.html` |
| Login | `pages/login.html` |
| Contacto | `pages/contacto.html` |

Cada noticia tiene su artículo completo en `pages/articulos/`.

## Tecnologías

HTML5, CSS3 (Flexbox, responsive), JavaScript vanilla.

## Autor

**Javier** — DAM1, Proyecto Intermodular, 2025/2026.
