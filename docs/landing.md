# 📄 Documento de Gestión Técnica y Prompt: Lash Landing Page

## 1. Contexto del Proyecto
Landing page de alta conversión para servicios de lashista. El objetivo es mostrar claramente el trabajo realizado e incentivar la reserva de citas a través de un botón de llamada a la acción (CTA) externo.

## 2. Especificaciones Técnicas

| Categoría | Especificación |
| :--- | :--- |
| **Stack Frontend** | React JS (Vite) + TypeScript. |
| **Estilos** | Tailwind CSS. |
| **Diseño / UI** | Google Stitch (Generación vía MCP). |
| **Paleta de Colores** | **Tonos Pastel** (ej. rosa empolvado, beige suave, nude, lila). Buscamos transmitir delicadeza, estética, limpieza y profesionalismo. |
| **Infraestructura** | Despliegue en VPS usando Dokploy con contenedores Docker. |
| **Assets Visuales** | Las fotografías reales del trabajo se consumirán exclusivamente desde el directorio local: `./src/assets/imgs/`. |
| **Enrutamiento** | Sin formularios internos. El CTA debe apuntar a ``. |

---

## 3. Master Prompt para el Agente de IA

*Copia y pega el siguiente texto a tu agente de IA de diseño y desarrollo:*

> **Contexto y Rol:**
> Actúa como un Desarrollador Senior Frontend y Diseñador UI/UX. Tu objetivo es crear una Landing Page profesional y de alta conversión para una Lashista utilizando **React JS con TypeScript** y **Tailwind CSS**.
>
> **Instrucciones de Diseño (UI/UX):**
> 1. Utiliza el **MCP de Google Stitch** para generar la estructura visual.
> 2. **Paleta de Colores:** Aplica estrictamente una paleta de **tonos pastel** (como rosa suave, nude, beige claro o lavanda). El diseño debe denotar la imagen de la lashista: femenina, delicada, limpia y altamente profesional. Usa fondos claros y asegura un buen contraste para la lectura.
> 3. **Imágenes:** No utilices imágenes genéricas de internet ni placeholders. Debes tomar las fotografías directamente de la carpeta local `imgs` (asume la ruta `./src/assets/imgs/`). Crea una galería dinámica, elegante y responsiva que resalte la calidad de estos trabajos.
> 4. Mantén una interfaz minimalista, con abundante espacio en blanco (*whitespace*) para guiar la vista hacia las fotografías y los botones.
>
> **Instrucciones de Desarrollo:**
> 1. Crea la estructura utilizando componentes limpios, reutilizables y tipados correctamente con TypeScript.
> 2. **CTA (Call to Action):** El botón de 'Agendar Cita' es la métrica de éxito. Debe tener un color que resalte dentro de la armonía pastel y redirigir siempre a: ``.
> 3. Implementa un enfoque **Mobile First**. La navegación y la visualización de la galería deben ser impecables en dispositivos móviles, dado el perfil del usuario final.
>
> **Entregables Esperados:**
> - Código fuente completo de los componentes de React (`.tsx`).
> - Configuración del archivo `tailwind.config.js` definiendo la paleta de colores pastel solicitada.
> - Estructura de un `Dockerfile` multietapa optimizado y un `docker-compose.yml` listos para ser desplegados en producción mediante Dokploy.