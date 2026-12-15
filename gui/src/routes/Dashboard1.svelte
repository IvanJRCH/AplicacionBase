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
    UserSettingsOutline
  } from "flowbite-svelte-icons";

  let { children } = $props();

  let sidebarOpen = $state(false);
  let profileOpen = $state(false);

  const toggleSidebar = () => {
    sidebarOpen = !sidebarOpen;
  };

  const toggleProfile = () => {
    profileOpen = !profileOpen;
  };

  const closeProfile = () => {
    profileOpen = false;
  };

  const navItems = [
    { href: "/", label: "Dashboard", icon: ChartPieSolid, active: false },
    { href: "/products", label: "Productos", icon: ShoppingBagSolid, active: false },
    { href: "/users", label: "Usuarios", icon: UserCircleSolid, active: false },
    { href: "/tables", label: "Tablas", icon: FixTablesOutline, active: false }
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
      sidebarOpen = false;
      profileOpen = false;
    }
  }}
/>

<div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
  <!-- Mobile overlay -->
  {#if sidebarOpen}
    <button
      class="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-[2px] lg:hidden"
      onclick={toggleSidebar}
      onkeydown={(e) => e.key === "Escape" && toggleSidebar()}
      aria-label="Cerrar menú"
    ></button>
  {/if}

  <!-- Sidebar -->
  <aside
    class="fixed inset-y-0 left-0 z-40 w-72 -translate-x-full border-r border-slate-200/80 bg-white/95 shadow-xl shadow-slate-200/40 backdrop-blur transition-transform duration-300 lg:translate-x-0 dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-none {sidebarOpen
      ? 'translate-x-0'
      : ''}"
  >
    <div class="flex h-full flex-col">
      <!-- Brand -->
      <div class="flex h-20 items-center gap-3 border-b border-slate-200/80 px-6 dark:border-slate-800">
        <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-amber-400 text-white shadow-lg shadow-primary-500/30">
          <ChartPieSolid class="h-6 w-6" />
        </div>
        <div>
          <p class="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Dashboard</p>
        </div>
      </div>

      <!-- Navigation -->
      <div class="flex-1 overflow-y-auto px-4 py-6">
        <p class="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
          Menú principal
        </p>
        <nav class="space-y-1.5">
          {#each navItems as item}
            <a
              href={item.href}
              class="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 {item.active
                ? 'bg-primary-50 text-primary-700 shadow-sm ring-1 ring-primary-100 dark:bg-primary-500/10 dark:text-primary-300 dark:ring-primary-500/20'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'}"
              onclick={() => (sidebarOpen = false)}
            >
              <span
                class="flex h-9 w-9 items-center justify-center rounded-lg transition-colors {item.active
                  ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25'
                  : 'bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-primary-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-slate-700 dark:group-hover:text-primary-300'}"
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

        <div class="mt-8">
          <p class="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
            Cuenta
          </p>
          <a
            href="/settings"
            class="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors group-hover:bg-white group-hover:text-primary-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-slate-700 dark:group-hover:text-primary-300">
              <CogOutline class="h-5 w-5" />
            </span>
            <span>Configuración</span>
          </a>
          <a
            href="/logout"
            class="group mt-1.5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-300 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
          >
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors group-hover:bg-white group-hover:text-rose-500 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-slate-700">
              <ArrowRightToBracketOutline class="h-5 w-5" />
            </span>
            <span>Cerrar sesión</span>
          </a>
        </div>
      </div>

    </div>
  </aside>

  <!-- Main area -->
  <div class="lg:pl-72">
    <!-- Topbar -->
    <header class="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <div class="flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-3">
          <button
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            onclick={toggleSidebar}
            aria-label="Abrir menú"
            aria-expanded={sidebarOpen}
          >
            <BarsOutline class="h-5 w-5" />
          </button>


        </div>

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
            <div class="hidden text-left sm:block">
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
      </div>
    </header>

    <!-- Page content -->
    <main class="p-4 sm:p-6 lg:p-8">
      <div class="mx-auto max-w-7xl">
        <div class="min-h-[calc(100vh-10rem)] rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/50 sm:p-6 lg:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          {@render children?.()}
        </div>

        <p class="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
          ©{ new Date().getFullYear() } Todos los derechos reservados.
        </p>
      </div>
    </main>
  </div>
</div>