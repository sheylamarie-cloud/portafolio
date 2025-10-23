// Datos de los proyectos con ubicaciones específicas
const projects = [
    {
        id: 1,
        title: "Landing Page",
        description: "Página de Promoción de Productos",
        technologies: "HTML, CSS y SCSS",
        status: "RESUELTO",
        folder: "caso-001",
        location: "img/Destino-Page.png"
    },
    {
        id: 2,
        title: "Card",
        description: "Tarjeta de Modelos con colores y números",
        technologies: "HTML, CSS y SCSS",
        status: "RESUELTO",
        folder: "caso-002",
        location: "img/Card.png"
    },
    {
        id: 3,
        title: "App Netflix",
        description: "Visualización de la página de inicio de la aplicación de Netflix",
        technologies: "HTML, CSS y SCSS",
        status: "EN INVESTIGACIÓN",
        folder: "caso-003",
        location: "img/Netflix.png"
    },
    {
        id: 4,
        title: "Hover",
        description: "Tarjetas para contactos y redes sociales",
        technologies: "HTML,CSS y SCSS",
        status: "RESUELTO",
        folder: "caso-004",
        location: "img/Hover.png"
    },
    {
        id: 5,
        title: "Login",
        description: "Formulario de Registro",
        technologies: "Angular, Python, PostgreSQL",
        status: "EN INVESTIGACIÓN",
        folder: "caso-005",
        location: "img/Login.png"
    },
    {
        id: 6,
        title: "Tarjetas de Desplazamientos",
        description: "Tarjetas para mostrar informaciones",
        technologies: "HTML, CSS y SCSS",
        status: "RESUELTO",
        folder: "caso-006",
        location: "img/Card-Desplazamiento.png"
    },
    {
        id: 7,
        title: "Musica",
        description: "Reproductor de canciones y descargas",
        technologies: "HTML, CSS y SCSS",
        status: "EN INVESTIGACIÓN",
        folder: "caso-007",
        location: "img/Music.png"
    },
    {   
        id: 8,
        title: "Nike Page",
        description: "Muestra de tennis Nike, aplicación de ventas en linea",
        technologies: "HTML, CSS y SCSS",
        status: "RESUELTO",
        folder: "caso-008",
        location: "img/Nike Page.png"
    },
    {
        id: 9,
        title: "Pagina de Viajes",
        description: "Aplicación para planificación de viajes, reserva de alojamientos y recomendaciones personalizadas.",
        technologies: "HTML, CSS y SCSS",
        status: "EN INVESTIGACIÓN",
        folder: "caso-009",
        location: "img/Turismo.png"
    },
    {
        id: 10,
        title: "Hover Page",
        description: "Página de distintos iconos animados",
        technologies: "HTML, CSS y SCSS",
        status: "RESUELTO",
        folder: "caso-010",
        location: "img/Hover-Page.png"
    },
];

// Elementos DOM
const projectsGrid = document.getElementById('projectsGrid');
const crimeScene = document.getElementById('crimeScene');
const caseTitle = document.getElementById('caseTitle');
const caseNumber = document.getElementById('caseNumber');
const caseDescription = document.getElementById('caseDescription');
const caseTechnologies = document.getElementById('caseTechnologies');
const caseStatus = document.getElementById('caseStatus');
const caseLocation = document.getElementById('caseLocation');
const projectFrame = document.getElementById('projectFrame');
const handPointer = document.getElementById('handPointer');
const closeCase = document.getElementById('closeCase');

