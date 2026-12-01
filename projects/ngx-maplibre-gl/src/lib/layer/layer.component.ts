import {
  Component,
  DestroyRef,
  InputSignal,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  booleanAttribute,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import type {
  LayerSpecification,
  FilterSpecification,
  MapLayerMouseEvent,
  MapLayerTouchEvent,
  SourceSpecification,
} from 'maplibre-gl';
import { fromEvent } from 'rxjs';
import { filter, map, startWith, switchMap } from 'rxjs/operators';
import { MapService, type SetupLayer } from '../map/map.service';
import type { EventData, LayerEvents } from '../map/map.types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BooleanInput } from '../shared/utils/types';

/**
 * `mgl-layer` - a layer component
 * @see [layers](https://maplibre.org/maplibre-style-spec/layers/)
 *
 * @category Layer Component
 *
 * @example
 * ```html
 * ...
 * <mgl-map ...>
 *   <mgl-layer
 *     id="state-borders"
 *     type="line"
 *     [source]="states"
 *     [paint]="{
 *       'line-color': '#627BC1',
 *       'line-width': 2
 *     }"
 *   ></mgl-layer>
 * </mgl-map>
 * ```
 */
@Component({
  selector: 'mgl-layer',
  template: '',
})
export class LayerComponent
  implements OnInit, OnDestroy, OnChanges, LayerEvents
{
  /** Init injection */
  private readonly destroyRef = inject(DestroyRef);
  private readonly mapService = inject(MapService);

  // Explicit InputSignal<LayerSpecification[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Init input */
  readonly id: InputSignal<LayerSpecification['id']> = input.required();
  readonly type: InputSignal<LayerSpecification['type']> = input.required();
  /**
   * Either the id of an existing source, or an inline source specification that
   * MapLibre adds under this layer's id.
   */
  readonly source = input<string | SourceSpecification>();
  readonly metadata: InputSignal<LayerSpecification['metadata']> = input();
  readonly sourceLayer = input<string>();

  /**
   * A flag to enable removeSource clean up functionality
   *
   * Init input
   */
  readonly removeSource = input<boolean, BooleanInput>(undefined, {
    transform: booleanAttribute,
  });

  readonly filter = input<FilterSpecification>();
  readonly layout: InputSignal<LayerSpecification['layout']> = input();
  readonly paint: InputSignal<LayerSpecification['paint']> = input();
  readonly before = input<string>();
  readonly minzoom: InputSignal<LayerSpecification['minzoom']> = input();
  readonly maxzoom: InputSignal<LayerSpecification['maxzoom']> = input();

  readonly layerClick = output<MapLayerMouseEvent & EventData>();
  readonly layerDblClick = output<MapLayerMouseEvent & EventData>();
  readonly layerMouseDown = output<MapLayerMouseEvent & EventData>();
  readonly layerMouseUp = output<MapLayerMouseEvent & EventData>();
  readonly layerMouseEnter = output<MapLayerMouseEvent & EventData>();
  readonly layerMouseLeave = output<MapLayerMouseEvent & EventData>();
  readonly layerMouseMove = output<MapLayerMouseEvent & EventData>();
  readonly layerMouseOver = output<MapLayerMouseEvent & EventData>();
  readonly layerMouseOut = output<MapLayerMouseEvent & EventData>();
  readonly layerContextMenu = output<MapLayerMouseEvent & EventData>();
  readonly layerTouchStart = output<MapLayerTouchEvent & EventData>();
  readonly layerTouchEnd = output<MapLayerTouchEvent & EventData>();
  readonly layerTouchCancel = output<MapLayerTouchEvent & EventData>();

  private readonly layerAdded = signal(false);
  private readonly sourceIdAdded = signal<string | null>(null);

  ngOnInit() {
    this.mapService.mapLoaded$
      .pipe(
        switchMap(() =>
          fromEvent(this.mapService.mapInstance, 'styledata').pipe(
            map(() => false),
            filter(() => !this.mapService.mapInstance.getLayer(this.id())),
            startWith(true)
          )
        ),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((bindEvents) => this.init(bindEvents));
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!this.layerAdded()) {
      return;
    }
    if (changes.paint && !changes.paint.isFirstChange()) {
      this.mapService.setAllLayerPaintProperty(
        this.id(),
        changes.paint.currentValue
      );
    }
    if (changes.layout && !changes.layout.isFirstChange()) {
      this.mapService.setAllLayerLayoutProperty(
        this.id(),
        changes.layout.currentValue
      );
    }
    if (changes.filter && !changes.filter.isFirstChange()) {
      this.mapService.setLayerFilter(this.id(), changes.filter.currentValue);
    }
    if (changes.before && !changes.before.isFirstChange()) {
      this.mapService.setLayerBefore(this.id(), changes.before.currentValue);
    }
    if (
      (changes.minzoom && !changes.minzoom.isFirstChange()) ||
      (changes.maxzoom && !changes.maxzoom.isFirstChange())
    ) {
      this.mapService.setLayerZoomRange(
        this.id(),
        this.minzoom(),
        this.maxzoom()
      );
    }
  }

  ngOnDestroy(): void {
    if (this.layerAdded()) {
      const sourceIdAdded = this.sourceIdAdded();
      this.mapService.removeLayer(this.id());

      if (sourceIdAdded !== null) {
        // Clean up any automatically created source for this layer
        if (this.mapService.getSource(sourceIdAdded)) {
          this.mapService.removeSource(sourceIdAdded);
        }
      }
    }
  }

  private init(bindEvents: boolean) {
    const layer: SetupLayer = {
      layerOptions: {
        id: this.id(),
        type: this.type(),
        source: this.source(),
        metadata: this.metadata(),
        // eslint-disable-next-line @typescript-eslint/naming-convention
        'source-layer': this.sourceLayer(),
        minzoom: this.minzoom(),
        maxzoom: this.maxzoom(),
        filter: this.filter(),
        layout: this.layout(),
        paint: this.paint(),
      } as LayerSpecification,
      layerEvents: {
        layerClick: this.layerClick,
        layerDblClick: this.layerDblClick,
        layerMouseDown: this.layerMouseDown,
        layerMouseUp: this.layerMouseUp,
        layerMouseEnter: this.layerMouseEnter,
        layerMouseLeave: this.layerMouseLeave,
        layerMouseMove: this.layerMouseMove,
        layerMouseOver: this.layerMouseOver,
        layerMouseOut: this.layerMouseOut,
        layerContextMenu: this.layerContextMenu,
        layerTouchStart: this.layerTouchStart,
        layerTouchEnd: this.layerTouchEnd,
        layerTouchCancel: this.layerTouchCancel,
      },
    };

    if (this.removeSource() && typeof this.source() !== 'string') {
      // There is no id of an existing source bound to this layer
      if (this.mapService.getSource(this.id()) === undefined) {
        // A source with this layer id doesn't exist so it will be created automatically in the addLayer call below
        this.sourceIdAdded.set(this.id());
      }
    }
    this.mapService.addLayer(layer, bindEvents, this.before());

    const sourceIdAdded = this.sourceIdAdded();
    if (sourceIdAdded !== null) {
      const getSource = this.mapService.getSource(sourceIdAdded);
      if (getSource === undefined) {
        // If it wasn't created for some reason then we don't want to clean it up
        this.sourceIdAdded.set(null);
      }
    }
    this.layerAdded.set(true);
  }
}
