<template>
  <div class="perfil-section fade-in">
    <div class="perfil-container">
      <div class="perfil-foto-wrapper">
        <img src="/assets/perfil-admin.jpg" alt="Dr. Braian Geréz" class="perfil-foto">
      </div>
      <div class="perfil-info">
        <h1>Dr. Braian Geréz</h1>
        <h2>Abogado Especialista en Accidentes Laborales</h2>
        <p>
          Soy abogado con más de 16 años de experiencia en el ejercicio de la profesión, habiéndome recibido en el año 2009, momento desde el cual inicié de manera ininterrumpida mi actividad en el ámbito jurídico.
        </p>
        <p>
          A lo largo de mi trayectoria, he desarrollado una sólida especialización en derecho laboral. En los últimos años, he orientado mi práctica de manera exclusiva a la atención de casos de accidentes de trabajo y enfermedades profesionales, enfocando mi labor en la defensa integral del trabajador frente a las Aseguradoras de Riesgos del Trabajo (ART).
        </p>
        <p>
          Mi forma de trabajo se distingue por una premisa fundamental: priorizar la salud del trabajador. Antes de cualquier reclamo indemnizatorio, considero esencial que la persona reciba el tratamiento médico adecuado y logre su recuperación en las mejores condiciones posibles. Recién a partir de allí, se evalúa y se impulsa el reclamo económico correspondiente, con el objetivo de obtener una reparación justa y acorde a derecho.
        </p>
        <p>
          Asimismo, acompaño personalmente a cada trabajador en todas las audiencias que deba afrontar, ya sea ante las Comisiones Médicas o en sede judicial, brindando respaldo profesional y seguridad en cada instancia del proceso.
        </p>
        <p>
          Brindo un acompañamiento cercano, técnico y comprometido en cada etapa, entendiendo que detrás de cada caso hay una persona que necesita respuestas claras, contención y una defensa firme de sus derechos.
        </p>
      </div>
    </div>

    <section id="credencial" class="credencial-container">
      <h2 class="formacion-titulo">Identificación profesional</h2>
      <p class="formacion-intro">Datos del letrado y credencial del Colegio Público de Abogados de Río Grande.</p>
      <ul class="credencial-datos">
        <li><strong>Nombre:</strong> Dr. Braian Isaac Geréz</li>
        <li><strong>DNI:</strong> 31326493</li>
        <li><strong>CUIT:</strong> 23313264939</li>
        <li><strong>Matrícula provincial:</strong> N.º 562, Colegio Público de Abogados de Río Grande (C.P.A.R.G.), desde el 09/10/2009</li>
        <li><strong>Matrícula federal:</strong> Corte Suprema de Justicia de la Nación, T° 58, F° 584</li>
        <li><strong>Domicilio electrónico (Poder Judicial de Tierra del Fuego):</strong> ID 31326493</li>
        <li><strong>Correo electrónico:</strong> estudiojuridicobg.clientes@gmail.com</li>
      </ul>
      <div class="credencial-imagenes">
        <img src="/assets/credencial-frente.jpg" alt="Credencial de abogado, frente">
        <img src="/assets/credencial-dorso.jpg" alt="Credencial de abogado, dorso">
      </div>
    </section>

    <section id="formacion" class="formacion-container">
      <h2 class="formacion-titulo">Formación y capacitación</h2>
      <p class="formacion-intro">
        Capacitación continua en derecho del trabajo, derechos humanos y herramientas tecnológicas aplicadas a la práctica profesional.
      </p>
      <div v-for="grupo in formacion" :key="grupo.area" class="formacion-grupo">
        <h3>{{ grupo.area }}</h3>
        <ul class="formacion-lista">
          <li v-for="c in grupo.certificados" :key="c.archivo" class="formacion-item">
            <div class="formacion-datos">
              <strong>{{ c.titulo }}</strong>
              <span>{{ c.institucion }}</span>
              <span class="formacion-fecha">{{ c.fecha }}</span>
            </div>
            <a :href="`/assets/certificados/${c.archivo}`" target="_blank" rel="noopener" class="formacion-link">Ver certificado</a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup>
