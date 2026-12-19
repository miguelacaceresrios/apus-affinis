import * as vscode from 'vscode';
import type { ApusBinary } from '../apusBinary';
import type { Registry } from '../repos/registry';
import { countdown, LOGO, needsAttention, summary, tooltip, trustedMarkdown } from './describe';
import { binaryProblem, clock } from './text';
import { formatCountdown } from '../core/time';

/**
 * El estado del repo activo, a la izquierda de la barra. Compacto a propósito:
 *
 *   ⌃  ✓ 10:48              vigilando, al día, último push a las 10:48
 *   ⌃  ✎ 3  ⏱ 1:40          3 cambios, auto-commit en 1:40
 *   ⌃  ⏸  ✎ 3  ↑1           en pausa, 3 cambios y un commit sin subir
 *   ⌃  ⟳                    subiendo
 *   ⌃  ⌁                    sin URL a dónde subir
 *   ⌃  ☁  ⏱ 1:40            sin conexión, vuelve a intentar en 1:40
 *   ⌃  ⚠                    falló, no está la carpeta o no está apus (con fondo de advertencia)
 *
 * Cada parte va separada por dos espacios, con su ícono, para que se lea de un vistazo.
 *
 * El detalle y las acciones están en el tooltip; un clic abre el menú.
 */
export class StatusBar implements vscode.Disposable {
  private readonly item = vscode.window.createStatusBarItem('apus.status', vscode.StatusBarAlignment.Left, 10);
  private readonly subscriptions: vscode.Disposable[];
  private timer: ReturnType<typeof setTimeout> | undefined;
  /** Cuándo se armó el tooltip: en la cuenta regresiva cambia el texto cada segundo, el tooltip no hace falta. */
  private tooltipAt = 0;
  private shown: string | undefined;

  constructor(
    private readonly registry: Registry,
    private readonly binary: ApusBinary,
  ) {
    this.item.name = 'Apus';
    this.subscriptions = [
      registry.onDidChange(() => this.render()),
      registry.onDidChangeActive(() => this.render()),
      binary.onDidChange(() => this.render()),
    ];
    this.render();
  }

  /** `tick`: solo pasó un segundo de la cuenta regresiva. */
  private render(tick = false): void {
    clearTimeout(this.timer);
    this.timer = undefined;

    const lookup = this.binary.state;
    if (lookup && !lookup.ok) {
      const md = trustedMarkdown();
      md.appendMarkdown('**apus** — ');
      md.appendText(binaryProblem(lookup.problem, lookup.path));
      md.appendMarkdown(
        `\n\n[$(tools) ${vscode.l10n.t('Fix…')}](command:apus.fixBinary) &nbsp;·&nbsp; [$(book) ${vscode.l10n.t('Get Started')}](command:apus.getStarted)`,
      );
      this.show(
        'binary',
        `$(${LOGO}) $(warning)`,
        md,
        { command: 'apus.fixBinary', title: vscode.l10n.t('Fix…') },
        true,
        vscode.l10n.t('apus is not available'),
      );
      return;
    }

    const c = this.registry.active;
    if (!c) {
      this.item.hide();
      return;
    }

    const parts = [`$(${LOGO})`];
    const state = c.missing
      ? 'warning'
      : c.flying
        ? 'sync~spin'
        : c.held
          ? 'shield'
          : c.offline
            ? 'cloud'
            : c.lastError
              ? 'warning'
              : c.blocked === 'noRemote'
                ? 'debug-disconnect'
                : !c.watching
                  ? 'debug-pause'
                  : c.blocked
                    ? 'circle-slash'
                    : undefined;
    if (state) {
      parts.push(`$(${state})`);
    }
    if (!c.missing) {
      if (c.pending > 0) {
        parts.push(`$(diff-modified) ${c.pending}`);
      }
      if (c.ahead > 0) {
        parts.push(`$(arrow-up)${c.ahead}`);
      }
    }
    const at = c.flying ? undefined : (c.nextFlightAt ?? c.retryAt);
    const next = countdown(c);
    if (at !== undefined) {
      parts.push(`$(watch) ${formatCountdown(at - Date.now())}`);
    } else if (c.watching && !state && c.pending === 0 && c.ahead === 0 && c.lastPushAt !== undefined) {
      parts.push(`$(check) ${clock(c.lastPushAt)}`);
    }
    const text = parts.join('  ');

    // El tooltip se rearma si cambió el repo, fuera de la cuenta regresiva, o cada 15 s para los "hace 5 min".
    const fresh = !tick || this.shown !== c.key || Date.now() - this.tooltipAt >= 15_000;
    this.show(
      c.key,
      text,
      fresh ? tooltip(c) : undefined,
      { command: 'apus.menu', title: vscode.l10n.t('Menu'), arguments: [c.key] },
      needsAttention(c),
      `apus ${c.name}: ${summary(c)}`,
    );

    // Con cuenta regresiva, se actualiza cada segundo; si no, lo justo para que
    // los "hace 5 min" del tooltip no queden viejos.
    const delay = next ? 1000 - (Date.now() % 1000) + 10 : 30_000;
    this.timer = setTimeout(() => this.render(next !== undefined), delay);
  }

  private show(
    what: string,
    text: string,
    md: vscode.MarkdownString | undefined,
    command: vscode.Command,
    warning: boolean,
    label: string,
  ): void {
    this.shown = what;
    this.item.text = text;
    if (md) {
      this.item.tooltip = md;
      this.tooltipAt = Date.now();
    }
    this.item.command = command;
    this.item.backgroundColor = warning ? new vscode.ThemeColor('statusBarItem.warningBackground') : undefined;
    this.item.accessibilityInformation = { label };
    this.item.show();
  }

  dispose(): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    for (const s of this.subscriptions) {
      s.dispose();
    }
    this.item.dispose();
  }
}
