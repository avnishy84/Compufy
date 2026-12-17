import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GameStateService {
  /** True while the rocket game is running. */
  readonly active = signal<boolean>(false);
  /** True when the mobile Start Screen should be displayed. */
  readonly showStartScreen = signal<boolean>(false);
  /** Coordinates of the trigger click when launched from the desktop navbar. */
  readonly spawnCoords = signal<{ x: number; y: number } | null>(null);
}