const formacion = [
  {
    area: 'Derecho del trabajo y derechos humanos',
    certificados: [
      {
        titulo: 'Introducción a las Normas Internacionales del Trabajo',
        institucion: 'Centro Internacional de Formación de la OIT (Turín)',
        fecha: '8 de diciembre de 2026',
        archivo: 'oit-cif-normas-internacionales-del-trabajo.pdf'
      },
      {
        titulo: 'Reglas Nelson Mandela',
        institucion: 'Oficina de las Naciones Unidas contra la Droga y el Delito (UNODC)',
        fecha: '26 de diciembre de 2026',
        archivo: 'unodc-reglas-nelson-mandela.pdf'
      },
      {
        titulo: 'Delincuencia organizada transnacional',
        institucion: 'Oficina de las Naciones Unidas contra la Droga y el Delito (UNODC)',
        fecha: '7 de diciembre de 2026',
        archivo: 'unodc-delincuencia-organizada-transnacional.pdf'
      }
    ]
  },
  {
    area: 'Tecnología, ciberseguridad e inteligencia artificial',
    certificados: [
      {
        titulo: 'Segundo Simposio Provincial de Ciberseguridad e Inteligencia Artificial',
        institucion: 'Agencia de Innovación de Tierra del Fuego · Ushuaia (declarado de interés educativo)',
        fecha: '16 de octubre de 2026',
        archivo: 'simposio-ciberseguridad-ia-ushuaia.pdf'
      },
      {
        titulo: 'Fall Cyber Solutions Fest 2026 — SOC Track (6 CPE)',
        institucion: 'SANS Institute',
        fecha: '18 de noviembre de 2026',
        archivo: 'sans-cyber-solutions-fest-soc.pdf'
      }
    ]
  }
];
</script>

<style scoped>
.credencial-container {
  width: 100%;
  max-width: 1100px;
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
}
.credencial-datos { list-style: none; padding: 0; margin: 0 0 20px; color: #555; line-height: 1.8; }
.credencial-datos strong { color: #222; }
.credencial-imagenes { display: flex; gap: 16px; flex-wrap: wrap; }
.credencial-imagenes img { flex: 1 1 320px; max-width: 480px; width: 100%; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.15); }
@media (max-width: 768px) { .credencial-container { padding: 20px; } }
.perfil-section {
  padding: 120px 20px 60px;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 40px;
  background-color: #f9f9f9;
}
.perfil-container {
  max-width: 900px;
  width: 100%;
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 40px;
  align-items: start;
}
.perfil-foto-wrapper {
  text-align: center;
  padding-top: 24px;
}
.perfil-foto {
  width: 100%;
  max-width: 250px;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: top;
  border-radius: 50%;
  border: 4px solid #f7c70a;
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}
.perfil-info h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
  color: #222;
}
.perfil-info h2 {
  font-size: 1.2rem;
  color: #f7c70a;
  margin-bottom: 20px;
  font-weight: 600;
}
.perfil-info p {
  line-height: 1.8;
  color: #555;
  margin-bottom: 15px;
  text-align: justify;
}
.formacion-container {
  max-width: 900px;
  width: 100%;
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  scroll-margin-top: 100px;
}
.formacion-titulo {
  font-size: 1.8rem;
  color: #222;
  margin-bottom: 10px;
  border-bottom: 3px solid #f7c70a;
  display: inline-block;
  padding-bottom: 6px;
}
.formacion-intro {
  color: #555;
  line-height: 1.7;
  margin-bottom: 25px;
}
.formacion-grupo h3 {
  font-size: 1.1rem;
  color: #b08d00;
  margin: 20px 0 12px;
}
.formacion-lista {
  list-style: none;
  padding: 0;
  margin: 0;
}
.formacion-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 1px solid #eee;
}
.formacion-datos {
  display: flex;
  flex-direction: column;
  gap: 3px;
  color: #555;
}
.formacion-datos strong { color: #222; }
.formacion-fecha { font-size: 0.9rem; color: #888; }
.formacion-link {
  flex-shrink: 0;
  padding: 8px 16px;
  border-radius: 8px;
  background: #f7c70a;
  color: #222;
  font-weight: 600;
  text-decoration: none;
  font-size: 0.9rem;
}
.formacion-link:hover { background: #e0b400; }
@media (max-width: 768px) {
  .perfil-container {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 20px;
  }
  .formacion-container { padding: 20px; }
  .formacion-item { flex-direction: column; align-items: flex-start; }
}
</style>
