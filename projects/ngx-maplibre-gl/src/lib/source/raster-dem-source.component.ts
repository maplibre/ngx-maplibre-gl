import {
  Component,
  InputSignal,
  OnChanges,
  SimpleChanges,
  inject,
  input,
} from '@angular/core';
import type { RasterDEMSourceSpecification } from 'maplibre-gl';
import { tap } from 'rxjs/operators';
import { SourceDirective } from './source.directive';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

/**
 * `mgl-raster-dem-source` - a raster DEM source
 * @see [raster DEM](https://maplibre.org/maplibre-style-spec/sources/#raster-dem)
 *
 * @category Source Components
 */
@Component({
  selector: 'mgl-raster-dem-source',
  template: '',
  hostDirectives: [{ directive: SourceDirective, inputs: ['id'] }],
})
export class RasterDemSourceComponent implements OnChanges {
  /** Init injections */
  private readonly sourceDirective = inject(SourceDirective);

  // Explicit InputSignal<RasterDEMSourceSpecification[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Dynamic input */
  readonly url: InputSignal<RasterDEMSourceSpecification['url']> = input();

  /** Dynamic input */
  readonly tiles: InputSignal<RasterDEMSourceSpecification['tiles']> = input();

  /** Dynamic input */
  readonly bounds: InputSignal<RasterDEMSourceSpecification['bounds']> =
    input();

  /** Dynamic input */
  readonly minzoom: InputSignal<RasterDEMSourceSpecification['minzoom']> =
    input();

  /** Dynamic input */
  readonly maxzoom: InputSignal<RasterDEMSourceSpecification['maxzoom']> =
    input();

  /** Dynamic input */
  readonly tileSize: InputSignal<RasterDEMSourceSpecification['tileSize']> =
    input();

  /** Dynamic input */
  readonly attribution: InputSignal<
    RasterDEMSourceSpecification['attribution']
  > = input();

  /** Dynamic input */
  readonly encoding: InputSignal<RasterDEMSourceSpecification['encoding']> =
    input();

  /** Dynamic input */
  readonly redFactor: InputSignal<RasterDEMSourceSpecification['redFactor']> =
    input();

  /** Dynamic input */
  readonly greenFactor: InputSignal<
    RasterDEMSourceSpecification['greenFactor']
  > = input();

  /** Dynamic input */
  readonly blueFactor: InputSignal<RasterDEMSourceSpecification['blueFactor']> =
    input();

  /** Dynamic input */
  readonly baseShift: InputSignal<RasterDEMSourceSpecification['baseShift']> =
    input();

  /** Dynamic input */
  readonly volatile: InputSignal<RasterDEMSourceSpecification['volatile']> =
    input();

  constructor() {
    this.sourceDirective.loadSource$
      .pipe(
        tap(() =>
          this.sourceDirective.addSource(this.getRasterDEMSourceSpecification())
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
      (changes.attribution && !changes.attribution.isFirstChange()) ||
      (changes.encoding && !changes.encoding.isFirstChange()) ||
      (changes.redFactor && !changes.redFactor.isFirstChange()) ||
      (changes.greenFactor && !changes.greenFactor.isFirstChange()) ||
      (changes.blueFactor && !changes.blueFactor.isFirstChange()) ||
      (changes.baseShift && !changes.baseShift.isFirstChange()) ||
      (changes.volatile && !changes.volatile.isFirstChange())
    ) {
      this.sourceDirective.refresh();
    }
  }

  getRasterDEMSourceSpecification(): RasterDEMSourceSpecification {
    return {
      type: 'raster-dem',
      url: this.url(),
      tiles: this.tiles(),
      bounds: this.bounds(),
      minzoom: this.minzoom(),
      maxzoom: this.maxzoom(),
      tileSize: this.tileSize(),
      attribution: this.attribution(),
      encoding: this.encoding(),
      redFactor: this.redFactor(),
      greenFactor: this.greenFactor(),
      blueFactor: this.blueFactor(),
      baseShift: this.baseShift(),
      volatile: this.volatile(),
    };
  }
}
