/**
 * Lógica del Mapa / Plano Interactivo de las State Rooms del Palacio de Buckingham
 */

const PALACE_MAP_ROOMS = [
  { id: 1, code: "101", name: "Fachada & Balcón", x: 250, y: 460, width: 220, height: 45, shape: "rect", zone: "exterior" },
  { id: 2, code: "102", name: "Gran Escalera", x: 250, y: 390, width: 140, height: 50, shape: "rect", zone: "interior" },
  { id: 3, code: "103", name: "Salón Verde", x: 140, y: 330, width: 100, height: 55, shape: "rect", zone: "interior" },
  { id: 4, code: "104", name: "Sala del Trono", x: 140, y: 240, width: 110, height: 65, shape: "rect", zone: "interior" },
  { id: 5, code: "105", name: "Galería de Cuadros", x: 280, y: 240, width: 150, height: 80, shape: "rect", zone: "interior" },
  { id: 6, code: "106", name: "Galería Este", x: 445, y: 260, width: 65, height: 110, shape: "rect", zone: "interior" },
  { id: 7, code: "107", name: "Salón de Baile", x: 450, y: 140, width: 115, height: 95, shape: "rect", zone: "interior" },
  { id: 8, code: "108", name: "Comedor de Estado", x: 340, y: 130, width: 95, height: 60, shape: "rect", zone: "interior" },
  { id: 9, code: "109", name: "Salón Azul", x: 230, y: 125, width: 95, height: 60, shape: "rect", zone: "interior" },
  { id: 10, code: "110", name: "Salón de Música", x: 120, y: 120, width: 95, height: 65, shape: "rect", zone: "interior" },
  { id: 11, code: "111", name: "Salón Blanco (Puerta Secreta)", x: 20, y: 130, width: 85, height: 80, shape: "rect", zone: "interior" },
  { id: 12, code: "112", name: "Marble Hall & Bow Room", x: 175, y: 55, width: 160, height: 50, shape: "rect", zone: "interior" },
  { id: 13, code: "13", name: "Jardines Reales", x: 250, y: 10, width: 480, height: 40, shape: "rect", zone: "jardin" }
];

class PalaceMap {
  constructor(containerId, onSelectRoom) {
    this.container = document.getElementById(containerId);
    this.onSelectRoom = onSelectRoom;
    this.activeRoomId = 1;
    this.render();
  }

  setActiveRoom(roomId) {
    this.activeRoomId = roomId;
    this.updateHighlight();
  }

  render() {
    if (!this.container) return;

    // Generar SVG interactivo del plano de la planta noble
    const svgHTML = `
      <div class="map-wrapper">
        <div class="map-header-info">
          <span class="map-badge"><i class="fa-solid fa-compass"></i> Plano de Salones de Estado</span>
          <span class="map-hint"><i class="fa-solid fa-hand-pointer"></i> Toca cualquier sala para visitarla</span>
        </div>
        
        <div class="svg-container">
          <svg viewBox="0 0 580 530" class="palace-svg-map">
            <defs>
              <linearGradient id="gardenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#145a32" />
                <stop offset="100%" stop-color="#27ae60" />
              </linearGradient>
              <linearGradient id="roomDefault" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#1c2541" />
                <stop offset="100%" stop-color="#0b132b" />
              </linearGradient>
              <linearGradient id="roomActive" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f39c12" />
                <stop offset="100%" stop-color="#d4af37" />
              </linearGradient>
              <filter id="mapGlow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <!-- Fondo general del plano -->
            <rect x="5" y="5" width="570" height="520" rx="16" fill="#070c18" stroke="rgba(212, 175, 55, 0.25)" stroke-width="1.5"/>

            <!-- Líneas de recorrido recomendadas (Itinerario) -->
            <path d="M 250 460 L 250 390 L 140 330 L 140 240 L 280 240 L 445 260 L 450 140 L 340 130 L 230 125 L 120 120 L 20 130 L 175 55 L 250 10" 
                  fill="none" stroke="rgba(212, 175, 55, 0.4)" stroke-width="2" stroke-dasharray="4 4" class="tour-flow-line"/>

            <!-- Renderizado de las salas -->
            ${BUCKINGHAM_TOUR_DATA.map((stop) => {
              const geom = PALACE_MAP_ROOMS.find(r => r.id === stop.id) || { x: 100, y: 100, width: 80, height: 50 };
              const isExt = stop.id === 1 || stop.id === 13;
              const xPos = geom.x - geom.width / 2;
              const yPos = geom.y - geom.height / 2;

              return `
                <g class="map-room-node" data-room-id="${stop.id}" id="map-node-${stop.id}" onclick="window.app.selectStop(${stop.id})">
                  <rect x="${xPos}" y="${yPos}" width="${geom.width}" height="${geom.height}" rx="8" 
                        class="map-room-rect ${stop.id === this.activeRoomId ? 'active' : ''}" />
                  
                  <!-- Badge con el número de parada -->
                  <circle cx="${xPos + 14}" cy="${yPos + 14}" r="9" class="map-node-badge" />
                  <text x="${xPos + 14}" y="${yPos + 17}" class="map-badge-text" text-anchor="middle">${stop.id}</text>
                  
                  <!-- Título de la sala -->
                  <text x="${xPos + (geom.width / 2) + 6}" y="${yPos + (geom.height / 2) + 3}" class="map-room-title" text-anchor="middle">
                    ${stop.nameEs.length > 22 ? stop.nameEs.substring(0, 20) + '…' : stop.nameEs}
                  </text>
                  
                  <!-- Código de audioguía -->
                  <text x="${xPos + geom.width - 16}" y="${yPos + geom.height - 6}" class="map-room-code" text-anchor="end">
                    #${stop.code}
                  </text>
                </g>
              `;
            }).join('')}

            <!-- Rosa de los vientos / Brújula -->
            <g transform="translate(530, 480)">
              <circle cx="0" cy="0" r="16" fill="#1c2541" stroke="#d4af37" stroke-width="1"/>
              <text x="0" y="-5" fill="#fce289" font-size="10" font-weight="bold" text-anchor="middle">N</text>
              <polygon points="0,-12 -3,-3 3,-3" fill="#d4af37"/>
              <polygon points="0,12 -3,3 3,3" fill="#555"/>
            </g>
          </svg>
        </div>
      </div>
    `;

    this.container.innerHTML = svgHTML;
    this.updateHighlight();
  }

  updateHighlight() {
    const nodes = this.container.querySelectorAll('.map-room-node');
    nodes.forEach(node => {
      const id = parseInt(node.getAttribute('data-room-id'));
      const rect = node.querySelector('.map-room-rect');
      if (rect) {
        if (id === this.activeRoomId) {
          rect.classList.add('active');
        } else {
          rect.classList.remove('active');
        }
      }
    });
  }
}
