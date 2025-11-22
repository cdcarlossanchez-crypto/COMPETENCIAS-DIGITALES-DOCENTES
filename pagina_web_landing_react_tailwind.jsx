import React, { useState } from "react";

// Landing page: "Fortalecimiento de Competencias Digitales Docentes" (React + Tailwind)
// Instrucciones: pega este archivo en un proyecto Create React App / Vite con Tailwind.

export default function DigitalCompetenciesLanding() {
  const [auth, setAuth] = useState(false);
  const [videos, setVideos] = useState([
    { id: 1, title: "Competencias Digitales Docentes - MINEDU", url: "https://www.youtube.com/embed/VIDEO_ID_1" },
  ]);

  const [editable, setEditable] = useState({
    hero: "Fortalecimiento de las competencias digitales de los docentes en el Perú: una urgencia educativa del siglo XXI.",
    importancia: `El desarrollo de competencias digitales en los docentes peruanos es clave para garantizar una educación equitativa, pertinente y de calidad en un mundo globalizado.`,
    problemas: `Según el Censo Educativo (MINEDU, 2022), solo el 38% de docentes en zonas rurales reportó haber recibido capacitación digital sostenida. La brecha tecnológica y la falta de acompañamiento pedagógico agravan la inequidad educativa.`,
    soluciones: `El MINEDU propone lineamientos como la Política Nacional de Transformación Digital (2021) y el Marco del Buen Desempeño Docente (2012), que incluyen el uso pedagógico de tecnología, capacitación continua y acceso a recursos digitales.`,
    casos: `Caso 1: UGEL Loreto (2023). Se implementaron aulas virtuales asincrónicas para docentes rurales, logrando un aumento del 55% en participación formativa y mejoras en uso de herramientas digitales básicas.
Caso 2: Lima Metropolitana (2021). Durante la pandemia, escuelas públicas integraron plataformas como Aprendo en Casa, evidenciando avances en alfabetización digital docente, aunque con limitaciones de conectividad.`,
    politicas: `El MINEDU contempla:
- Política Nacional de Transformación Digital (2021).
- Marco del Buen Desempeño Docente (2012).
- Lineamientos de Formación Docente en Servicio (RM 432-2019-MINEDU).
Estas políticas promueven el uso pedagógico de TIC, la formación continua y la innovación educativa.`,
    estadisticas: `Datos clave del Perú:
- 38% de docentes rurales capacitados digitalmente (MINEDU, 2022).
- 72% de conectividad escolar en zonas urbanas vs 28% en zonas rurales (OSIPTEL, 2023).
- 64% de docentes reporta falta de recursos digitales suficientes (INEI, 2023).`,
    referencias: `Referencias (APA):
- Ministerio de Educación del Perú. (2022). Censo educativo nacional.
- OSIPTEL. (2023). Reporte anual de conectividad.
- INEI. (2023). Encuesta nacional de desarrollo digital.
- Ministerio de Educación del Perú. (2021). Política Nacional de Transformación Digital.`
  });

  function addVideo(url) {
    if (!url) return;
    const embed = url.includes("embed") ? url : url.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/");
    setVideos((v) => [...v, { id: Date.now(), title: "Nuevo video", url: embed }]);
  }

  function handleLogin(e) {
    e.preventDefault();
    const pass = document.getElementById('pass').value;
    if (pass === "admin123") setAuth(true);
    else alert("Contraseña incorrecta.");
  }

  if (!auth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <form onSubmit={handleLogin} className="bg-white p-6 rounded-lg shadow-md w-80 space-y-4">
          <h2 className="text-xl font-semibold text-center">Acceso restringido</h2>
          <input id="pass" type="password" placeholder="Contraseña" className="w-full p-2 border rounded" />
          <button className="w-full bg-blue-600 text-white py-2 rounded">Ingresar</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-indigo-700 text-white py-4 shadow">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <h1 className="text-xl font-bold">Competencias Digitales Docentes en el Perú</h1>
          <span className="text-sm">Panel seguro para editores</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">

        {/* Importancia */}
        <section id="importancia" className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Importancia en el Perú</h3>
          <div contentEditable suppressContentEditableWarning className="mt-3 text-slate-700" onBlur={(e) => setEditable(s => ({...s, importancia: e.target.innerText}))}>{editable.importancia}</div>
        </section>

        {/* Problemática */}
        <section id="problematica" className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Problemática actual</h3>
          <div contentEditable suppressContentEditableWarning className="mt-3 text-slate-700" onBlur={(e) => setEditable(s => ({...s, problemas: e.target.innerText}))}>{editable.problemas}</div>
        </section>

        {/* Soluciones */}
        <section id="soluciones" className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Soluciones y políticas del MINEDU</h3>
          <div contentEditable suppressContentEditableWarning className="mt-3 text-slate-700" onBlur={(e) => setEditable(s => ({...s, soluciones: e.target.innerText}))}>{editable.soluciones}</div>
        </section>

        {/* Casos reales */}
        <section id="casos" className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Casos reales en el Perú</h3>
          <div contentEditable suppressContentEditableWarning className="mt-3 whitespace-pre-line text-slate-700" onBlur={(e) => setEditable(s => ({...s, casos: e.target.innerText}))}>{editable.casos}</div>
        </section>

        {/* Estadísticas */}
        <section id="estadisticas" className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Datos estadísticos actuales</h3>
          <div contentEditable suppressContentEditableWarning className="mt-3 whitespace-pre-line text-slate-700" onBlur={(e) => setEditable(s => ({...s, estadisticas: e.target.innerText}))}>{editable.estadisticas}</div>
        </section>

        {/* Subida de infografías y videos */}
        <section id="uploads" className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Subir infografías y videos (Canva u otros)</h3>
          <p className="mt-2 text-slate-600">Pega aquí el enlace público de tu archivo o video:</p>
          <input id="newInfografia" placeholder="URL pública del recurso" className="w-full p-2 border rounded mt-2" />
          <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded">Guardar recurso</button>
        </section>

        {/* Videos */}
        <section id="videos" className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Recursos en video</h3>
          <div className="mt-4 space-y-4">
            {videos.map((v) => (
              <div key={v.id} className="bg-slate-50 p-3 rounded">
                <p className="text-sm font-medium">{v.title}</p>
                <div className="mt-2 aspect-video">
                  <iframe className="w-full h-full" src={v.url} title={v.title} frameBorder="0" allowFullScreen></iframe>
                </div>
              </div>
            ))}
            <div className="flex gap-2 mt-4">
              <input id="newVideo" placeholder="URL de YouTube" className="flex-1 p-2 border rounded" />
              <button onClick={() => addVideo(document.getElementById('newVideo').value)} className="px-3 py-2 bg-blue-600 text-white rounded">Agregar</button>
            </div>
          </div>
        </section>

        {/* Referencias */}
        <section id="referencias" className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Referencias APA</h3>
          <div contentEditable suppressContentEditableWarning className="mt-3 whitespace-pre-line text-slate-700" onBlur={(e) => setEditable(s => ({...s, referencias: e.target.inner
