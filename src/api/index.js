<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nysadol</title>
    <link rel="stylesheet" href="style.css?v=20261226a" />
  </head>
  <body class="auth-pending">

    <div id="pantalla-login" class="pantalla-login">
      <div class="tarjeta-login">
        <h2>Bienvenido</h2>
        <p>Inicia sesión o regístrate para continuar</p>
        <div id="auth-login-options">
          <form id="form-auth" class="formulario-auth">
            <div class="campo-auth">
              <label for="auth-email">CORREO ELECTRÓNICO</label>
              <input type="email" id="auth-email" placeholder="tu@correo.com" required>
            </div>
            
            <div class="campo-auth">
              <label for="auth-password">CONTRASEÑA</label>
              <input type="password" id="auth-password" placeholder="••••••••" required>
            </div>
            
            <button type="submit" class="btn-ingresar-auth">Iniciar sesión</button>
          </form>

          <div class="divisor-auth">
            <span>o</span>
          </div>
          
          <button type="button" id="btn-google" class="btn-google-auth">
            <svg width="18" height="18" viewBox="0 0 24 24" class="icono-google-svg">
              <path fill="currentColor" d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.25 3.36-7.27 7.27-7.27 2.14 0 3.75.75 4.92 1.86l2.15-2.15C18.12 2.98 15.42 2 12.27 2 6.5 2 2 6.5 2 12.27s4.5 10.27 10.27 10.27c5.93 0 9.85-4.17 9.85-10.05 0-.7-.07-1.39-.17-2.04z"/>
            </svg>
            Continuar con Google
          </button>

          <button id="btn-omitir" class="btn-omitir">Dejar para después</button>
        </div>

        <form id="form-registro-google" class="formulario-auth oculto-pantalla">
          <p class="texto-registro-google">Tu cuenta de Google ya fue verificada. Ahora elige un nick y una contraseña para tu cuenta Nysadol.</p>
          <div class="campo-auth">
            <label for="google-nick">NICK / USUARIO</label>
            <input type="text" id="google-nick" autocomplete="username" maxlength="30" required>
          </div>
          <div class="campo-auth">
            <label for="google-password">CONTRASEÑA (mínimo 6 caracteres)</label>
            <input type="password" id="google-password" autocomplete="new-password" minlength="6" required>
          </div>
          <button type="submit" class="btn-ingresar-auth">Continuar con mi registro</button>
        </form>
      </div>
    </div>

    <div class="contenedor-principal">

      <header class="barra-superior">
        <div class="izquierda-superior" style="display: flex; align-items: center; justify-content: center; flex: 1; position: relative;">
          <div class="nombre-pagina" aria-label="Nysadol" style="position: absolute; left: 20px;">
            <ion-icon name="sparkles-outline"></ion-icon>
            <span class="nombre-marca" aria-hidden="true">Nysadol</span>
            <div class="contenedor-busqueda-superior" style="position: relative; display: flex; align-items: center;">
              <ion-icon name="search-outline" style="position: absolute; left: 12px; font-size: 16px; color: #888; pointer-events: none;"></ion-icon>
              <input type="text" id="input-busqueda-global" placeholder="Buscar en Nysadol..." style="background: var(--color-linea, #2a2a2a); border: 1px solid transparent; border-radius: 20px; padding: 8px 12px 8px 36px; color: #ffffff; font-size: 13px; width: 180px; outline: none; transition: width 0.3s ease, border-color 0.2s;" autocomplete="off">
            </div>
          </div>
          
          <nav class="navegacion">
            <ul style="display: flex; list-style: none; gap: 15px; align-items: center; margin: 0; padding: 0;">
              <li>
                <a href="#" id="enlace-inicio" class="enlace-activo" style="display: flex; align-items: center; gap: 6px; text-decoration: none; padding: 8px 16px; border-radius: 20px;">
                  <ion-icon name="home-outline"></ion-icon>
                  <span>Inicio</span>
                </a>
              </li>
              <li>
                <a href="#" id="enlace-herramientas" style="display: flex; align-items: center; gap: 6px; text-decoration: none; padding: 8px 16px; border-radius: 20px;">
                  <ion-icon name="grid-outline"></ion-icon>
                  <span>Herramientas</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        
        <div class="derecha-superior" style="display: flex; align-items: center; gap: 15px;">
          <a href="#" class="icono-superior-accion" title="Mensajes" style="color: inherit; font-size: 20px; display: flex; align-items: center;">
            <ion-icon name="chatbubbles-outline"></ion-icon>
          </a>

          <a href="#" class="icono-superior-accion" title="Notificaciones" style="color: inherit; font-size: 20px; display: flex; align-items: center;">
            <ion-icon name="notifications-outline"></ion-icon>
          </a>

          <div class="contenedor-perfil-dropdown" style="position: relative;">
             <div id="btn-toggle-perfil" style="cursor: pointer; width: 36px; height: 36px; border-radius: 50%; overflow: hidden; border: 2px solid var(--color-linea, #333); transition: filter 0.2s;" title="Menú de Perfil">
              <div class="avatar-miniatura-mini" style="width: 100%; height: 100%; background: #444; display: flex; align-items: center; justify-content: center; font-size: 14px;">👤</div>
            </div>

            <!-- Desplegable -->
            <div id="menu-desplegable-perfil" class="menu-desplegable oculto-pantalla" style="position: absolute; right: 0; top: 45px; width: 220px; background: var(--color-fondo, #1e1e1e); border: 1px solid var(--color-linea, #333); border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.4); padding: 8px; z-index: 1000; box-sizing: border-box;">
              <a href="#" id="menu-enlace-inicio" class="opcion-navegacion-movil" style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px; text-decoration: none; color: inherit; font-size: 14px;">
                <ion-icon name="home-outline" style="font-size: 18px;"></ion-icon> Inicio
              </a>

              <a href="#" id="menu-enlace-herramientas" class="opcion-navegacion-movil" style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px; text-decoration: none; color: inherit; font-size: 14px;">
                <ion-icon name="grid-outline" style="font-size: 18px;"></ion-icon> Herramientas
              </a>

              <div class="separador-navegacion-movil" style="display: none; height: 1px; background: var(--color-linea); margin: 6px 0;"></div>

              <a href="#" id="menu-opcion-perfil" style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px; text-decoration: none; color: inherit; font-size: 14px;">
                <ion-icon name="person-outline" style="font-size: 18px;"></ion-icon> Mi Perfil
              </a>

              <a href="#" id="menu-opcion-config" style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px; text-decoration: none; color: inherit; font-size: 14px;">
                <ion-icon name="settings-outline" style="font-size: 18px;"></ion-icon> Configuración
              </a>

              <div class="item-config" style="display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; border-radius: 8px; font-size: 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <ion-icon name="moon-outline" style="font-size: 18px;"></ion-icon>
                  <span>Modo Oscuro</span>
                </div>
                <div class="switch" style="cursor: pointer;">
                  <div class="base" style="width: 34px; height: 18px; background: #666; border-radius: 10px; position: relative;">
                    <div class="circulo" style="width: 14px; height: 14px; background: #fff; border-radius: 50%; position: absolute; top: 2px; left: 2px; transition: 0.2s;"></div>
                  </div>
                </div>
              </div>

              <div style="height: 1px; background: var(--color-linea, #333); margin: 6px 0;"></div>

              <a href="#" id="menu-opcion-logout" style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px; text-decoration: none; color: #ff4d4d; font-size: 14px;">
                <ion-icon name="log-out-outline" style="font-size: 18px;"></ion-icon> Cerrar sesión
              </a>

            </div>
          </div>

        </div>
      </header>

      <main id="pantalla-contenido" class="pantalla-contenido">
        
        <div id="vista-inicio" class="vista-inicio">
          <div class="layout-feed-escritorio">
            
            <div class="columna-lateral-izq">
              <div class="tarjeta-fb" style="padding: 20px; border-color: var(--color-linea);">
                <h4 style="margin: 0 0 10px 0; font-size: 15px; color: var(--color-texto);">✨ Tu Portal</h4>
                <p style="font-size: 13px; color: gray; margin: 0 0 15px 0;">Navega por las frecuencias de tu mapa estelar y numerología.</p>
                <a href="#" id="ir-a-herramientas-rapido" style="color: #f59e0b; font-size: 13px; text-decoration: none; font-weight: 600;">Explorar Herramientas →</a>
              </div>
            </div>

            <div class="columna-central-feed">

              <section class="tarjeta-fb accesos-rapidos-home" aria-labelledby="titulo-accesos-rapidos">
                <h3 id="titulo-accesos-rapidos">Accesos rápidos</h3>
                <p>Abre una herramienta sin salir de Inicio.</p>
                <div class="atajos-herramientas-home">
                  <button type="button" class="atajo-herramienta-home" data-herramienta="abrir-herramienta-vida">
                    <span aria-hidden="true">🔢</span> Numerología
                  </button>
                  <button type="button" class="atajo-herramienta-home" data-herramienta="abrir-herramienta-carta">
                    <span aria-hidden="true">🌌</span> Carta natal
                  </button>
                  <button type="button" class="atajo-herramienta-home" data-herramienta="abrir-herramienta-tarot">
                    <span aria-hidden="true">🃏</span> Tarot
                  </button>
                </div>
              </section>
              
              <!-- Feed Post Input (Botones optimizados sin espacio blanco excesivo) -->
              <div class="tarjeta-astral-input tarjeta-fb" style="border-color: var(--color-linea); padding: 12px 16px;">
                <div style="display: flex; gap: 12px; align-items: center; padding-bottom: 10px; border-bottom: 1px solid var(--color-linea);">
                  <div id="avatar-compositor" class="avatar-miniatura" style="width: 36px; height: 36px; border-radius: 50%; background: var(--color-linea); display: flex; align-items: center; justify-content: center; font-size: 14px;">👤</div>
                  <input type="text" id="input-nuevo-post" placeholder="Comparte tu reflexión con el cosmos..." style="flex: 1; background: rgba(128,128,128,0.1); border: none; border-radius: 20px; padding: 10px 16px; color: var(--color-texto); outline: none; font-size: 14px;">
                </div>
                
                <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 8px;">
                  <div style="display: flex; gap: 4px;">
                    <button type="button" id="btn-fotos" class="btn-publicar-opcion">
                      <ion-icon name="image-outline" style="color: #45bd62; font-size: 18px;"></ion-icon>
                      <span>Fotos</span>
                    </button>
                    <button type="button" id="btn-videos" class="btn-publicar-opcion">
                      <ion-icon name="videocam-outline" style="color: #f3425f; font-size: 18px;"></ion-icon>
                      <span>Videos</span>
                    </button>
                  </div>

                  <button type="button" id="btn-publicar" class="btn-registrar-cosmico" style="padding: 6px 18px; border-radius: 20px; font-size: 13px; width: auto;">Transmitir</button>
                </div>
              </div>

              <div id="feed-publicaciones" style="display: flex; flex-direction: column; gap: 20px;">
                <div class="tarjeta-astral-post tarjeta-fb" style="border-color: var(--color-linea); padding: 20px;">
                  <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
                    <div class="avatar-miniatura" style="width: 36px; height: 36px; border-radius: 50%; background: var(--color-linea); display: flex; align-items: center; justify-content: center; font-size: 14px;">👤</div>
                    <div>
                      <h4 id="nombre-autor-demo" class="nombre-autor" style="margin: 0; font-size: 14px; color: var(--color-texto);">Viajero Cósmico</h4>
                      <span class="tiempo-post" style="font-size: 11px; color: gray;">Hace un momento</span>
                    </div>
                  </div>
                  <div style="font-size: 14px; color: var(--color-texto); opacity: 0.85; line-height: 1.4; margin-bottom: 15px;">
                    Iniciando la exploración de mis dimensiones numéricas en Nysadol. ¡El mapa astral responde con claridad absoluta! 🌌
                  </div>
                  <div style="border-radius: 12px; overflow: hidden; border: 1px solid var(--color-linea);">
                    <img id="imagen-post-principal" src="https://picsum.photos/600/350" alt="Cosmos" style="width: 100%; display: block; object-fit: cover;">
                  </div>
                </div>
              </div>

            </div>

            <div class="columna-lateral-der">
              <div class="tarjeta-astral-banner tarjeta-fb" style="border-color: var(--color-linea); padding: 20px; margin-bottom: 20px;">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
                  <div class="avatar-miniatura-estelar" style="width: 35px; height: 35px; border-radius: 50%; background: var(--color-texto); color: var(--color-fondo); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 16px;">✦</div>
                  <div>
                    <h4 style="margin: 0; font-size: 14px; color: var(--color-texto);">Canalización del Día</h4>
                    <span style="font-size: 11px; color: gray;">Frecuencia activa</span>
                  </div>
                </div>
                <p style="font-size: 13px; color: var(--color-texto); opacity: 0.85; line-height: 1.4; margin: 0 0 12px 0;">
                  El universo se alinea bajo una vibración de transformación. Tus números convergen hoy para abrir portales de manifestación consciente.
                </p>
                <div style="background: rgba(128, 128, 128, 0.1); padding: 10px; border-radius: 8px; border-left: 3px solid #f59e0b; font-size: 12px; color: var(--color-texto);">
                  ✨ <strong>Consejo:</strong> Mantén la atención en tus propósitos.
                </div>
              </div>

              <div class="tarjeta-fb" style="padding: 20px; border-color: var(--color-linea);">
                <h4 style="margin: 0 0 10px 0; font-size: 15px; color: var(--color-texto);">🪐 Tránsitos</h4>
                <p style="font-size: 13px; color: gray; margin: 0 0 12px;">Posiciones planetarias actuales calculadas con efemérides JPL/NASA en zodiaco tropical.</p>
                <div id="estado-transitos-jpl" class="estado-transitos-jpl" role="status" aria-live="polite">Consultando posiciones de JPL...</div>
                <div id="lista-transitos-jpl" class="lista-transitos-jpl"></div>
                <div class="pie-transitos-jpl">
                  <span id="fuente-transitos-jpl">Las posiciones se actualizan cada 10 minutos.</span>
                  <button type="button" id="btn-actualizar-transitos" class="btn-moderno-outline">Actualizar</button>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div id="vista-herramientas" class="vista-herramientas oculto-pantalla">
          <div class="interfaz-cosmica" style="max-width: 680px; margin: 20px auto; width: 100%;">
            
            <div id="panel-menu-herramientas" class="tarjeta-fb">
              <h3 class="titulo-tarjeta-fb">🔮 Mis Herramientas Cósmicas</h3>
              <p class="subtexto">Explora tus herramientas de astrología, numerología y compatibilidad.</p>
              
              <div class="lista-herramientas" style="margin-top: 15px;">
                <div class="item-herramienta" id="abrir-herramienta-vida" style="cursor: pointer;">
                  <div class="icono-herramienta">🔢</div>
                  <div class="texto-herramienta">
                    <h4>Numerología</h4>
                    <p>Numerología personal y vocales del alma</p>
                  </div>
                  <span class="flecha-herramienta">›</span>
                </div>

                <div class="item-herramienta" id="abrir-herramienta-carta" style="margin-top: 10px; cursor: pointer;">
                  <div class="icono-herramienta">🌌</div>
                  <div class="texto-herramienta">
                    <h4>Mi carta natal</h4>
                    <p>Mapa celeste con efemérides JPL/NASA y zodiaco tropical</p>
                  </div>
                  <span class="flecha-herramienta">›</span>
                </div>

                <div class="item-herramienta" id="abrir-herramienta-tarot" style="margin-top: 10px; cursor: pointer;">
                  <div class="icono-herramienta">🃏</div>
                  <div class="texto-herramienta">
                    <h4>Lectura de tarot</h4>
                    <p>Cartomancia personal (Arcanos Mayores)</p>
                  </div>
                  <span class="flecha-herramienta">›</span>
                </div>
              </div>
            </div>

            <div id="herramienta-numero-vida" class="tarjeta-fb oculto-pantalla" style="padding: 24px;">
              <div class="perfil-card-header">
                <h3 style="color: var(--color-texto);">🔢 Numerología</h3>
                <button type="button" id="btn-volver-herramientas" class="btn-moderno-outline">← Volver</button>
              </div>

              <div class="formulario-natal" style="margin-top: 20px; margin-bottom: 20px;">
                <div class="fila-doble">
                  <div class="campo">
                    <label style="color: gray; font-weight: bold;">FECHA DE NACIMIENTO</label>
                    <input type="date" id="fechaNacimiento" class="input-crear-post" style="width:100%; padding:10px; border-radius:8px; border:1px solid var(--color-linea); background:var(--color-fondo); color:var(--color-texto); box-sizing:border-box;">
                  </div>
                  <div class="campo">
                    <label style="color: gray; font-weight: bold;">NOMBRE COMPLETO (Para Esencia de Vocales)</label>
                    <input type="text" id="nombreNumerologia" placeholder="Ej: Juan Pérez" class="input-crear-post" style="width:100%; padding:10px; border-radius:8px; border:1px solid var(--color-linea); background:var(--color-fondo); color:var(--color-texto); box-sizing:border-box;" autocomplete="off">
                  </div>
                </div>
                
                <button type="button" id="btn-revelar-oraculo" class="btn-registrar-cosmico" style="margin-top:15px; border-radius: 8px;">✦ Revelar mi Oráculo Numérico</button>
              </div>

              <div id="estadoNumerologia" style="text-align: center; font-size: 14px; color: gray; margin-bottom: 15px;">
                Ingresa tus datos para conectar con el cosmos.
              </div>

              <div id="tapeteNumerologia" style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
              </div>
            </div>

          </div>
        </div>

        <div id="herramienta-carta-natal" class="oculto-pantalla" style="max-width: 1200px; margin: 20px auto; width: 95%;">
          <div class="tarjeta-fb" style="padding: 24px; border-color: var(--color-linea);">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
              <h3 style="color: var(--color-texto); margin: 0; font-size: 18px;">🌌 Cálculo de Carta Natal</h3>
              <button type="button" id="btn-volver-herramientas-natal" class="btn-moderno-outline" style="border-radius: 20px; font-size: 12px; padding: 6px 14px;">← Volver</button>
            </div>

            <p style="font-size: 13px; color: gray; margin-bottom: 20px;">
              Posiciones geocéntricas aparentes calculadas con efemérides JPL/NASA (DE441) y zodiaco tropical. Las casas se calculan con Placidus.
            </p>
            <p class="aviso-fuentes-astro">La fecha y hora local se convierten a UTC y se consultan en JPL Horizons. Las coordenadas y la fecha/hora UTC se envían al servicio de cálculo de casas Placidus.</p>

            <div style="display: flex; flex-direction: column; gap: 15px; margin-bottom: 20px;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <div>
                  <label style="font-size: 12px; color: gray; display: block; margin-bottom: 5px; font-weight: bold;">Fecha de Nacimiento</label>
                  <input type="date" id="natal-fecha" style="width: 100%; background: var(--color-fondo); border: 1px solid var(--color-linea); border-radius: 8px; padding: 10px; color: var(--color-texto); outline: none; box-sizing: border-box;">
                </div>
                <div>
                  <label style="font-size: 12px; color: gray; display: block; margin-bottom: 5px; font-weight: bold;">Hora de Nacimiento</label>
                  <input type="time" id="natal-hora" value="12:00" style="width: 100%; background: var(--color-fondo); border: 1px solid var(--color-linea); border-radius: 8px; padding: 10px; color: var(--color-texto); outline: none; box-sizing: border-box;">
                </div>
              </div>

              <div>
                <label for="natal-lugar" style="font-size: 12px; color: gray; display: block; margin-bottom: 5px; font-weight: bold;">Lugar de nacimiento (ciudad y país)</label>
                <div style="display: flex; gap: 10px;">
                  <input type="text" id="natal-lugar" placeholder="Ej: Ciudad de México, México" style="flex: 1; min-width: 0; background: var(--color-fondo); border: 1px solid var(--color-linea); border-radius: 8px; padding: 10px; color: var(--color-texto); outline: none; box-sizing: border-box;">
                  <button type="button" id="btn-buscar-lugar" class="btn-moderno-outline">Buscar coordenadas</button>
                </div>
                <select id="natal-lugar-resultados" class="select-estilizado" aria-label="Selecciona el lugar de nacimiento correcto" hidden style="width: 100%; margin-top: 8px;"></select>
                <p id="natal-lugar-estado" role="status" aria-live="polite" style="margin: 6px 0 0; color: gray; font-size: 12px;">La búsqueda enviará solo ciudad y país a Open-Meteo. Selecciona el lugar para completar también su zona horaria.</p>
                <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" style="display: inline-block; margin-top: 4px; color: gray; font-size: 11px;">Geocodificación de Open-Meteo</a>
              </div>

              <div>
                <label for="natal-zona-horaria" style="font-size: 12px; color: gray; display: block; margin-bottom: 5px; font-weight: bold;">Zona horaria del lugar (IANA)</label>
                <input type="text" id="natal-zona-horaria" placeholder="Ej: America/Mexico_City" autocomplete="off" style="width: 100%; background: var(--color-fondo); border: 1px solid var(--color-linea); border-radius: 8px; padding: 10px; color: var(--color-texto); outline: none; box-sizing: border-box;">
                <p style="margin: 5px 0 0; color: gray; font-size: 11px;">Se completa al elegir una ciudad. Si escribes coordenadas manualmente, indica aquí su zona horaria.</p>
              </div>

              <div style="display: flex; gap: 10px; align-items: flex-end;">
                <div style="flex: 1;">
                  <label style="font-size: 12px; color: gray; display: block; margin-bottom: 5px; font-weight: bold;">Latitud</label>
                  <input type="number" id="natal-lat" min="-90" max="90" step="any" placeholder="Ej: 19.4326" style="width: 100%; background: var(--color-fondo); border: 1px solid var(--color-linea); border-radius: 8px; padding: 10px; color: var(--color-texto); outline: none; box-sizing: border-box;">
                </div>
                <div style="flex: 1;">
                  <label style="font-size: 12px; color: gray; display: block; margin-bottom: 5px; font-weight: bold;">Longitud</label>
                  <input type="number" id="natal-lon" min="-180" max="180" step="any" placeholder="Ej: -99.1332" style="width: 100%; background: var(--color-fondo); border: 1px solid var(--color-linea); border-radius: 8px; padding: 10px; color: var(--color-texto); outline: none; box-sizing: border-box;">
                </div>
              </div>

              <button type="button" id="btn-ejecutar-carta-api" class="btn-registrar-cosmico" style="border-radius: 20px; margin-top: 10px;">Calcular Mapa Astral</button>
            </div>

            <div class="astrology-scroll-wrapper">
              <div id="chart-container">
                <div id="resultado-carta-natal-api"></div>
              </div>
            </div>

          </div>
        </div>

        <div id="herramienta-tarot" class="tarjeta-fb oculto-pantalla" style="max-width: 850px; margin: 20px auto; padding: 24px; border-color: var(--color-linea);">
          <div class="perfil-card-header">
            <h3 style="color: var(--color-texto); margin: 0; font-size: 18px;">🃏 Lectura de Tarot</h3>
            <button type="button" id="btn-volver-herramientas-tarot" class="btn-moderno-outline" style="border-radius: 20px; font-size: 12px; padding: 6px 14px;">← Volver</button>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <p style="font-size: 14px; color: gray; margin-bottom: 20px;">Concéntrate en tu inquietud. Las cartas revelarán la energía de tu situación.</p>
            <button id="btn-tirar-cartas" class="btn-registrar-cosmico" style="width: auto; padding: 12px 30px; border-radius: 30px; font-size: 15px; display: inline-flex; align-items: center; gap: 8px;">
              <ion-icon name="sparkles"></ion-icon> Tirar Cartas (Pasado, Presente, Futuro)
            </button>
          </div>

          <div id="resultado-tarot" style="display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; margin-top: 20px; min-height: 200px; align-items: center;">
          </div>
        </div>

        <div id="vista-perfil" class="vista-perfil oculto-pantalla">
          <div class="perfil-dashboard-moderno">
            
            <div class="perfil-sidebar-card">
              <div class="perfil-avatar-wrapper" id="contenedor-avatar-clic" title="Cambiar foto de perfil">
                <div class="avatar-cosmico-vacio">✦</div>
                <div class="lapiz-editar" id="lapiz-cambiar-foto">✏️</div>
                <input type="file" id="input-archivo-foto" accept="image/*">
              </div>
              <h2 id="encabezado-nombre-usuario" class="perfil-user-name">Tu perfil cósmico</h2>
              <p id="encabezado-ubicacion-signo" class="perfil-user-bio">Signo</p>
              
              <p id="resumen-biografia" class="perfil-user-descripcion">Sin descripción breve aún.</p>

              <div class="perfil-badge-status">
                <span class="punto-activo"></span> Miembro Activo
              </div>

              <div class="menu-interno-perfil">
                <button type="button" class="btn-menu-int activo" data-seccion="info">
                  <ion-icon name="person-outline"></ion-icon> Información personal
                </button>
                <button type="button" class="btn-menu-int" data-seccion="fotos">
                  <ion-icon name="images-outline"></ion-icon> Multimedia 
                </button>
                <button type="button" class="btn-menu-int" data-seccion="amigos">
                  <ion-icon name="people-outline"></ion-icon> Amigos 
                </button>
              </div>
            </div>

            <div class="perfil-content-card">
              
              <div id="seccion-info-perfil" class="seccion-perfil-contenido">
                
                <div id="tarjeta-bienvenida-cosmos" class="tarjeta-resumen-oculta">
                  <div class="perfil-card-header">
                    <h3>Detalles de tu Cuenta</h3>
                    <button type="button" id="btn-editar-perfil-cosmos" class="btn-moderno-outline">Editar perfil</button>
                  </div>

                  <div class="grid-detalles-moderno">
                    <div class="item-detalle-mod" id="fila-resumen-signo">
                      <span class="label-mod">SIGNO ZODIACAL</span>
                      <h4 id="resumen-signo" class="val-mod">-</h4>
                    </div>
                    <div class="item-detalle-mod" id="fila-resumen-genero">
                      <span class="label-mod">GÉNERO / SEXO</span>
                      <h4 id="resumen-genero" class="val-mod">-</h4>
                    </div>
                    <div class="item-detalle-mod" id="fila-resumen-bio-card" style="grid-column: span 2;">
                      <span class="label-mod">DESCRIPCIÓN PERSONAL</span>
                      <h4 id="resumen-bio-card" class="val-mod">-</h4>
                    </div>
                  </div>
                </div>

                <div id="seccion-formulario">
                  <div class="perfil-card-header">
                    <h3>Configuración de Cuenta</h3>
                    <p class="subtexto-mod">Actualiza tus datos natales y tu descripción personal</p>
                  </div>
                  
                  <form class="formulario-natal" id="form-perfil-natal">
                    <div class="campo-completo">
                      <label for="input-foto">FOTO DE PERFIL</label>
                      <div class="selector-foto-perfil">
                        <input type="file" id="input-archivo-foto-form" accept="image/*" aria-label="Seleccionar foto de perfil" hidden>
                        <button type="button" id="btn-elegir-foto-perfil" class="btn-moderno-outline">Elegir archivo</button>
                        <span id="estado-foto-perfil-form" role="status">También puedes pegar un enlace de imagen.</span>
                      </div>
                      <img id="preview-foto-perfil-form" class="preview-foto-perfil-form" alt="Vista previa de la foto de perfil" hidden>
                      <label for="input-foto" class="label-url-foto">O pega una URL de imagen</label>
                      <input type="url" id="input-foto" placeholder="https://ejemplo.com/tu-foto.jpg">
                    </div>

                    <div class="campo-completo">
                      <label>TU NOMBRE COMPLETO</label>
                      <input type="text" id="input-nombre" placeholder="¿Cómo te llamas?" required>
                    </div>

                    <div class="fila-doble">
                      <div class="campo">
                        <label>NICK (APODO CÓSMICO)</label>
                        <input type="text" id="input-nick" placeholder="Tu apodo público" required>
                      </div>
                      <div class="campo">
                        <label>GÉNERO / SEXO</label>
                        <select id="select-genero" required class="select-estilizado">
                          <option value="" disabled selected>Selecciona...</option>
                          <option value="masculino">Masculino (Él)</option>
                          <option value="femenino">Femenino (Ella)</option>
                          <option value="no-binario">No especificar</option>
                          <option value="otro">Otro</option>
                        </select>
                      </div>
                    </div>

                    <div class="campo-completo">
                      <div class="label-con-ayuda">
                        <label for="input-lugar-nacimiento">LUGAR DE NACIMIENTO</label>
                        <button type="button" class="btn-ayuda-dato" aria-label="Información sobre el lugar de nacimiento" aria-controls="ayuda-lugar-nacimiento" aria-expanded="false">?</button>
                      </div>
                      <p id="ayuda-lugar-nacimiento" class="texto-ayuda-dato" hidden>Es importante para calcular tu carta natal. Solo tú puedes verlo dentro de Nysadol. Al buscar coordenadas se enviarán únicamente ciudad y país a Open-Meteo.</p>
                      <input type="text" id="input-lugar-nacimiento" aria-describedby="ayuda-lugar-nacimiento" placeholder="Ciudad, país" autocomplete="address-level2" required>
                    </div>
                    
                    <div class="fila-doble">
                      <div class="campo">
                        <div class="label-con-ayuda">
                          <label for="input-cumple">FECHA DE NACIMIENTO</label>
                          <button type="button" class="btn-ayuda-dato" aria-label="Información sobre la fecha de nacimiento" aria-controls="ayuda-fecha-nacimiento" aria-expanded="false">?</button>
                        </div>
                        <p id="ayuda-fecha-nacimiento" class="texto-ayuda-dato" hidden>Es importante para calcular automáticamente tu signo zodiacal y tu carta natal. Solo tú puedes verla en tu perfil; al calcular la carta, la fecha y hora se consultan en JPL/NASA y se envían con las coordenadas al servicio de casas Placidus.</p>
                        <input type="date" id="input-cumple" aria-describedby="ayuda-fecha-nacimiento" required>
                        <p id="signo-calculado-preview" class="texto-signo-auto">Tu signo se calculará automáticamente al elegir la fecha.</p>
                      </div>
                      <div class="campo">
                        <div class="label-con-ayuda">
                          <label for="input-hora">HORA DE NACIMIENTO</label>
                          <button type="button" class="btn-ayuda-dato" aria-label="Información sobre la hora de nacimiento" aria-controls="ayuda-hora-nacimiento" aria-expanded="false">?</button>
                        </div>
                        <p id="ayuda-hora-nacimiento" class="texto-ayuda-dato" hidden>Es importante para calcular con precisión tu carta natal. Solo tú puedes verla en tu perfil; al calcular la carta, la fecha y hora se consultan en JPL/NASA y se envían con las coordenadas al servicio de casas Placidus.</p>
                        <input type="time" id="input-hora" aria-describedby="ayuda-hora-nacimiento" value="12:00" required>
                      </div>
                    </div>

                    <div class="campo-completo">
                      <label>DESCRIPCIÓN BREVE</label>
                      <textarea id="input-bio" placeholder="Escribe algo breve sobre ti..." rows="3" class="input-crear-post" style="border-radius:8px; resize:vertical; padding:10px;"></textarea>
                    </div>
                    
                    <button type="submit" id="btn-guardar-perfil" class="btn-registrar-cosmico">Guardar Cambios</button>
                  </form>
                </div>
              </div>

              <div id="seccion-fotos-perfil" class="seccion-perfil-contenido oculto-pantalla">
                <div class="perfil-card-header">
                  <h3>Multimedia</h3>
                </div>
                <p class="subtexto">Aquí se mostrarán tus fotos, videos y memorias estelares compartidas.</p>
              </div>

              <div id="seccion-amigos-perfil" class="seccion-perfil-contenido oculto-pantalla">
                <div class="perfil-card-header">
                  <h3>Amigos</h3>
                </div>
                <p class="subtexto">Lista de perfiles conectados en Nysadol.</p>
              </div>

            </div>

          </div>
        </div>

        <div id="vista-configuracion" class="vista-configuracion oculto-pantalla">
          <div class="interfaz-cosmica">
            <div class="tarjeta-fb">
              <h3 class="titulo-tarjeta-fb">⚙️ Configuración del Sistema</h3>
              <p class="subtexto">Administra tus preferencias de visualización, privacidad y normativas.</p>
              
              <div class="lista-configuracion">
                <div class="item-config">
                  <div class="info-config">
                    <ion-icon name="moon-outline" class="icono-config-tamano"></ion-icon>
                    <span>Modo Oscuro</span>
                  </div>
                  <div class="switch">
                    <div class="base">
                      <div class="circulo"></div>
                    </div>
                  </div>
                </div>

                <div class="item-config item-enlace" id="btn-abrir-terminos">
                  <div class="info-config">
                    <ion-icon name="document-text-outline" class="icono-config-tamano"></ion-icon>
                    <span>Términos y Condiciones</span>
                  </div>
                  <span class="flecha-herramienta">›</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="vista-terminos" class="vista-terminos oculto-pantalla">
          <div class="interfaz-cosmica">
            <div class="tarjeta-fb">
              <h3 class="titulo-tarjeta-fb">📄 Términos y Condiciones</h3>
              <p class="subtexto">Actualizados a 2026</p>
              <div class="cuerpo-terminos">
                <p>Bienvenido a Nysadol. Al utilizar nuestra plataforma cósmica y de compatibilidad astral, aceptas cumplir con las normativas de respeto, uso adecuado de datos personales y veracidad en tu carta natal.</p>
              </div>
              <button type="button" class="btn-registrar-cosmico btn-margen-superior" id="btn-volver-config">Volver a Configuración</button>
            </div>
          </div>
        </div>

      </main>

    </div>

    <div id="modal-perfil-publico" class="modal-perfil-publico oculto-pantalla" role="dialog" aria-modal="true" aria-labelledby="nombre-perfil-publico">
      <section class="contenido-perfil-publico">
        <button type="button" id="btn-cerrar-perfil-publico" class="btn-cerrar-perfil-publico" aria-label="Cerrar perfil">×</button>
        <div class="avatar-perfil-publico">
          <img id="foto-perfil-publico" alt="Foto de perfil" hidden>
          <span id="fallback-foto-perfil-publico" aria-hidden="true">👤</span>
        </div>
        <h2 id="nombre-perfil-publico">Perfil de la comunidad</h2>
        <p id="signo-perfil-publico" class="dato-perfil-publico"></p>
        <p id="genero-perfil-publico" class="dato-perfil-publico"></p>
        <section class="biografia-perfil-publico">
          <h3>Sobre mí</h3>
          <p id="biografia-perfil-publico"></p>
        </section>
        <p id="estado-perfil-publico" class="estado-perfil-publico" role="status" aria-live="polite"></p>
      </section>
    </div>

    <script type="module" src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"></script>
    <script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script>
    
    <script type="module" src="./script.js?v=20261227a"></script>
    
  </body>
</html>
