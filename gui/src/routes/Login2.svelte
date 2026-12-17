<script>
  import {
    EnvelopeOutline,
    LockOutline,
    EyeOutline,
    EyeSlashOutline,
    GoogleSolid,
    GithubSolid,
    ArrowRightOutline,
    ShieldCheckOutline
  } from "flowbite-svelte-icons";

  import Loading from "./Loading.svelte";
  let loading = $state(false);

  import { Notyf } from 'notyf';
  import 'notyf/notyf.min.css';
  const notyf = new Notyf();

  let showPassword = $state(false);
  let email = $state("admin@admin.com");
  let password = $state("12345678");
  let remember = $state(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    loading = true;
    try {
      let data = new URLSearchParams();
      data.append("email",email);
      data.append("password",password);

      let req = await fetch('/api/login',{
        method:'POST',
        body:data
      });
    
      if( req.status == 302 || req.status == 200 ) {
        notyf.success('ok');
        window.location.href="/#/Home";
      }else if( req.status == 400 || req.status == 404 || req.status == 403 || req.status == 500 ) {
        let json = await req.json();
        notyf.error(`${json.msg}`);
      } else{
        notyf.error('Error');
      }
    } catch (e) {
      notyf.error(`Error: ${e.message}`);
    }
    loading = false;
  };
</script>

<Loading {loading} ></Loading>

