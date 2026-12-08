import {
  Component,
  InputSignal,
  OnChanges,
  SimpleChanges,
  inject,
  input,
} from '@angular/core';
import type { RasterSourceSpecification } from 'maplibre-gl';
import { SourceDirective } from './source.directive';
import { tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

/**
 * `mgl-raster-source` - a raster source component
 * @see [raster](https://maplibre.org/maplibre-style-spec/sources/#raster)
 *
 * @category Source Components
 */
@Component({
  selector: 'mgl-raster-source',
  template: '',
  hostDirectives: [{ directive: SourceDirective, inputs: ['id'] }],
})
export class RasterSourceComponent implements OnChanges {
  /** Init injections */
  private readonly sourceDirective = inject(SourceDirective);

  // Explicit InputSignal<RasterSourceSpecification[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Dynamic input */
  readonly url: InputSignal<RasterSourceSpecification['url']> = input();

  /** Dynamic input */
  readonly tiles: InputSignal<RasterSourceSpecification['tiles']> = input();

  /** Dynamic input */
  readonly bounds: InputSignal<RasterSourceSpecification['bounds']> = input();

  /** Dynamic input */
  readonly scheme: InputSignal<RasterSourceSpecification['scheme']> = input();

  /** Dynamic input */
  readonly minzoom: InputSignal<RasterSourceSpecification['minzoom']> = input();

  /** Dynamic input */
  readonly maxzoom: InputSignal<RasterSourceSpecification['maxzoom']> = input();

  /** Dynamic input */
  readonly tileSize: InputSignal<RasterSourceSpecification['tileSize']> =
    input();

  /** Dynamic input */
  readonly attribution: InputSignal<RasterSourceSpecification['attribution']> =
    input();

  /** Dynamic input */
  readonly volatile: InputSignal<RasterSourceSpecification['volatile']> =
    input();

  constructor() {
    this.sourceDirective.loadSource$
      .pipe(
        tap(() =>
          this.sourceDirective.addSource(this.getRasterSourceSpecification())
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
      (changes.url && !changes.url.isFirstChange()) ||
      (changes.tiles && !changes.tiles.isFirstChange()) ||
      (changes.bounds && !changes.bounds.isFirstChange()) ||
      (changes.minzoom && !changes.minzoom.isFirstChange()) ||
      (changes.maxzoom && !changes.maxzoom.isFirstChange()) ||
      (changes.tileSize && !changes.tileSize.isFirstChange()) ||
      (changes.scheme && !changes.scheme.isFirstChange()) ||
      (changes.attribution && !changes.attribution.isFirstChange()) ||
      (changes.volatile && !changes.volatile.isFirstChange())
    ) {
      this.sourceDirective.refresh();
    }
  }

  getRasterSourceSpecification(): RasterSourceSpecification {
    return {
      type: 'raster',
      url: this.url(),
      tiles: this.tiles(),
      bounds: this.bounds(),
      minzoom: this.minzoom(),
      maxzoom: this.maxzoom(),
      tileSize: this.tileSize(),
      scheme: this.scheme(),
      attribution: this.attribution(),
      volatile: this.volatile(),
    };
  }
}
