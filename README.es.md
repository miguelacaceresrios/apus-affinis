<p align="center">
  <img src="images/icon.png" width="80" alt="Apus affinis">
</p>

<h1 align="center">Apus affinis</h1>

<p align="center">
  <b>Tus repos se suben solos.</b><br>
  Dejá de escribir un rato y tu trabajo queda commiteado y subido — con una revisión que frena los secretos.
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=miguelacaceresr.apus-affinis"><img src="https://img.shields.io/visual-studio-marketplace/v/miguelacaceresr.apus-affinis?label=Marketplace" alt="Marketplace"></a>
  <a href="https://github.com/miguelacaceresrios/apus-affinis/actions/workflows/ci.yml"><img src="https://github.com/miguelacaceresrios/apus-affinis/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/miguelacaceresrios/apus-affinis/releases/latest"><img src="https://img.shields.io/github/v/release/miguelacaceresrios/apus-affinis" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/miguelacaceresrios/apus-affinis" alt="Licencia"></a>
</p>

<p align="center">
  <a href="#empezar">Empezar</a> ·
  <a href="#qué-vas-a-ver">Qué vas a ver</a> ·
  <a href="#revisión-antes-de-subir">Revisión antes de subir</a> ·
  <a href="#configuración">Configuración</a> ·
  <a href="README.md">English</a>
</p>

<p align="center">
  <img src="images/screenshots/view.png" width="900" alt="La vista Apus: portfolio vigilado, con 2 cambios y el próximo auto-commit en 4:55; api frenado por un archivo .env y un token en src/config.ts; notes todavía sin URL.">
</p>

## Empezar

