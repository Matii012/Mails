
import * as React from 'react';
import './App.css';


type Paciente = {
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
  const [tab, setTab] = React.useState<string>('mails');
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
  const handleGuardarPlantilla = (e: any) => {
    e.preventDefault();
    if (editPlantillaId !== null) {
      setPlantillas(plantillas.map(p => p.id === editPlantillaId ? { ...p, ...plantillaForm } : p));
    } else {
      setPlantillas([...plantillas, { ...plantillaForm, id: Date.now() }]);
    }
    setShowPlantillaForm(false);
    setPlantillaForm({ nombre: '', subject: '', message: '' });
    setEditPlantillaId(null);
  };
  const handleBorrarPlantilla = (id: number) => {
    setPlantillas(plantillas.filter(p => p.id !== id));
  };
  const handlePrevisualizarPlantilla = (p) => {
    setPreviewPlantilla(p);
  };
  const handleCerrarPreview = () => setPreviewPlantilla(null);
  const [emails, setEmails] = React.useState<string>('');
  const [subject, setSubject] = React.useState<string>('');
  const [message, setMessage] = React.useState<string>('');
  const [etiqueta, setEtiqueta] = React.useState<string>('');
  const [nuevaEtiqueta, setNuevaEtiqueta] = React.useState<string>('');
  const [etiquetas, setEtiquetas] = React.useState<string[]>([]);
  const [showCrearEtiqueta, setShowCrearEtiqueta] = React.useState<boolean>(false);
  const [cobertura, setCobertura] = React.useState<string>('');
  const [nuevaCobertura, setNuevaCobertura] = React.useState<string>('');
  const [coberturas, setCoberturas] = React.useState<string[]>([]);
  const [pacientes, setPacientes] = React.useState<Paciente[]>([]);
  const [coberturaFiltro, setCoberturaFiltro] = React.useState<string>('');
  const [nuevoPaciente, setNuevoPaciente] = React.useState<Paciente>({ nombre: '', email: '', cobertura: '', etiqueta: '' });

  React.useEffect(() => {
    fetch('http://localhost:4000/api/etiquetas')
      .then(res => res.json())
      .then(data => setEtiquetas(data.etiquetas));
    fetch('http://localhost:4000/api/pacientes')
      .then(res => res.json())
      .then(data => setPacientes(data.pacientes));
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
    setNuevoPaciente({ nombre: '', email: '', cobertura: '', etiqueta: '' });
  };

  const handleExportar = () => {
    window.open('http://localhost:4000/api/exportar', '_blank');
  };

  const handleFiltrarCobertura = async () => {
    const res = await fetch(`http://localhost:4000/api/pacientes?cobertura=${coberturaFiltro}`);
    const data = await res.json();
    setPacientes(data.pacientes);
  };
  return (
    <>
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
      <div className="App">
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          <button onClick={() => setTab('mails')} style={{ background: tab === 'mails' ? '#1976d2' : '#e3eafc', color: tab === 'mails' ? '#fff' : '#1976d2' }}>Envío de Mails</button>
          <button onClick={() => setTab('pacientes')} style={{ background: tab === 'pacientes' ? '#1976d2' : '#e3eafc', color: tab === 'pacientes' ? '#fff' : '#1976d2' }}>Pacientes</button>
          <button onClick={() => setTab('coberturas')} style={{ background: tab === 'coberturas' ? '#1976d2' : '#e3eafc', color: tab === 'coberturas' ? '#fff' : '#1976d2' }}>Coberturas</button>
          <button onClick={() => setTab('plantillas')} style={{ background: tab === 'plantillas' ? '#1976d2' : '#e3eafc', color: tab === 'plantillas' ? '#fff' : '#1976d2' }}>Plantillas</button>
        </div>
      </div>

      {tab === 'mails' && (
          <form onSubmit={handleSendMails} style={{ maxWidth: 650, margin: '0 auto', background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 12px #e3eafc' }}>
          <div style={{ marginBottom: 12 }}>
            <label>Seleccionar mails por cobertura:</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '8px 0' }}>
              {coberturas.map(cob => (
                <button
                  type="button"
                  key={cob}
                  style={{ padding: '4px 12px', background: '#e3eafc', borderRadius: 8, border: 'none', cursor: 'pointer' }}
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
                <span key={p.email} style={{ padding: '4px 12px', background: '#e3eafc', borderRadius: 8 }}>{p.nombre} ({p.email})</span>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Emails (separados por coma):</label><br />
            <textarea value={emails} onChange={e => setEmails(e.target.value)} rows={2} style={{ width: '100%' }} required />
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
              {etiquetas.map(et => <option key={et} value={et}>{et}</option>)}
              <option value="__create">+ Crear etiqueta...</option>
            </select>
            <div style={{ marginTop: 8 }}>
              {showCrearEtiqueta ? (
                <div style={{ display: 'flex', gap: 8 }}>
                  <input value={nuevaEtiqueta} onChange={e => setNuevaEtiqueta(e.target.value)} placeholder="Nombre de la nueva etiqueta" />
                  <button type="button" onClick={() => {
                    const v = nuevaEtiqueta.trim();
                    if (!v) return;
                    setEtiquetas(prev => Array.from(new Set([...prev, v])));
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
            <input value={cobertura} onChange={e => setCobertura(e.target.value)} style={{ width: '100%' }} />
          </div>
          <button type="submit" style={{ marginTop: 12 }}>Enviar Mails</button>
        </form>
      )}

      {tab === 'pacientes' && (
        <section>
          <h2>Pacientes</h2>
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
                <select value={nuevoPaciente.cobertura} onChange={e => setNuevoPaciente({ ...nuevoPaciente, cobertura: e.target.value })} required>
                  <option value="">Seleccionar</option>
                  {coberturas.map(cob => <option key={cob} value={cob}>{cob}</option>)}
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label>Etiqueta:</label>
                <select value={nuevoPaciente.etiqueta} onChange={e => setNuevoPaciente({ ...nuevoPaciente, etiqueta: e.target.value })} required>
                  <option value="">Seleccionar</option>
                  {etiquetas.map(et => <option key={et} value={et}>{et}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" style={{ marginTop: 12 }}>Agregar Paciente</button>
          </form>
          <div style={{ marginBottom: 12 }}>
            <label>Filtrar por cobertura:</label>
            <input value={coberturaFiltro} onChange={e => setCoberturaFiltro(e.target.value)} style={{ marginLeft: 8 }} />
            <button onClick={handleFiltrarCobertura} style={{ marginLeft: 8 }}>Filtrar</button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#1976d2', color: '#fff' }}>
                <th style={{ padding: 8 }}>Nombre</th>
                <th style={{ padding: 8 }}>Email</th>
                <th style={{ padding: 8 }}>Cobertura</th>
                <th style={{ padding: 8 }}>Etiqueta</th>
                <th style={{ padding: 8 }}>Respuesta</th>
              </tr>
            </thead>
            <tbody>
              {pacientes.map((p, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? '#f5f5f5' : '#fff' }}>
                  <td style={{ padding: 8 }}>{p.nombre}</td>
                  <td style={{ padding: 8 }}>{p.email}</td>
                  <td style={{ padding: 8 }}>{p.cobertura}</td>
                  <td style={{ padding: 8 }}>{p.etiqueta}</td>
                  <td style={{ padding: 8 }}>{p.respuesta ? 'Sí' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={handleExportar} style={{ marginTop: 16 }}>Exportar sin respuesta a XLSX</button>
        </section>
      )}

      {tab === 'coberturas' && (
        <section>
          <h2>Coberturas</h2>
          {/* <form onSubmit={e => { e.preventDefault(); handleCrearCobertura(); }} style={{ marginBottom: 24 }}> */}
          <form style={{ marginBottom: 24 }} onSubmit={e => e.preventDefault()}>
            <input value={nuevaCobertura} onChange={e => setNuevaCobertura(e.target.value)} placeholder="Nueva cobertura" required />
            <button type="submit">Agregar Cobertura</button>
          </form>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {coberturas.map((cob, i) => (
              <li key={i} style={{ marginBottom: 8, fontWeight: 600, color: '#1976d2', display: 'flex', alignItems: 'center', gap: 8 }}>
                {editCobertura === cob ? (
                  <>
                    <input value={editCoberturaValue} onChange={e => setEditCoberturaValue(e.target.value)} style={{ marginRight: 8 }} />
                    <button type="button" onClick={handleGuardarEdicionCobertura} style={{ background: '#43a047' }}>Guardar</button>
                    <button type="button" onClick={handleCancelarEdicionCobertura} style={{ background: '#e57373' }}>Cancelar</button>
                  </>
                ) : (
                  <>
                    <span>{cob}</span>
                    <button type="button" onClick={() => handleEditarCobertura(cob)} style={{ background: '#1976d2' }}>Editar</button>
                    {/* <button type="button" onClick={() => handleEliminarCobertura(cob)} style={{ background: '#e57373' }}>Eliminar</button> */}
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      {tab === 'plantillas' && (
        <section>
          <h2>Plantillas</h2>
          <div style={{ marginBottom: 12 }}>
            <button type="button" onClick={handleNuevaPlantilla} style={{ background: '#1976d2', color: '#fff' }}>Nueva plantilla</button>
          </div>
          {showPlantillaForm && (
            <form onSubmit={handleGuardarPlantilla} style={{ marginBottom: 16, background: '#fff', padding: 12, borderRadius: 8 }}>
              <div style={{ marginBottom: 8 }}>
                <label>Nombre:</label><br />
                <input value={plantillaForm.nombre} onChange={e => setPlantillaForm({ ...plantillaForm, nombre: e.target.value })} required />
              </div>
              <div style={{ marginBottom: 8 }}>
                <label>Asunto:</label><br />
                <input value={plantillaForm.subject} onChange={e => setPlantillaForm({ ...plantillaForm, subject: e.target.value })} required />
              </div>
              <div style={{ marginBottom: 8 }}>
                <label>Mensaje (HTML permitido):</label><br />
                <textarea value={plantillaForm.message} onChange={e => setPlantillaForm({ ...plantillaForm, message: e.target.value })} rows={6} style={{ width: '100%' }} required />
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="submit" style={{ background: '#43a047', color: '#fff' }}>Guardar</button>
                <button type="button" onClick={() => { setShowPlantillaForm(false); setEditPlantillaId(null); setPlantillaForm({ nombre: '', subject: '', message: '' }); }} style={{ background: '#e57373', color: '#fff' }}>Cancelar</button>
              </div>
            </form>
          )}

          <ul style={{ listStyle: 'none', padding: 0 }}>
            {plantillas.length === 0 && <li style={{ color: '#666' }}>No hay plantillas aún.</li>}
            {plantillas.map(p => (
              <li key={p.id} style={{ marginBottom: 12, padding: 12, background: '#fafafa', borderRadius: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{p.nombre}</div>
                    <div style={{ color: '#333', marginTop: 4 }}>{p.subject}</div>
                    <div style={{ color: '#666', marginTop: 8, whiteSpace: 'pre-wrap' }}>{p.message}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <button type="button" onClick={() => handlePrevisualizarPlantilla(p)} style={{ background: '#1976d2', color: '#fff' }}>Previsualizar</button>
                    <button type="button" onClick={() => handleEditarPlantilla(p.id)} style={{ background: '#43a047', color: '#fff' }}>Editar</button>
                    <button type="button" onClick={() => handleBorrarPlantilla(p.id)} style={{ background: '#e57373', color: '#fff' }}>Borrar</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {previewPlantilla && (
            <div style={{ position: 'fixed', top: 80, left: '50%', transform: 'translateX(-50%)', background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 8px 32px rgba(0,0,0,0.12)', maxWidth: 800, zIndex: 9999 }}>
              <h3 style={{ marginTop: 0 }}>{previewPlantilla.nombre}</h3>
              <h4 style={{ marginTop: 4, color: '#555' }}>{previewPlantilla.subject}</h4>
              <div style={{ marginTop: 12 }} dangerouslySetInnerHTML={{ __html: previewPlantilla.message }} />
              <div style={{ marginTop: 12, textAlign: 'right' }}>
                <button onClick={handleCerrarPreview} style={{ background: '#1976d2', color: '#fff' }}>Cerrar</button>
              </div>
            </div>
          )}
        </section>
      )}
  </>
  );
}
export default App;











