import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface SubEnlace {
  nombre: string;
  ruta: string;
  icono: string;
}

interface ModuloOrbital {
  id: string;
  titulo: string;
  subtitulo: string;
  icono: string;
  colorGradiente: string;
  colorBorde: string;
  colorLuz: string;
  enlacePrincipal: string;
  subEnlaces: SubEnlace[];
}

const MODULOS_ORBITALES: ModuloOrbital[] = [
  {
    id: 'estudiantes',
    titulo: 'Estudiantes & Censo',
    subtitulo: 'Expedientes, admisión y matrícula',
    icono: 'bi-mortarboard-fill',
    colorGradiente: 'linear-gradient(135deg, #0288d1 0%, #00bcd4 100%)',
    colorBorde: '#38bdf8',
    colorLuz: 'rgba(56, 189, 248, 0.4)',
    enlacePrincipal: '/categoria/Gestión%20Estudiantil/Actualización%20de%20Datos',
    subEnlaces: [
      { nombre: 'Expediente & Censo', ruta: '/categoria/Gestión%20Estudiantil/Actualización%20de%20Datos', icono: 'bi-person-lines-fill' },
      { nombre: 'Solicitud de Cupos', ruta: '/categoria/Gestión%20Estudiantil/Solicitud%20de%20Cupos', icono: 'bi-inbox-fill' },
      { nombre: 'Vinculación Familiar', ruta: '/categoria/Gestión%20Estudiantil/Vincular%20Estudiante', icono: 'bi-people-fill' },
      { nombre: 'Carnets con QR', ruta: '/categoria/Servicios%20y%20Bienestar/Generador%20de%20Carnets', icono: 'bi-qr-code' }
    ]
  },
  {
    id: 'academica',
    titulo: 'Gestión Académica',
    subtitulo: 'Grados, salones y horarios',
    icono: 'bi-book-half',
    colorGradiente: 'linear-gradient(135deg, #0891b2 0%, #06b6d4 100%)',
    colorBorde: '#22d3ee',
    colorLuz: 'rgba(34, 211, 238, 0.4)',
    enlacePrincipal: '/categoria/Gestión%20Académica/Grados%20y%20Salones',
    subEnlaces: [
      { nombre: 'Grados y Salones', ruta: '/categoria/Gestión%20Académica/Grados%20y%20Salones', icono: 'bi-building' },
      { nombre: 'Calendario Escolar', ruta: '/categoria/Gestión%20Académica/Calendario%20Escolar', icono: 'bi-calendar3' },
      { nombre: 'Planificación & PEIC', ruta: '/categoria/Gestión%20Académica/PEIC', icono: 'bi-journal-bookmark-fill' }
    ]
  },
  {
    id: 'evaluaciones',
    titulo: 'Notas & Constancias',
    subtitulo: 'Boletines y validación oficial',
    icono: 'bi-clipboard-data-fill',
    colorGradiente: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
    colorBorde: '#60a5fa',
    colorLuz: 'rgba(96, 165, 250, 0.4)',
    enlacePrincipal: '/categoria/Gestión%20Estudiantil/Editor%20de%20Constancias',
    subEnlaces: [
      { nombre: 'Editor de Constancias', ruta: '/categoria/Gestión%20Estudiantil/Editor%20de%20Constancias', icono: 'bi-file-earmark-text-fill' },
      { nombre: 'Validador Público QR', ruta: '/categoria/Gestión%20Estudiantil/Validar%20Constancia', icono: 'bi-qr-code-scan' },
      { nombre: 'Boletines de Notas', ruta: '/categoria/Gestión%20Académica/Calificaciones', icono: 'bi-award-fill' },
      { nombre: 'Cerebro SIGAE IA', ruta: '/categoria/Inteligencia%20Artificial/Cerebro%20SIGMA', icono: 'bi-cpu-fill' }
    ]
  },
  {
    id: 'asistencia',
    titulo: 'Asistencia Diaria',
    subtitulo: 'Concurrencia y novedades',
    icono: 'bi-calendar2-check-fill',
    colorGradiente: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    colorBorde: '#34d399',
    colorLuz: 'rgba(52, 211, 153, 0.4)',
    enlacePrincipal: '/categoria/Gestión%20Diaria/Reporte%20de%20Gestión%20Diaria',
    subEnlaces: [
      { nombre: 'Pase de Lista Matutino', ruta: '/categoria/Gestión%20Diaria/Reporte%20de%20Gestión%20Diaria', icono: 'bi-check2-circle' },
      { nombre: 'Aprobación de Dirección', ruta: '/categoria/Gestión%20Diaria/Aprobación%20de%20Gestión%20Diaria', icono: 'bi-file-check' },
      { nombre: 'Registro de Novedades', ruta: '/categoria/Gestión%20Diaria/Reporte%20de%20Gestión%20Diaria', icono: 'bi-clock-history' }
    ]
  },
  {
    id: 'transporte',
    titulo: 'Transporte & Flota',
    subtitulo: 'Rutas, choferes y paradas',
    icono: 'bi-bus-front-fill',
    colorGradiente: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    colorBorde: '#fbbf24',
    colorLuz: 'rgba(251, 191, 36, 0.4)',
    enlacePrincipal: '/categoria/Servicios%20y%20Bienestar/Transporte%20Escolar',
    subEnlaces: [
      { nombre: 'Circuito y 8 Rutas', ruta: '/categoria/Servicios%20y%20Bienestar/Transporte%20Escolar', icono: 'bi-geo-alt-fill' },
      { nombre: 'Rutogramas Oficiales', ruta: '/categoria/Servicios%20y%20Bienestar/Transporte%20Escolar', icono: 'bi-map-fill' },
      { nombre: 'Comedor Escolar SAE', ruta: '/categoria/Servicios%20y%20Bienestar/Transporte%20Escolar', icono: 'bi-cup-hot-fill' }
    ]
  },
  {
    id: 'personal',
    titulo: 'Personal & Docentes',
    subtitulo: 'Planta activa y cargos',
    icono: 'bi-person-workspace',
    colorGradiente: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
    colorBorde: '#818cf8',
    colorLuz: 'rgba(129, 140, 248, 0.4)',
    enlacePrincipal: '/categoria/Personal%20y%20Nómina/Personal%20Activo',
    subEnlaces: [
      { nombre: 'Planta Docente Activa', ruta: '/categoria/Personal%20y%20Nómina/Personal%20Activo', icono: 'bi-people' },
      { nombre: 'Cargos Institucionales', ruta: '/categoria/Personal%20y%20Nómina/Cargos%20Institucionales', icono: 'bi-briefcase-fill' },
      { nombre: 'Cadena Supervisoria', ruta: '/categoria/Personal%20y%20Nómina/Cadena%20Supervisoria', icono: 'bi-diagram-3-fill' }
    ]
  },
  {
    id: 'comunidad',
    titulo: 'Comunidad & Avisos',
    subtitulo: 'Radar de opinión y encuestas',
    icono: 'bi-heart-fill',
    colorGradiente: 'linear-gradient(135deg, #db2777 0%, #ec4899 100%)',
    colorBorde: '#f472b6',
    colorLuz: 'rgba(244, 114, 182, 0.4)',
    enlacePrincipal: '/categoria/Diseños/Encuesta',
    subEnlaces: [
      { nombre: 'Radar de Avisos en Vivo', ruta: '/categoria/Diseños/Encuesta', icono: 'bi-chat-left-dots-fill' },
      { nombre: 'Encuestas Comunitarias', ruta: '/categoria/Diseños/Encuesta', icono: 'bi-ui-checks' },
      { nombre: 'Portal Representante', ruta: '/categoria/Gestión%20Estudiantil/Actualización%20de%20Datos', icono: 'bi-person-heart' }
    ]
  },
  {
    id: 'seguridad',
    titulo: 'Seguridad & Control',
    subtitulo: 'Auditoría, roles y SHA-256',
    icono: 'bi-shield-lock-fill',
    colorGradiente: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    colorBorde: '#38bdf8',
    colorLuz: 'rgba(56, 189, 248, 0.5)',
    enlacePrincipal: '/categoria/Seguridad%20y%20Accesos/Dispositivos%20y%20Sesiones',
    subEnlaces: [
      { nombre: 'Control de Sesiones', ruta: '/categoria/Seguridad%20y%20Accesos/Dispositivos%20y%20Sesiones', icono: 'bi-laptop' },
      { nombre: 'Roles y Privilegios', ruta: '/categoria/Seguridad%20y%20Accesos/Roles%20y%20Privilegios', icono: 'bi-key-fill' },
      { nombre: 'Bitácora de Auditoría', ruta: '/categoria/Seguridad%20y%20Accesos/Auditoría%20del%20Sistema', icono: 'bi-journal-text' }
    ]
  }
];