1. **Instalá** Apus affinis desde el [Marketplace](https://marketplace.visualstudio.com/items?itemName=miguelacaceresr.apus-affinis) — o con `code --install-extension miguelacaceresr.apus-affinis`.
2. **Conseguí apus.** La primera vez, tocá **Descargar apus**: baja el binario justo para tu sistema.
3. **Vigilá un repo.** Abrilo y tocá **Vigilar** cuando apus te lo ofrezca — o el 👁 al lado, en la vista Apus.

Listo. Seguí trabajando; cuando el repo lleva 2 minutos quieto, apus hace `add`, `commit` y `push`.

> [!TIP]
> ¿Querés subir ya? <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>P</kbd> (<kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>P</kbd> en macOS).

## Qué vas a ver

La **barra de estado** sigue al repo del editor activo. Pasá el mouse para ver detalles; hacé clic para abrir el menú.

| En la barra | Qué significa |
|---|---|
| `10:48` | Al día — último push a las 10:48. |
| `3 · en 1:40` | 3 cambios esperando; auto-commit en 1:40. |
| ⏸ `2` | En pausa, con 2 cambios. |
| ⟳ | Subiendo. |
| 🛡 en amarillo | **Frenado** — algo que no debería subir está por subir. |
| ☁ `en 4:10` | Sin conexión — el commit quedó acá; reintenta en 4:10. |
| 🔌 | Todavía no tiene URL a donde subir. |
| ⚠ en amarillo | Algo necesita tu atención. |

La **vista Apus**, en la barra de actividades, muestra cada repo como una tarjeta — carpeta, URL, rama, cuenta regresiva y últimos auto-commits — con acciones a un clic. Tocá la carpeta o la URL para cambiarlas.

## Por qué te va a gustar

- 🛡 **Nada sensible sube por accidente.** Archivos `.env`, claves, tokens y archivos enormes se frenan antes del push.
- ☁ **Sin conexión no es un error.** Los commits quedan en tu máquina y apus reintenta solo (1, 2, 5 y después cada 10 minutos).
- 📝 **Mensajes de commit útiles.** `chore: update app.ts, README.md +2`, con todos los archivos en el cuerpo.
- 🔧 **Los errores traen el arreglo.** Sin URL, repo no encontrado, remoto adelantado: el aviso ofrece la salida.
- 🧭 **Configuración guiada.** Al agregar una carpeta detecta si es común, una subcarpeta o tiene varios repos adentro.
- 🌍 **Español e inglés**, según el idioma de VS Code. Multi-root y repos anidados también funcionan.

## Revisión antes de subir

Un secreto que llega a GitHub hay que darlo por filtrado. Por eso, antes de cada push, la extensión mira exactamente lo que saldría de tu máquina — líneas nuevas, archivos sin seguir y commits sin subir — y frena:

| Qué | Ejemplos |
|---|---|
| Archivos de entorno | `.env`, `.env.local`, `prod.env` (no `.env.example`) |
| Claves y credenciales | `id_rsa`, `*.p12`, `*.pfx`, `.netrc`, `.git-credentials`, `credentials.json`, `*.tfstate` |
| Secretos dentro de un archivo | claves privadas; claves de GitHub, GitLab, npm, Slack, AWS, Google, OpenAI, Anthropic y Stripe; URLs con contraseña |
| Archivos grandes | Más de 50 MB (`apus.maxFileSize`). GitHub rechaza todo lo que pase de 100 MB. |

Un **auto-commit** no sube nada mientras haya uno. Un **push a mano** pregunta antes. **Revisar lo frenado…** ofrece un arreglo para cada cosa:

<p align="center">
  <img src="images/screenshots/held-back.png" width="900" alt="Revisar lo frenado: un archivo .env, con botones para agregarlo a .gitignore o dejarlo pasar, y un token de GitHub en la línea 1 de src/config.ts.">
</p>

- **Agregar a .gitignore** — para un archivo que git todavía no sigue.
- **Dejar de seguirlo** — queda en tu disco y entra en `.gitignore`.
- **No es un secreto: dejarlo pasar** — para un falso positivo; se deshace con **Revisar lo que dejaste pasar…**.

<details>
<summary><b>Límites de la revisión</b></summary>

<br>

Los marcadores como `your-token-here` o `${DB_PASSWORD}` no cuentan, y un secreto que ya estaba en el último commit no se vuelve a avisar en cada cambio.

Reconoce los formatos de arriba, no cualquier contraseña posible. No puede bajar un secreto que ya se subió: cambiá ese secreto. Si el secreto está en un commit que no subiste, `.gitignore` no lo saca: deshacé el commit (`git reset --soft`) y volvé a commitear sin él. Subir desde la ventana de apus todavía no pasa por esta revisión. Dejá activados también el secret scanning y la push protection de GitHub — detalles en [SECURITY.es.md](SECURITY.es.md).

</details>

## Configuración

La mayoría solo toca estos tres:

| Ajuste | Por defecto | Qué hace |
|---|---|---|
| `apus.autoStart` | `false` | Vigila cada repo apenas se abre. |
| `apus.watchInterval` | `120` | Segundos quieto antes del auto-commit. |
| `apus.notifications` | `all` | `all`, `errors` u `off`. |

<details>
<summary><b>Todos los ajustes</b></summary>

<br>

| Ajuste | Por defecto | Qué hace |
|---|---|---|
| `apus.minInterval` | `300` | Mínimo de segundos entre dos auto-commits del mismo repo. |
| `apus.ignorePatterns` | `[]` | Globs cuyos cambios no **disparan** un auto-commit, como `*.log`. Igual entran si otra cosa lo dispara — para dejar archivos afuera, usá `.gitignore`. |
| `apus.messageTemplate` | `chore: update {files}` | Asunto del commit. `{files}`: hasta tres nombres de archivo; `{date}`: fecha y hora. |
| `apus.checkBeforePush` | `true` | Revisar lo que está por subir. 🔒 |
| `apus.maxFileSize` | `50` | Tamaño máximo, en MB, de un archivo que se puede subir. 🔒 |
| `apus.logSize` | `20` | Cuántos auto-commits listar. |
| `apus.addToLibrary` | `true` | Anotar los repos que abrís en la biblioteca de apus (apus 2.4+). 🔒 |
| `apus.path` | *(vacío)* | Ruta al binario de apus. Vacío: lo busca en el `PATH`. 🔒 |

🔒 Solo desde tu configuración de usuario: el `.vscode/settings.json` de un repo no puede cambiarlo, así un repo que clonás no apaga la revisión ni apunta apus a otro lado.

</details>

<details>
<summary><b>Comandos</b></summary>

<br>

Todos bajo **Apus** en la paleta de comandos, y casi todos a un clic en la vista o el menú.

<p align="center">
  <img src="images/screenshots/menu.png" width="900" alt="El menú de un repo: subir ahora, pausar, commits automáticos, cambiar carpeta, cambiar URL, abrir en el navegador, quitar de apus, agregar carpeta, reglas, registro y primeros pasos.">
</p>

| Comando | Qué hace |
|---|---|
| Subir ahora | add + commit + push sin esperar, con la misma revisión. <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>P</kbd>. |
| Vigilar o pausar un repo | Prende o apaga el auto-commit de un repo. |
| Agregar carpeta… | Suma la carpeta de un proyecto; una carpeta común se puede inicializar. |
| Cambiar carpeta… | Apunta un repo a otra carpeta, y lo sigue vigilando. |
| Conectar o cambiar URL… | Define a dónde sube un repo. |
| Revisar lo frenado… | Qué frenó la última subida, con un arreglo para cada cosa. |
| Revisar lo que dejaste pasar… | Los avisos que marcaste como no secretos. |
| Commits automáticos | Los últimos auto-commits; elegí uno para abrirlo en GitHub. |
| Quitar de apus | Saca un repo de la lista. |
| Reglas | Los ajustes `apus.*`. |
| Mostrar registro | Lo que hizo apus, con los tokens tapados. |

</details>

<details>
<summary><b>Cómo funciona</b></summary>

<br>

La extensión no reimplementa git:

1. **Detecta** cambios con la extensión Git de VS Code, así que respeta `.gitignore`.
2. **Espera** a que el repo lleve `apus.watchInterval` segundos quieto. Cada guardado reinicia la espera.
3. **Revisa** lo que subiría el push, y se detiene si algo no debería subir.
4. **Sube** con `apus --json --message "…"`, sin shell, con stdin cerrado y `GIT_TERMINAL_PROMPT=0`, así nunca se cuelga esperando una contraseña.
5. **Marca** cada commit con el trailer `Apus-Auto: true`:

   ```bash
   git log --grep='^Apus-Auto: true$'
   ```

No guarda archivos de estado propios: todo lo que muestra lo lee de git.

</details>

<details>
<summary><b>Cuidados</b></summary>

<br>

- **Vigilar está apagado por defecto**, y es de un repo, no de una carpeta: otro clon en la misma carpeta no queda vigilado.
- **Sin auto-commit** con conflictos o con `HEAD` desacoplado.
- **Dos ventanas nunca suben a la vez** — hay un candado en `.git/apus.lock`.
- **Los repos anidados reciben un aviso**: git los subiría como un puntero vacío.
- **Las credenciales no se ven** en URLs, registro ni avisos.
- **Las subidas en segundo plano nunca piden credenciales**; un push a mano lo resuelve.
- **Commits firmados:** si GPG pediría la frase de paso, el auto-commit espera a un push a mano.
- **Espacios de trabajo no confiables:** la extensión no corre.

</details>

## Requisitos

- [apus](https://github.com/miguelacaceresrios/Apus) 2.1 o más nuevo (2.2+ recomendado, 2.4+ para la biblioteca). La extensión ofrece descargarlo.
- La extensión Git que trae VS Code.

En Windows el binario tiene que ser `apus.exe`, no `apusw.exe` (la versión con ventanas).

## Contribuir

```bash
npm install
npm test          # tests unitarios + cobertura de traducciones
npm run compile   # typecheck + bundle
```

Apretá **F5** para correr la extensión desde el código. La estructura completa y los scripts están en [CONTRIBUTING.md](CONTRIBUTING.md).

---

<p align="center"><i>Apus affinis</i> es el vencejo pequeño, pariente de <i>Apus</i>. · <a href="LICENSE">MIT</a></p>
