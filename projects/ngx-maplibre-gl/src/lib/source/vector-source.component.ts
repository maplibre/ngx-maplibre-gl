import {
  Component,
  InputSignal,
  OnChanges,
  SimpleChanges,
  inject,
  input,
} from '@angular/core';
import type { VectorSourceSpecification, VectorTileSource } from 'maplibre-gl';
import { SourceDirective } from './source.directive';
import { tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

/**
 * `mgl-vector-source` - a vector source component
 * @see [vector](https://maplibre.org/maplibre-style-spec/sources/#vector)
 *
 * @category Source Components
 */
@Component({
  selector: 'mgl-vector-source',
  template: '',
  hostDirectives: [{ directive: SourceDirective, inputs: ['id'] }],
})
export class VectorSourceComponent implements OnChanges {
  /** Init injections */
  private readonly sourceDirective = inject(SourceDirective);

  // Explicit InputSignal<VectorSourceSpecification[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Dynamic inputs */
  readonly url: InputSignal<VectorSourceSpecification['url']> = input();
  readonly tiles: InputSignal<VectorSourceSpecification['tiles']> = input();
  readonly bounds: InputSignal<VectorSourceSpecification['bounds']> = input();
  readonly scheme: InputSignal<VectorSourceSpecification['scheme']> = input();
  readonly minzoom: InputSignal<VectorSourceSpecification['minzoom']> = input();
  readonly maxzoom: InputSignal<VectorSourceSpecification['maxzoom']> = input();
  readonly attribution: InputSignal<VectorSourceSpecification['attribution']> =
    input();
  readonly promoteId: InputSignal<VectorSourceSpecification['promoteId']> =
    input();
  readonly volatile: InputSignal<VectorSourceSpecification['volatile']> =
    input();
  readonly encoding: InputSignal<VectorSourceSpecification['encoding']> =
    input();
  readonly sparse: InputSignal<VectorSourceSpecification['sparse']> = input();

  constructor() {
    this.sourceDirective.loadSource$
      .pipe(
        tap(() =>
          this.sourceDirective.addSource(this.getVectorSourceSpecification())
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
      (changes.bounds && !changes.bounds.isFirstChange()) ||
      (changes.scheme && !changes.scheme.isFirstChange()) ||
      (changes.minzoom && !changes.minzoom.isFirstChange()) ||
      (changes.maxzoom && !changes.maxzoom.isFirstChange()) ||
      (changes.attribution && !changes.attribution.isFirstChange()) ||
      (changes.promoteId && !changes.promoteId.isFirstChange()) ||
      (changes.volatile && !changes.volatile.isFirstChange()) ||
      (changes.encoding && !changes.encoding.isFirstChange()) ||
      (changes.sparse && !changes.sparse.isFirstChange())
    ) {
      this.sourceDirective.refresh();
    } else if (
      (changes.url && !changes.url.isFirstChange()) ||
      (changes.tiles && !changes.tiles.isFirstChange())
    ) {
      const source = this.sourceDirective.getSource<VectorTileSource>();
      if (source === undefined) {
        return;
      }
      const url = this.url();
      if (changes.url && url) {
        source.setUrl(url);
      }

      const tiles = this.tiles();
      if (changes.tiles && tiles) {
        source.setTiles(tiles);
      }
    }
  }

  getVectorSourceSpecification(): VectorSourceSpecification {
    return {
      type: 'vector',
      url: this.url(),
      tiles: this.tiles(),
      bounds: this.bounds(),
      scheme: this.scheme(),
      minzoom: this.minzoom(),
      maxzoom: this.maxzoom(),
      attribution: this.attribution(),
      promoteId: this.promoteId(),
      volatile: this.volatile(),
      encoding: this.encoding(),
      sparse: this.sparse(),
    };
  }
}
