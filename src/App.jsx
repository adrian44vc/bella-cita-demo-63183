import { useState } from 'react';
import './App.css';

const SERVICIOS = [
  { id: 'corte', nombre: 'Corte y peinado', precio: 250, minutos: 45, emoji: '💇‍♀️' },
  { id: 'unas', nombre: 'Uñas acrílicas', precio: 380, minutos: 90, emoji: '💅' },
  { id: 'facial', nombre: 'Facial hidratante', precio: 420, minutos: 60, emoji: '✨' },
  { id: 'color', nombre: 'Tinte y matiz', precio: 850, minutos: 120, emoji: '🎨' },
];

const HORAS = ['10:00', '11:00', '12:00', '13:00', '16:00', '17:00', '18:00'];

export default function App() {
  const [servicio, setServicio] = useState(null);
  const [hora, setHora] = useState(null);
  const [nombre, setNombre] = useState('');
  const [confirmada, setConfirmada] = useState(false);

  const lista = confirmada ? null : (
    <>
      <section className="paso">
        <h2><span className="num">1</span> Elige tu servicio</h2>
        <div className="servicios">
          {SERVICIOS.map((s) => (
            <button
              key={s.id}
              className={`servicio ${servicio?.id === s.id ? 'activo' : ''}`}
              onClick={() => setServicio(s)}
            >
              <span className="emoji">{s.emoji}</span>
              <strong>{s.nombre}</strong>
              <span className="meta">${s.precio} · {s.minutos} min</span>
            </button>
          ))}
        </div>
      </section>

      {servicio && (
        <section className="paso">
          <h2><span className="num">2</span> Elige tu horario</h2>
          <div className="horas">
            {HORAS.map((h) => (
              <button
                key={h}
                className={`hora ${hora === h ? 'activo' : ''}`}
                onClick={() => setHora(h)}
              >
                {h}
              </button>
            ))}
          </div>
        </section>
      )}

      {servicio && hora && (
        <section className="paso">
          <h2><span className="num">3</span> Tu nombre</h2>
          <div className="confirmar">
            <input
              placeholder="¿Cómo te llamas?"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            <button
              className="cta"
              disabled={!nombre.trim()}
              onClick={() => setConfirmada(true)}
            >
              Confirmar cita
            </button>
          </div>
        </section>
      )}
    </>
  );

  return (
    <div className="pagina">
      <header className="hero">
        <div className="logo">🌸 Bella Cita</div>
        <h1>Tu momento de belleza,<br /><em>a un clic de distancia</em></h1>
        <p>Agenda tu cita en la estética Bella Cita — sin llamadas, sin esperas.</p>
      </header>

      <main>
        {confirmada ? (
          <section className="paso listo">
            <div className="check">✓</div>
            <h2>¡Cita confirmada, {nombre}!</h2>
            <p>
              {servicio.emoji} <strong>{servicio.nombre}</strong> · hoy a las{' '}
              <strong>{hora}</strong> · ${servicio.precio}
            </p>
            <button className="cta secundario" onClick={() => {
              setConfirmada(false); setServicio(null); setHora(null); setNombre('');
            }}>
              Agendar otra cita
            </button>
          </section>
        ) : lista}
      </main>

      <footer>
        Bella Cita · Av. Siempre Bella 123, Guadalajara · Demo hecha con React + Vite
      </footer>
    </div>
  );
}