// Cargar proyectos en la cuadrícula
function loadProjects() {
    projectsGrid.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description.substring(0, 80)}...</p>
            <div class="project-location">📍 ${project.folder}</div>
        `;
        
        projectCard.addEventListener('click', () => openProject(project));
        projectsGrid.appendChild(projectCard);
    });
}

// Abrir proyecto - FUNCIÓN MEJORADA
function openProject(project) {
    // Mostrar puntero de mano
    handPointer.classList.add('visible');
    
    // Actualizar información del caso
    caseTitle.textContent = project.title;
    caseNumber.textContent = `C-${String(project.id).padStart(3, '0')}`;
    caseDescription.textContent = project.description;
    caseTechnologies.textContent = project.technologies;
    caseStatus.textContent = project.status;
    caseLocation.textContent = project.location;
    
    // Simular carga del proyecto
    setTimeout(() => {
        // Ocultar puntero de mano
        handPointer.classList.remove('visible');
        
        // DETERMINAR EL TIPO DE CONTENIDO
        const fileExtension = getFileExtension(project.location);
        const isImage = /\.(jpg|jpeg|png|gif|bmp|webp|svg)$/i.test(project.location);
        const isPDF = /\.pdf$/i.test(project.location);
        const isVideo = /\.(mp4|webm|ogg|mov)$/i.test(project.location);
        
        if (isImage) {
            projectFrame.srcdoc = createMediaPreview(project, 'image');
        } else if (isPDF) {
            projectFrame.srcdoc = createMediaPreview(project, 'pdf');
        } else if (isVideo) {
            projectFrame.srcdoc = createMediaPreview(project, 'video');
        } else if (fileExtension === 'html') {
            // Intentar cargar el HTML real primero
            loadRealContent(project);
        } else {
            // Vista previa genérica para otros tipos de archivos
            projectFrame.srcdoc = createGenericPreview(project);
        }
        
        // Mostrar la escena del crimen
        crimeScene.style.display = 'block';
        
        // Desplazar hacia la escena del crimen
        crimeScene.scrollIntoView({ behavior: 'smooth' });
    }, 1500);
}

// Función para obtener extensión del archivo
function getFileExtension(filename) {
    return filename.split('.').pop().toLowerCase();
}

// Función para cargar contenido real
function loadRealContent(project) {
    // Intentar cargar el contenido real del archivo
    fetch(project.location)
        .then(response => {
            if (response.ok) {
                return response.text();
            }
            throw new Error('Archivo no encontrado');
        })
        .then(htmlContent => {
            // Crear un documento que incluya el contenido real
            projectFrame.srcdoc = wrapRealContent(project, htmlContent);
        })
        .catch(error => {
            console.warn(`No se pudo cargar ${project.location}:`, error);
            // Fallback a la vista previa personalizada
            projectFrame.srcdoc = createProjectPreview(project);
        });
}

// Función para envolver contenido real en el tema de escena del crimen
function wrapRealContent(project, htmlContent) {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${project.title}</title>
            <style>
                /* Estilos base del tema escena del crimen */
                body {
                    font-family: Arial, sans-serif;
                    background-color: #1e1e1e !important;
                    color: #e0e0e0 !important;
                    margin: 0;
                    padding: 20px;
                    position: relative;
                    min-height: 100vh;
                }
                
                /* Overlay de escena del crimen */
                .crime-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    z-index: 9999;
                }
                
                .blood-mark {
                    position: absolute;
                    width: 50px;
                    height: 30px;
                    background: radial-gradient(ellipse at center, #8b0000 0%, transparent 70%);
                    border-radius: 50%;
                    opacity: 0.3;
                }
                
                /* Info panel flotante */
                .crime-info-panel {
                    position: fixed;
                    top: 10px;
                    right: 10px;
                    background: rgba(139, 0, 0, 0.9);
                    color: white;
                    padding: 10px 15px;
                    border-radius: 5px;
                    font-size: 12px;
                    z-index: 10000;
                    border: 1px solid #ff6b6b;
                }
                
                /* Ajustar colores del contenido cargado */
                * {
                    color: #e0e0e0 !important;
                }
                
                /* Forzar fondo oscuro en elementos comunes */
                div, section, article, main, header, footer {
                    background-color: #2d2d2d !important;
                }
                
                /* Ajustar enlaces */
                a {
                    color: #ff6b6b !important;
                }
                
                /* Ajustar bordes */
                border, .border {
                    border-color: #8b0000 !important;
                }
            </style>
        </head>
        <body>
            <!-- Overlay de escena del crimen -->
            <div class="crime-overlay">
                <div class="blood-mark" style="top: 20px; left: 20px;"></div>
                <div class="blood-mark" style="bottom: 20px; right: 20px;"></div>
                <div class="blood-mark" style="top: 50%; left: 10%;"></div>
            </div>
            
            <!-- Panel de información -->
            <div class="crime-info-panel">
                <strong>🔍 CASO ${String(project.id).padStart(3, '0')}</strong><br>
                ${project.status}
            </div>
            
            <!-- Contenido real del proyecto -->
            ${htmlContent}
        </body>
        </html>
    `;
}

