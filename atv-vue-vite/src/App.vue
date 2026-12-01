<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <AppHeader />

  <main class="main">
    <div class="container">

      <section id="inicio" class="section">
        <h1>Página Inicial</h1>
        <p class="section-description">
          Conteúdo específico da página será colocado aqui.
        </p>
      </section>

      <section id="servicos" class="section">
        <h2>Serviços</h2>
      </section>

      <section id="agendamento" class="section">
        <h2>Agendamento</h2>
      </section>

      <section id="localizacao" class="section">
        <h2>Localização</h2>
      </section>

      <section id="contato" class="section">
        <h2>Contato</h2>
      </section>

    </div>
  </main>

  <AppFooter />
</template>