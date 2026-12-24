export const VERSION='1.1.0';
export const uid=()=>crypto.randomUUID();
export const iso=(y,m=1,d=1)=>({y,m,d});
export const validYear=y=>Number.isInteger(y)&&y>=-9999&&y<=9999&&y!==0;
const astronomical=y=>y<0?y+1:y;
export function dayNumber(y,m=1,d=1){const a=new Date(0);a.setUTCFullYear(astronomical(y),m-1,d);a.setUTCHours(0,0,0,0);return a.getTime()/86400000;}
export function parseDate(s){const match=String(s).trim().match(/^(-?\d{1,4})(?:-(\d{2})(?:-(\d{2}))?)?$/);if(!match)throw Error('Usá año, AAAA-MM o AAAA-MM-DD (a. C. con signo negativo).');const y=Number(match[1]),m=match[2]?Number(match[2]):null,d=match[3]?Number(match[3]):null;if(!validYear(y)||m!==null&&(m<1||m>12)||d!==null&&(d<1||d>31))throw Error('Fecha no válida; no existe el año 0.');if(d!==null){const test=new Date(dayNumber(y,m,d)*86400000);if(test.getUTCMonth()!==m-1||test.getUTCDate()!==d)throw Error('Día no válido para ese mes.');}return {y,m,d};}
export function bounds(s){const {y,m,d}=parseDate(s);const start=dayNumber(y,m||1,d||1);const end=d?start:m?dayNumber(y,m+1,1)-1:dayNumber(y,13,1)-1;return [start,end];}
export function label(s){const {y,m,d}=parseDate(s);return [d,m,Math.abs(y)].filter(v=>v!==null).join('/')+(y<0?' a. C.':'');}
export function eventBounds(e){const [a,b]=bounds(e.start);return [a,e.end?bounds(e.end)[1]:b];}
export function overlaps(e,a,b){const [x,y]=eventBounds(e);return x<=b&&y>=a;}
export function cut(from,to=from){const [a]=bounds(from),[,b]=bounds(to);if(a>b)throw Error('El final debe ser posterior al inicio.');return [a,b];}
export function elapsed(a,b){const x=parseDate(a),y=parseDate(b);const years=astronomical(y.y)-astronomical(x.y);return {years,days:x.d&&y.d?dayNumber(y.y,y.m,y.d)-dayNumber(x.y,x.m,x.d):null};}
export function validate(data){if(!data||data.schema!==1||!Array.isArray(data.lines)||!Array.isArray(data.events)||!Array.isArray(data.links))throw Error('Formato de Cronoscopio no reconocido.');const ids=new Set();const str=(x,max=5000)=>typeof x==='string'&&x.length<=max;for(const l of data.lines){if(!str(l.id,100)||!l.id||ids.has(l.id)||!str(l.title,200)||!l.title.trim()||!/^#[0-9a-f]{6}$/i.test(l.color))throw Error('Cronología inválida.');ids.add(l.id);}const eventIds=new Set();for(const e of data.events){if(!str(e.id,100)||!e.id||eventIds.has(e.id)||!ids.has(e.line)||!str(e.title,200)||!e.title.trim()||!['event','period','person'].includes(e.kind)||!str(e.start,20)||!str(e.end,20)||typeof e.approx!=='boolean'||!str(e.notes)||!str(e.source))throw Error('Registro inválido.');const [a,b]=eventBounds(e);if(a>b||((e.kind==='period'||e.kind==='person')&&!e.end))throw Error('Intervalo inválido.');eventIds.add(e.id);}const linkIds=new Set();for(const l of data.links){if(!str(l.id,100)||linkIds.has(l.id)||!eventIds.has(l.from)||!eventIds.has(l.to)||l.from===l.to||!str(l.note,1000)||!l.note.trim())throw Error('Vínculo inválido.');linkIds.add(l.id);}return data;}
export function mergeData(a,b){validate(a);validate(b);const out=structuredClone(a),lineMap=new Map(),eventMap=new Map();for(const l of b.lines){const old=out.lines.find(x=>x.id===l.id);if(old&&JSON.stringify(old)===JSON.stringify(l)){lineMap.set(l.id,l.id);continue;}const id=old?uid():l.id;out.lines.push({...l,id});lineMap.set(l.id,id);}for(const e of b.events){const candidate={...e,line:lineMap.get(e.line)};const old=out.events.find(x=>x.id===e.id);if(old&&JSON.stringify(old)===JSON.stringify(candidate)){eventMap.set(e.id,e.id);continue;}const id=old?uid():e.id;out.events.push({...candidate,id});eventMap.set(e.id,id);}for(const l of b.links){const candidate={...l,from:eventMap.get(l.from),to:eventMap.get(l.to)};const old=out.links.find(x=>x.id===l.id);if(old&&JSON.stringify(old)===JSON.stringify(candidate))continue;out.links.push({...candidate,id:old?uid():l.id});}return validate(out);}
export function demo(){const lines=[['ros','Rosario','#b98342'],['world','Historia mundial','#467a96'],['faith','Papado','#8765a8'],['culture','Arte y cultura','#39866e'],['tech','Tecnología y juegos','#ac5461']].map(([id,title,color])=>({id,title,color}));const events=[['central','ros','Fundación de Rosario Central','1889-12-24','','event','https://rosariocentral.com/'],['eiffel','world','Inauguración de la Torre Eiffel','1889-03-31','','event','https://www.toureiffel.paris/'],['leo','faith','Pontificado de León XIII','1878-02-20','1903-07-20','period','https://www.vatican.va/'],['vangogh','culture','Vincent van Gogh','1853-03-30','1890-07-29','person','https://www.vangoghmuseum.nl/'],['nintendo','tech','Fundación de Nintendo','1889-09-23','','event','https://www.nintendo.co.jp/corporate/en/history/index.html']].map(([id,line,title,start,end,kind,source])=>({id,line,title,start,end,kind,source,notes:'Ejemplo editable. Verificá la fecha en la fuente antes de citarla.',approx:false}));return {schema:1,lines,events,links:[]};}

export const CATALOG_VERSION=1;
export const PERIODS=[['all','Todo el archivo','',''],['ancient','Antigüedad','-3000','476'],['medieval','Edad Media','477','1492'],['modern','Edad Moderna','1493','1800'],['xix','Siglo XIX','1801','1900'],['xx','Siglo XX','1901','2000'],['xxi','Siglo XXI','2001','2100'],['1889','Año 1889','1889','1889']];
// Selección inicial no exhaustiva. Las fechas sin mes/día conservan su precisión original.
export function catalog(){
 const d=demo(), vat='https://www.vatican.va/content/vatican/es/holy-father.index.html',nin='https://www.nintendo.co.jp/corporate/en/history/index.html';
 d.lines.push({id:'ar',title:'Historia argentina',color:'#56819b'},{id:'science',title:'Ciencia y exploración',color:'#98743b'});
 const add=(id,line,title,start,end,kind,notes,source,approx=false)=>d.events.push({id,line,title,start,end,kind,notes,source,approx});
 const ev=(id,line,title,start,notes,source,approx=false)=>add(id,line,title,start,'','event',notes,source,approx);
 const period=(id,line,title,start,end,notes,source,approx=false)=>add(id,line,title,start,end,'period',notes,source,approx);
 const person=(id,line,title,start,end,notes,source,approx=false)=>add(id,line,title,start,end,'person',notes,source,approx);
 const originals=[
 ['central','El club nació en el ámbito ferroviario rosarino. Su sede fundacional se encuentra en avenida Alberdi 23 bis.','https://rosariocentral.com/secretariados/subcomision-sede-fundacional/'],
 ['eiffel','Gustave Eiffel inauguró la torre al finalizar su construcción, antes de la apertura al público.','https://www.toureiffel.paris/es/noticias/historia-y-cultura/133-anos-y-330-metros'],
 ['leo','Vincenzo Gioacchino Pecci, elegido el 20 de febrero de 1878; su pontificado terminó el 20 de julio de 1903.',vat],
 ['vangogh','Pintor neerlandés. Su vida coincide con la transformación urbana de Rosario y la inauguración de la Torre Eiffel.','https://www.vangoghmuseum.nl/en/art-and-stories/art/vincent-van-gogh'],
 ['nintendo','Fusajiro Yamauchi inició en Kioto la fabricación y venta de naipes hanafuda.',nin]
 ];
 for(const [id,notes,source] of originals)Object.assign(d.events.find(e=>e.id===id),{notes,source});
 period('egypt-old','world','Imperio Antiguo egipcio','-2649','-2130','Cronología aproximada del Metropolitan Museum; etapa de desarrollo de las grandes pirámides y de la cultura funeraria real.','https://www.metmuseum.org/essays/egypt-in-the-old-kingdom-ca-2649-2150-b-c',true);
 period('parthenon','culture','Construcción del Partenón','-447','-432','Parte de la reconstrucción de la Acrópolis ateniense en tiempos de Pericles.','https://artistproject.metmuseum.org/toah/ht/04/eusb.html');
 period('augustus','world','Gobierno de Augusto','-27','14','Transformación política de Roma bajo el primer emperador.','https://www.metmuseum.org/essays/augustan-rule-27-b-c-14-a-d');
 ev('nicaea','faith','Primer Concilio de Nicea','325','Constantino convocó la reunión episcopal para abordar controversias doctrinales y cuestiones eclesiales.','https://www.cambridge.org/core/books/abs/cambridge-history-of-christianity/first-council-of-nicaea/B97B2BF8910506B68F3A63C6FAA484BE');
 ev('charlemagne','world','Coronación imperial de Carlomagno','800-12-25','El papa coronó emperador al rey de los francos en Navidad.','https://www.cambridge.org/core/books/abs/charlemagne/representations-of-charlemagne/145770D75ABA65325C2C332D637103E7');
 ev('magna','world','Carta Magna inglesa','1215-06','Documento que limitó la autoridad del monarca; su alcance original no era el de una declaración universal de derechos.','https://www.parliament.uk/magnacarta/');
 ev('gutenberg','tech','Biblia de Gutenberg','1455','Impresión con tipos metálicos móviles en Maguncia; la finalización se sitúa probablemente a fines de 1455.','https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html',true);
 ev('columbus','world','Primer viaje de Colón a América','1492','Inicio de contactos sostenidos entre pueblos americanos y europeos, con profundas consecuencias para las sociedades indígenas.','https://www.loc.gov/exhibits/1492/');
 person('leonardo','culture','Leonardo da Vinci','1452','1519','Artista e investigador del Renacimiento; trabajó en Florencia, Milán, Roma y Francia.','https://www.metmuseum.org/es/essays/leonardo-da-vinci-1452-1519');
 ev('luther','faith','Publicación de las 95 tesis de Lutero','1517','Disputación sobre las indulgencias que se convirtió en un documento clave de la Reforma.','https://www.loc.gov/item/2021667736/');
 person('shakespeare','culture','William Shakespeare','1564-04','1616-04-23','Dramaturgo inglés. El día exacto de su nacimiento no está documentado; se conoce su bautismo de abril.','https://www.shakespeare.org.uk/explore-shakespeare/shakespedia/william-shakespeare/when-was-shakespeare-born/');
 person('velazquez','culture','Diego Velázquez','1599','1660','Pintor español vinculado a la corte de Felipe IV.','https://boletin.museodelprado.es/index.php/bmp/es/article/view/1624');
 person('mozart','culture','Wolfgang Amadeus Mozart','1756-01-27','1791','Compositor de Salzburgo que desarrolló su carrera en diversas ciudades europeas.','https://mozarteum.at/en/wolfgang-amade-mozart');
 ev('bastille','world','Toma de la Bastilla','1789-07-14','Acontecimiento emblemático de la Revolución francesa.','https://www.getty.edu/cona/CONAIconographyRecord.aspx?iconid=901000248');
 ev('may','ar','Revolución de Mayo','1810-05-25','Formación de la Primera Junta de Gobierno en Buenos Aires.','https://www.argentina.gob.ar/noticias/25-de-mayo-de-1810-dia-de-la-revolucion-de-mayo-y-primer-gobierno-patrio');
 ev('flag','ros','Primera enarbolación de la bandera','1812-02-27','Manuel Belgrano enarboló la bandera a orillas del Paraná, en la actual Rosario.','https://www.argentina.gob.ar/pais/simbolos/bandera');
 ev('independence','ar','Declaración de la Independencia','1816-07-09','El Congreso de Tucumán declaró la ruptura política con la monarquía española.','https://www.argentina.gob.ar/noticias/9-de-julio-de-1816-declaracion-de-la-independencia-de-la-argentina');
 ev('city-ros','ros','Rosario declarada ciudad','1852-08','La declaración reconoce una población desarrollada gradualmente; no equivale a una fundación de la ciudad.','https://www.rosario.gob.ar/web/sites/default/files/experiencia_descentralizacion.pdf#page=7');
 ev('constitution','ar','Sanción de la Constitución Nacional','1853-05-01','El Congreso Constituyente sancionó la Constitución en Santa Fe.','https://www.argentina.gob.ar/normativa/nacional/ley-25863-91818/actualizacion');
 const popes=[
 ['pio-vii','Pío VII','1800-03-14','1823-08-20','Barnaba Chiaramonti'],
 ['leo-xii','León XII','1823-09-28','1829-02-10','Annibale della Genga'],
 ['pio-viii','Pío VIII','1829-03-31','1830-11-30','Francesco Saverio Castiglioni'],
 ['gregorio-xvi','Gregorio XVI','1831-02-02','1846-06-01','Bartolomeo Alberto Cappellari'],
 ['pio-ix','Pío IX','1846-06-16','1878-02-07','Giovanni Maria Mastai Ferretti'],
 ['pio-x','Pío X','1903-08-04','1914-08-20','Giuseppe Melchiorre Sarto'],
 ['benedicto-xv','Benedicto XV','1914-09-03','1922-01-22','Giacomo della Chiesa'],
 ['pio-xi','Pío XI','1922-02-06','1939-02-10','Achille Ratti'],
 ['pio-xii','Pío XII','1939-03-02','1958-10-09','Eugenio Pacelli'],
 ['juan-xxiii','Juan XXIII','1958-10-28','1963-06-03','Angelo Giuseppe Roncalli'],
 ['pablo-vi','Pablo VI','1963-06-21','1978-08-06','Giovanni Battista Montini'],
 ['juan-pablo-i','Juan Pablo I','1978-08-26','1978-09-28','Albino Luciani'],
 ['juan-pablo-ii','Juan Pablo II','1978-10-16','2005-04-02','Karol Wojtyła'],
 ['benedicto-xvi','Benedicto XVI','2005-04-19','2013-02-28','Joseph Ratzinger'],
 ['francisco','Francisco','2013-03-13','2025-04-21','Jorge Mario Bergoglio, primer papa procedente de América']
 ];
 for(const [id,title,start,end,name] of popes)period(id,'faith','Pontificado de '+title,start,end,name+'. El intervalo comienza con la elección, no con la ceremonia inaugural.',vat);
 person('curie','science','Marie Skłodowska Curie','1867-11-07','1934-07-04','Investigadora de la radiactividad, premio Nobel de Física en 1903 y de Química en 1911.','https://www.nobelprize.org/uploads/sites/2/2025/05/Curie-1911-Nya-grundamnen.pdf');
 ev('park','ros','Inauguración del Parque de la Independencia','1902-01-01','Primer parque público de Rosario, en el entorno de los bulevares Oroño y Pellegrini.','https://www.rosario.gob.ar/web/sites/default/files/revista_rosario_cuida_a_los_grandes_4.pdf#page=7');
 ev('photoelectric','science','Einstein explica el efecto fotoeléctrico','1905','El trabajo aportó a la comprensión cuántica de la luz y fue destacado por el comité Nobel.','https://www.nobelprize.org/uploads/2023/10/advanced-physicsprize2023-2.pdf#page=6');
 ev('saenz','ar','Sanción de la Ley Sáenz Peña','1912-02-10','Introdujo el voto secreto y obligatorio para los varones argentinos contemplados por la ley.','https://www.argentina.gob.ar/node/494057');
 ev('relativity','science','Relatividad general','1915','Einstein dio a conocer su teoría de la gravitación.','https://www.nobelprize.org/uploads/2018/06/popular-physicsprize2011-1.pdf#page=3');
 ev('un','world','Entrada en vigor de la Carta de las Naciones Unidas','1945-10-24','Comienzo de la ONU como organización internacional.','https://www.un.org/en/about-us/un-charter/');
 ev('eniac','tech','ENIAC','1946','Computadora electrónica de gran escala, precursora de la informática moderna.','https://www.computerhistory.org/revolution/digital-logic/12/271/1342');
 ev('vote-women','ar','Promulgación de la ley de voto femenino','1947-09-23','La ley reconoció derechos electorales nacionales a las mujeres; había sido sancionada el 9 de septiembre.','https://www.argentina.gob.ar/node/438603');
 ev('udhr','world','Declaración Universal de los Derechos Humanos','1948-12-10','Adoptada por la Asamblea General de la ONU en París.','https://www.un.org/es/about-us/universal-declaration-of-human-rights');
 ev('monument','ros','Inauguración del Monumento Nacional a la Bandera','1957-06-20','Obra emblemática que conmemora la creación de la bandera en Rosario.','https://www.argentina.gob.ar/noticias/20-de-junio-de-1957-inauguracion-del-monumento-la-bandera');
 ev('sputnik','science','Lanzamiento de Sputnik 1','1957-10-04','Primer satélite artificial terrestre, lanzado por la Unión Soviética.','https://www.nasa.gov/history/dawn-of-the-space-age/');
 period('vatican-ii','faith','Concilio Vaticano II','1962-10-11','1965-12-08','Convocado por Juan XXIII y clausurado por Pablo VI.','https://www.vatican.va/content/paul-vi/es/apost_letters/documents/hf_p-vi_apl_19651208_in-spiritu-sancto.html');
 ev('apollo','science','Alunizaje de Apollo 11','1969-07-20','Primera misión tripulada que aterrizó en la Luna.','https://science.nasa.gov/svs/a-new-look-at-the-apollo-11-landing-site/');
 ev('pong','tech','Pong','1972','El juego de Atari contribuyó a popularizar las máquinas recreativas de videojuegos.','https://www.computerhistory.org/revolution/computer-games/16/183');
 ev('famicom','tech','Nintendo Family Computer','1983','Lanzamiento japonés del sistema doméstico conocido después como NES fuera de Japón.',nin);
 ev('democracy','ar','Restauración de la democracia','1983-12-10','Asunción presidencial de Raúl Alfonsín y recuperación del orden democrático.','https://www.argentina.gob.ar/noticias/10-de-diciembre-dia-de-la-restauracion-de-la-democracia-0');
 ev('mario','tech','Super Mario Bros.','1985','Nintendo comenzó a comercializar el videojuego para su sistema doméstico.',nin);
 ev('web','tech','Invención de la World Wide Web','1989','Tim Berners-Lee presentó en CERN su primera propuesta para compartir información mediante hipertexto.','https://home.cern/science/computing/the-birth-of-the-web');
 ev('gameboy','tech','Game Boy','1989','Nintendo lanzó su consola portátil.',nin);
 ev('web-public','tech','La Web pasa al dominio público','1993-04-30','CERN liberó el software de la Web, favoreciendo su difusión.','https://home.cern/science/computing/the-birth-of-the-web');
 ev('n64','tech','Nintendo 64','1996','Lanzamiento de la consola doméstica.',nin);
 ev('bridge','ros','Inauguración de la conexión Rosario–Victoria','2003','La conexión vial entre Santa Fe y Entre Ríos atraviesa el sistema fluvial del Paraná.','https://www.argentina.gob.ar/sites/default/files/2023/08/libro_historiografico.pdf#page=187');
 ev('wii','tech','Nintendo Wii','2006','Lanzamiento de la consola doméstica.',nin);
 ev('equal-marriage','ar','Sanción de la ley de matrimonio igualitario','2010-07-15','La Ley 26.618 estableció iguales requisitos y efectos civiles con independencia del sexo de los contrayentes.','https://www.argentina.gob.ar/normativa/nacional/ley-26618-169608/texto');
 ev('leo-xiv','faith','Elección de León XIV','2025-05-08','Elección del 267.º papa. Se registra el comienzo, sin inventar una fecha de finalización.','https://www.vatican.va/content/vatican/es/holy-father/leone-xiv.html');
 d.links=[{id:'cat-flag-monument',from:'flag',to:'monument',note:'El Monumento conmemora la creación de la bandera.'},{id:'cat-web-public',from:'web',to:'web-public',note:'La liberación del software favoreció la difusión de la invención.'},{id:'cat-juan-concilio',from:'juan-xxiii',to:'vatican-ii',note:'Juan XXIII convocó el Concilio.'},{id:'cat-pablo-concilio',from:'pablo-vi',to:'vatican-ii',note:'Pablo VI clausuró el Concilio.'}];
 return validate(d);
}
// Importación de catálogo por IDs estables: conserva cambios personales, no crea duplicados.
// Solo reemplaza una ficha de la demo si sigue idéntica al original.
export function addCatalog(data){
 validate(data);const next=structuredClone(data), seed=catalog(), old=demo();
 for(const line of seed.lines)if(!next.lines.some(l=>l.id===line.id))next.lines.push(line);
 for(const event of seed.events){
  const i=next.events.findIndex(e=>e.id===event.id);
  if(i<0)next.events.push(event);
  else {const original=old.events.find(e=>e.id===event.id);if(original&&Object.keys(original).every(k=>next.events[i][k]===original[k]))next.events[i]=event;}
 }
 for(const link of seed.links)if(!next.links.some(l=>l.id===link.id))next.links.push(link);
 next.catalogVersion=CATALOG_VERSION;return validate(next);
}
export function migrateCatalog(data){return data.catalogVersion>=CATALOG_VERSION?validate(data):data.lines.length||data.events.length?addCatalog(data):{...validate(data),catalogVersion:CATALOG_VERSION};}
export function dateYear(n){const y=new Date(n*86400000).getUTCFullYear();return y<=0?y-1:y;}
export function timelinePositions(events,range,pixels=600){
 const [a,b]=range,span=Math.max(1,b-a+1),ends=[],min=Math.min(100,24/Math.max(1,pixels)*100),gap=4/Math.max(1,pixels)*100;
 return [...events].sort((e,f)=>eventBounds(e)[0]-eventBounds(f)[0]).map(e=>{const [x,y]=eventBounds(e),width=Math.min(100,Math.max(min,(Math.min(y,b)-Math.max(x,a)+1)/span*100)),left=Math.min(100-width,Math.max(0,(x-a)/span*100));let lane=ends.findIndex(last=>last+gap<=left);if(lane<0)lane=ends.length;ends[lane]=left+width;return {e,left,width,lane}});
}
