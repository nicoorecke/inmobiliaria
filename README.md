# Estancia — Inmobiliaria de Lujo

Landing page para inmobiliaria premium, construida con **Next.js 14 App Router**, **TypeScript** y **CSS Modules** (sin Tailwind).

---

## 🚀 Instalación y uso

```bash
# Clonar / descomprimir el proyecto
cd inmobiliaria-landing

# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📁 Estructura del proyecto

```
inmobiliaria-landing/
├── src/
│   ├── app/                        ← App Router de Next.js
│   │   ├── layout.tsx              ← Layout raíz (Navbar + Footer)
│   │   ├── page.tsx                ← Home (/)
│   │   ├── propiedades/
│   │   │   ├── page.tsx            ← /propiedades
│   │   │   └── propiedades.module.css
│   │   ├── nosotros/
│   │   │   ├── page.tsx            ← /nosotros
│   │   │   └── nosotros.module.css
│   │   └── contacto/
│   │       ├── page.tsx            ← /contacto
│   │       └── contacto.module.css
│   ├── components/
│   │   ├── Navbar.tsx / .module.css
│   │   ├── Footer.tsx / .module.css
│   │   ├── Hero.tsx / .module.css
│   │   ├── StatsSection.tsx / .module.css
│   │   ├── FeaturedProperties.tsx / .module.css
│   │   ├── ServicesSection.tsx / .module.css
│   │   └── ContactSection.tsx / .module.css
│   └── styles/
│       └── globals.css             ← Variables CSS, reset, tipografía
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🗂️ Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Landing principal con Hero, Stats, Propiedades destacadas, Servicios y CTA de contacto |
| `/propiedades` | Catálogo con grilla de propiedades y filtros |
| `/nosotros` | Historia, valores y equipo |
| `/contacto` | Formulario de consulta e información de contacto |

---

## 🎨 Design system

- **Tipografía display:** Cormorant Garamond (serif elegante)
- **Tipografía cuerpo:** Jost (sans-serif ligera)
- **Paleta:** Oscura con acentos dorados (`#c9a96e`)
- **Sistema:** CSS Variables en `globals.css`
- **Estilos:** CSS Modules por componente/página, sin Tailwind

---

## 🛠️ Stack

- **Next.js 14** — App Router
- **TypeScript**
- **CSS Modules** — estilos escopados por componente
- **CSS Variables** — design tokens globales
