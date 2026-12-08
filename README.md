# Miguel Pinedo · Portafolio de ciberseguridad y sistemas

![Estado](https://img.shields.io/badge/estado-proyecto%20completado-36d399?style=flat-square)
![Wazuh](https://img.shields.io/badge/Wazuh-4.14.6-00a9e0?style=flat-square)
![Blue Team](https://img.shields.io/badge/Blue%20Team-SOC-6d9eff?style=flat-square)
![MITRE ATT&CK](https://img.shields.io/badge/MITRE-ATT%26CK-e34f4f?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square)

Portafolio de Miguel Pinedo, Técnico Superior en Administración de Sistemas Informáticos en Red (ASIX) con perfil de ciberseguridad, que busca su primer puesto en un SOC o en administración de sistemas. El proyecto principal es un laboratorio SOC completo con Wazuh, Sysmon, Windows y Linux, documentado con una guía y tres informes de incidentes. La web está en español, inglés y catalán.

**[Ver la web →](https://portafolio-miguel-pinedo.vercel.app)** · [Laboratorio SOC](https://portafolio-miguel-pinedo.vercel.app/proyectos/laboratorio-soc-wazuh) · [Currículum (PDF)](https://portafolio-miguel-pinedo.vercel.app/assets/CV_Miguel_Pinedo_moderno.pdf) · [Contacto](https://portafolio-miguel-pinedo.vercel.app/contacto)

> Todo el contenido del laboratorio se generó en un entorno propio, aislado y autorizado. El repositorio no contiene contraseñas ni credenciales del despliegue.

## Laboratorio SOC con Wazuh

![Alerta de la regla personalizada 100100](public/assets/lab-soc/evidencias/19-regla-personalizada-100100.png)

El laboratorio reproduce el flujo de trabajo de un analista defensivo: recolección de telemetría, detección, investigación, correspondencia con MITRE ATT&CK, contención y documentación profesional.

### Guía e informes

| Documento | Contenido |
| --- | --- |
| [Guía visual del laboratorio](https://portafolio-miguel-pinedo.vercel.app/proyectos/laboratorio-soc-wazuh/informe/guia-lab-soc-wazuh) | Montaje paso a paso, endpoints, bitácora y detecciones |
| [SOC-2026-001 · Fuerza bruta SSH](https://portafolio-miguel-pinedo.vercel.app/proyectos/laboratorio-soc-wazuh/informe/incidente-ssh-soc-2026-001) | Detección, respuesta activa y correlación con Wireshark |
| [SOC-2026-002 · PowerShell codificado](https://portafolio-miguel-pinedo.vercel.app/proyectos/laboratorio-soc-wazuh/informe/incidente-powershell-soc-2026-002) | Comando Base64 detectado por Sysmon y Wazuh |
| [SOC-2026-003 · Integridad de archivos](https://portafolio-miguel-pinedo.vercel.app/proyectos/laboratorio-soc-wazuh/informe/incidente-fim-soc-2026-003) | FIM en tiempo real y regla personalizada 100100 |

Configuración descargable: [regla `fim_soc_lab.xml`](public/config/fim_soc_lab.xml) · [configuración de Sysmon](public/config/sysmon-lab.xml).

### Arquitectura

```mermaid
flowchart LR
    W["MAIKEL<br/>Windows 11 + Sysmon<br/>192.168.228.1"]
    M["SOC-WAZUH-SERVER<br/>Wazuh 4.14.6<br/>192.168.228.10"]
    L["SOC-LINUX-CLIENT<br/>Ubuntu + Wazuh Agent<br/>192.168.228.20"]
    A["Analista<br/>Dashboard + Wireshark"]

    W -->|"Eventos de Windows y Sysmon"| M
    L -->|"FIM, SSH y registros Linux"| M
    M -->|"Alertas y contexto"| A
    A -->|"Respuesta activa"| L
```

| Componente | Función | Dirección |
| --- | --- | --- |
| `SOC-WAZUH-SERVER` | Manager, indexer y dashboard de Wazuh | `192.168.228.10` |
| `MAIKEL` | Endpoint Windows con agente Wazuh y Sysmon | `192.168.228.1` |
| `SOC-LINUX-CLIENT` | Endpoint Ubuntu monitorizado con FIM y SSH | `192.168.228.20` |
| VirtualBox Host-Only | Red privada del laboratorio | `192.168.228.0/24` |

### Escenarios validados

| Escenario | Detección | Resultado |
| --- | --- | --- |
| Fuerza bruta SSH | Regla `5712`, nivel 10, MITRE `T1110` | Detectada y contenida durante 60 segundos con `firewall-drop` |
| PowerShell codificado | Regla `92057`, nivel 12, MITRE `T1059.001` | Comando Base64 detectado, decodificado y clasificado |
| Integridad de archivos | Reglas `554`, `550` y `553` | Creación, contenido, atributos y eliminación reconstruidos |
| Correlación de red | Wazuh + Wireshark | Flujo SSH correlacionado por IP, puerto, hora y evento |
| Regla personalizada | Regla `100100`, nivel 12, MITRE `T1565.001` | Prueba positiva correcta y prueba negativa sin falsos positivos |

### Regla personalizada

La regla eleva la severidad únicamente cuando se modifica el archivo protegido del laboratorio. Un archivo diferente dentro de la misma carpeta conserva las reglas estándar y no activa la regla `100100`.

```xml
<group name="syscheck,custom_fim,soc_lab,">
  <rule id="100100" level="12">
    <if_sid>550</if_sid>
    <field name="file" type="pcre2">^/opt/soc-lab/configuracion\.txt$</field>
    <description>SOC LAB: archivo de configuración protegido modificado: $(file)</description>
    <mitre>
      <id>T1565.001</id>
    </mitre>
  </rule>
</group>
```

| Prueba | Archivo | Alertas obtenidas | Conclusión |
| --- | --- | --- | --- |
| Positiva | `configuracion.txt` | `100100`, nivel 12 | La ruta protegida coincide |
| Negativa | `archivo-no-protegido.txt` | `554` y `550` | La regla personalizada no genera ruido |

### Respuesta al incidente SSH

```mermaid
sequenceDiagram
    participant W as Windows 192.168.228.1
    participant L as Linux 192.168.228.20
    participant M as Wazuh Manager
    W->>L: Intentos SSH con usuario inexistente
    L->>M: Eventos de autenticación fallida
    M->>M: Regla 5712 · MITRE T1110
    M->>L: Active Response firewall-drop
    L--xW: Bloqueo temporal durante 60 s
    M->>L: Retirada automática del bloqueo
    L->>W: Conectividad restaurada
```

### Evidencias destacadas

| Detección | Evidencia |
| --- | --- |
| Fuerza bruta y respuesta activa | [Alerta 5712](public/assets/lab-soc/evidencias/11-wazuh-fuerza-bruta-5712.png) · [firewall-drop](public/assets/lab-soc/evidencias/12-active-response-firewall-drop.png) |
| PowerShell | [Alerta 92057](public/assets/lab-soc/evidencias/17-wazuh-powershell-92057.png) · [CSV](public/assets/lab-soc/evidencias/18-alerta-powershell-92057.csv) |
| Regla personalizada | [Alerta 100100](public/assets/lab-soc/evidencias/19-regla-personalizada-100100.png) · [CSV](public/assets/lab-soc/evidencias/20-alerta-regla-100100.csv) |
| Prueba negativa | [Reglas estándar 554/550](public/assets/lab-soc/evidencias/22-prueba-negativa-archivo-no-protegido.png) · [CSV](public/assets/lab-soc/evidencias/23-eventos-archivo-no-protegido.csv) |
| Tráfico SSH | [Captura de Wireshark](public/assets/lab-soc/evidencias/10-wireshark-correlacion-ssh.png) · [Correlación Wazuh](public/assets/lab-soc/evidencias/16-correlacion-ssh-wazuh.csv) |

### Capacidades demostradas

- Despliegue y administración de Wazuh en Ubuntu.
- Incorporación de endpoints Windows y Linux.
- Telemetría avanzada de Windows mediante Sysmon.
- Investigación en Threat Hunting y exportación de evidencias.
- Monitorización de integridad de archivos en tiempo real.
- Creación y ajuste de reglas locales de Wazuh.
- Correspondencia prudente con MITRE ATT&CK.
- Respuesta activa, contención temporal y recuperación.
- Correlación entre alertas de endpoint y tráfico de red.
- Elaboración de informes profesionales con hashes SHA-256.

## Otros proyectos

| Proyecto | Descripción | Enlaces |
| --- | --- | --- |
| CyberProject MiniSOC SIEM | SIEM defensivo en Python y SQLite sin dependencias externas: API HTTP de ingesta, 7 reglas MITRE ATT&CK y consola web para analistas SOC | [Código](https://github.com/Mpinedo04/ciberproyect) |
| COSMIC Desktop Styles v2 | Suite de temas y gestión visual para COSMIC Desktop (Pop!_OS 24.04 / Wayland): paleta, fondos animados, backups automáticos y script `install.sh` | [Código](https://github.com/Mpinedo04/temas-linux-personalizados) |
| StagePlot Studio | App de pago: editor de stage plots en 3D para sonido en directo (patchbay, input list, ficha técnica) con backend en Supabase, licencias y control de dispositivos | [Caso de estudio](https://portafolio-miguel-pinedo.vercel.app/proyectos/stageplot-studio/informe/caso-stageplot-studio) · [Web](https://stageplot-studio.pages.dev/) · código privado |
| RepoPulse | Analizador visual de repositorios GitHub con React, TypeScript y Vite: resumen ejecutivo, score de calidad 0–100, arquitectura Mermaid y soporte OAuth/PAT | [Demo](https://analizador-repos.vercel.app/) · [Código](https://github.com/Mpinedo04/analizador-repos) |
| FluidLab 3D | Laboratorio interactivo de física y fluidos 3D con Three.js y WebGL2: 7 simuladores, controles de gravedad/viscosidad/presión y preset de calidad | [Demo](https://appvik.vercel.app/) · [Código](https://github.com/Mpinedo04/appvik) |
| SoundForge | Suite local de audio con IA en Python (FastAPI + React + Demucs + Shazamio): separación de pistas en 4/6 stems, detección de BPM/tonalidad y reconocimiento de canciones | [Código](https://github.com/Mpinedo04/app-de-separacion-pistas-y-saber-cancion) |
| Lavandería Miguel | Web para una lavandería de autoservicio: servicios, ubicación y contacto | [Demo](https://lavanderia-miguel.vercel.app/) · [Código](https://github.com/mpinedo04/lavanderia-miguel) |
| Portafolio Raúl | Portafolio audiovisual para un filmmaker: perfil, proyectos, equipo y contacto | [Demo](https://portafolio-raul-sigma.vercel.app/) · [Código](https://github.com/mpinedo04/portafolio-raul) |
| VideoBalls Analytics | Web de analítica para visualizar estadísticas y datos | [Demo](https://videoballs-analyticsraulmiguel2.vercel.app/) · [Código](https://github.com/mpinedo04/videoballs-analytics) |

## Sobre la web

- **Next.js 16 con App Router**, generación estática (SSG) y cabeceras de seguridad HTTP desplegada en Vercel. Cada subida a `main` publica una versión nueva.
- **Tres idiomas**: español sin prefijo (`/proyectos`), inglés (`/en/proyectos`) y catalán (`/ca/proyectos`), con selector en la cabecera que mantiene la página. `src/proxy.js` reescribe las rutas sin prefijo a `/es` por dentro. Los textos de interfaz están en `src/i18n/ui.js` y las traducciones del contenido en `src/data/content/`. Los informes y casos de estudio solo están en español y en inglés y catalán se muestran con un aviso.
- **Terminal interactiva en la portada**, con un motor físico propio (`src/components/hero/fieldEngine.js`): la ventana se arrastra, se lanza con inercia y se acopla sola, y las letras del titular reaccionan a ella (también se pueden coger y estirar con el ratón). Admite comandos como `help`, `whoami`, `neofetch`, `cd`, `nmap`, `logs`, `htop`, `scan`, `grep`, `matrix`, `glitch`, `lights off`, `encrypt`, `hire` o `sudo rm -rf /`, sugiere en gris mientras escribes y esconde un minijuego (`defend`) y un mini-CTF de tres flags (`ctf`).
- **Búsqueda con Ctrl+K** (`src/components/CommandPalette.jsx`) para saltar a cualquier página, proyecto o caso de estudio, descargar el CV o cambiar de idioma.
- **Detalles en toda la web** (`src/components/PageEffects.jsx`, `src/lib/fx/`): títulos que se descifran al aparecer, luz que sigue al puntero en las tarjetas, fondo con paquetes de datos y sonar, cifras que cuentan en la portada y una 404 que sugiere la página más parecida.
- **`robots.txt`, `sitemap.xml` y `/.well-known/security.txt`** (RFC 9116).
- **Contenido gestionado en Git (`src/data/`) sin CMS externo**: renderizador nativo de Portable Text en `src/components/PortableTextRenderer.jsx` (cero dependencias de CMS en producción).
- **CSS Modules por componente** (`globals.css` solo conserva tokens, reset y utilidades compartidas) y **tests unitarios con Vitest** (`npm test`).
- **Informes y casos de estudio** en JSON, con tabla de contenidos interactiva, visor lightbox de evidencias, botones de copia de código y botón para imprimir o guardar en PDF.
- **Vista previa al compartir el enlace** (Open Graph): descripción propia por página e imagen generada en el build (`/og-image.png`), junto con datos estructurados JSON-LD.
- **Redirecciones** desde las direcciones `.html` de la versión estática anterior, que se puede consultar en el historial de git.
- **Accesibilidad**: los lectores de pantalla leen el texto real del hero y, con movimiento reducido activado, no hay física ni animaciones.
- **Vercel Analytics** para las visitas.

El registro detallado de cambios está en [MEJORAS-ULTIMAS.md](MEJORAS-ULTIMAS.md).

## Desarrollo local

Requiere Node.js 20 o superior.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

| Script | Uso |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` · `npm start` | Build de producción y servidor |
| `npm run lint` | ESLint |
| `npm test` · `npm run test:watch` | Suite de pruebas unitarias con Vitest |

### Variables de entorno

Todas son opcionales: sin ellas, la web funciona con el contenido local de `src/data/`.

| Variable | Para qué sirve |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública, usada en la vista previa al compartir. En Vercel, si falta, se usa la URL de producción |
| `NEXT_PUBLIC_FORMSPREE_ID` | ID del formulario de contacto en Formspree (también se puede poner en `src/data/portfolio.js`) |

No compartas ni subas `.env.local`.

## Estructura

```text
.
├── public/
│   ├── assets/                      imágenes, CV e ilustraciones
│   │   └── lab-soc/evidencias/      capturas y CSV del laboratorio
│   └── config/                      fim_soc_lab.xml · sysmon-lab.xml
├── src/
│   ├── app/(website)/[lang]/        páginas del sitio en cada idioma (App Router)
│   ├── app/og-image.png/            imagen de vista previa al compartir
│   ├── components/                  cabecera, tarjetas, transiciones, renderizador de informes…
│   ├── components/hero/             terminal interactiva, comandos, motor físico y minijuego
│   ├── lib/fx/                      efectos: lluvia Matrix, confeti, linterna, avisos
│   ├── data/                        contenido en español, informes y casos de estudio en JSON
│   ├── data/content/                traducciones al inglés y al catalán
│   ├── i18n/                        idiomas, rutas por idioma y textos de interfaz
│   ├── lib/                         SEO, utilidades de informes, resolución de rutas y fuentes
│   └── proxy.js                     rutas sin prefijo → español
├── vitest.config.mjs                configuración de pruebas unitarias
├── vercel.json                      indica a Vercel que el proyecto es Next.js
└── MEJORAS-ULTIMAS.md               registro de cambios
```

## Tecnologías

`Wazuh` · `Sysmon` · `Ubuntu Server` · `Windows 11` · `VirtualBox` · `Wireshark` · `PowerShell` · `Bash` · `MITRE ATT&CK` · `Next.js` · `React` · `CSS Modules` · `Vitest` · `Vercel` · `Supabase` · `Cloudflare Pages`

## Autor

**Miguel Pinedo**

- [Web](https://portafolio-miguel-pinedo.vercel.app)
- [GitHub](https://github.com/Mpinedo04)
- [Contacto](https://portafolio-miguel-pinedo.vercel.app/contacto)
- [Currículum](https://portafolio-miguel-pinedo.vercel.app/assets/CV_Miguel_Pinedo_moderno.pdf)
