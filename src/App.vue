<script setup>
import logo from './assets/logo.png'
</script>

<template>

  <div class="bg-light-surface text-light-on-surface font-body antialiased min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">

    <!-- Top Site Navigation -->
    <header class="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div class="max-w-[1200px] mx-auto px-md md:px-lg h-16 flex items-center justify-between gap-md">
        <a href="./" class="flex items-center gap-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded">
          <img :src="logo" alt="Logo Pet Shop Elegância" class="w-10 h-10 rounded-full object-cover border border-light-outline-variant shrink-0">
          <span data-design-text-token="title-md" class="font-headline text-title-md text-light-on-surface">Pet Shop Elegância</span>
        </a>

        <nav aria-label="Navegação principal" class="hidden xl:flex items-center gap-md">
          <a href="./" data-design-text-token="label-lg" class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">Início</a>
          <a href="#servicos" data-design-text-token="label-lg" class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">Serviços e preços</a>
          <a href="./src/pages/area-cliente.html" data-design-text-token="label-lg" class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">Área do cliente</a>
          <a href="./src/pages/agendamentos.html" data-design-text-token="label-lg" class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">Meus agendamentos</a>
        </nav>

        <div class="flex items-center gap-xs sm:gap-sm shrink-0">
          <a href="./src/pages/cadastro.html" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" aria-label="Entrar ou cadastrar" class="inline-flex items-center justify-center gap-xs bg-light-surface-container-lowest text-light-primary border border-light-outline-variant px-sm sm:px-md py-sm rounded font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">account_circle</span>
            <span class="hidden sm:inline" data-design-text-token="label-md">Entrar / cadastrar</span>
          </a>
          <a href="./src/pages/agendar.html" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" aria-label="Agendar horário" class="inline-flex items-center justify-center gap-xs bg-light-primary text-light-on-primary px-sm sm:px-md py-sm rounded font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">calendar_month</span>
            <span class="hidden sm:inline" data-design-text-token="label-md">Agendar</span>
          </a>
        </div>
      </div>
    </header>

    <main class="flex-1">

      <!-- 1. Hero Imersivo & Apresentação do Pet Shop Elegância -->
      <section id="apresentacao" class="relative overflow-hidden bg-light-primary">
        <div class="absolute inset-0">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrAdcoGXoyHU8qHqsLOPAO14t_iZfS6CaYHqU9l71B7DD_VbbLjYAvK5mLse3YPCCv7hLf4FeUDqYYUcc2iqPw3ExEdKt0p8BVoUVHiIYqsjIPmY4se5cJW7hPWxNDLYNp4-AsVCFqm-UD0pxJSAcB7SRP69pBZheZntz2LmyQc0hJUBLuKdLBDy1H3YlATVE3IwCeNc1V_QEJBxvU7isESR4FhJo_9fqaSRUpZ38FeS-IGIDKbSvqTZzJ7d0U0" alt="Cão golden retriever tranquilo em estúdio iluminado do Pet Shop Elegância" class="w-full h-full object-cover object-center">
          <div class="absolute inset-0 bg-gradient-to-r from-light-primary via-light-primary/85 to-light-primary/35"></div>
        </div>

        <div class="relative max-w-[1200px] mx-auto px-md md:px-lg py-2xl md:py-section-lg">
          <div class="max-w-xl flex flex-col gap-lg">
            <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" class="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Banho e tosa com cuidado, horário marcado e compromisso.
            </h1>

            <p data-component-id="typography-body" data-component-type="typography" data-component-variant="body" data-design-text-token="body-lg" class="font-body text-body-md md:text-body-lg text-light-inverse-on-surface text-pretty max-w-prose">
              No Pet Shop Elegância, seu cão ou gato é atendido em ambiente silencioso, com shampoos botânicos hipoalergênicos e equipe dedicada por porte e pelagem.
            </p>

            <div class="flex flex-wrap items-center gap-md pt-xs">
              <!-- COMPONENT: button-primary -->
              <a href="#servicos" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center gap-sm bg-light-surface text-light-primary px-lg py-md rounded font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-surface">
                <span data-design-text-token="label-lg">Ver serviços e preços</span>
              </a>

              <!-- COMPONENT: button-secondary -->
              <a href="#unidades" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="inline-flex items-center justify-center gap-sm bg-light-primary-container text-light-on-primary border border-light-on-primary-container px-lg py-md rounded font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-surface">
                <span data-design-text-token="label-lg">Encontrar unidade</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Faixa de Apresentação / Diferenciais Práticos -->
      <section aria-label="Como cuidamos do seu pet" class="bg-light-surface-container-low border-b border-light-outline-variant">
        <div class="max-w-[1200px] mx-auto px-md md:px-lg py-xl">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <div class="flex items-start gap-md">
              <span class="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded bg-light-surface-variant text-light-primary">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">schedule</span>
              </span>
              <div class="flex flex-col gap-xs">
                <h2 data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">Sem filas nem gaiolas</h2>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant text-pretty">Atendimento individual com horário agendado e duração média de 60 a 90 minutos.</p>
              </div>
            </div>

            <div class="flex items-start gap-md">
              <span class="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded bg-light-surface-variant text-light-primary">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">spa</span>
              </span>
              <div class="flex flex-col gap-xs">
                <h2 data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">Fórmulas botânicas</h2>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant text-pretty">Shampoos sem parabenos e secadores de baixo ruído para peles sensíveis.</p>
              </div>
            </div>

            <div class="flex items-start gap-md">
              <span class="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded bg-light-surface-variant text-light-primary">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">visibility</span>
              </span>
              <div class="flex flex-col gap-xs">
                <h2 data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">Estúdio com vidro aberto</h2>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant text-pretty">Acompanhe todo o banho e a tosa pela área envidraçada da recepção.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Lista das Unidades (endereço e horário) -->
      <section id="unidades" class="bg-light-surface py-section md:py-section-lg">
        <div class="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col gap-xl">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div class="flex flex-col gap-sm max-w-xl">
              <h2 data-component-id="typography-headline" data-component-type="typography" data-component-variant="headline" data-design-text-token="headline-lg" class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Nossas unidades
              </h2>
              <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant text-pretty">
                A Pet Shop Elegância está localizada em Santos – SP, com duas unidades estratégicas: Gonzaga e Boqueirão.
              </p>
            </div>
            <span data-design-text-token="label-md" class="font-label text-label-md text-light-secondary tabular-nums">
              2 unidades ativas
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
            <!-- Unidade 1 -->
            <!-- COMPONENT: card-outlined -->
            <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="bg-light-surface-container-lowest border border-light-outline-variant rounded p-lg flex flex-col justify-between gap-lg h-full">
              <div class="flex flex-col gap-md">
                <header class="flex items-start justify-between gap-sm">
                  <div class="flex flex-col gap-xs">
                    <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-light-on-surface">Unidade Gonzaga</h3>
                    <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">Santos – SP • Gonzaga</span>
                  </div>
                  <!-- COMPONENT: badge-status -->
                  <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" class="inline-flex items-center gap-xs bg-light-surface-variant text-light-primary px-sm py-xs rounded-full font-label text-label-sm shrink-0">
                    <span data-design-text-token="label-sm">Aberto hoje</span>
                  </span>
                </header>

                <div class="flex flex-col gap-sm pt-md border-t border-light-outline-variant">
                  <div class="flex items-start gap-sm">
                    <span class="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">location_on</span>
                    <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface">Bairro Gonzaga, Santos – SP</p>
                  </div>
                  <div class="flex items-start gap-sm">
                    <span class="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">schedule</span>
                    <div class="flex flex-col">
                      <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface tabular-nums">Seg a Sáb: 08h às 20h</span>
                      <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant tabular-nums">Dom e Feriados: 09h às 15h</span>
                    </div>
                  </div>
                  <div class="flex items-center gap-sm">
                    <span class="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">call</span>
                    <span data-design-text-token="mono-md" class="font-mono text-mono-md text-light-on-surface tabular-nums">(11) 3082-4410</span>
                  </div>
                </div>
              </div>

              <footer class="pt-md border-t border-light-outline-variant">
                <a href="#servicos" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="w-full inline-flex items-center justify-center gap-sm bg-light-surface-container-lowest text-light-primary border border-light-outline-variant px-md py-sm rounded font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">directions</span>
                  <span data-design-text-token="label-md">Ver rota e agendar</span>
                </a>
              </footer>
            </article>

            <!-- Unidade 2 -->
            <!-- COMPONENT: card-outlined -->
            <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="bg-light-surface-container-lowest border border-light-outline-variant rounded p-lg flex flex-col justify-between gap-lg h-full">
              <div class="flex flex-col gap-md">
                <header class="flex items-start justify-between gap-sm">
                  <div class="flex flex-col gap-xs">
                    <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-light-on-surface">Unidade Boqueirão</h3>
                    <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">Santos – SP • Boqueirão</span>
                  </div>
                  <!-- COMPONENT: badge-status -->
                  <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" class="inline-flex items-center gap-xs bg-light-surface-variant text-light-primary px-sm py-xs rounded-full font-label text-label-sm shrink-0">
                    <span data-design-text-token="label-sm">Aberto hoje</span>
                  </span>
                </header>

                <div class="flex flex-col gap-sm pt-md border-t border-light-outline-variant">
                  <div class="flex items-start gap-sm">
                    <span class="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">location_on</span>
                    <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface">Bairro Boqueirão, Santos – SP</p>
                  </div>
                  <div class="flex items-start gap-sm">
                    <span class="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">schedule</span>
                    <div class="flex flex-col">
                      <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface tabular-nums">Seg a Sex: 08h às 20h</span>
                      <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant tabular-nums">Sáb e Dom: 09h às 17h</span>
                    </div>
                  </div>
                  <div class="flex items-center gap-sm">
                    <span class="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">call</span>
                    <span data-design-text-token="mono-md" class="font-mono text-mono-md text-light-on-surface tabular-nums">(11) 5093-2180</span>
                  </div>
                </div>
              </div>

              <footer class="pt-md border-t border-light-outline-variant">
                <a href="#servicos" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="w-full inline-flex items-center justify-center gap-sm bg-light-surface-container-lowest text-light-primary border border-light-outline-variant px-md py-sm rounded font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">directions</span>
                  <span data-design-text-token="label-md">Ver rota e agendar</span>
                </a>
              </footer>
            </article>


          </div>
        </div>
      </section>

      <!-- 3. Destaque dos Serviços (banho, tosa, preços) -->
      <section id="servicos" class="bg-light-surface-container-low border-t border-light-outline-variant py-section md:py-section-lg">
        <div class="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col gap-2xl">
          <div class="flex flex-col gap-sm max-w-2xl">
            <h2 data-component-id="typography-headline" data-component-type="typography" data-component-variant="headline" data-design-text-token="headline-lg" class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Serviços de banho, tosa e valores
            </h2>
            <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant text-pretty">
              Preços transparentes por porte do pet, sem taxas ocultas. Todos os banhos incluem corte de unhas, limpeza de ouvidos e hidratação leve.
            </p>
          </div>

          <!-- 2-Column Featured Services -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
            <!-- Banho Botânico -->
            <!-- COMPONENT: card-action -->
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" class="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col justify-between h-full">
              <div>
                <div class="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrAYfad4u-2BIUFGtu1HDd-fyA8-ICFVH8knhDsTfINccumGNkQ_0pqHKzhsEF0pj0bGPWhkktHCWU6ImHqTxHcR0wKD_9RU7nsxF07ZjV4z_P5g6Gwx6X18RbBnRlv7eGD2tQiHKgQsMhUyDuYcbXcixTySZSpYkIgKGWx1C9gpdcW2OOyOKLCiExceH7l8oSCM8ht9Ra8YR5EmQ1lFZPjt3uQ3pwVVsZ2Pgz62u11x0DdvRtmNSLsX" alt="Imagem de cachorro 🐶👍" class="w-full h-full object-cover">
                </div>
                <div class="p-lg flex flex-col gap-sm">
                  <div class="flex items-center justify-between gap-sm">
                    <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-light-on-surface">Banho Botânico Completo</h3>
                    <!-- COMPONENT: badge-accent -->
                    <span data-component-id="badge-accent" data-component-type="badge" data-component-variant="status" role="status" class="inline-flex items-center bg-light-secondary text-light-on-secondary px-sm py-xs rounded-full font-label text-label-sm shrink-0">
                      <span data-design-text-token="label-sm">Mais pedido</span>
                    </span>
                  </div>
                  <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Higienização com água morna filtrada, shampoo de aveia e camomila, secagem silenciosa, escovação e corte de unhas.
                  </p>
                </div>
              </div>
              <footer class="px-lg py-md bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-md">
                <div class="flex flex-col">
                  <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-variant">A partir de</span>
                  <span data-design-text-token="mono-md" class="font-mono text-mono-md text-light-primary tabular-nums">R$ 75,00</span>
                </div>
                <a href="#tabela-precos" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-md py-sm rounded font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container">
                  <span data-design-text-token="label-md">Agendar banho</span>
                </a>
              </footer>
            </article>

            <!-- Tosa na Tesoura & Higiênica -->
            <!-- COMPONENT: card-action -->
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" class="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col justify-between h-full">
              <div>
                <div class="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                  <img src="" alt="outra Imagem de cachorro 🐶👍" class="w-full h-full object-cover">
                </div>
                <div class="p-lg flex flex-col gap-sm">
                  <div class="flex items-center justify-between gap-sm">
                    <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-light-on-surface">Tosa na Tesoura &amp; Higiênica</h3>
                    <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-variant tabular-nums">~90 min</span>
                  </div>
                  <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Acabamento artesanal respeitando o padrão da raça ou corte de verão, com atenção especial a patinhas, face e região íntima.
                  </p>
                </div>
              </div>
              <footer class="px-lg py-md bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-md">
                <div class="flex flex-col">
                  <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-variant">A partir de</span>
                  <span data-design-text-token="mono-md" class="font-mono text-mono-md text-light-primary tabular-nums">R$ 115,00</span>
                </div>
                <a href="#tabela-precos" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="inline-flex items-center justify-center bg-light-surface-container-lowest text-light-primary border border-light-outline-variant px-md py-sm rounded font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low">
                  <span data-design-text-token="label-md">Agendar tosa</span>
                </a>
              </footer>
            </article>
          </div>

          <!-- Tabela Completa de Preços -->
          <div id="tabela-precos" class="flex flex-col gap-md">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
              <h3 data-design-text-token="headline-md" class="font-headline text-headline-md text-light-on-surface">Tabela de preços por porte</h3>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">P: até 10 kg • M: 11 a 25 kg • G: acima de 25 kg</span>
            </div>

            <!-- COMPONENT: table-standard -->
            <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" class="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded">
              <table class="w-full text-left border-collapse">
                <thead class="bg-light-surface-container border-b border-light-outline-variant">
                  <tr>
                    <th scope="col" class="px-lg py-md font-label text-label-md text-light-on-surface-variant">
                      <span data-design-text-token="label-md">Serviço</span>
                    </th>
                    <th scope="col" class="px-lg py-md font-label text-label-md text-light-on-surface-variant">
                      <span data-design-text-token="label-md">Porte P</span>
                    </th>
                    <th scope="col" class="px-lg py-md font-label text-label-md text-light-on-surface-variant">
                      <span data-design-text-token="label-md">Porte M</span>
                    </th>
                    <th scope="col" class="px-lg py-md font-label text-label-md text-light-on-surface-variant">
                      <span data-design-text-token="label-md">Porte G</span>
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-light-outline-variant">
                  <tr class="hover:bg-light-surface-container-low transition-colors duration-state-change">
                    <td class="px-lg py-md">
                      <div class="flex flex-col">
                        <span data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">Banho botânico completo</span>
                        <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">Banho, secagem, escovação e unhas</span>
                      </div>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 75,00</span>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 95,00</span>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 125,00</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-light-surface-container-low transition-colors duration-state-change">
                    <td class="px-lg py-md">
                      <div class="flex flex-col">
                        <span data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">Banho + Tosa higiênica</span>
                        <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">Limpeza de patas, barriga e região íntima</span>
                      </div>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 95,00</span>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 115,00</span>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 145,00</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-light-surface-container-low transition-colors duration-state-change">
                    <td class="px-lg py-md">
                      <div class="flex flex-col">
                        <span data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">Banho + Tosa na máquina</span>
                        <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">Altura uniforme confortável para o dia a dia</span>
                      </div>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 115,00</span>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 140,00</span>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 175,00</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-light-surface-container-low transition-colors duration-state-change">
                    <td class="px-lg py-md">
                      <div class="flex flex-col">
                        <span data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">Banho + Tosa na tesoura</span>
                        <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">Modelagem artesanal por raça e pelagem</span>
                      </div>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 140,00</span>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 170,00</span>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums">
                      <span data-design-text-token="mono-md">R$ 210,00</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-light-surface-container-low transition-colors duration-state-change">
                    <td class="px-lg py-md">
                      <div class="flex flex-col">
                        <span data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">Banho para gatos</span>
                        <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">Sala silenciosa exclusiva para felinos</span>
                      </div>
                    </td>
                    <td class="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums" colspan="3">
                      <span data-design-text-token="mono-md">R$ 110,00 (valor único)</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

    </main>

    <!-- Footer -->
    <footer class="bg-light-surface border-t border-light-outline-variant">
      <div class="max-w-[1200px] mx-auto px-md md:px-lg py-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
        <div class="flex items-center gap-md">
          <img :src="logo" alt="Logo Pet Shop Elegância" class="w-10 h-10 rounded-full object-cover border border-light-outline-variant shrink-0">
          <div class="flex flex-col gap-xs">
            <span data-design-text-token="title-md" class="font-headline text-title-md text-light-on-surface">Pet Shop Elegância</span>
            <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">Santos – SP • Unidades Gonzaga e Boqueirão — Atendimento com hora marcada</span>
          </div>
        </div>

        <nav aria-label="Links do rodapé" class="flex flex-wrap items-center gap-md">
          <a href="./" data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant hover:text-light-primary">Início</a>
          <a href="./#servicos" data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant hover:text-light-primary">Serviços e preços</a>
          <a href="./src/pages/area-cliente.html" data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant hover:text-light-primary">Área do cliente</a>
          <a href="./src/pages/agendamentos.html" data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant hover:text-light-primary">Meus agendamentos</a>
          <a href="./src/pages/cadastro.html" data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant hover:text-light-primary">Entrar / cadastrar</a>
          <a href="./src/pages/agendar.html" data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant hover:text-light-primary">Agendar horário</a>
        </nav>
      </div>
    </footer>

  </div>
</template>
