<script lang="ts">
  import {
    ChartPieSolid,
    FixTablesOutline,
    ShoppingBagSolid,
    UserCircleSolid,
    ArrowRightToBracketOutline,
    BarsOutline,
    CogOutline,
    ChevronDownOutline,
    UserSettingsOutline,
    CloseOutline
  } from "flowbite-svelte-icons";

  let { children } = $props();

  let mobileMenuOpen = $state(false);
  let profileOpen = $state(false);

  const toggleMobileMenu = () => {
    mobileMenuOpen = !mobileMenuOpen;
  };

  const toggleProfile = () => {
    profileOpen = !profileOpen;
  };

  const closeProfile = () => {
    profileOpen = false;
  };

  const closeMobileMenu = () => {
    mobileMenuOpen = false;
  };

  const navItems = [
    { href: "/", label: "Dashboard", icon: ChartPieSolid, active: false },
    { href: "/products", label: "Productos", icon: ShoppingBagSolid },
    { href: "/users", label: "Usuarios", icon: UserCircleSolid },
    { href: "/tables", label: "Tablas", icon: FixTablesOutline }
  ];

  const profileMenu = [
    { href: "/profile", label: "Mi perfil", icon: UserCircleSolid },
    { href: "/settings", label: "Configuración", icon: CogOutline },
    { href: "/account", label: "Preferencias", icon: UserSettingsOutline }
  ];
</script>

<svelte:window
  onkeydown={(e) => {
    if (e.key === "Escape") {
      mobileMenuOpen = false;
      profileOpen = false;
    }
  }}
/>

<div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
  <!-- Top navigation -->
  <header class="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-20 items-center justify-between gap-4">
        <!-- Brand -->
        <div class="flex items-center gap-3">
          <a href="/" class="flex items-center gap-3">
            <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-amber-400 text-white shadow-lg shadow-primary-500/30">
              <ChartPieSolid class="h-6 w-6" />
            </div>
            <div class="hidden sm:block">
              <p class="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Dashboard</p>
            </div>
          </a>
        </div>

        <!-- Desktop nav -->
        <nav class="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {#each navItems as item}
            <a
              href={item.href}
              class="group inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 {item.active
                ? 'bg-primary-50 text-primary-700 ring-1 ring-primary-100 dark:bg-primary-500/10 dark:text-primary-300 dark:ring-primary-500/20'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'}"
            >
              <item.icon class={`h-4 w-4 ${item.active ? 'text-primary-600 dark:text-primary-300' : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'}`} />
              <span>{item.label}</span>
            </a>
          {/each}
        </nav>

        <!-- Right side -->
        <div class="flex items-center gap-2 sm:gap-3">
          <!-- Profile dropdown -->
          <div class="relative">
            <button
              class="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-1.5 pr-3 shadow-sm shadow-slate-200/40 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none dark:hover:bg-slate-800"
              onclick={toggleProfile}
              aria-haspopup="menu"
              aria-expanded={profileOpen}
              aria-label="Abrir menú de usuario"
            >
              <div class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-semibold text-white shadow-sm">
                AG
              </div>
              <div class="hidden text-left md:block">
                <p class="text-sm font-semibold leading-tight text-slate-900 dark:text-white">Usuario</p>
                <p class="text-xs text-slate-500 dark:text-slate-400">Administrador</p>
              </div>
              <ChevronDownOutline class={`h-4 w-4 text-slate-400 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
            </button>

            {#if profileOpen}
              <button
                class="fixed inset-0 z-10 cursor-default"
                onclick={closeProfile}
                aria-label="Cerrar menú de usuario"
                tabindex="-1"
              ></button>
              <div
                class="absolute right-0 z-20 mt-3 w-72 origin-top-right rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/50 ring-1 ring-black/5 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none dark:ring-white/5"
                role="menu"
                aria-label="Opciones de usuario"
              >
                <div class="flex items-center gap-3 rounded-xl px-3 py-3">
                  <div class="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-semibold text-white">
                    AG
                  </div>
                  <div class="min-w-0">
                    <p class="truncate text-sm font-semibold text-slate-900 dark:text-white">Usuario</p>
                    <p class="truncate text-xs text-slate-500 dark:text-slate-400">admin@correo.com</p>
                  </div>
                </div>

                <div class="my-2 h-px bg-slate-100 dark:bg-slate-800"></div>

                <div class="space-y-1">
                  {#each profileMenu as item}
                    <a
                      href={item.href}
                      class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                      role="menuitem"
                      onclick={closeProfile}
                    >
                      <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        <item.icon class="h-4 w-4" />
                      </span>
                      <span>{item.label}</span>
                    </a>
                  {/each}
                </div>

                <div class="my-2 h-px bg-slate-100 dark:bg-slate-800"></div>

                <a
                  href="/logout"
                  class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                  role="menuitem"
                  onclick={closeProfile}
                >
                  <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-500 dark:bg-rose-500/10 dark:text-rose-400">
                    <ArrowRightToBracketOutline class="h-4 w-4" />
                  </span>
                  <span>Cerrar sesión</span>
                </a>
              </div>
            {/if}
          </div>

          <!-- Mobile menu button -->
          <button
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            onclick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {#if mobileMenuOpen}
              <CloseOutline class="h-5 w-5" />
            {:else}
              <BarsOutline class="h-5 w-5" />
            {/if}
          </button>
        </div>
      </div>

      <!-- Mobile nav -->
      {#if mobileMenuOpen}
        <div id="mobile-nav" class="border-t border-slate-200/80 py-4 lg:hidden dark:border-slate-800">
          <nav class="space-y-1.5" aria-label="Navegación móvil">
            {#each navItems as item}
              <a
                href={item.href}
                class="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 {item.active
                  ? 'bg-primary-50 text-primary-700 ring-1 ring-primary-100 dark:bg-primary-500/10 dark:text-primary-300 dark:ring-primary-500/20'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'}"
                onclick={closeMobileMenu}
              >
                <span
                  class="flex h-9 w-9 items-center justify-center rounded-lg {item.active
                    ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}"
                >
                  <item.icon class="h-5 w-5" />
                </span>
                <span>{item.label}</span>
                {#if item.active}
                  <span class="ml-auto h-2 w-2 rounded-full bg-primary-500"></span>
                {/if}
              </a>
            {/each}
          </nav>

          <div class="mt-4 border-t border-slate-200/80 pt-4 dark:border-slate-800">
            <p class="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
              Cuenta
            </p>
            <a
              href="/settings"
              class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              onclick={closeMobileMenu}
            >
              <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <CogOutline class="h-5 w-5" />
              </span>
              <span>Configuración</span>
            </a>
            <a
              href="/logout"
              class="mt-1.5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-300 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
              onclick={closeMobileMenu}
            >
              <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <ArrowRightToBracketOutline class="h-5 w-5" />
              </span>
              <span>Cerrar sesión</span>
            </a>
          </div>
        </div>
      {/if}
    </div>
  </header>

  <!-- Page content -->
  <main class="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
    <div class="min-h-[calc(100vh-10rem)] rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/50 sm:p-6 lg:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
      {@render children?.()}
    </div>

    <p class="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
      ©{ new Date().getFullYear() } Todos los derechos reservados.
    </p>
  </main>
</div>
