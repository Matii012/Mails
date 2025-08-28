
import * as React from 'react';
import './App.css';


type Paciente = {
  id: number;
  nombre: string;
  email: string;
  cobertura: string;
  etiqueta: string;
  respuesta?: boolean;
};

function App() {
  // Permite seleccionar mails por cobertura
  const handleSelectCoberturaMails = (cob: string) => {
    const seleccionados = pacientes.filter((p: any) => p.cobertura === cob).map((p: any) => p.email);
    setEmails(seleccionados.join(", "));
    setCobertura(cob);
  };
  // Estado para popup de éxito
  const [showSuccess, setShowSuccess] = React.useState<boolean>(false);
  const [tab, setTab] = React.useState<string>('dashboard');
  // Estado para plantillas
  type Plantilla = { id: number; nombre: string; subject: string; message: string };
  const [plantillas, setPlantillas] = React.useState<Plantilla[]>([]);
  const [showPlantillaForm, setShowPlantillaForm] = React.useState<boolean>(false);
  const [editPlantillaId, setEditPlantillaId] = React.useState<number | null>(null);
  const [plantillaForm, setPlantillaForm] = React.useState<Pick<Plantilla, 'nombre' | 'subject' | 'message'>>({ nombre: '', subject: '', message: '' });
  const [previewPlantilla, setPreviewPlantilla] = React.useState<Plantilla | null>(null);
  // CRUD Plantillas
  const handleNuevaPlantilla = () => {
    setPlantillaForm({ nombre: '', subject: '', message: '' });
    setEditPlantillaId(null);
    setShowPlantillaForm(true);
  };
  const handleEditarPlantilla = (id: number) => {
    const p = plantillas.find(p => p.id === id);
    if (p) {
      setPlantillaForm({ nombre: p.nombre, subject: p.subject, message: p.message });
      setEditPlantillaId(id);
      setShowPlantillaForm(true);
    }
  };
  const handleGuardarPlantilla = async (e: any) => {
    e.preventDefault();
    try {
      if (editPlantillaId !== null) {
        // Actualizar plantilla existente
        await fetch(`http://localhost:4000/api/plantillas/${editPlantillaId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(plantillaForm)
        });
        setPlantillas(plantillas.map(p => p.id === editPlantillaId ? { ...p, ...plantillaForm } : p));
      } else {
        // Crear nueva plantilla
        const response = await fetch('http://localhost:4000/api/plantillas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(plantillaForm)
        });
        const data = await response.json();
        setPlantillas([...plantillas, { ...plantillaForm, id: data.id || Date.now() }]);
      }
    } catch (err) {
      console.error('Error guardando plantilla:', err);
    }
    setShowPlantillaForm(false);
    setPlantillaForm({ nombre: '', subject: '', message: '' });
    setEditPlantillaId(null);
  };
  const handleBorrarPlantilla = async (id: number) => {
    try {
      await fetch(`http://localhost:4000/api/plantillas/${id}`, {
        method: 'DELETE'
      });
      setPlantillas(plantillas.filter(p => p.id !== id));
    } catch (err) {
      console.error('Error borrando plantilla:', err);
    }
  };
  const handlePrevisualizarPlantilla = (p) => {
    setPreviewPlantilla(p);
  };
  const handleCerrarPreview = () => setPreviewPlantilla(null);
  const [emails, setEmails] = React.useState<string>('');
  const [subject, setSubject] = React.useState<string>('');
  const [message, setMessage] = React.useState<string>('');
  const [plantillaId, setPlantillaId] = React.useState<string>('');
  const [etiqueta, setEtiqueta] = React.useState<string>('');
  const [nuevaEtiqueta, setNuevaEtiqueta] = React.useState<string>('');
  const [colorEtiqueta, setColorEtiqueta] = React.useState<string>('#228be6');
  const [etiquetas, setEtiquetas] = React.useState<{nombre: string, color: string}[]>([]);
  const [showCrearEtiqueta, setShowCrearEtiqueta] = React.useState<boolean>(false);
  const [cobertura, setCobertura] = React.useState<string>('');
  const [nuevaCobertura, setNuevaCobertura] = React.useState<string>('');
  const [coberturas, setCoberturas] = React.useState<string[]>([]);
  const [pacientes, setPacientes] = React.useState<Paciente[]>([]);
  const [coberturaFiltro, setCoberturaFiltro] = React.useState<string>('');
  const [nuevoPaciente, setNuevoPaciente] = React.useState<Paciente>({ id: 0, nombre: '', email: '', cobertura: '', etiqueta: '' });
  
  // Estados para modal de confirmación
  const [showConfirmModal, setShowConfirmModal] = React.useState<boolean>(false);
  const [confirmModalData, setConfirmModalData] = React.useState<{title: string, message: string, onConfirm: () => void, type: 'cobertura' | 'etiqueta' | 'plantilla' | 'paciente'}>({title: '', message: '', onConfirm: () => {}, type: 'cobertura'});

  React.useEffect(() => {
    fetch('http://localhost:4000/api/etiquetas')
      .then(res => res.json())
      .then(data => {
        // Filtrar etiquetas válidas y asegurar estructura correcta
        const etiquetasValidas = (data.etiquetas || []).filter(et => 
          et && et.nombre && et.nombre.trim() && et.color
        );
        setEtiquetas(etiquetasValidas);
      })
      .catch(err => {
        console.error('Error cargando etiquetas:', err);
        setEtiquetas([]);
      });
    fetch('http://localhost:4000/api/pacientes')
      .then(res => res.json())
      .then(data => setPacientes(data.pacientes))
      .catch(err => {
        console.error('Error cargando pacientes:', err);
        setPacientes([]);
      });
    // Cargar plantillas desde el backend
    fetch('http://localhost:4000/api/plantillas')
      .then(res => res.json())
      .then(data => {
        setPlantillas(data.plantillas || []);
      })
      .catch(err => {
        console.error('Error cargando plantillas:', err);
        // Si no se puede conectar al backend, usar plantillas de ejemplo
        setPlantillas([
          {
            id: 1,
            nombre: 'Plantilla de Ejemplo 1',
            subject: 'Consulta Médica',
            message: 'Estimado/a paciente, le recordamos su próxima consulta médica.'
          },
          {
            id: 2,
            nombre: 'Plantilla de Ejemplo 2',
            subject: 'Resultados de Estudios',
            message: 'Sus resultados de estudios están listos para ser retirados.'
          }
        ]);
      });
  }, []);

  React.useEffect(() => {
    // Extraer coberturas únicas de pacientes
    const uniqueCoberturas = Array.from(new Set(pacientes.map(p => p.cobertura).filter(Boolean)));
    setCoberturas(uniqueCoberturas);
  }, [pacientes]);

  const handleSendMails = async (e: any) => {
    e.preventDefault();
    const emailList = emails.split(',').map((e: string) => e.trim()).filter(Boolean);
    await fetch('http://localhost:4000/api/send-mails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ emails: emailList, subject, message, etiqueta, cobertura })
    });
    setShowSuccess(true);
    // No limpiar coberturas de pacientes aquí
  };

  const [editCobertura, setEditCobertura] = React.useState<string | null>(null);
  const [editCoberturaValue, setEditCoberturaValue] = React.useState<string>('');
  const handleEditarCobertura = (cob: string) => {
    setEditCobertura(cob);
    setEditCoberturaValue(cob);
  };
  const handleGuardarEdicionCobertura = () => {
    if (!editCobertura) return;
    setCoberturas(coberturas.map(c => c === editCobertura ? editCoberturaValue : c));
    setPacientes(pacientes.map(p => p.cobertura === editCobertura ? { ...p, cobertura: editCoberturaValue } : p));
    setEditCobertura(null);
    setEditCoberturaValue('');
  };
  const handleCancelarEdicionCobertura = () => {
    setEditCobertura(null);
    setEditCoberturaValue('');
  };

  const handleAgregarPaciente = async (e: any) => {
    e.preventDefault();
    await fetch('http://localhost:4000/api/pacientes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoPaciente)
    });
    setPacientes([...pacientes, { ...nuevoPaciente, respuesta: false }]);
    setNuevoPaciente({ id: 0, nombre: '', email: '', cobertura: '', etiqueta: '' });
  };

  const handleExportar = () => {
    window.open('http://localhost:4000/api/exportar', '_blank');
  };

  const handleFiltrarCobertura = async () => {
    const res = await fetch(`http://localhost:4000/api/pacientes?cobertura=${coberturaFiltro}`);
    const data = await res.json();
    setPacientes(data.pacientes);
  };

  // Funciones para modal de confirmación
  const showDeleteConfirmation = (title: string, message: string, onConfirm: () => void, type: 'cobertura' | 'etiqueta' | 'plantilla' | 'paciente') => {
    setConfirmModalData({ title, message, onConfirm, type });
    setShowConfirmModal(true);
  };

  const handleConfirmDelete = () => {
    confirmModalData.onConfirm();
    setShowConfirmModal(false);
  };

  const handleCancelDelete = () => {
    setShowConfirmModal(false);
  };
  return (
    <div className="App">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>EmailMaster</h2>
          <button className="close-sidebar">×</button>
        </div>
        <ul className="sidebar-menu">
          <li className={tab === 'dashboard' ? 'active' : ''} onClick={() => setTab('dashboard')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" fill="currentColor"/>
            </svg>
            <span>Dashboard</span>
          </li>
          <li className={tab === 'mails' ? 'active' : ''} onClick={() => setTab('mails')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
            </svg>
            <span>Campañas</span>
          </li>
          <li className={tab === 'coberturas' ? 'active' : ''} onClick={() => setTab('coberturas')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
            </svg>
            <span>Coberturas</span>
          </li>
          <li className={tab === 'etiquetas' ? 'active' : ''} onClick={() => setTab('etiquetas')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16z" fill="currentColor"/>
            </svg>
            <span>Etiquetas</span>
          </li>
          <li className={tab === 'plantillas' ? 'active' : ''} onClick={() => setTab('plantillas')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" fill="currentColor"/>
            </svg>
            <span>Plantillas</span>
          </li>
          <li className={tab === 'pacientes' ? 'active' : ''} onClick={() => setTab('pacientes')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
            </svg>
            <span>Pacientes</span>
          </li>
          <li className={tab === 'configuracion' ? 'active' : ''} onClick={() => setTab('configuracion')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" fill="currentColor"/>
            </svg>
            <span>Configuración</span>
          </li>
        </ul>
      </div>
      
      <div className="main-content">
        {tab === 'dashboard' && (
          <>
            <h1>Panel de Control</h1>
            <p>Resumen de tus campañas de email marketing</p>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-header">
                  <span>Total Enviados</span>
                  <div className="stat-icon" style={{background: '#e7f5ff'}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" fill="#228be6"/>
                    </svg>
                  </div>
                </div>
                <div className="stat-value">154</div>
                <div className="stat-change positive">+12% este mes</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-header">
                  <span>Contactos Activos</span>
                  <div className="stat-icon" style={{background: '#e6fcf5'}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="#12b886"/>
                    </svg>
                  </div>
                </div>
                <div className="stat-value">4</div>
                <div className="stat-change positive">+8% este mes</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-header">
                  <span>Tasa de Apertura</span>
                  <div className="stat-icon" style={{background: '#fff4e6'}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="#fd7e14"/>
                    </svg>
                  </div>
                </div>
                <div className="stat-value">57.8%</div>
                <div className="stat-change positive">+2.5% este mes</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-header">
                  <span>Tasa de Click</span>
                  <div className="stat-icon" style={{background: '#fff9db'}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 12c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 8c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3zm-1-5h1.5v1.25L19 17.75l-.75.75-2.25-2.25V15zM19 3l-4 4H9L5 3H2v18h7v-2H4V5h.99L9 9h10l-.99-4H19V3z" fill="#fcc419"/>
                    </svg>
                  </div>
                </div>
                <div className="stat-value">14.9%</div>
                <div className="stat-change positive">+1.2% este mes</div>
              </div>
            </div>
            
            <section>
              <h2>Campañas Recientes</h2>
              <div className="campaign-list">
                <div className="campaign-item">
                  <div className="campaign-info">
                    <div className="campaign-title">FECHAS</div>
                    <div className="campaign-subtitle">FECHAS DE ATENCION</div>
                    <div className="campaign-stats">
                      <span>Enviados: 4</span>
                      <span>Abiertos: 0</span>
                    </div>
                  </div>
                  <div className="campaign-status">Enviada</div>
                </div>
                
                <div className="campaign-item">
                  <div className="campaign-info">
                    <div className="campaign-title">Campaña de Bienvenida</div>
                    <div className="campaign-subtitle">¡Bienvenido a nuestros servicios médicos!</div>
                    <div className="campaign-stats">
                      <span>Enviados: 150</span>
                      <span>Abiertos: 89</span>
                    </div>
                  </div>
                  <div className="campaign-status">Enviada</div>
                </div>
              </div>
            </section>
            
            <section>
              <h2>Alertas</h2>
              <div className="alert-box warning">
                <div className="alert-icon">!</div>
                <div className="alert-content">
                  <div className="alert-title">3 contactos sin respuesta</div>
                  <div className="alert-message">Considera hacer un seguimiento</div>
                </div>
              </div>
              
              <div className="alert-box success">
                <div className="alert-icon">✓</div>
                <div className="alert-content">
                  <div className="alert-title">Rendimiento mejorado</div>
                  <div className="alert-message">Tus campañas han mejorado un 7.8%</div>
                </div>
              </div>
            </section>
          </>
        )}
        
        {showSuccess && (
        <div style={{
          position: 'fixed',
          top: 32,
          right: 32,
          background: '#22d060',
          color: '#fff',
          padding: '20px 36px 20px 24px',
          borderRadius: 8,
          fontWeight: 400,
          fontSize: '1rem',
          boxShadow: '0 4px 24px #b3c6e0',
          zIndex: 9999,
          minWidth: 420,
          maxWidth: 600,
          display: 'flex',
          alignItems: 'flex-start',
        }}>
          <svg style={{ flexShrink: 0, marginRight: 16, marginTop: 2 }} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#fff" fillOpacity="0.15"/>
            <path d="M7 13l3 3 7-7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: 2, lineHeight: 1.2 }}>Success</div>
            <div style={{ fontSize: '0.98rem', opacity: 0.95, marginTop: 2 }}>Mails enviados correctamente.</div>
          </div>
          <button
            onClick={() => setShowSuccess(false)}
            aria-label="Cerrar notificación"
            style={{ background: 'none', border: 'none', color: '#fff', marginLeft: 18, fontSize: 22, cursor: 'pointer', lineHeight: 1 }}
          >
            ×
          </button>
        </div>
      )}


      {tab === 'mails' && (
          <>
            <h1>Enviar Mails</h1>
            <section>
              <form onSubmit={handleSendMails} style={{ maxWidth: 650, margin: '0 auto', background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 12px #e3eafc' }}>
                <div style={{ marginBottom: 12 }}>
                  <label>Seleccionar mails por cobertura:</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '8px 0' }}>
                    {coberturas.map(cob => (
                      <button
                        type="button"
                        key={cob}
                        style={{ padding: '4px 12px', background: '#e7f5ff', borderRadius: 8, border: 'none', cursor: 'pointer', color: '#228be6' }}
                        onClick={() => handleSelectCoberturaMails(cob)}
                      >
                        {cob}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label>Seleccionar mails de pacientes:</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '8px 0' }}>
                    {pacientes.map(p => (
                      <span key={p.email} style={{ padding: '4px 12px', background: '#e7f5ff', borderRadius: 8, color: '#228be6' }}>{p.nombre} ({p.email})</span>
                    ))}
                  </div>
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label>Emails (separados por coma):</label><br />
                  <textarea value={emails} onChange={e => setEmails(e.target.value)} rows={2} style={{ width: '100%' }} required />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label>Importar plantilla:</label><br />
                  <select 
                    value={plantillaId} 
                    onChange={e => {
                      const selectedId = e.target.value;
                      setPlantillaId(selectedId);
                      if (selectedId) {
                        const plantilla = plantillas.find(p => p.id.toString() === selectedId);
                        if (plantilla) {
                          setSubject(plantilla.subject);
                          setMessage(plantilla.message);
                        }
                      } else {
                        setSubject('');
                        setMessage('');
                      }
                    }} 
                    style={{ width: '100%', marginBottom: 8 }}
                  >
                    <option value="">Seleccionar plantilla...</option>
                    {plantillas.map(plantilla => (
                      <option key={plantilla.id} value={plantilla.id}>{plantilla.nombre}</option>
                    ))}
                  </select>
                  <small style={{ color: '#666', fontSize: '0.9em' }}>Selecciona una plantilla para importar automáticamente el asunto y mensaje</small>
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label>Asunto:</label><br />
                  <input value={subject} onChange={e => setSubject(e.target.value)} style={{ width: '100%' }} required />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label>Mensaje (HTML permitido):</label><br />
                  <textarea value={message} onChange={e => setMessage(e.target.value)} rows={4} style={{ width: '100%' }} required />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label>Etiqueta:</label><br />
                  <select value={etiqueta} onChange={e => {
                      const val = e.target.value;
                      if (val === '__create') { setShowCrearEtiqueta(true); setEtiqueta(''); }
                      else { setEtiqueta(val); setShowCrearEtiqueta(false); }
                    }} style={{ width: '100%' }}>
                    <option value="">Seleccionar</option>
                    {etiquetas.map(et => <option key={et.nombre} value={et.nombre}>{et.nombre}</option>)}
                    <option value="__create">+ Crear etiqueta...</option>
                  </select>
                  <div style={{ marginTop: 8 }}>
                    {showCrearEtiqueta ? (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <input value={nuevaEtiqueta} onChange={e => setNuevaEtiqueta(e.target.value)} placeholder="Nombre de la nueva etiqueta" />
                        <button type="button" onClick={() => {
                          const v = nuevaEtiqueta.trim();
                          if (!v) return;
                          setEtiquetas(prev => [...prev.filter(e => e.nombre !== v), {nombre: v, color: '#228be6'}]);
                          setEtiqueta(v);
                          setNuevaEtiqueta('');
                          setShowCrearEtiqueta(false);
                        }}>Crear</button>
                        <button type="button" onClick={() => { setNuevaEtiqueta(''); setShowCrearEtiqueta(false); }}>Cancelar</button>
                      </div>
                    ) : null}
                  </div>
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label>Cobertura:</label><br />
                  <select value={cobertura} onChange={e => {
                    const val = e.target.value;
                    if (val === "__create") {
                      const nuevaCob = prompt("Ingrese el nombre de la nueva cobertura:");
                      if (nuevaCob && nuevaCob.trim()) {
                        const valorTrimmed = nuevaCob.trim();
                        if (!coberturas.includes(valorTrimmed)) {
                          setCoberturas(prev => [...prev, valorTrimmed]);
                        }
                        setCobertura(valorTrimmed);
                      }
                    } else {
                      setCobertura(val);
                    }
                  }} style={{ width: '100%' }}>
                    <option value="">Seleccionar</option>
                    {coberturas.map(cob => <option key={cob} value={cob}>{cob}</option>)}
                    <option value="__create">+ Crear nueva cobertura...</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary" style={{ marginTop: 12 }}>Enviar Mails</button>
              </form>
            </section>
          </>
      )}

      {tab === 'pacientes' && (
        <>
          <h1>Gestión de Pacientes</h1>
          <section>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Pacientes</h3>
                <p className="stat-value">{pacientes.length}</p>
              </div>
              <div className="stat-card">
                <h3>Coberturas</h3>
                <p className="stat-value">{coberturas.length}</p>
              </div>
              <div className="stat-card">
                <h3>Etiquetas</h3>
                <p className="stat-value">{etiquetas.length}</p>
              </div>
            </div>
          </section>
          
          <section>
            <h2>Agregar Paciente</h2>
            <form onSubmit={handleAgregarPaciente} style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                  <label>Nombre:</label>
                  <input value={nuevoPaciente.nombre} onChange={e => setNuevoPaciente({ ...nuevoPaciente, nombre: e.target.value })} required />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Email:</label>
                  <input value={nuevoPaciente.email} onChange={e => setNuevoPaciente({ ...nuevoPaciente, email: e.target.value })} required />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Cobertura:</label>
                  <select value={nuevoPaciente.cobertura} onChange={e => {
                    const val = e.target.value;
                    if (val === "__create") {
                      const nuevaCob = prompt("Ingrese el nombre de la nueva cobertura:");
                      if (nuevaCob && nuevaCob.trim()) {
                        const valorTrimmed = nuevaCob.trim();
                        if (!coberturas.includes(valorTrimmed)) {
                          setCoberturas(prev => [...prev, valorTrimmed]);
                        }
                        setNuevoPaciente({ ...nuevoPaciente, cobertura: valorTrimmed });
                      }
                    } else {
                      setNuevoPaciente({ ...nuevoPaciente, cobertura: val });
                    }
                  }} required>
                    <option value="">Seleccionar</option>
                    {coberturas.map(cob => <option key={cob} value={cob}>{cob}</option>)}
                    <option value="__create">+ Crear nueva cobertura...</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label>Etiqueta:</label>
                  <select value={nuevoPaciente.etiqueta} onChange={e => setNuevoPaciente({ ...nuevoPaciente, etiqueta: e.target.value })} required>
                    <option value="">Seleccionar</option>
                    {etiquetas.map(et => <option key={et.nombre} value={et.nombre}>{et.nombre}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: 12 }}>Agregar Paciente</button>
            </form>
          </section>
          
          <section>
            <h2>Filtrar Pacientes</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              <button
                type="button"
                style={{ padding: '4px 12px', background: coberturaFiltro === '' ? '#228be6' : '#e7f5ff', color: coberturaFiltro === '' ? 'white' : '#228be6', borderRadius: 8, border: 'none', cursor: 'pointer' }}
                onClick={() => setCoberturaFiltro('')}
              >
                Todos
              </button>
              {coberturas.map(cob => (
                <button
                  type="button"
                  key={cob}
                  style={{ padding: '4px 12px', background: coberturaFiltro === cob ? '#228be6' : '#e7f5ff', color: coberturaFiltro === cob ? 'white' : '#228be6', borderRadius: 8, border: 'none', cursor: 'pointer' }}
                  onClick={() => setCoberturaFiltro(cob)}
                >
                  {cob}
                </button>
              ))}
            </div>
            <button onClick={handleFiltrarCobertura} className="btn-primary">Aplicar Filtro</button>
          </section>
          
          <section>
            <h2>Lista de Pacientes</h2>
            <div className="table-container">
              <table>
              <thead>
                <tr style={{ background: '#228be6', color: '#fff' }}>
                  <th style={{ padding: 12 }}>Nombre</th>
                  <th style={{ padding: 12 }}>Email</th>
                  <th style={{ padding: 12 }}>Cobertura</th>
                  <th style={{ padding: 12 }}>Etiqueta</th>
                  <th style={{ padding: 12 }}>Respuesta</th>
                  <th style={{ padding: 12 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {pacientes.map((p, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#f8f9fa' : '#fff' }}>
                    <td style={{ padding: 12 }}>{p.nombre}</td>
                    <td style={{ padding: 12 }}>{p.email}</td>
                    <td style={{ padding: 12 }}>{p.cobertura}</td>
                    <td style={{ padding: 12 }}>{p.etiqueta}</td>
                    <td style={{ padding: 12 }}>
                      <span style={{ 
                        background: p.respuesta ? '#e6fcf5' : '#fff5f5', 
                        color: p.respuesta ? '#12b886' : '#fa5252',
                        padding: '4px 8px',
                        borderRadius: 4,
                        fontSize: '0.85rem'
                      }}>
                        {p.respuesta ? 'Sí' : 'No'}
                      </span>
                    </td>
                    <td style={{ padding: 12 }}>
                      <button className="btn-delete" onClick={() => {
                        showDeleteConfirmation(
                          'Eliminar Paciente',
                          `¿Está seguro que desea eliminar al paciente "${p.nombre}"? Esta acción no se puede deshacer.`,
                          () => setPacientes(prev => prev.filter(pac => pac.id !== p.id)),
                          'paciente'
                        );
                      }} style={{ background: '#fa5252', color: 'white', border: 'none', borderRadius: 4, padding: '4px 8px', cursor: 'pointer' }}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
            <button onClick={handleExportar} className="btn-primary" style={{ marginTop: 16 }}>Exportar sin respuesta a XLSX</button>
          </section>
        </>
      )}

      {tab === 'coberturas' && (
        <>
          <h1>Gestión de Coberturas</h1>
          <section>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Coberturas</h3>
                <p className="stat-value">{coberturas.length}</p>
              </div>
              <div className="stat-card">
                <h3>Pacientes Registrados</h3>
                <p className="stat-value">{pacientes.length}</p>
              </div>
              <div className="stat-card">
                <h3>Coberturas Activas</h3>
                <p className="stat-value">{coberturas.filter(cob => pacientes.some(p => p.cobertura === cob)).length}</p>
              </div>
            </div>
          </section>
          
          <section>
            <h2>Agregar Cobertura</h2>
            <form style={{ marginBottom: 24 }} onSubmit={e => { 
              e.preventDefault(); 
              const valor = nuevaCobertura.trim();
              if (!valor) return;
              if (!coberturas.includes(valor)) {
                setCoberturas(prev => [...prev, valor]);
              }
              setNuevaCobertura('');
            }}>
              <div style={{ marginBottom: 12 }}>
                <label>Nombre:</label><br />
                <input value={nuevaCobertura} onChange={e => setNuevaCobertura(e.target.value)} placeholder="Nueva cobertura" required />
              </div>
              <button type="submit" className="btn-primary">Agregar Cobertura</button>
            </form>
          </section>
          
          <section>
            <h2>Lista de Coberturas</h2>
            <div className="table-container">
              <table>
              <thead>
                <tr style={{ background: '#228be6', color: '#fff' }}>
                  <th style={{ padding: 12 }}>Nombre</th>
                  <th style={{ padding: 12 }}>Pacientes</th>
                  <th style={{ padding: 12 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {coberturas.map((cob, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#f8f9fa' : '#fff' }}>
                    <td style={{ padding: 12 }}>
                      {editCobertura === cob ? (
                        <input value={editCoberturaValue} onChange={e => setEditCoberturaValue(e.target.value)} style={{ width: '100%', padding: '6px 8px', borderRadius: 4 }} />
                      ) : (
                        <span>{cob}</span>
                      )}
                    </td>
                    <td style={{ padding: 12 }}>
                      {pacientes.filter(p => p.cobertura === cob).length}
                    </td>
                    <td style={{ padding: 12 }}>
                      {editCobertura === cob ? (
                        <>
                          <button type="button" onClick={handleGuardarEdicionCobertura} style={{ background: '#43a047', color: '#fff', marginRight: 8 }}>Guardar</button>
                          <button type="button" onClick={handleCancelarEdicionCobertura} style={{ background: '#e57373', color: '#fff' }}>Cancelar</button>
                        </>
                      ) : (
                        <>
                          <button type="button" onClick={() => handleEditarCobertura(cob)} style={{ background: '#228be6', color: '#fff', marginRight: 8 }}>Editar</button>
                          <button type="button" onClick={() => {
                            showDeleteConfirmation(
                              'Eliminar Cobertura',
                              `¿Está seguro que desea eliminar la cobertura "${cob}"? Esta acción no se puede deshacer.`,
                              () => setCoberturas(prev => prev.filter(c => c !== cob)),
                              'cobertura'
                            );
                          }} style={{ background: '#fa5252', color: '#fff' }}>Eliminar</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
          </section>
        </>
      )}
      {tab === 'plantillas' && (
        <>
          <h1>Gestión de Plantillas</h1>
          <section>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Plantillas</h3>
                <p className="stat-value">{plantillas.length}</p>
              </div>
              <div className="stat-card">
                <h3>Última Actualización</h3>
                <p className="stat-value">{new Date().toLocaleDateString()}</p>
              </div>
              <div className="stat-card">
                <h3>Plantillas Activas</h3>
                <p className="stat-value">{plantillas.length}</p>
              </div>
            </div>
          </section>
          
          <section>
            <h2>Plantillas</h2>
            <div style={{ marginBottom: 12 }}>
              <button type="button" onClick={handleNuevaPlantilla} className="btn-primary">Nueva plantilla</button>
            </div>
            {showPlantillaForm && (
              <form onSubmit={handleGuardarPlantilla} style={{ marginBottom: 16, background: '#fff', padding: 16, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <div style={{ marginBottom: 12 }}>
                  <label>Nombre:</label><br />
                  <input value={plantillaForm.nombre} onChange={e => setPlantillaForm({ ...plantillaForm, nombre: e.target.value })} required style={{ width: '100%', padding: '8px', borderRadius: 4, border: '1px solid #e9ecef' }} />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label>Asunto:</label><br />
                  <input value={plantillaForm.subject} onChange={e => setPlantillaForm({ ...plantillaForm, subject: e.target.value })} required style={{ width: '100%', padding: '8px', borderRadius: 4, border: '1px solid #e9ecef' }} />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label>Mensaje (HTML permitido):</label><br />
                  <textarea value={plantillaForm.message} onChange={e => setPlantillaForm({ ...plantillaForm, message: e.target.value })} rows={6} style={{ width: '100%', padding: '8px', borderRadius: 4, border: '1px solid #e9ecef' }} required />
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="submit" className="btn-primary">Guardar</button>
                  <button type="button" onClick={() => { setShowPlantillaForm(false); setEditPlantillaId(null); setPlantillaForm({ nombre: '', subject: '', message: '' }); }} style={{ background: '#fa5252', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 16px', cursor: 'pointer' }}>Cancelar</button>
                </div>
              </form>
            )}

            <div className="table-container" style={{ marginTop: 16 }}>
              <table>
              <thead>
                <tr style={{ background: '#228be6', color: '#fff' }}>
                  <th style={{ padding: 12 }}>Nombre</th>
                  <th style={{ padding: 12 }}>Asunto</th>
                  <th style={{ padding: 12 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {plantillas.length === 0 && (
                  <tr>
                    <td colSpan={3} style={{ textAlign: 'center', padding: 16, color: '#666' }}>No hay plantillas aún.</td>
                  </tr>
                )}
                {plantillas.map((p, i) => (
                  <tr key={p.id} style={{ background: i % 2 === 0 ? '#f8f9fa' : '#fff' }}>
                    <td style={{ padding: 12 }}>{p.nombre}</td>
                    <td style={{ padding: 12 }}>{p.subject}</td>
                    <td style={{ padding: 12 }}>
                      <button type="button" onClick={() => handlePrevisualizarPlantilla(p)} className="btn-primary" style={{ marginRight: 8 }}>Previsualizar</button>
                      <button type="button" onClick={() => handleEditarPlantilla(p.id)} style={{ background: '#43a047', color: '#fff', border: 'none', borderRadius: 4, padding: '4px 8px', cursor: 'pointer', marginRight: 8 }}>Editar</button>
                      <button type="button" onClick={() => {
                        showDeleteConfirmation(
                          'Eliminar Plantilla',
                          `¿Está seguro que desea eliminar la plantilla "${p.nombre}"? Esta acción no se puede deshacer.`,
                          () => handleBorrarPlantilla(p.id),
                          'plantilla'
                        );
                      }} style={{ background: '#fa5252', color: '#fff', border: 'none', borderRadius: 4, padding: '4px 8px', cursor: 'pointer' }}>Borrar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>

            {previewPlantilla && (
              <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
                <div style={{ background: '#fff', padding: 24, borderRadius: 8, boxShadow: '0 8px 32px rgba(0,0,0,0.2)', maxWidth: 800, width: '80%' }}>
                  <h3 style={{ marginTop: 0, color: '#228be6', borderBottom: '1px solid #e9ecef', paddingBottom: 12 }}>{previewPlantilla.nombre}</h3>
                  <h4 style={{ marginTop: 4, color: '#555' }}>{previewPlantilla.subject}</h4>
                  <div style={{ marginTop: 12, border: '1px solid #e9ecef', padding: 16, borderRadius: 8 }} dangerouslySetInnerHTML={{ __html: previewPlantilla.message }} />
                  <div style={{ marginTop: 16, textAlign: 'right' }}>
                    <button onClick={handleCerrarPreview} className="btn-primary">Cerrar</button>
                  </div>
                </div>
              </div>
            )}
          </section>
        </>
      )}

      {tab === 'etiquetas' && (
        <>
          <h1>Gestión de Etiquetas</h1>
          <section>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Etiquetas</h3>
                <p className="stat-value">{etiquetas.length}</p>
              </div>
              <div className="stat-card">
                <h3>Etiquetas Activas</h3>
                <p className="stat-value">{etiquetas.length}</p>
              </div>
              <div className="stat-card">
                <h3>Última Actualización</h3>
                <p className="stat-value">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </section>
          
          <section>
            <h2>Agregar Etiqueta</h2>
            <form style={{ marginBottom: 24 }} onSubmit={e => { 
              e.preventDefault(); 
              const valor = nuevaEtiqueta.trim();
              if (!valor) return;
              if (!etiquetas.some(et => et.nombre === valor)) {
                setEtiquetas(prev => [...prev, {nombre: valor, color: colorEtiqueta}]);
              }
              setNuevaEtiqueta('');
              setColorEtiqueta('#228be6');
            }}>
              <div style={{ marginBottom: 12 }}>
                <label>Nombre de la etiqueta:</label><br />
                <input value={nuevaEtiqueta} onChange={e => setNuevaEtiqueta(e.target.value)} placeholder="Nueva etiqueta" required style={{ width: '300px', padding: '8px', borderRadius: 4, border: '1px solid #e9ecef' }} />
              </div>
              <div style={{ marginBottom: 12 }}>
                <label>Color de la etiqueta:</label><br />
                <input type="color" value={colorEtiqueta} onChange={e => setColorEtiqueta(e.target.value)} style={{ width: '60px', height: '40px', padding: '2px', borderRadius: 4, border: '1px solid #e9ecef', cursor: 'pointer' }} />
              </div>
              <button type="submit" className="btn-primary">Agregar Etiqueta</button>
            </form>
          </section>
          
          <section>
            <h2>Lista de Etiquetas</h2>
            <div className="table-container">
              <table>
              <thead>
                <tr style={{ background: '#228be6', color: '#fff' }}>
                  <th style={{ padding: 12 }}>Nombre</th>
                  <th style={{ padding: 12 }}>Color</th>
                  <th style={{ padding: 12 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {etiquetas.length === 0 && (
                  <tr>
                    <td colSpan={3} style={{ textAlign: 'center', padding: 16, color: '#666' }}>No hay etiquetas aún.</td>
                  </tr>
                )}
                {etiquetas.filter(etiqueta => etiqueta && etiqueta.nombre && etiqueta.nombre.trim() && etiqueta.color).map((etiqueta, i) => (
                  <tr key={`${etiqueta.nombre}-${i}`} style={{ background: i % 2 === 0 ? '#f8f9fa' : '#fff' }}>
                    <td style={{ padding: 12 }}>
                      <span style={{ 
                        background: etiqueta.color, 
                        color: '#fff', 
                        padding: '4px 8px', 
                        borderRadius: 12, 
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {etiqueta.nombre}
                      </span>
                    </td>
                    <td style={{ padding: 12 }}>
                      <div style={{ 
                        width: 20, 
                        height: 20, 
                        background: etiqueta.color, 
                        borderRadius: '50%',
                        display: 'inline-block'
                      }}></div>
                    </td>
                    <td style={{ padding: 12 }}>
                      <button type="button" onClick={() => {
                        showDeleteConfirmation(
                          'Eliminar Etiqueta',
                          `¿Está seguro que desea eliminar la etiqueta "${etiqueta.nombre}"? Esta acción no se puede deshacer.`,
                          () => setEtiquetas(prev => prev.filter(e => e.nombre !== etiqueta.nombre)),
                          'etiqueta'
                        );
                      }} style={{ background: '#fa5252', color: '#fff', border: 'none', borderRadius: 4, padding: '4px 8px', cursor: 'pointer' }}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
          </section>
        </>
      )}
      
      {tab === 'pacientes' && (
        <>
          <h1>Gestión de Pacientes</h1>
          <p>Sección en desarrollo...</p>
        </>
      )}
      
      {/* Modal de confirmación moderno */}
      {showConfirmModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10000,
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 16,
            padding: 32,
            maxWidth: 480,
            width: '90%',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            transform: 'scale(1)',
            animation: 'modalSlideIn 0.3s ease-out'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 20
            }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: confirmModalData.type === 'cobertura' ? '#ff6b6b' : confirmModalData.type === 'plantilla' ? '#fd7e14' : '#fa5252',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 16
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h3 style={{
                  margin: 0,
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#1a1a1a'
                }}>{confirmModalData.title}</h3>
              </div>
            </div>
            
            <p style={{
              margin: '0 0 24px 0',
              fontSize: 16,
              lineHeight: 1.5,
              color: '#666',
              paddingLeft: 64
            }}>
              {confirmModalData.message}
            </p>
            
            <div style={{
              display: 'flex',
              gap: 12,
              justifyContent: 'flex-end',
              paddingLeft: 64
            }}>
              <button
                type="button"
                onClick={handleCancelDelete}
                style={{
                  padding: '12px 24px',
                  border: '2px solid #e9ecef',
                  background: '#fff',
                  color: '#666',
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  minWidth: 100
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = '#f8f9fa';
                  (e.target as HTMLElement).style.borderColor = '#dee2e6';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = '#fff';
                  (e.target as HTMLElement).style.borderColor = '#e9ecef';
                }}
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                style={{
                  padding: '12px 24px',
                  border: 'none',
                  background: confirmModalData.type === 'cobertura' ? '#ff6b6b' : confirmModalData.type === 'plantilla' ? '#fd7e14' : '#fa5252',
                  color: '#fff',
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  minWidth: 100
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = confirmModalData.type === 'cobertura' ? '#ff5252' : confirmModalData.type === 'plantilla' ? '#e8590c' : '#e53e3e';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = confirmModalData.type === 'cobertura' ? '#ff6b6b' : confirmModalData.type === 'plantilla' ? '#fd7e14' : '#fa5252';
                }}
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
export default App;