export const OrbitalModuleDial: React.FC = () => {
  const navigate = useNavigate();
  const [anguloRotacion, setAnguloRotacion] = useState<number>(0);
  const [estaGirando, setEstaGirando] = useState<boolean>(true);
  const [moduloSeleccionado, setModuloSeleccionado] = useState<ModuloOrbital>(MODULOS_ORBITALES[0]);

  // Rotación automática suave continua (se pausa al pasar el cursor)
  useEffect(() => {
    if (!estaGirando) return;
    const interval = setInterval(() => {
      setAnguloRotacion((prev) => (prev + 0.3) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, [estaGirando]);

  // Girar hacia un módulo específico
  const seleccionarModulo = (index: number) => {
    const mod = MODULOS_ORBITALES[index];
    setModuloSeleccionado(mod);
    // Cada segmento está a 45 grados de distancia
    const targetAngle = 360 - (index * 45) + 90;
    setAnguloRotacion(targetAngle);
  };

  const girarIzquierda = () => {
    setAnguloRotacion((prev) => prev - 45);
  };

  const girarDerecha = () => {
    setAnguloRotacion((prev) => prev + 45);
  };

  // Dimensiones del óvalo orbital
  const radioX = 280; // Radio horizontal
  const radioY = 160; // Radio vertical (perspectiva 3D)

  return (
    <div className="w-100 my-4 position-relative">
      
      {/* ── ENCABEZADO PRINCIPAL DE LA VISTA ── */}
      <div className="text-center mb-4">
        <div 
          className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 shadow-xs"
          style={{ background: 'rgba(2, 136, 209, 0.08)', border: '1px solid rgba(2, 136, 209, 0.25)', color: '#0288d1', fontSize: '0.74rem', fontWeight: 800 }}
        >
          <i className="bi bi-compass-fill"></i>
          <span className="text-uppercase tracking-wider">CENTRO DE MANDO ORBITAL SIGAE v1.3</span>
        </div>
        <h2 className="fw-black text-dark mb-1" style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.3rem)', letterSpacing: '-0.5px' }}>
          Todo el Sistema Girando en Torno al <span style={{ background: 'linear-gradient(90deg, #0288d1 0%, #00bcd4 50%, #8b5cf6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Estudiante</span>
        </h2>
        <p className="text-secondary small mx-auto" style={{ maxWidth: '600px' }}>
          Navegación interactiva 360°. Haz clic en cualquier módulo del anillo para acceder inmediatamente a sus herramientas.
        </p>
      </div>

      {/* ── ESCENARIO ORBITAL 3D ── */}
      <div 
        className="position-relative d-flex align-items-center justify-content-center mx-auto overflow-hidden"
        style={{
          minHeight: '520px',
          maxWidth: '860px',
          borderRadius: '36px',
          background: 'radial-gradient(ellipse at center, rgba(240, 249, 255, 0.95) 0%, rgba(224, 242, 254, 0.85) 50%, rgba(255, 255, 255, 0.95) 100%)',
          border: '1.5px solid rgba(0, 188, 212, 0.25)',
          boxShadow: '0 24px 60px -15px rgba(0, 114, 206, 0.12), inset 0 2px 4px rgba(255, 255, 255, 1)'
        }}
        onMouseEnter={() => setEstaGirando(false)}
        onMouseLeave={() => setEstaGirando(true)}
      >
        
        {/* Iluminación de Suelo Neón (Halo Elíptico) */}
        <div
          style={{
            position: 'absolute',
            width: '620px',
            height: '360px',
            borderRadius: '50%',
            border: '2px dashed rgba(56, 189, 248, 0.45)',
            boxShadow: '0 0 40px rgba(56, 189, 248, 0.25), inset 0 0 30px rgba(56, 189, 248, 0.15)',
            transform: 'rotateX(55deg)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />

        {/* Segundo Anillo Exterior con Efecto 3D Bevel */}
        <div
          style={{
            position: 'absolute',
            width: '680px',
            height: '400px',
            borderRadius: '50%',
            border: '8px solid rgba(2, 132, 199, 0.08)',
            transform: 'rotateX(55deg)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />

        {/* ── ISLA CENTRAL: ESTUDIANTE EN LA PC (WORKSTATION) ── */}
        <div 
          className="position-absolute d-flex flex-column align-items-center justify-content-center text-center"
          style={{
            zIndex: 5,
            width: '210px',
            height: '210px',
            borderRadius: '50%',
            background: 'linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%)',
            border: '3px solid rgba(34, 197, 94, 0.4)',
            boxShadow: '0 16px 36px rgba(0, 114, 206, 0.18), 0 0 24px rgba(34, 197, 94, 0.2)'
          }}
        >
          {/* Estación de Computadora / Dual Monitors SVG */}
          <div className="position-relative mb-1">
            <svg width="86" height="58" viewBox="0 0 86 58" fill="none">
              {/* Escritorio Moderno */}
              <rect x="5" y="38" width="76" height="6" rx="3" fill="#334155" />
              <rect x="15" y="44" width="4" height="12" fill="#64748b" />
              <rect x="67" y="44" width="4" height="12" fill="#64748b" />

              {/* Monitor Izquierdo con Código/Datos */}
              <rect x="10" y="8" width="30" height="24" rx="3" fill="#0f172a" stroke="#00bcd4" strokeWidth="1.5" />
              <rect x="13" y="11" width="24" height="18" fill="#1e293b" />
              <line x1="16" y1="15" x2="30" y2="15" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="19" x2="34" y2="19" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="23" x2="26" y2="23" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" />
              <rect x="23" y="32" width="4" height="6" fill="#475569" />

              {/* Monitor Derecho con SIGAE UI */}
              <rect x="44" y="8" width="32" height="24" rx="3" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5" />
              <rect x="47" y="11" width="26" height="18" fill="#1e293b" />
              <circle cx="53" cy="16" r="2.5" fill="#38bdf8" />
              <rect x="58" y="14.5" width="12" height="3" rx="1.5" fill="#ffffff" />
              <rect x="50" y="21" width="20" height="5" rx="1" fill="#0284c7" />
              <rect x="58" y="32" width="4" height="6" fill="#475569" />

              {/* Teclado & Mouse */}
              <rect x="26" y="39" width="28" height="3" rx="1" fill="#94a3b8" />
              <rect x="58" y="39" width="4" height="3" rx="1" fill="#cbd5e1" />

              {/* Silla Ergonómica & Estudiante */}
              <circle cx="40" cy="22" r="6" fill="#1e293b" />
              <path d="M 33,36 C 33,28 47,28 47,36 Z" fill="#0284c7" />
            </svg>
          </div>

          <span className="fw-black text-dark" style={{ fontSize: '0.84rem' }}>
            Estudiante en PC
          </span>
          <span className="badge rounded-pill bg-success bg-opacity-15 text-success border border-success extra-small fw-bold px-2 py-0.5 mt-0.5">
            Conectado al SIGAE
          </span>
        </div>

        {/* ── LOS 8 MÓDULOS EN ÓRBITA CIRCULAR 3D ── */}
        {MODULOS_ORBITALES.map((modulo, index) => {
          // Ángulo individual del módulo respecto a la rotación global
          const anguloRadianes = ((index * 45 + anguloRotacion) * Math.PI) / 180;
          
          // Posición matemática a lo largo de la elipse orbital
          const posX = Math.cos(anguloRadianes) * radioX;
          const posY = Math.sin(anguloRadianes) * radioY;

          // Escala de profundidad (los módulos de abajo se ven más grandes, los de arriba más lejanos)
          const escala = 0.82 + (Math.sin(anguloRadianes) + 1) * 0.16; // 0.82 a 1.14
          const esActivo = moduloSeleccionado.id === modulo.id;

          return (
            <div
              key={modulo.id}
              onClick={() => seleccionarModulo(index)}
              className="position-absolute cursor-pointer transition-all"
              style={{
                transform: `translate(${posX}px, ${posY}px) scale(${escala})`,
                zIndex: Math.round(10 + Math.sin(anguloRadianes) * 10),
                transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)'
              }}
              title={`Haga clic para ver y abrir ${modulo.titulo}`}
            >
              <div 
                className={`d-flex flex-column align-items-center text-center p-2.5 rounded-4 shadow ${esActivo ? 'animate__animated animate__pulse animate__infinite' : ''}`}
                style={{
                  width: '135px',
                  background: esActivo 
                    ? 'rgba(255, 255, 255, 0.98)' 
                    : 'rgba(255, 255, 255, 0.88)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  borderRadius: '22px',
                  border: esActivo 
                    ? `2.5px solid ${modulo.colorBorde}` 
                    : '1.5px solid rgba(255, 255, 255, 0.95)',
                  boxShadow: esActivo
                    ? `0 14px 32px ${modulo.colorLuz}, 0 0 16px ${modulo.colorLuz}`
                    : '0 10px 24px rgba(0, 114, 206, 0.08), inset 0 1px 1px #ffffff',
                  transform: esActivo ? 'translateY(-6px)' : 'none',
                  transition: 'all 0.25s ease'
                }}
              >
                {/* Icono con Tile Redondeado */}
                <div 
                  className="rounded-3 d-flex align-items-center justify-content-center mb-1.5 shadow-xs"
                  style={{
                    width: '42px',
                    height: '42px',
                    background: modulo.colorGradiente,
                    color: '#ffffff',
                    fontSize: '1.25rem'
                  }}
                >
                  <i className={`bi ${modulo.icono}`}></i>
                </div>

                {/* Título del Módulo */}
                <div className="fw-bolder text-dark" style={{ fontSize: '0.78rem', lineHeight: '1.2' }}>
                  {modulo.titulo}
                </div>
                
                {/* Subtítulo Breve */}
                <div className="text-secondary extra-small text-truncate w-100 mt-0.5" style={{ fontSize: '0.66rem' }}>
                  {modulo.subtitulo}
                </div>

                {/* Indicador de Activo */}
                {esActivo && (
                  <span className="badge rounded-pill bg-primary text-white extra-small mt-1 px-2 py-0.5" style={{ fontSize: '0.6rem' }}>
                    Seleccionado
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* ── BOTONES DE CONTROL DE GIRO (ORBITAL BUTTONS) ── */}
        <div 
          className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex align-items-center gap-2 p-1.5 bg-white bg-opacity-90 rounded-pill shadow-sm border"
          style={{ zIndex: 30, borderColor: '#e2e8f0' }}
        >
          <button
            type="button"
            onClick={girarIzquierda}
            className="btn btn-sm btn-light rounded-circle shadow-xs d-flex align-items-center justify-content-center"
            style={{ width: '36px', height: '36px' }}
            title="Girar órbita hacia la izquierda"
          >
            <i className="bi bi-chevron-left text-primary fw-bold"></i>
          </button>

          <button
            type="button"
            onClick={() => setEstaGirando(!estaGirando)}
            className={`btn btn-sm rounded-pill px-3 fw-bold d-flex align-items-center gap-1.5 ${estaGirando ? 'btn-outline-primary' : 'btn-primary text-white'}`}
            style={{ fontSize: '0.78rem' }}
          >
            <i className={`bi ${estaGirando ? 'bi-pause-fill' : 'bi-play-fill'}`}></i>
            <span>{estaGirando ? 'Pausar Giro' : 'Reanudar Giro'}</span>
          </button>

          <button
            type="button"
            onClick={girarDerecha}
            className="btn btn-sm btn-light rounded-circle shadow-xs d-flex align-items-center justify-content-center"
            style={{ width: '36px', height: '36px' }}
            title="Girar órbita hacia la derecha"
          >
            <i className="bi bi-chevron-right text-primary fw-bold"></i>
          </button>
        </div>

      </div>

      {/* ── PANEL DE ACCIÓN DIRECTA DEL MÓDULO SELECCIONADO ── */}
      <div className="card border-0 rounded-4 shadow-sm p-3.5 mt-3.5 bg-white" style={{ border: '1.5px solid rgba(0, 188, 212, 0.25)', borderRadius: '24px' }}>
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          
          <div className="d-flex align-items-center gap-3">
            <div 
              className="rounded-4 p-3 d-flex align-items-center justify-content-center text-white shadow-xs flex-shrink-0"
              style={{ width: '56px', height: '56px', background: moduloSeleccionado.colorGradiente }}
            >
              <i className={`bi ${moduloSeleccionado.icono} fs-4`}></i>
            </div>
            <div>
              <div className="d-flex align-items-center gap-2 mb-0.5">
                <span className="badge text-uppercase fw-bold" style={{ backgroundColor: '#e0f2fe', color: '#0284c7', fontSize: '0.68rem' }}>
                  MÓDULO EN PRIMER PLANO
                </span>
                <span className="text-muted extra-small">Listo para operar</span>
              </div>
              <h4 className="fw-black text-dark mb-0">{moduloSeleccionado.titulo}</h4>
              <p className="text-secondary small mb-0">{moduloSeleccionado.subtitulo}</p>
            </div>
          </div>

          {/* Botón Principal para Abrir Módulo */}
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => navigate(moduloSeleccionado.enlacePrincipal)}
              className="btn rounded-pill px-4 py-2.5 fw-bold text-white shadow hover-efecto d-inline-flex align-items-center gap-2"
              style={{ background: moduloSeleccionado.colorGradiente, border: 'none' }}
            >
              <span>Abrir {moduloSeleccionado.titulo}</span>
              <i className="bi bi-arrow-right-short fs-5"></i>
            </button>
          </div>

        </div>

        {/* Accesos Directos a Sub-módulos */}
        <div className="mt-3 pt-3 border-top d-flex align-items-center gap-2 flex-wrap">
          <span className="extra-small fw-bold text-uppercase text-secondary me-1" style={{ fontSize: '0.72rem' }}>
            Acceso Rápido:
          </span>
          {moduloSeleccionado.subEnlaces.map((sub) => (
            <button
              key={sub.nombre}
              type="button"
              onClick={() => navigate(sub.ruta)}
              className="btn btn-sm btn-light border rounded-pill px-3 py-1.5 fw-semibold d-inline-flex align-items-center gap-2 hover-efecto shadow-2xs"
              style={{ fontSize: '0.8rem', borderColor: '#e2e8f0' }}
            >
              <i className={`bi ${sub.icono} text-primary`}></i>
              <span>{sub.nombre}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
