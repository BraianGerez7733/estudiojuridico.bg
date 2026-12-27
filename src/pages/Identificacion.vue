<template>
  <div class="ident-section fade-in">
    <section id="credencial" class="credencial-container">
      <h2 class="ident-titulo">Identificación profesional</h2>
      <p class="ident-intro">Datos del letrado y credencial del Colegio Público de Abogados de Río Grande.</p>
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

  </div>
</template>

<style scoped>
.ident-section { min-height: 80vh; display: flex; justify-content: center; padding: 120px 20px 60px; background-color: #f9f9f9; }
.ident-titulo { font-size: 2rem; color: #222; margin-bottom: 8px; border-bottom: 3px solid #f7c70a; padding-bottom: 8px; }
.ident-intro { color: #555; margin-bottom: 20px; }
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
</style>