// Función unificada para vista previa de medios - MODIFICADA
function createMediaPreview(project, mediaType) {
    const mediaExtensions = {
        image: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'],
        video: ['mp4', 'webm', 'ogg', 'mov'],
        pdf: ['pdf']
    };
    
    const fileExt = getFileExtension(project.location);
    
    let mediaContent = '';
    let mediaInfo = '';
    
    switch(mediaType) {
        case 'image':
            mediaContent = `
                <div class="media-container full-size">
                    <img src="${project.location}" alt="${project.title}" class="project-media full-size-image" 
                         onerror="this.style.display='none'; document.getElementById('error-message').style.display='block';">
                    <div id="error-message" style="display: none; color: #ff6b6b; padding: 20px; text-align: center;">
                        ❌ No se pudo cargar la imagen: ${project.location}<br>
                        Verifica que la ruta sea correcta y el archivo exista.
                    </div>
                </div>
            `;
            mediaInfo = `Imagen a pantalla completa - ${fileExt.toUpperCase()}`;
            break;
            
        case 'video':
            mediaContent = `
                <div class="media-container full-size">
                    <video controls class="project-media full-size-video">
                        <source src="${project.location}" type="video/${fileExt === 'mp4' ? 'mp4' : fileExt}">
                        Tu navegador no soporta el elemento de video.
                    </video>
                </div>
            `;
            mediaInfo = `Video a pantalla completa - ${fileExt.toUpperCase()}`;
            break;
            
        case 'pdf':
            mediaContent = `
                <div class="media-container full-size">
                    <iframe src="${project.location}" 
                            class="project-media full-size-pdf" 
                            style="border: none;">
                    </iframe>
                </div>
            `;
            mediaInfo = `Documento PDF a pantalla completa - ${fileExt.toUpperCase()}`;
            break;
    }
    
    // SOLO PARA IMÁGENES - OCULTAR EL HEADER Y MOSTRAR SOLO LA IMAGEN
    if (mediaType === 'image') {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${project.title}</title>
            <style>
                /* RESET COMPLETO */
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    background-color: #000000;
                    height: 100vh;
                    width: 100vw;
                    overflow: hidden;
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                
                /* CONTENEDOR DE IMAGEN - OCUPA TODA LA PANTALLA */
                .media-container.full-size {
                    width: 100vw;
                    height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background: #000;
                }
                
                /* IMAGEN A PANTALLA COMPLETA */
                .full-size-image {
                    max-width: 100%;
                    max-height: 100%;
                    object-fit: contain;
                    display: block;
                }
                
                /* INFORMACIÓN MINIMA AL PASAR EL MOUSE */
                .image-info {
                    position: fixed;
                    bottom: 20px;
                    left: 20px;
                    background: rgba(0, 0, 0, 0.7);
                    color: #b0b0b0;
                    padding: 10px 15px;
                    border-radius: 5px;
                    font-size: 0.8rem;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    z-index: 100;
                }
                
                .image-info:hover {
                    opacity: 1;
                }
            </style>
        </head>
        <body>
            <!-- Información mínima (solo visible al hover) -->
            <div class="image-info">
                <strong>${project.title}</strong><br>
                ${fileExt.toUpperCase()} • ${project.status}
            </div>
            
            <!-- Solo la imagen -->
            ${mediaContent}
            
            <script>
                // Manejar errores de carga de imagen
                document.addEventListener('DOMContentLoaded', function() {
                    const img = document.querySelector('.full-size-image');
                    if (img) {
                        img.onerror = function() {
                            this.style.display = 'none';
                            const errorMsg = document.getElementById('error-message');
                            if (errorMsg) {
                                errorMsg.style.display = 'block';
                                errorMsg.style.position = 'fixed';
                                errorMsg.style.top = '50%';
                                errorMsg.style.left = '50%';
                                errorMsg.style.transform = 'translate(-50%, -50%)';
                                errorMsg.style.background = 'rgba(0,0,0,0.9)';
                                errorMsg.style.padding = '30px';
                                errorMsg.style.borderRadius = '10px';
                                errorMsg.style.textAlign = 'center';
                                errorMsg.style.zIndex = '1000';
                            }
                        };
                        
                        // Mostrar info al hacer hover en la imagen
                        img.addEventListener('mouseenter', function() {
                            document.querySelector('.image-info').style.opacity = '1';
                        });
                        
                        img.addEventListener('mouseleave', function() {
                            document.querySelector('.image-info').style.opacity = '0';
                        });
                    }
                });
                
                // Cerrar con tecla ESC
                document.addEventListener('keydown', function(event) {
                    if (event.key === 'Escape') {
                        window.parent.postMessage('closeCase', '*');
                    }
                });
                
                // Cerrar haciendo clic en la imagen
                document.addEventListener('click', function(event) {
                    if (event.target.classList.contains('full-size-image')) {
                        window.parent.postMessage('closeCase', '*');
                    }
                });
            </script>
        </body>
        </html>
        `;
    }
    
    // PARA VIDEOS Y PDFS MANTENER EL HEADER ORIGINAL
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${project.title}</title>
            <style>
                /* RESET Y ESTILOS BASE */
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: Arial, sans-serif;
                    background-color: #1e1e1e;
                    color: #e0e0e0;
                    height: 100vh;
                    width: 100vw;
                    overflow: hidden;
                    position: relative;
                }
                
                /* CONTENEDOR PRINCIPAL - OCUPA TODA LA PANTALLA */
                .main-container {
                    display: flex;
                    flex-direction: column;
                    height: 100vh;
                    width: 100vw;
                }
                
                /* HEADER CON INFORMACIÓN - FIJO ARRIBA */
                .case-header {
                    background: rgba(45, 45, 45, 0.95);
                    padding: 15px 20px;
                    border-bottom: 2px solid #8b0000;
                    z-index: 100;
                    position: relative;
                }
                
                .case-header h1 {
                    color: #8b0000;
                    font-size: 1.4rem;
                    margin-bottom: 5px;
                }
                
                .case-info {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 15px;
                    font-size: 0.9rem;
                }
                
                .info-item {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }
                
                .status {
                    padding: 4px 8px;
                    border-radius: 3px;
                    font-weight: bold;
                    font-size: 0.8rem;
                }
                
                .resuelto {
                    background-color: #4CAF50;
                    color: white;
                }
                
                .investigacion {
                    background-color: #FF9800;
                    color: white;
                }
                
                /* CONTENEDOR DE MEDIA - OCUPA EL ESPACIO RESTANTE */
                .media-container {
                    flex: 1;
                    position: relative;
                    width: 100%;
                    height: 100%;
                }
                
                .media-container.full-size {
                    height: calc(100vh - 120px);
                }
                
                /* ESTILOS PARA VIDEO A PANTALLA COMPLETA */
                .full-size-video {
                    width: 100% !important;
                    height: 100% !important;
                    object-fit: contain !important;
                }
                
                /* ESTILOS PARA PDF A PANTALLA COMPLETA */
                .full-size-pdf {
                    width: 100% !important;
                    height: 100% !important;
                }
            </style>
        </head>
        <body>
            <div class="main-container">
                <div class="case-header">
                    <h1>${project.title}</h1>
                    <div class="case-info">
                        <div class="info-item">
                            <strong>🔍 Caso:</strong> ${String(project.id).padStart(3, '0')}
                        </div>
                        <div class="info-item">
                            <strong>🛠️ Tecnologías:</strong> ${project.technologies}
                        </div>
                        <div class="info-item">
                            <div class="status ${project.status === 'RESUELTO' ? 'resuelto' : 'investigacion'}">
                                ${project.status}
                            </div>
                        </div>
                    </div>
                </div>
                
                ${mediaContent}
            </div>
            
            <script>
                // Cerrar con tecla ESC para videos y PDFs también
                document.addEventListener('keydown', function(event) {
                    if (event.key === 'Escape') {
                        window.parent.postMessage('closeCase', '*');
                    }
                });
            </script>
        </body>
        </html>
    `;
}

// Cerrar caso
function closeCaseHandler() {
    crimeScene.style.display = 'none';
    projectFrame.srcdoc = '';
}

// Event Listeners
closeCase.addEventListener('click', closeCaseHandler);

// Inicializar
document.addEventListener('DOMContentLoaded', loadProjects);