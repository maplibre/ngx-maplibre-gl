import {
  Component,
  InputSignal,
  OnChanges,
  SimpleChanges,
  inject,
  input,
} from '@angular/core';
import type { CanvasSource, CanvasSourceSpecification } from 'maplibre-gl';
import { SourceDirective } from './source.directive';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

/**
 * `mgl-canvas-source` - a canvas source component
 * @see [canvas](https://maplibre.org/maplibre-style-spec/sources/#canvas)
 *
 * @category Source Components
 */
@Component({
  selector: 'mgl-canvas-source',
  template: '',
  hostDirectives: [{ directive: SourceDirective, inputs: ['id'] }],
})
export class CanvasSourceComponent implements OnChanges {
  /** Init injections */
  private readonly sourceDirective = inject(SourceDirective);

  // Explicit InputSignal<CanvasSourceSpecification[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Dynamic input */
  readonly coordinates: InputSignal<CanvasSourceSpecification['coordinates']> =
    input.required();

  /** Dynamic input */
  readonly canvas: InputSignal<CanvasSourceSpecification['canvas']> =
    input.required();

  /** Dynamic input */
  readonly animate: InputSignal<CanvasSourceSpecification['animate']> = input();

  constructor() {
    this.sourceDirective.loadSource$
      .pipe(
        tap(() =>
          this.sourceDirective.addSource(this.getCanvasSourceSpecification() as any)
        ),
        takeUntilDestroyed()
      )
      .subscribe();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!this.sourceDirective.sourceId()) {
      return;
    }
    if (
      (changes.canvas && !changes.canvas.isFirstChange()) ||
      (changes.animate && !changes.animate.isFirstChange())
    ) {
      this.sourceDirective.refresh();
    } else if (changes.coordinates && !changes.coordinates.isFirstChange()) {
      const source = this.sourceDirective.getSource<CanvasSource>();
      if (source === undefined) {
        return;
      }
      source.setCoordinates(changes.coordinates.currentValue);
    }
  }

  getCanvasSourceSpecification(): CanvasSourceSpecification {
    return {
      type: 'canvas',
      coordinates: this.coordinates(),
      canvas: this.canvas(),
      animate: this.animate(),
    };
  }
}