<div class="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
  <!-- Background -->
  <div class="pointer-events-none absolute inset-0">
    <div class="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary-200/50 blur-3xl dark:bg-primary-500/10"></div>
    <div class="absolute bottom-0 left-[-6rem] h-72 w-72 rounded-full bg-amber-200/50 blur-3xl dark:bg-amber-500/10"></div>
    <div class="absolute right-[-4rem] top-1/3 h-72 w-72 rounded-full bg-violet-200/50 blur-3xl dark:bg-violet-500/10"></div>
    <div class="absolute inset-0 opacity-[0.45] dark:opacity-[0.12]" style="background-image: linear-gradient(to right, rgba(148,163,184,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.15) 1px, transparent 1px); background-size: 32px 32px;"></div>
  </div>

  <div class="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
    <!-- Top bar -->
    <header class="flex items-center justify-between gap-4 py-2">
      <a href="/" class="flex items-center gap-3">
        <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-amber-400 text-white shadow-lg shadow-primary-500/25">
          <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3l7.5 4.5v9L12 21l-7.5-4.5v-9L12 3Z" stroke="currentColor" stroke-width="1.8" />
            <path d="M12 7.5 16 10v4l-4 2.5L8 14v-4l4-2.5Z" fill="currentColor" fill-opacity="0.35" />
          </svg>
        </div>
        <div>
          <p class="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Tu marca</p>
          <p class="text-xs font-medium text-slate-500 dark:text-slate-400">Plataforma</p>
        </div>
      </a>

      <p class="hidden text-sm text-slate-500 sm:block dark:text-slate-400">
        ¿Necesitas ayuda?
        <a href="/support" class="font-medium text-primary-600 transition hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">Soporte</a>
      </p>
    </header>

    <!-- Content -->
    <main class="flex flex-1 items-center justify-center py-10">
      <div class="grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <!-- Intro copy -->
        <div class="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <p class="inline-flex items-center gap-2 rounded-full border border-primary-100 bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-primary-700 shadow-sm backdrop-blur dark:border-primary-500/20 dark:bg-slate-900/70 dark:text-primary-300">
            <ShieldCheckOutline class="h-4 w-4" />
            Inicio de sesión seguro
          </p>
          <h1 class="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Bienvenido a tu espacio de trabajo
          </h1>
          <p class="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            Una base limpia y moderna para el acceso de tus usuarios. Personaliza colores, textos y lógica según tu aplicación.
          </p>

          <div class="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div class="rounded-2xl border border-slate-200/70 bg-white/70 p-4 text-left shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
              <p class="text-sm font-semibold text-slate-900 dark:text-white">Rápido de adaptar</p>
              <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">Estructura simple, ideal como plantilla base.</p>
            </div>
            <div class="rounded-2xl border border-slate-200/70 bg-white/70 p-4 text-left shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
              <p class="text-sm font-semibold text-slate-900 dark:text-white">Diseño profesional</p>
              <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">Jerarquía visual clara y enfoque en la acción principal.</p>
            </div>
            <div class="rounded-2xl border border-slate-200/70 bg-white/70 p-4 text-left shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
              <p class="text-sm font-semibold text-slate-900 dark:text-white">Listo para crecer</p>
              <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">Agrega SSO, validaciones o tu backend fácilmente.</p>
            </div>
          </div>
        </div>

        <!-- Login card -->
        <div class="mx-auto w-full max-w-md">
          <div class="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-2xl shadow-slate-200/50 backdrop-blur sm:p-8 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-none">
            <div class="mb-8 text-center">
              <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-300">
                <LockOutline class="h-7 w-7" />
              </div>
              <h2 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">Inicia sesión</h2>
              <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Ingresa tu correo y contraseña para continuar.
              </p>
            </div>

            <form class="space-y-5" onsubmit={handleSubmit}>
              <div>
                <label for="login2-email" class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Correo electrónico
                </label>
                <div class="relative">
                  <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                    <EnvelopeOutline class="h-5 w-5" />
                  </span>
                  <input
                    id="login2-email"
                    type="email"
                    bind:value={email}
                    placeholder="nombre@ejemplo.com"
                    autocomplete="email"
                    required
                    class="block h-12 w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-primary-300 focus:ring-4 focus:ring-primary-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-primary-500/50 dark:focus:ring-primary-500/10"
                  />
                </div>
              </div>

              <div>
                <div class="mb-2 flex items-center justify-between gap-3">
                  <label for="login2-password" class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Contraseña
                  </label>
                  <a href="/forgot-password" class="text-sm font-medium text-primary-600 transition hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                <div class="relative">
                  <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                    <LockOutline class="h-5 w-5" />
                  </span>
                  <input
                    id="login2-password"
                    type={showPassword ? "text" : "password"}
                    bind:value={password}
                    placeholder="Ingresa tu contraseña"
                    autocomplete="current-password"
                    required
                    class="block h-12 w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-primary-300 focus:ring-4 focus:ring-primary-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-primary-500/50 dark:focus:ring-primary-500/10"
                  />
                  <button
                    type="button"
                    class="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-400 transition hover:text-slate-600 dark:hover:text-slate-200"
                    onclick={() => (showPassword = !showPassword)}
                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  >
                    {#if showPassword}
                      <EyeSlashOutline class="h-5 w-5" />
                    {:else}
                      <EyeOutline class="h-5 w-5" />
                    {/if}
                  </button>
                </div>
              </div>

              <label class="inline-flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                <input
                  type="checkbox"
                  bind:checked={remember}
                  class="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 dark:border-slate-600 dark:bg-slate-800"
                />
                <span>Mantener sesión iniciada</span>
              </label>

              <button
                type="submit"
                class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200 dark:bg-primary-600 dark:shadow-primary-500/20 dark:hover:bg-primary-700 dark:focus:ring-primary-500/20"
              >
                <span>Entrar</span>
                <ArrowRightOutline class="h-4 w-4" />
              </button>
            </form>

            <div class="my-7 flex items-center gap-4">
              <div class="h-px flex-1 bg-slate-200 dark:bg-slate-700"></div>
              <span class="text-xs font-medium uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">O continúa con</span>
              <div class="h-px flex-1 bg-slate-200 dark:bg-slate-700"></div>
            </div>

            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                class="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <GoogleSolid class="h-4 w-4" />
                <span>Continuar con Google</span>
              </button>
              <button
                type="button"
                class="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <GithubSolid class="h-4 w-4" />
                <span>Continuar con GitHub</span>
              </button>
            </div>

            <p class="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
              ¿Aún no tienes cuenta?
              <a href="/register" class="font-semibold text-primary-600 transition hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
                Regístrate
              </a>
            </p>
          </div>

          <p class="mt-6 px-2 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-500">
            Al continuar, aceptas los
            <a href="/terms" class="underline decoration-slate-300 underline-offset-2 hover:text-slate-700 dark:decoration-slate-600 dark:hover:text-slate-300">Términos</a>
            y la
            <a href="/privacy" class="underline decoration-slate-300 underline-offset-2 hover:text-slate-700 dark:decoration-slate-600 dark:hover:text-slate-300">Política de privacidad</a>.
          </p>
        </div>
      </div>
    </main>

    <footer class="py-4 text-center text-xs text-slate-400 dark:text-slate-500">
      © 2026 Tu marca. Plantilla base para tu aplicación.
    </footer>
  </div>
</div>
