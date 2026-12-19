<p align="center">
  <img src="images/banner.png" width="900" alt="Apus affinis">
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=miguelacaceresr.apus-affinis"><img src="https://img.shields.io/visual-studio-marketplace/v/miguelacaceresr.apus-affinis?label=Marketplace" alt="Marketplace"></a>
  <a href="https://github.com/miguelacaceresrios/apus-affinis/actions/workflows/ci.yml"><img src="https://github.com/miguelacaceresrios/apus-affinis/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/miguelacaceresrios/apus-affinis" alt="Licencia"></a>
</p>

<p align="center"><a href="README.md">Read in English</a></p>

Apus affinis hace commit y push de tus repos solo. Cuando un repo que vigilás lleva un rato quieto, hace `add`, `commit` y `push`, pero antes revisa que no se vaya a subir ningún secreto.

<p align="center">
  <img src="images/screenshots/view.png" width="900" alt="La vista Apus con tres repos: uno vigilado con su cuenta regresiva, uno frenado por un archivo .env y uno sin URL.">
</p>

## Instalar

1. Instalá **Apus affinis** desde el [Marketplace](https://marketplace.visualstudio.com/items?itemName=miguelacaceresr.apus-affinis).
2. Tocá **Descargar apus** cuando la extensión lo pida.
3. Abrí un repo git y tocá **Vigilar**.

## Usar

| Para | Hacé |
|---|---|
| Que suba solo | Vigilá el repo. Sube después de 2 minutos sin cambios. |
| Subir ya | <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>P</kbd> (<kbd>Cmd</kbd>+<kbd>Alt</kbd>+<kbd>P</kbd> en macOS). |
| Parar un rato | Tocá la barra de estado y elegí **Pausar**. |
| Cambiar la carpeta o la URL | Tocala en la vista Apus. |
| Ver lo que hizo | **Apus: Mostrar registro** en la paleta de comandos. |

La barra de estado muestra el repo del editor activo: la hora del último push, los cambios que esperan y cuánto falta para el próximo. Si se pone amarilla, algo necesita tu atención. Tocala para abrir el menú.

## Revisión antes de subir

Antes de cada push, apus mira lo que está por salir de tu máquina y frena:

- archivos `.env`, claves privadas y archivos de credenciales;
- tokens y claves de API escritos dentro de un archivo;
- archivos de más de 50 MB.

Un push automático se detiene y te dice qué encontró. Abrí **Revisar lo frenado…** para agregar el archivo a `.gitignore`, dejar de seguirlo o dejarlo pasar si no es un secreto. Más en [SECURITY.es.md](SECURITY.es.md).

## Configuración

| Ajuste | Por defecto | |
|---|---|---|
| `apus.autoStart` | `false` | Vigila cada repo apenas se abre. |
| `apus.watchInterval` | `120` | Segundos sin cambios antes de subir. |
| `apus.notifications` | `all` | `all`, `errors` u `off`. |
| `apus.ignorePatterns` | `[]` | Cambios que no deben disparar un push, como `*.log`. |

El resto está en **Apus: Reglas**.

## Requisitos

- [apus](https://github.com/miguelacaceresrios/Apus) 2.1 o más nuevo. La extensión lo descarga por vos.
- La extensión Git que trae VS Code.

## Más

- [Cambios](CHANGELOG.md)
- [Seguridad](SECURITY.es.md)
- [Contribuir](CONTRIBUTING.md)

[MIT](LICENSE)
