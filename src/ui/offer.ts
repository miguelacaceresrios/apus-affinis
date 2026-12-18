import * as vscode from 'vscode';
import type { ApusBinary } from '../apusBinary';
import type { Registry } from '../repos/registry';
import type { WatchStore } from '../core/stores';
import { duration } from './text';

/**
 * Ofrece vigilar el repo que tenés abierto, con un botón, para no tener que
 * buscar el ojo en la vista. Pregunta una vez por ventana y solo por un repo
 * sobre el que nunca decidiste: "Ahora no" lo deja en pausa, y no vuelve a
 * preguntar por él. Cerrar el aviso sin elegir no guarda nada.
 */
export class WatchOffer implements vscode.Disposable {
  private done = false;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private readonly disposables: vscode.Disposable[];

  constructor(
    private readonly registry: Registry,
    private readonly binary: ApusBinary,
    private readonly watchStore: WatchStore,
  ) {
    this.disposables = [registry.onDidChange(() => this.schedule()), registry.onDidChangeActive(() => this.schedule())];
    this.schedule();
  }

  dispose(): void {
    clearTimeout(this.timer);
    for (const d of this.disposables) {
      d.dispose();
    }
  }

  /** Espera a que se calme el arranque: vscode.git tarda en leer el remoto. */
  private schedule(): void {
    if (this.done) {
      return;
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.maybeOffer(), 1500);
  }

  private async maybeOffer(): Promise<void> {
    const repo = this.registry.active;
    if (this.done || !repo || repo.watching || repo.missing || !repo.remote) {
      return;
    }
    // Sin apus no hay con qué subir: de eso se encarga la guía.
    if (this.binary.state?.ok !== true || this.watchStore.get(repo.key)) {
      return;
    }
    this.done = true;
    this.dispose();

    const watch = vscode.l10n.t('Watch');
    const notNow = vscode.l10n.t('Not now');
    const answer = await vscode.window.showInformationMessage(
      vscode.l10n.t(
        'apus · {0}: push it on its own? When it has been quiet for {1}, apus commits and pushes it.',
        this.registry.label(repo),
        duration(repo.config.quietMs),
      ),
      watch,
      notNow,
    );
    if (answer === watch) {
      await repo.setWatching(true);
    } else if (answer === notNow) {
      await repo.setWatching(false);
    }
  }
}
