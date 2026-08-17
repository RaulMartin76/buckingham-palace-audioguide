/**
 * Base de datos bilingüe completa del recorrido por el Palacio de Buckingham (State Rooms)
 * Con archivos de audio MP3 neuronales de calidad de estudio incluidos.
 */

const BUCKINGHAM_TOUR_DATA = [
  {
    id: 1,
    code: "101",
    nameEs: "Fachada Este y Balcón Real",
    nameEn: "The East Front & The Royal Balcony",
    audioEs: "audio/es/1.mp3",
    audioEn: "audio/en/1.mp3",
    locationEs: "Exterior / Patio de Entrada",
    locationEn: "Exterior / Forecourt",
    duration: "4:15",
    estimatedMinutes: 5,
    tagEs: "Exterior & Llegada",
    tagEn: "Exterior & Arrival",
    summaryEs: "El punto de partida más icónico de la monarquía británica. Aquí se asoma la Familia Real en los grandes acontecimientos históricos.",
    summaryEn: "The most iconic starting point of the British monarchy, where the Royal Family gathers on historic occasions.",
    narrativeEs: `Bienvenidos al Palacio de Buckingham, la residencia oficial y sede administrativa de los monarcas británicos en Londres desde 1837. 

Os encontráis frente a la emblemática Fachada Este, la vista más fotografiada del mundo y el fondo del famoso Cambio de Guardia. Aunque el palacio parece milenario, esta imponente fachada de piedra de Portland fue rediseñada en 1913 por Sir Aston Webb durante el reinado de Jorge V, sustituyendo una piedra anterior que se había deteriorado por el smog londinense.

En el centro de esta fachada se encuentra el célebre Balcón Real. La tradición de saludar a la multitud desde aquí la inició la Reina Victoria en 1851 durante la inauguración de la Gran Exposición, y desde entonces es el epicentro de bodas reales, aniversarios de coronación y el desfile anual de Trooping the Colour.

¿Sabíais cómo saber si el Rey Carlos III está dentro del palacio en este momento? Solo tenéis que alzar la vista al mástil central: si ondea el 'Royal Standard' (el Estandarte Real con los cuatro cuadrantes de Inglaterra, Escocia e Irlanda), el soberano se encuentra en el edificio. Si en su lugar ondea la bandera británica 'Union Jack', el Rey no está presente. 

Preparaos para cruzar las puertas hacia los Salones de Estado, diecinueve estancias deslumbrantes decoradas con algunas de las obras de arte más valiosas de la Royal Collection.`,
    narrativeEn: `Welcome to Buckingham Palace, the official London residence and administrative headquarters of the British monarch since 1837.

You are standing in front of the iconic East Front, the most photographed royal view in the world and the backdrop for the famous Changing of the Guard. Although the palace seems ancient, this grand Portland stone façade was redesigned in 1913 by Sir Aston Webb during the reign of King George V, replacing an earlier façade that had deteriorated due to London smog.

At the very centre of this façade sits the celebrated Royal Balcony. The tradition of appearing before the crowds from here was started by Queen Victoria in 1851 during the opening of the Great Exhibition. Ever since, it has been the stage for royal weddings, coronation jubilees, and the annual Trooping the Colour flypast.

Do you know how to tell if King Charles III is currently inside the palace? Simply look up at the main flagpole: if the Royal Standard is flying, the sovereign is in residence. If the Union Jack is raised instead, the King is away.

Prepare to step inside the magnificent State Rooms, nineteen dazzling ceremonial rooms adorned with some of the greatest treasures of the Royal Collection.`,
    highlightsEs: [
      "El Mástil Central: Comprobad si ondea el Royal Standard (Rey en casa) o la Union Jack.",
      "El Balcón Real: El balcón central donde se celebró el beso de bodas reales y los Jubileos.",
      "Las Puertas de Hierro Forjado: Con los escudos de armas reales en relieve dorado.",
      "Piedra de Portland: La piedra caliza blanca clásica que resiste el clima de Londres."
    ],
    highlightsEn: [
      "The Central Flagpole: Check whether the Royal Standard or the Union Jack is flying.",
      "The Royal Balcony: The central balcony famous for royal wedding appearances and jubilees.",
      "Wrought-Iron Gates: Featuring the royal coat of arms in gilded relief.",
      "Portland Stone: The classic durable white limestone of London's monuments."
    ],
    curiositiesEs: [
      "El Palacio cuenta con 775 habitaciones, incluyendo 19 Salones de Estado, 52 dormitorios reales y 78 baños.",
      "Bajo el palacio hay una compleja red de pasadizos que conectan con calles cercanas y Clarence House.",
      "En 1982, un hombre llamado Michael Fagan trepó por un canalón y llegó hasta el dormitorio de la Reina Isabel II."
    ],
    curiositiesEn: [
      "The Palace has 775 rooms, including 19 State Rooms, 52 royal and guest bedrooms, and 78 bathrooms.",
      "Underneath lies a historic network of tunnels connecting with nearby streets and Clarence House.",
      "In 1982, an intruder named Michael Fagan famously climbed a drainpipe into Queen Elizabeth II's bedroom."
    ]
  },
  {
    id: 2,
    code: "102",
    nameEs: "El Gran Vestíbulo y la Gran Escalera",
    nameEn: "The Grand Hall & The Grand Staircase",
    audioEs: "audio/es/2.mp3",
    audioEn: "audio/en/2.mp3",
    locationEs: "Planta Principal / Acceso a Salones",
    locationEn: "Ground Floor / State Room Access",
    duration: "4:45",
    estimatedMinutes: 6,
    tagEs: "Arquitectura Monumental",
    tagEn: "Grand Architecture",
    summaryEs: "La entrada triunfal diseñada por John Nash. Una escalera de bronce bañado en oro y hojas de acanto que quita el aliento.",
    summaryEn: "The grand entrance designed by John Nash, featuring a breathtaking gilded bronze balustrade of acanthus leaves.",
    narrativeEs: `Al cruzar el umbral del Gran Vestíbulo entramos en el corazón soñado por el rey Jorge IV y su arquitecto estrella, John Nash, a principios de la década de 1820. Jorge IV transformó la antigua Buckingham House en un palacio monumental digno del imperio británico, gastando una fortuna colosal.

Fijaos en la Gran Escalera. Es una obra maestra de la fundición de bronce. La balaustrada dorada no es de hierro pintado, sino de bronce fundido al mercurio con un elaborado patrón de hojas de acanto, robles y laureles. 

La escalera asciende en dos tramos simétricos bajo una impresionante cúpula acristalada con paneles de cristal esmerilado que bañan el espacio de luz natural cenital. En las paredes que os rodean cuelgan los retratos de la familia de la Reina Victoria, pintados por Sir George Hayter y Sir Thomas Lawrence.

Este era el camino obligatorio para todos los embajadores y reyes extranjeros cuando eran invitados a palacio: el ascenso por esta escalera estaba meticulosamente calculado para impresionar con la grandeza de la Corona.`,
    narrativeEn: `Stepping into the Grand Hall brings us into the grand vision of King George IV and his architect John Nash in the 1820s. George IV transformed Buckingham House into a monumental palace worthy of a world empire, spending an extravagant fortune.

Look at the Grand Staircase. It is a triumph of bronze casting. The gilded balustrade is made of cast bronze richly chased with patterns of acanthus, oak, and laurel leaves.

The staircase sweeps upward in symmetrical flights beneath an impressive glazed dome with frosted glass panels that flood the staircase with natural light. The surrounding walls are hung with full-length portraits of Queen Victoria’s family, painted by Sir George Hayter and Sir Thomas Lawrence.

This was the mandatory procession route for foreign ambassadors and visiting monarchs: walking up this majestic staircase was carefully orchestrated to inspire awe before reaching the State Apartments.`,
    highlightsEs: [
      "La Balaustrada de Bronce Dorado: Obra de Samuel Parker de 1828, una de las más costosas de Europa.",
      "La Cúpula Cenital: Claraboya con yeserías doradas de motivos florales de los maestros Bernasconi.",
      "Retratos de Familia: El retrato de la joven Reina Victoria en su coronación.",
      "El Suelo de Mármol: Mármol pulido blanco y negro colocado con precisión geométrica."
    ],
    highlightsEn: [
      "The Gilt-Bronze Balustrade: Masterpiece by Samuel Parker (1828), one of the costliest in Europe.",
      "The Glazed Dome: Skylight with gilded plaster floral mouldings by the Bernasconi brothers.",
      "Family Portraits: Portraits of the young Queen Victoria and her father, the Duke of Kent.",
      "Marble Pavement: Polished black and white marble laid in geometric precision."
    ],
    curiositiesEs: [
      "El coste de construir esta escalera enfureció tanto al Parlamento que el arquitecto John Nash fue despedido tras morir Jorge IV.",
      "Las alfombras carmesí que pisáis se cepillan a mano a diario para preservar la lana pura."
    ],
    curiositiesEn: [
      "The immense cost of this staircase caused such outrage in Parliament that John Nash was dismissed after George IV's death.",
      "The crimson carpets are hand-brushed daily to protect the delicate natural wool fibres."
    ]
  },
  {
    id: 3,
    code: "103",
    nameEs: "El Salón de Dibujo Verde",
    nameEn: "The Green Drawing Room",
    audioEs: "audio/es/3.mp3",
    audioEn: "audio/en/3.mp3",
    locationEs: "Planta Noble",
    locationEn: "Principal Floor",
    duration: "3:30",
    estimatedMinutes: 4,
    tagEs: "Salones de Recepción",
    tagEn: "Reception Rooms",
    summaryEs: "La antecámara a la Sala del Trono. Forrada en brocado de seda verde oliva y decorada con cofres de porcelana de Sèvres.",
    summaryEn: "The antechamber to the Throne Room, lined in emerald green silk and adorned with Sèvres porcelain.",
    narrativeEs: `El Green Drawing Room actúa como una majestuosa antesala para quienes van a ser recibidos en la Sala del Trono. 

Lo primero que os llamará la atención es el intenso color de las paredes: están tapizadas con un brocado de seda verde esmeralda y oro, tejido siguiendo patrones históricos del siglo XIX. 

En el techo podéis admirar un fastuoso artesonado diseñado por Nash con relieves en yeso dorado que muestran las estrellas de las órdenes de caballería británicas: la Orden de la Jarretera, la Orden del Cardo y la Orden de San Patricio.

Observad los muebles: gran parte de las consolas y cómodas fueron encargadas por el rey Jorge IV, un apasionado coleccionista del arte francés del siglo XVIII. Entre ellos destacan los exquisitos jarrones de porcelana de Sèvres en color verde manzana y azul celeste.`,
    narrativeEn: `The Green Drawing Room serves as a magnificent antechamber for guests awaiting audience in the Throne Room.

The most striking feature is the vibrant emerald-green silk wall hanging, woven with golden Regency floral patterns. This room was designed to provide a rich visual contrast before entering the crimson splendour of the Throne Room.

Look up at the ceiling: John Nash decorated the coffered ceiling with gilded plaster emblems of the British chivalric orders—the Order of the Garter, the Order of the Thistle, and the Order of St Patrick.

The furniture includes superb French neoclassical commodes and cabinets acquired by King George IV, along with magnificent apple-green and turquoise Sèvres porcelain vases.`,
    highlightsEs: [
      "Tapicería de Seda Verde: Seda tejida con patrones florales georgianos.",
      "Techos con Emblemas de Caballería: Insignias de la Orden de la Jarretera.",
      "Porcelanas de Sèvres: Piezas únicas elaboradas para las cortes de Luis XV y Luis XVI."
    ],
    highlightsEn: [
      "Green Silk Wallcoverings: Woven with historic Georgian damask motifs.",
      "Chivalric Emblems: Plaster badges of the Most Noble Order of the Garter.",
      "Sèvres Porcelain: Rare royal pieces commissioned for the French court."
    ],
    curiositiesEs: [
      "Aquí se reúnen los invitados más ilustres antes de entrar en cortejo solemne hacia los banquetes.",
      "En este salón se tomaron las fotos oficiales del bautizo del Príncipe Jorge de Gales en 2013."
    ],
    curiositiesEn: [
      "Honoured guests assemble here in procession before entering state banquets.",
      "Official christening portraits of Prince George of Wales were photographed in this room in 2013."
    ]
  },
  {
    id: 4,
    code: "104",
    nameEs: "La Sala del Trono",
    nameEn: "The Throne Room",
    audioEs: "audio/es/4.mp3",
    audioEn: "audio/en/4.mp3",
    locationEs: "Planta Noble / Ala Central",
    locationEn: "Principal Floor / Centre Wing",
    duration: "5:10",
    estimatedMinutes: 6,
    tagEs: "Momento Cumbre",
    tagEn: "Ceremonial Centrepiece",
    summaryEs: "El epicentro ceremonial del Imperio. El estrado con los dos tronos dorados bajo un arco triunfal de ángeles alados.",
    summaryEn: "The ceremonial heart of the palace, featuring the twin gilded coronation thrones beneath a triumphal arch.",
    narrativeEs: `Nos encontramos en la estancia más teatral y solemne de todo el palacio: The Throne Room.

Bajo un dosel de terciopelo carmesí rematado por la Corona Imperial y un espectacular arco triunfal sostenido por dos figuras aladas doradas de la Victoria, se alzan los dos 'Chairs of Estate' (los Tronos de Estado). 

Fijaos con atención en los respaldos bordados a mano con hilo de oro: el trono de la izquierda muestra la 'EIIR' de la Reina Isabel II, utilizado en su coronación en 1953; y el de la derecha el del Príncipe Felipe, Duque de Edimburgo. En las ceremonias más recientes, han sido adaptados para el Rey Carlos III y la Reina Camila.

El friso blanco y oro que rodea la parte alta de la pared representa la Guerra de las Dos Rosas (entre la Casa de Lancaster y la Casa de York), culminando con la unión en la dinastía Tudor.

Este salón ha sido testigo de fotos inolvidables: aquí se tomaron los retratos oficiales de las bodas de Isabel y Felipe (1947), Carlos y Diana (1981), y Guillermo y Kate (2011).`,
    narrativeEn: `We have arrived at the most theatrical and historic room in the palace: The Throne Room.

Under a crimson velvet canopy crowned by the Imperial Crown and a magnificent proscenium arch supported by two winged figures of Victory, stand the twin Chairs of Estate.

Notice the intricate gold-thread embroidery on the chair backs: the left throne bears Queen Elizabeth II’s cipher ‘EIIR’ from her 1953 coronation; the right was made for Prince Philip, Duke of Edinburgh. Today they are used for King Charles III and Queen Camilla.

The frieze around the upper walls depicts scenes from the Wars of the Roses, showing the conflict between Lancaster and York and their union under the Tudor Rose.

This room is world-famous as the setting for royal wedding portraits, including those of Queen Elizabeth II in 1947, Charles and Diana in 1981, and William and Kate in 2011.`,
    highlightsEs: [
      "Los Tronos de Estado: Bordados con hilos de oro y plata con los monogramas reales.",
      "El Arco Triunfal y las Victorias Aladas: Esculpidas por William Pitts.",
      "El Friso de la Guerra de las Dos Rosas: Relieves históricos de la unificación inglesa."
    ],
    highlightsEn: [
      "The Chairs of Estate: Hand-embroidered with gold and silver royal cyphers.",
      "The Triumphal Arch: Supported by winged figures of Victory sculpted by William Pitts.",
      "Wars of the Roses Frieze: Historic reliefs depicting English royal unity."
    ],
    curiositiesEs: [
      "El trono medieval original (Coronation Chair) permanece siempre en la Abadía de Westminster.",
      "En el estrado hay marcas discretas en la alfombra para posicionar a la corte según su rango."
    ],
    curiositiesEn: [
      "The historic medieval coronation chair stays permanently at Westminster Abbey.",
      "Discreet positioning marks on the dais carpet guide royalty according to strict precedence."
    ]
  },
  {
    id: 5,
    code: "105",
    nameEs: "La Galería de Cuadros",
    nameEn: "The Picture Gallery",
    audioEs: "audio/es/5.mp3",
    audioEn: "audio/en/5.mp3",
    locationEs: "Galería Central de 47 metros",
    locationEn: "Central Gallery (47 metres)",
    duration: "5:30",
    estimatedMinutes: 8,
    tagEs: "Obras Maestras del Arte",
    tagEn: "Masterpiece Art",
    summaryEs: "Una de las pinacotecas privadas más valiosas del planeta: obras maestras de Rembrandt, Rubens, Vermeer y Canaletto.",
    summaryEn: "One of the world's greatest private art collections, featuring masterpieces by Rembrandt, Vermeer, Rubens and Canaletto.",
    narrativeEs: `Estáis recorriendo una imponente galería de 47 metros de longitud diseñada por John Nash expresamente para albergar la fabulosa colección de pintura de Jorge IV. Cuenta con una claraboya de cristal corrida que proyecta luz natural uniforme sobre los lienzos.

Aquí se reúnen auténticos tesoros mundiales de la historia del arte:
1. Las obras de **Rembrandt**, como su célebre 'Retrato de Agatha Bas' y 'El constructor naval y su esposa', con su inigualable claroscuro.
2. Los grandes lienzos mitológicos de **Peter Paul Rubens**.
3. 'La lección de música' de **Johannes Vermeer**, uno de los escasísimos 34 cuadros que se conservan de este genio en todo el mundo.
4. Las deslumbrantes vistas de Venecia de **Canaletto**.`,
    narrativeEn: `You are walking through a 47-metre gallery designed by John Nash specifically to house King George IV’s peerless collection of Old Master paintings.

The skylight running along the ceiling bathes the paintings in even, natural daylight.

Among the world treasures displayed here:
1. **Rembrandt van Rijn**: The famous 'Shipbuilder and His Wife' and 'Portrait of Agatha Bas', showcasing his dramatic chiaroscuro.
2. **Peter Paul Rubens**: Dynamic, vibrant mythological and biblical canvases.
3. **Johannes Vermeer**: 'The Music Lesson', one of only 34 surviving Vermeer paintings in existence worldwide.
4. **Canaletto**: Luminous Venetian vedute captured with breathtaking detail.`,
    highlightsEs: [
      "'La Lección de Música' de Vermeer: Joya absoluta del barroco holandés.",
      "'El Constructor Naval' de Rembrandt: Uno de los retratos dobles más famosos del mundo.",
      "El Techo Acristalado: Con filtros de protección UV de última tecnología."
    ],
    highlightsEn: [
      "Vermeer's 'The Music Lesson': A pinnacle of Golden Age Dutch art.",
      "Rembrandt's 'The Shipbuilder and His Wife': One of his most celebrated double portraits.",
      "UV-Filtered Glass Skylight: State-of-the-art conservation lighting."
    ],
    curiositiesEs: [
      "Durante la Segunda Guerra Mundial, los cuadros fueron evacuados en secreto a cuevas de Gales para salvarlos de las bombas.",
      "Las obras rotan periódicamente para préstamos internacionales o visitas de estado."
    ],
    curiositiesEn: [
      "During the Blitz in World War II, the entire collection was hidden in Welsh caves to protect it from air raids.",
      "Paintings are periodically rearranged for international state visits."
    ]
  },
  {
    id: 6,
    code: "106",
    nameEs: "La Galería Este y Pasillos Reales",
    nameEn: "The East Gallery & Cross Gallery",
    audioEs: "audio/es/6.mp3",
    audioEn: "audio/en/6.mp3",
    locationEs: "Corredor Este",
    locationEn: "East Corridor",
    duration: "3:00",
    estimatedMinutes: 3,
    tagEs: "Historia de la Dinastía",
    tagEn: "Dynastic History",
    summaryEs: "El corredor de unión con bustos de mármol, consolas francesas y retratos de los reyes de la Casa de Hannover.",
    summaryEn: "The linking corridor lined with marble busts, French giltwood consoles, and Hanoverian royal portraits.",
    narrativeEs: `Este corredor conecta la Galería de Cuadros con los salones de banquetes. 

A lo largo de los muros podréis contemplar los retratos oficiales de los reyes de la Casa de Hannover: el rey Jorge III (quien compró este palacio originalmente en 1761 como regalo para la Reina Carlota), Jorge IV, Guillermo IV y la Reina Victoria.

Fijaos en los relojes de bronce dorado ('bronze doré') de precisión astronómica que decoran las consolas, cuidados semanalmente por los relojeros reales.`,
    narrativeEn: `This gallery connects the Picture Gallery with the state entertainment rooms.

Along the walls hang official portraits of the House of Hanover: King George III (who purchased Buckingham House in 1761 as a family residence for Queen Charlotte), George IV, William IV, and Queen Victoria.

Admire the magnificent gilt-bronze clocks on the marble consoles, meticulously wound each week by the Palace's dedicated horologists.`,
    highlightsEs: [
      "Retrato de Jorge III: El rey que adquirió la propiedad en 1761.",
      "Relojes de Época Georgiana: Obras mecánicas en perfecto funcionamiento.",
      "Bustos en Mármol: Esculturas de estadistas como el Duque de Wellington."
    ],
    highlightsEn: [
      "Portrait of George III: The King who bought the palace in 1761 for £28,000.",
      "Georgian Ormolu Clocks: Exceptional mechanical timepieces still in service.",
      "Marble Busts: Sculptures of great commanders including the Duke of Wellington."
    ],
    curiositiesEs: [
      "El palacio cuenta con un equipo de dos relojeros dedicados a mantener los más de 1.000 relojes históricos."
    ],
    curiositiesEn: [
      "The Royal Household employs two dedicated horologists to care for over 1,000 historic clocks."
    ]
  },
  {
    id: 7,
    code: "107",
    nameEs: "El Salón de Baile",
    nameEn: "The Ballroom",
    audioEs: "audio/es/7.mp3",
    audioEn: "audio/en/7.mp3",
    locationEs: "Ala Oeste",
    locationEn: "West Wing",
    duration: "5:20",
    estimatedMinutes: 7,
    tagEs: "Grandes Banquetes de Estado",
    tagEn: "State Banquets & Investitures",
    summaryEs: "El salón más grande de todo el palacio. Inaugurado por la Reina Victoria, sede de banquetes de estado para 170 dignatarios.",
    summaryEn: "The largest room in the palace, host to glittering State Banquets for 170 world leaders and royal investitures.",
    narrativeEs: `Estáis entrando en la habitación más grande de todo el palacio: The Ballroom. Con 37 metros de largo y techos de casi 14 metros, fue inaugurado en 1856 por la Reina Victoria para celebrar el fin de la Guerra de Crimea.

Hoy cumple dos funciones esenciales:
1. **Las Investiduras Reales**: Donde el Rey nombra Caballeros y entrega medallas del Imperio Británico tocando los hombros con la espada ceremonial.
2. **Los Banquetes de Estado**: Para visitas de presidentes y monarcas mundiales, con una mesa monumental en forma de herradura para 170 comensales.

El protocolo es milimétrico: cada cubierto se mide con regla a exactamente 45 centímetros del contiguo. Se utilizan más de 4.000 piezas del histórico servicio de plata sobredorada 'Grand Service'.`,
    narrativeEn: `You are now standing in the largest room in Buckingham Palace: The Ballroom. Measuring 37 metres long with 14-metre ceilings, it was opened in 1856 by Queen Victoria to celebrate the end of the Crimean War.

Today, it is the setting for two grand traditions:
1. **Royal Investitures**: Where the King confers knighthoods using the ceremonial sword and awards honours like the OBE.
2. **State Banquets**: Held in honour of visiting heads of state, seating 170 guests along an immense horseshoe-shaped table.

The table setting is an art of extreme precision: every knife and fork is aligned using a ruler exactly 45 centimetres apart. Over 4,000 pieces of the historic gilded silver 'Grand Service' are used.`,
    highlightsEs: [
      "El Estrado con Tronos Reales: Coronados por réplicas de coronas y tapices heráldicos.",
      "Las Seis Lámparas de Araña: Cada una pesa más de una tonelada de cristal tallado.",
      "El Órgano Histórico: Diseñado para las grandes orquestas victorianas."
    ],
    highlightsEn: [
      "Canopied Throne Dais: Featuring royal heraldic tapestries.",
      "Six Giant Chandeliers: Each weighing over one ton of brilliant crystal.",
      "Historic Organ: Built for grand Victorian ballroom orchestra performances."
    ],
    curiositiesEs: [
      "Montar un banquete de estado requiere más de 10 días de preparación minuciosa.",
      "Un sistema de luces secretas avisa a los camareros para servir a todos los comensales a la vez."
    ],
    curiositiesEn: [
      "Setting up a State Banquet takes the palace staff more than 10 days of meticulous preparation.",
      "A discreet traffic-light system signals footmen to serve all guests in unison."
    ]
  },
  {
    id: 8,
    code: "108",
    nameEs: "El Comedor de Estado",
    nameEn: "The State Dining Room",
    audioEs: "audio/es/8.mp3",
    audioEn: "audio/en/8.mp3",
    locationEs: "Ala Oeste",
    locationEn: "West Wing",
    duration: "4:00",
    estimatedMinutes: 5,
    tagEs: "Cenas Reales & Protocolo",
    tagEn: "Royal Dining & Protocol",
    summaryEs: "El salón donde se celebran los almuerzos de gala oficiales, rodeado por retratos de cuerpo entero de los reyes británicos.",
    summaryEn: "The room for official state luncheons, framed by full-length portraits of Britain’s Hanoverian monarchs.",
    narrativeEs: `El Comedor de Estado es uno de los salones más refinados del palacio. Sus paredes están cubiertas por damasco de seda carmesí que resalta con el blanco y oro del artesonado.

En esta mesa de caoba maciza pulida se celebran los almuerzos oficiales con mandatarios y comidas íntimas de bodas reales.

En las paredes cuelgan retratos de cuerpo entero de los monarcas británicos pintados por Gainsborough y Sir Joshua Reynolds. Fijaos en las sillas doradas tapizadas en terciopelo rojo, encargadas originalmente para la coronación de Jorge IV en 1821.`,
    narrativeEn: `The State Dining Room is one of the most richly coloured rooms in the palace, lined with crimson silk damask set against gold and white mouldings.

At this gleaming mahogany table, official luncheons are held for visiting dignitaries, prime ministers, and royal wedding celebrations.

On the walls hang majestic full-length portraits of Britain's kings by Thomas Gainsborough and Sir Joshua Reynolds. The gilded dining chairs in red velvet were commissioned for George IV’s 1821 coronation.`,
    highlightsEs: [
      "La Gran Mesa de Caoba Pulida: Refleja las copas de cristal y centros de mesa dorados.",
      "Retrato de Jorge IV con el manto de coronación por Thomas Lawrence.",
      "Chimeneas Gemelas de Mármol Blanco con relieves de motivos báquicos."
    ],
    highlightsEn: [
      "Polished Mahogany Table: Reflecting Baccarat crystal and gilded silver centrepieces.",
      "George IV Coronation Portrait: Wearing his majestic ermine coronation robes.",
      "Twin White Marble Chimneypieces: Carved with classical banquet reliefs."
    ],
    curiositiesEs: [
      "El menú de las cenas en palacio se redacta tradicionalmente en idioma francés.",
      "La Reina Isabel II conversaba con el comensal a su derecha en el primer plato y con el de la izquierda en el segundo."
    ],
    curiositiesEn: [
      "State banquet menus at Buckingham Palace are still traditionally written in French.",
      "Queen Elizabeth II adhered to a strict rule: chatting with her right guest during the first course, and left guest during the main."
    ]
  },
  {
    id: 9,
    code: "109",
    nameEs: "El Salón de Dibujo Azul",
    nameEn: "The Blue Drawing Room",
    audioEs: "audio/es/9.mp3",
    audioEn: "audio/en/9.mp3",
    locationEs: "Ala Sur / Fachada de Jardines",
    locationEn: "South Wing / Garden Front",
    duration: "3:45",
    estimatedMinutes: 4,
    tagEs: "Elegancia Imperial",
    tagEn: "Imperial Elegance",
    summaryEs: "Salón de recepción con 30 columnas monumentales de scagliola azul imitación lapislázuli y la mesa de Napoleón.",
    summaryEn: "A magnificent reception room with 30 columns imitating lapis lazuli and Napoleon’s famous Table of the Grand Commanders.",
    narrativeEs: `El Blue Drawing Room es una sinfonía de luz, oro y azul profundo.

Las paredes están recubiertas de seda azul real, pero lo que distingue verdaderamente a esta sala son las 30 monumentales columnas que la rodean: están hechas de 'scagliola' (un estuco italiano maestro que imita a la perfección el lapislázuli), rematadas con capiteles de bronce dorado.

Aquí se custodia la célebre **'Mesa de los Grandes Comandantes'**, una mesa circular de porcelana de Sèvres encargada por Napoleón Bonaparte en 1806 con la cabeza de Alejandro Magno en el centro, entregada a la monarquía británica tras la derrota de Napoleón en Waterloo.`,
    narrativeEn: `The Blue Drawing Room is a dazzling showcase of gold leaf and royal blue silk damask.

Around the perimeter stand 30 monumental columns: they are not solid marble, but masterfully crafted 'scagliola' plaster imitating lapis lazuli stone, capped with gilt-bronze Corinthian capitals.

Here stands one of the world's greatest treasures: the **Table of the Grand Commanders**, a circular Sèvres porcelain table commissioned by Napoleon Bonaparte in 1806, featuring Alexander the Great at its centre, acquired by the British Crown after Waterloo.`,
    highlightsEs: [
      "La Mesa de los Grandes Comandantes de Napoleón: Obra cumbre de porcelana de Sèvres.",
      "Columnas de Scagliola Azul: Recrean con maestría el color del lapislázuli.",
      "Grandes Ventanales con vistas a la terraza y jardines del palacio."
    ],
    highlightsEn: [
      "Napoleon's Table of the Grand Commanders: Sèvres porcelain masterpiece.",
      "Blue Scagliola Columns: Master stucco mimicking lapis lazuli stone.",
      "Grand French Windows: Offering panoramic views of the Palace Garden terrace."
    ],
    curiositiesEs: [
      "Esta sala era la favorita de la Reina Victoria para veladas musicales íntimas con el Príncipe Alberto."
    ],
    curiositiesEn: [
      "Queen Victoria loved hosting intimate musical evenings with Prince Albert in this room."
    ]
  },
  {
    id: 10,
    code: "110",
    nameEs: "El Salón de Música",
    nameEn: "The Music Room",
    audioEs: "audio/es/10.mp3",
    audioEn: "audio/en/10.mp3",
    locationEs: "Pabellón Central hacia Jardines",
    locationEn: "Central Garden Bow",
    duration: "4:30",
    estimatedMinutes: 5,
    tagEs: "Bautizos & Tradición",
    tagEn: "Royal Baptisms & Music",
    summaryEs: "El salón semicircular de acústica perfecta. El lugar sagrado donde han sido bautizados el Rey Carlos III y el Príncipe Guillermo.",
    summaryEn: "The domed bow room with flawless acoustics, sacred setting for the christenings of King Charles III and Prince William.",
    narrativeEs: `El Music Room se proyecta hacia el exterior con una fachada semicircular de grandes ventanales.

Destaca su fabuloso suelo de taracea: un parquet de maderas nobles exóticas (satén, palisandro, caoba y boj) ensamblado a mano en 1827 formando complejas estrellas geométricas, sin un solo clavo visible.

Este salón es el lugar donde son bautizados los príncipes británicos. Aquí fue bautizado el propio Rey Carlos III en 1948, la Princesa Ana y el Príncipe Guillermo, utilizando la histórica 'Lily Font' (Pila Bautismal de los Lirios) de plata dorada con agua traída del Río Jordán.`,
    narrativeEn: `The Music Room projects outwards towards the garden with a grand semicircular bow.

Look down at the remarkable inlaid parquet floor: made from exotic woods (satinwood, rosewood, mahogany, and tulipwood) crafted in 1827 into intricate starburst patterns without a single visible nail.

This room is the traditional setting for royal christenings. King Charles III (1948), the Princess Royal, and Prince William were all baptized here over the golden 'Lily Font' using consecrated water from the River Jordan.`,
    highlightsEs: [
      "El Suelo de Marquetería Geométrica: Maderas nobles ensambladas en 1827.",
      "El Gran Piano de Cola Dorado de Sébastien Érard decorado para la Reina Victoria.",
      "Cúpula Cenital y Columnas Rosas de scagliola que crean una luz única."
    ],
    highlightsEn: [
      "Inlaid Parquet Floor: Flawless geometric marquetry from 1827.",
      "Gilded Sébastien Érard Grand Piano: Painted with cherubs for Queen Victoria.",
      "Glazed Domed Ceiling & Rose Columns: Creating warm, radiant natural light."
    ],
    curiositiesEs: [
      "El célebre compositor Felix Mendelssohn tocó el piano aquí a cuatro manos junto a la Reina Victoria."
    ],
    curiositiesEn: [
      "Felix Mendelssohn famously played piano duets here with Queen Victoria and Prince Albert."
    ]
  },
  {
    id: 11,
    code: "111",
    nameEs: "El Salón Blanco (La Puerta Secreta)",
    nameEn: "The White Drawing Room & Secret Door",
    audioEs: "audio/es/11.mp3",
    audioEn: "audio/en/11.mp3",
    locationEs: "Ala Norte / Salón Privado",
    locationEn: "North Wing / Private Entrance",
    duration: "5:00",
    estimatedMinutes: 6,
    tagEs: "Secreto Real Más Famoso",
    tagEn: "Most Famous Royal Secret",
    summaryEs: "La estancia más deslumbrante en blanco y oro. Oculta la famosa puerta secreta por donde el Rey entra desde sus aposentos.",
    summaryEn: "The dazzling white and gold salon concealing the famous secret hidden door used by the King from his private apartments.",
    narrativeEs: `Hemos llegado a la estancia más cinematográfica de todo el palacio: The White Drawing Room.

La decoración en blanco y pan de oro de 24 quilates es de un lujo supremo. Pero lo que todo el mundo busca con la mirada es: **LA PUERTA SECRETA DEL REY**.

Mirad hacia la pared del fondo a la izquierda: veréis lo que parece ser un gigantesco espejo dorado de pared y una consola con un bello jarrón de porcelana encima. ¡Es una ilusión óptica! En realidad, todo el conjunto (el espejo y la consola con sus adornos pegados) es una puerta oculta pivotante que conecta directamente con los apartamentos privados del Rey.

A través de este pasaje secreto, el monarca entra en la sala para reunirse con sus invitados. También fue el escenario habitual de los tradicionales Discursos de Navidad de la Reina Isabel II.`,
    narrativeEn: `We have reached the most enchanting room in the palace: The White Drawing Room.

Draped in brilliant white and 24-carat gold leaf, it holds the palace’s most famous architectural surprise: **THE KING’S SECRET DOOR**.

Look at the back-left wall: what appears to be a monumental gilded mirror with a console table and porcelain vases is actually a concealed jib door! The entire wall section pivots seamlessly, opening into the King's private royal apartments.

The monarch steps through this hidden doorway to greet guests at receptions. It was also the cherished backdrop for Queen Elizabeth II’s televised Christmas Broadcasts.`,
    highlightsEs: [
      "La Puerta Secreta Oculta: Buscad la consola y el espejo dorado que giran como puerta batiente.",
      "El Escritorio de Riesener: Obra maestra mecánica de madera de amaranto y bronce.",
      "El Gran Espejo de Reflexión que duplica la luz de las arañas de cristal."
    ],
    highlightsEn: [
      "The Concealed Secret Door: Notice the mirror and console table that pivot open.",
      "Riesener Roll-Top Desk: One of the world's most prized French royal mechanical desks.",
      "Full-Length Mirror Illuminations: Reflecting crystal chandeliers across the room."
    ],
    curiositiesEs: [
      "Los jarrones sobre la consola secreta están atornillados por dentro para que no se caigan al abrir la puerta.",
      "Aquí el Rey recibe formalmente las credenciales de los nuevos embajadores."
    ],
    curiositiesEn: [
      "The porcelain ornaments on the secret console are bolted down so they never move when the door opens.",
      "Foreign ambassadors are officially presented to the King in this room."
    ]
  },
  {
    id: 12,
    code: "112",
    nameEs: "El Vestíbulo de Mármol y Sala Bow",
    nameEn: "The Marble Hall & The Bow Room",
    audioEs: "audio/es/12.mp3",
    audioEn: "audio/en/12.mp3",
    locationEs: "Planta Baja / Salida a Jardines",
    locationEn: "Ground Floor / Garden Exit",
    duration: "3:40",
    estimatedMinutes: 4,
    tagEs: "Escultura Clásica",
    tagEn: "Classical Sculpture",
    summaryEs: "Espacio columnado con esculturas de mármol de Antonio Canova que sirve de paso hacia los jardines reales.",
    summaryEn: "A columned hall lined with Antonio Canova’s neoclassical marble sculptures leading to the royal garden terrace.",
    narrativeEs: `Descendemos hacia la planta baja para atravesar el Marble Hall y el Bow Room, que marcan la transición hacia los jardines privados.

El Marble Hall está revestido de mármol blanco de Carrara y alberga una excepcional colección de escultura neoclásica del maestro italiano **Antonio Canova**. Fijaos en la escultura de 'Marte y Venus', donde el mármol parece piel suave.

A continuación pasamos por el Bow Room, reconocible por sus tapices flamencos del siglo XVII y sus grandes puertas francesas que dan acceso directo a la Gran Terraza del jardín.`,
    narrativeEn: `Descending to the ground floor, we enter the Marble Hall and the Bow Room, bridging the ceremonial palace and the private gardens.

Lined with Carrara marble, the Marble Hall showcases supreme neoclassical masterworks by Italian sculptor **Antonio Canova**, notably 'Mars and Venus', where hard marble is turned into lifelike flesh.

The adjacent Bow Room features magnificent 17th-century Brussels tapestries and French doors opening out onto the royal garden terrace.`,
    highlightsEs: [
      "Escultura 'Marte y Venus' de Antonio Canova en mármol de Carrara.",
      "Columnas monolíticas de mármol blanco italiano.",
      "Tapices Flamencos de Bruselas que narran batallas clásicas."
    ],
    highlightsEn: [
      "Canova's 'Mars and Venus': Neoclassical Carrara marble masterpiece.",
      "Italian Monolithic Marble Columns lining the ground-floor gallery.",
      "17th-Century Brussels Tapestries illustrating classical myths."
    ],
    curiositiesEs: [
      "En el Bow Room la Familia Real se reúne antes de salir a las famosas 'Royal Garden Parties' de verano."
    ],
    curiositiesEn: [
      "The Royal Family gathers in the Bow Room before stepping out to host 30,000 guests at the summer Garden Parties."
    ]
  },
  {
    id: 13,
    code: "113",
    nameEs: "Los Jardines Reales y Lago del Palacio",
    nameEn: "The Palace Gardens & Royal Lake",
    audioEs: "audio/es/13.mp3",
    audioEn: "audio/en/13.mp3",
    locationEs: "Jardines Traseros Privados",
    locationEn: "Private Palace Grounds",
    duration: "4:30",
    estimatedMinutes: 6,
    tagEs: "Naturaleza & Despedida",
    tagEn: "Nature & Farewell",
    summaryEs: "El jardín privado más grande de Londres (16 hectáreas), con un lago de 1,5 hectáreas, colmenas reales y rosaledas históricas.",
    summaryEn: "London's largest private garden (39 acres), featuring a 3.5-acre lake, royal beehives, and historic rose gardens.",
    narrativeEs: `Nuestra visita concluye saliendo a la magnífica terraza que da paso a los Jardines del Palacio de Buckingham: un oasis de 16 hectáreas escondido en pleno centro de Londres.

Es el jardín privado más extenso de la capital británica. Cuenta con:
- Un lago artificial de 1,5 hectáreas con una isla central donde anidan aves acuáticas.
- Una rosaleda con más de 25 variedades de rosas inglesas perfumadas.
- El Varrón de Waterloo (Waterloo Vase), una urna colosal de mármol de 20 toneladas.
- Las colmenas reales que producen la célebre miel de palacio.

Esperamos que hayáis disfrutado enormemente de esta autoguía por los Salones de Estado del Palacio de Buckingham. ¡Pasad por la tienda oficial de recuerdos en el jardín y continuad disfrutando de vuestro viaje por Londres!`,
    narrativeEn: `Our tour concludes as we step out onto the terrace overlooking the Buckingham Palace Gardens: a 39-acre oasis in the heart of London.

It is the largest private garden in the British capital, featuring:
- A 3.5-acre lake with a wildlife island sanctuary.
- A fragrant rose garden with over 25 varieties of English roses.
- The Waterloo Vase: A monumental 20-ton single-block marble urn celebrating the victory over Napoleon.
- Royal Beehives producing bespoke palace honey.

We hope you have enjoyed this official State Rooms audio guide. Visit the garden marquee gift shop and enjoy the rest of your wonderful trip to London!`,
    highlightsEs: [
      "El Varrón de Waterloo (Waterloo Vase): Urna colosal de mármol de 20 toneladas.",
      "El Lago del Palacio y la Isla Central: Refugio de aves acuáticas.",
      "Las Colmenas Reales que producen miel artesanal de palacio."
    ],
    highlightsEn: [
      "The Waterloo Vase: Monumental 20-ton sculpted marble vase.",
      "The Palace Lake & Island: Protected wildlife haven.",
      "The Royal Beehives producing organic palace honey."
    ],
    curiositiesEs: [
      "Cada verano se sirven en estos jardines más de 27.000 tazas de té británico y 20.000 sándwiches durante las Garden Parties.",
      "Los helicópteros reales aterrizan en la gran pradera central del jardín."
    ],
    curiositiesEn: [
      "Over 27,000 cups of tea and 20,000 cucumber sandwiches are served here during summer Garden Parties.",
      "The Sovereign’s helicopter lands on the central lawn for official royal departures."
    ]
  }
];
