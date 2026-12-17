<script>
  import {
    EnvelopeOutline,
    LockOutline,
    EyeOutline,
    EyeSlashOutline,
    GoogleSolid,
    GithubSolid,
    ArrowRightOutline,
    CheckCircleSolid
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

<div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
  <div class="grid min-h-screen lg:grid-cols-2">
    <!-- Left panel -->
    <section class="relative hidden overflow-hidden bg-slate-900 lg:flex lg:flex-col lg:justify-between">
      <div class="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-500 to-amber-400"></div>
      <div class="absolute inset-0 opacity-30" style="background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0); background-size: 28px 28px;"></div>
      <div class="absolute -left-20 top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
      <div class="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-amber-200/20 blur-3xl"></div>

      <div class="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">
        <div class="flex items-center gap-3">
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3l7.5 4.5v9L12 21l-7.5-4.5v-9L12 3Z" stroke="currentColor" stroke-width="1.8" />
              <path d="M12 7.5 16 10v4l-4 2.5L8 14v-4l4-2.5Z" fill="currentColor" fill-opacity="0.35" />
            </svg>
          </div>
          <div>
            <p class="text-lg font-bold tracking-tight text-white">Tu marca</p>
            <p class="text-sm text-white/75">Plataforma</p>
          </div>
        </div>

        <div class="max-w-xl py-16">
          <p class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white/90 ring-1 ring-white/20 backdrop-blur">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-300"></span>
            Acceso seguro
          </p>
          <h1 class="mt-6 text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl">
            Empieza a construir algo increíble.
          </h1>
          <p class="mt-5 max-w-lg text-base leading-relaxed text-white/80">
            Accede a tu panel para gestionar tu proyecto, colaborar con tu equipo y hacer seguimiento de todo en un solo lugar.
          </p>

          <div class="mt-10 space-y-4">
            {#each ["Interfaz clara y lista para personalizar", "Diseño adaptable a cualquier proyecto", "Experiencia de inicio de sesión sencilla"] as feature}
              <div class="flex items-center gap-3 text-sm text-white/90">
                <CheckCircleSolid class="h-5 w-5 shrink-0 text-emerald-300" />
                <span>{feature}</span>
              </div>
            {/each}
          </div>
        </div>

        <div class="flex items-center justify-between gap-6 border-t border-white/15 pt-6 text-sm text-white/70">
          <p>© 2026 Tu marca. Todos los derechos reservados.</p>
          <div class="flex items-center gap-5">
            <a href="/privacy" class="transition hover:text-white">Privacidad</a>
            <a href="/terms" class="transition hover:text-white">Términos</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Right panel / form -->
    <section class="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10 xl:px-16">
      <div class="w-full max-w-md">
        <!-- Mobile brand -->
        <div class="mb-8 flex items-center gap-3 lg:hidden">
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-amber-400 text-white shadow-lg shadow-primary-500/25">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3l7.5 4.5v9L12 21l-7.5-4.5v-9L12 3Z" stroke="currentColor" stroke-width="1.8" />
              <path d="M12 7.5 16 10v4l-4 2.5L8 14v-4l4-2.5Z" fill="currentColor" fill-opacity="0.35" />
            </svg>
          </div>
          <div>
            <p class="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Tu marca</p>
            <p class="text-sm text-slate-500 dark:text-slate-400">Plataforma</p>
          </div>
        </div>

        <div class="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <div class="mb-8">
            <p class="text-sm font-semibold text-primary-600 dark:text-primary-400">Bienvenido de nuevo</p>
            <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Inicia sesión</h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Ingresa tus datos para acceder a tu cuenta.
            </p>
          </div>

          <form class="space-y-5" onsubmit={handleSubmit}>
            <div>
              <label for="email" class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Correo electrónico
              </label>
              <div class="relative">
                <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                  <EnvelopeOutline class="h-5 w-5" />
                </span>
                <input
                  id="email"
                  type="email"
                  bind:value={email}
                  placeholder="nombre@ejemplo.com"
                  autocomplete="email"
                  required
                  class="block h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-primary-300 focus:bg-white focus:ring-4 focus:ring-primary-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-primary-500/50 dark:focus:ring-primary-500/10"
                />
              </div>
            </div>

            <div>
              <div class="mb-2 flex items-center justify-between gap-3">
                <label for="password" class="block text-sm font-medium text-slate-700 dark:text-slate-200">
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
                  id="password"
                  type={showPassword ? "text" : "password"}
                  bind:value={password}
                  placeholder="••••••••"
                  autocomplete="current-password"
                  required
                  class="block h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-11 pr-12 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-primary-300 focus:bg-white focus:ring-4 focus:ring-primary-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-primary-500/50 dark:focus:ring-primary-500/10"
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

            <div class="flex items-center justify-between gap-4">
              <label class="inline-flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                <input
                  type="checkbox"
                  bind:checked={remember}
                  class="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 dark:border-slate-600 dark:bg-slate-800"
                />
                <span>Recordarme</span>
              </label>
            </div>

            <button
              type="submit"
              class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-100 dark:focus:ring-primary-500/20"
            >
              <span>Iniciar sesión</span>
              <ArrowRightOutline class="h-4 w-4" />
            </button>
          </form>

          <div class="my-7 flex items-center gap-4">
            <div class="h-px flex-1 bg-slate-200 dark:bg-slate-700"></div>
            <span class="text-xs font-medium uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">O continúa con</span>
            <div class="h-px flex-1 bg-slate-200 dark:bg-slate-700"></div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <button
              type="button"
              class="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <GoogleSolid class="h-4 w-4" />
              <span>Google</span>
            </button>
            <button
              type="button"
              class="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <GithubSolid class="h-4 w-4" />
              <span>GitHub</span>
            </button>
          </div>

          <p class="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
            ¿No tienes una cuenta?
            <a href="/register" class="font-semibold text-primary-600 transition hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
              Crear cuenta
            </a>
          </p>
        </div>

        <p class="mt-6 text-center text-xs text-slate-400 dark:text-slate-500 lg:hidden">
          © 2026 Tu marca. Todos los derechos reservados.
        </p>
      </div>
    </section>
  </div>
</div>
