import {
  Component,
  ElementRef,
  InputSignal,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  afterEveryRender,
  afterNextRender,
  booleanAttribute,
  inject,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import type {
  AnimationOptions,
  ErrorEvent,
  LngLatBoundsLike,
  Map,
  MapLibreEvent,
  MapOptions,
  MapBoxZoomEvent,
  MapContextEvent,
  MapMouseEvent,
  MapSourceDataEvent,
  MapStyleDataEvent,
  MapStyleImageMissingEvent,
  MapTouchEvent,
  MapWheelEvent,
  MissingStyleImageResolver,
  PointLike,
  TerrainSpecification,
  ProjectionSpecification,
} from 'maplibre-gl';
import { MapService, type MovingOptions } from './map.service';
import type {
  MapEvent,
  EventData,
  LngLatLikeOrPosition,
  MapDataEvent,
} from './map.types';
import { firstValueFrom } from 'rxjs';
import { BooleanInput } from '../shared/utils/types';

/**
 * `mgl-map` - The main map component
 * @see [Map](https://maplibre.org/maplibre-gl-js/docs/API/classes/Map/)
 *
 * @category Map Component
 *
 * @example
 * ```typescript
 * ...
 * @Component({
 *   template: `
 *   <mgl-map
 *     [mapStyle]="'https://demotiles.maplibre.org/style.json'"
 *     [zoom]="9"
 *     [center]="[-74.50, 40]"
 *     (mapLoad)="map = $event"
 *   ></mgl-map>
 *   `,
 * ...
 * })
 * export class DisplayMapComponent {
 *   map: Map; // MapLibre GL Map object (MapLibre is ran outside angular zone, keep that in mind when binding events from this object)
 * ...
 * }
 * ```
 */

@Component({
  selector: 'mgl-map',
  template: '<div #container></div>',
  styles: [
    `
      :host {
        display: block;
      }
      div {
        height: 100%;
        width: 100%;
      }
    `,
  ],
  providers: [MapService],
})
export class MapComponent implements OnChanges, OnDestroy, MapEvent {
  private readonly mapService = inject(MapService);
  private readonly elementRef = inject(ElementRef);

  // Explicit InputSignal<MapOptions[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Init input */
  readonly collectResourceTiming: InputSignal<
    MapOptions['collectResourceTiming']
  > = input();
  /** Init input */
  readonly crossSourceCollisions: InputSignal<
    MapOptions['crossSourceCollisions']
  > = input();
  /** Init input */
  readonly fadeDuration: InputSignal<MapOptions['fadeDuration']> = input();
  /** Init input */
  readonly hash: InputSignal<MapOptions['hash']> = input();
  /** Init input */
  readonly refreshExpiredTiles: InputSignal<MapOptions['refreshExpiredTiles']> =
    input();
  /** Init input */
  readonly canvasContextAttributes: InputSignal<
    MapOptions['canvasContextAttributes']
  > = input();
  /** Init input */
  readonly bearingSnap: InputSignal<MapOptions['bearingSnap']> = input();
  /** Init input */
  readonly interactive: InputSignal<MapOptions['interactive']> = input();
  /** Init input */
  readonly pitchWithRotate: InputSignal<MapOptions['pitchWithRotate']> =
    input();
  /** Init input */
  readonly clickTolerance: InputSignal<MapOptions['clickTolerance']> = input();
  /** Init input */
  readonly attributionControl: InputSignal<MapOptions['attributionControl']> =
    input();
  /** Init input */
  readonly logoPosition: InputSignal<MapOptions['logoPosition']> = input();
  /** Init input */
  readonly maxTileCacheSize: InputSignal<MapOptions['maxTileCacheSize']> =
    input();
  /** Init input */
  readonly localIdeographFontFamily: InputSignal<
    MapOptions['localIdeographFontFamily']
  > = input();
  /** Init input */
  readonly trackResize: InputSignal<MapOptions['trackResize']> = input();
  /** Init input */
  readonly transformRequest: InputSignal<MapOptions['transformRequest']> =
    input();
  /** Init input */
  readonly bounds: InputSignal<MapOptions['bounds']> = input();
  /** Init input */
  readonly locale: InputSignal<MapOptions['locale']> = input();
  /** Init input */
  readonly cooperativeGestures: InputSignal<MapOptions['cooperativeGestures']> =
    input();
  /** Init input */
  readonly cancelPendingTileRequestsWhileZooming: InputSignal<
    MapOptions['cancelPendingTileRequestsWhileZooming']
  > = input();
  /** Init input */
  readonly centerClampedToGround: InputSignal<
    MapOptions['centerClampedToGround']
  > = input();
  /** Init input */
  readonly maplibreLogo: InputSignal<MapOptions['maplibreLogo']> = input();
  /** Init input */
  readonly maxCanvasSize: InputSignal<MapOptions['maxCanvasSize']> = input();
  /** Init input */
  readonly maxTileCacheZoomLevels: InputSignal<
    MapOptions['maxTileCacheZoomLevels']
  > = input();
  /** Init input */
  readonly pixelRatio: InputSignal<MapOptions['pixelRatio']> = input();
  /** Init input */
  readonly rollEnabled: InputSignal<MapOptions['rollEnabled']> = input();
  /** Init input */
  readonly transformCameraUpdate: InputSignal<
    MapOptions['transformCameraUpdate']
  > = input();
  /** Init input */
  readonly validateStyle: InputSignal<MapOptions['validateStyle']> = input();
  /** Init input */
  readonly reduceMotion: InputSignal<MapOptions['reduceMotion']> = input();
  /** Init input */
  readonly terrainSkirtLength: InputSignal<MapOptions['terrainSkirtLength']> =
    input();
  /** Init input */
  readonly zoomLevelsToOverscale: InputSignal<
    MapOptions['zoomLevelsToOverscale']
  > = input();
  /** Init input */
  readonly aroundCenter: InputSignal<MapOptions['aroundCenter']> = input();

  /** Dynamic input */
  readonly minZoom: InputSignal<MapOptions['minZoom']> = input();
  /** Dynamic input */
  readonly maxZoom: InputSignal<MapOptions['maxZoom']> = input();
  /** Dynamic input */
  readonly minPitch: InputSignal<MapOptions['minPitch']> = input();
  /** Dynamic input */
  readonly maxPitch: InputSignal<MapOptions['maxPitch']> = input();
  /** Dynamic input */
  readonly scrollZoom: InputSignal<MapOptions['scrollZoom']> = input();
  /** Dynamic input */
  readonly dragRotate: InputSignal<MapOptions['dragRotate']> = input();
  /** Dynamic input */
  readonly touchPitch: InputSignal<MapOptions['touchPitch']> = input();
  /** Dynamic input */
  readonly touchZoomRotate: InputSignal<MapOptions['touchZoomRotate']> =
    input();
  /** Dynamic input */
  readonly doubleClickZoom: InputSignal<MapOptions['doubleClickZoom']> =
    input();
  /** Dynamic input */
  readonly keyboard: InputSignal<MapOptions['keyboard']> = input();
  /** Dynamic input */
  readonly dragPan: InputSignal<MapOptions['dragPan']> = input();
  /** Dynamic input */
  readonly boxZoom: InputSignal<MapOptions['boxZoom']> = input();
  /** Dynamic input */
  readonly mapStyle: InputSignal<MapOptions['style']> = input.required();
  /** Dynamic input */
  readonly maxBounds: InputSignal<MapOptions['maxBounds']> = input();

  /** Dynamic two-way input */
  readonly center = model<LngLatLikeOrPosition | undefined>(undefined);
  /** Dynamic two-way input */
  readonly zoom = model<number | undefined>(undefined);
  /** Dynamic two-way input */
  readonly bearing = model<number | undefined>(undefined);
  /** Dynamic two-way input */
  readonly pitch = model<number | undefined>(undefined);
  /** Dynamic two-way input */
  readonly roll = model<number | undefined>(undefined);
  /** Dynamic input */
  readonly fitBoundsOptions: InputSignal<MapOptions['fitBoundsOptions']> =
    input(); // First value goes to options.fitBoundsOptions. Subsequents changes are passed to fitBounds
  /** Dynamic input */
  readonly renderWorldCopies: InputSignal<MapOptions['renderWorldCopies']> =
    input();
  /** Dynamic input */
  readonly elevation: InputSignal<MapOptions['elevation']> = input();
  /** Dynamic input */
  readonly zoomSnap: InputSignal<MapOptions['zoomSnap']> = input();
  /** Dynamic input */
  readonly anisotropicFilterPitch: InputSignal<
    MapOptions['anisotropicFilterPitch']
  > = input();
  /** Dynamic input */
  readonly transformConstrain: InputSignal<MapOptions['transformConstrain']> =
    input();
  /** Dynamic input that is not part of the `MapOptions` object */
  readonly terrain = input<TerrainSpecification>();
  /** Dynamic input that is not part of the `MapOptions` object  */
  readonly projection = input<ProjectionSpecification>();

  /** Added by ngx-mapbox-gl */
  readonly movingMethod = input<'jumpTo' | 'easeTo' | 'flyTo'>('flyTo');
  readonly movingOptions = input<MovingOptions>();

  // => First value is a alias to bounds input (since mapbox 0.53.0). Subsequents changes are passed to fitBounds
  readonly fitBounds = input<LngLatBoundsLike>();
  readonly fitScreenCoordinates = input<[PointLike, PointLike]>();
  readonly centerWithPanTo = input<boolean, BooleanInput>(undefined, {
    transform: booleanAttribute,
  });
  readonly panToOptions = input<AnimationOptions>();
  readonly cursorStyle = input<string>();
  /**
   * Called when an icon or pattern needed by the style is missing, so it can be
   * loaded or generated on demand and registered with `addImage`.
   * @see [Map.setMissingStyleImageResolver](https://maplibre.org/maplibre-gl-js/docs/API/classes/Map/#setmissingstyleimageresolver)
   */
  readonly missingStyleImageResolver = input<MissingStyleImageResolver>();

  readonly mapResize = output<MapLibreEvent & EventData>();
  readonly mapRemove = output<MapLibreEvent & EventData>();
  readonly mapMouseDown = output<MapMouseEvent & EventData>();
  readonly mapMouseUp = output<MapMouseEvent & EventData>();
  readonly mapMouseMove = output<MapMouseEvent & EventData>();
  readonly mapClick = output<MapMouseEvent & EventData>();
  readonly mapDblClick = output<MapMouseEvent & EventData>();
  readonly mapMouseOver = output<MapMouseEvent & EventData>();
  readonly mapMouseOut = output<MapMouseEvent & EventData>();
  readonly mapContextMenu = output<MapMouseEvent & EventData>();
  readonly mapTouchStart = output<MapTouchEvent & EventData>();
  readonly mapTouchEnd = output<MapTouchEvent & EventData>();
  readonly mapTouchMove = output<MapTouchEvent & EventData>();
  readonly mapTouchCancel = output<MapTouchEvent & EventData>();
  readonly mapWheel = output<MapWheelEvent & EventData>();
  readonly moveStart = output<
    MapLibreEvent<MouseEvent | TouchEvent | WheelEvent | undefined> & EventData
  >();
  readonly move = output<
    MapLibreEvent<MouseEvent | TouchEvent | WheelEvent | undefined> & EventData
  >();
  readonly moveEnd = output<
    MapLibreEvent<MouseEvent | TouchEvent | WheelEvent | undefined> & EventData
  >();
  readonly mapDragStart = output<
    MapLibreEvent<MouseEvent | TouchEvent | undefined> & EventData
  >();
  readonly mapDrag = output<
    MapLibreEvent<MouseEvent | TouchEvent | undefined> & EventData
  >();
  readonly mapDragEnd = output<
    MapLibreEvent<MouseEvent | TouchEvent | undefined> & EventData
  >();
  readonly zoomStart = output<
    MapLibreEvent<MouseEvent | TouchEvent | WheelEvent | undefined> & EventData
  >();
  readonly zoomEvt = output<
    MapLibreEvent<MouseEvent | TouchEvent | WheelEvent | undefined> & EventData
  >();
  readonly zoomEnd = output<
    MapLibreEvent<MouseEvent | TouchEvent | WheelEvent | undefined> & EventData
  >();
  readonly rotateStart = output<
    MapLibreEvent<MouseEvent | TouchEvent | undefined> & EventData
  >();
  readonly rotate = output<
    MapLibreEvent<MouseEvent | TouchEvent | undefined> & EventData
  >();
  readonly rotateEnd = output<
    MapLibreEvent<MouseEvent | TouchEvent | undefined> & EventData
  >();
  readonly pitchStart = output<
    MapLibreEvent<MouseEvent | TouchEvent | undefined> & EventData
  >();
  readonly pitchEvt = output<
    MapLibreEvent<MouseEvent | TouchEvent | undefined> & EventData
  >();
  readonly pitchEnd = output<
    MapLibreEvent<MouseEvent | TouchEvent | undefined> & EventData
  >();
  readonly boxZoomStart = output<MapBoxZoomEvent & EventData>();
  readonly boxZoomEnd = output<MapBoxZoomEvent & EventData>();
  readonly boxZoomCancel = output<MapBoxZoomEvent & EventData>();
  readonly webGlContextLost = output<MapContextEvent & EventData>();
  readonly webGlContextRestored = output<MapContextEvent & EventData>();
  readonly mapLoad = output<Map>();
  readonly idle = output<MapLibreEvent & EventData>();
  readonly render = output<MapLibreEvent & EventData>();
  readonly mapError = output<ErrorEvent & EventData>();
  readonly data = output<MapDataEvent & EventData>();
  readonly styleData = output<MapStyleDataEvent & EventData>();
  readonly sourceData = output<MapSourceDataEvent & EventData>();
  readonly dataLoading = output<MapDataEvent & EventData>();
  readonly styleDataLoading = output<MapStyleDataEvent & EventData>();
  readonly sourceDataLoading = output<MapSourceDataEvent & EventData>();
  readonly styleImageMissing = output<MapStyleImageMissingEvent & EventData>();

  get mapInstance(): Map {
    return this.mapService.mapInstance;
  }

  readonly mapContainer =
    viewChild.required<ElementRef<HTMLDivElement>>('container');

  constructor() {
    afterNextRender(() => {
      if (this.canvasContextAttributes()?.preserveDrawingBuffer) {
        // This is to allow better interaction with the map state
        const htmlElement: HTMLElement = this.elementRef.nativeElement;
        htmlElement.setAttribute('data-cy', 'map');
        this.mapLoad.subscribe(() => {
          htmlElement.setAttribute('data-loaded', 'true');
        });
        this.idle.subscribe(() => {
          htmlElement.setAttribute('data-idle', 'true');
        });
        this.render.subscribe(() => {
          htmlElement.removeAttribute('data-idle');
        });
      }
      this.mapService.setup({
        mapOptions: {
          collectResourceTiming: this.collectResourceTiming(),
          container: this.mapContainer().nativeElement,
          crossSourceCollisions: this.crossSourceCollisions(),
          fadeDuration: this.fadeDuration(),
          minZoom: this.minZoom(),
          maxZoom: this.maxZoom(),
          minPitch: this.minPitch(),
          maxPitch: this.maxPitch(),
          style: this.mapStyle(),
          hash: this.hash(),
          interactive: this.interactive(),
          bearingSnap: this.bearingSnap(),
          pitchWithRotate: this.pitchWithRotate(),
          clickTolerance: this.clickTolerance(),
          attributionControl: this.attributionControl(),
          logoPosition: this.logoPosition(),
          canvasContextAttributes: this.canvasContextAttributes(),
          refreshExpiredTiles: this.refreshExpiredTiles(),
          maxBounds: this.maxBounds(),
          scrollZoom: this.scrollZoom(),
          boxZoom: this.boxZoom(),
          dragRotate: this.dragRotate(),
          dragPan: this.dragPan(),
          keyboard: this.keyboard(),
          doubleClickZoom: this.doubleClickZoom(),
          touchPitch: this.touchPitch(),
          touchZoomRotate: this.touchZoomRotate(),
          trackResize: this.trackResize(),
          center: this.center(),
          zoom: this.zoom(),
          bearing: this.bearing(),
          pitch: this.pitch(),
          roll: this.roll(),
          renderWorldCopies: this.renderWorldCopies(),
          maxTileCacheSize: this.maxTileCacheSize(),
          localIdeographFontFamily: this.localIdeographFontFamily(),
          transformRequest: this.transformRequest(),
          bounds: this.bounds() ? this.bounds() : this.fitBounds(),
          fitBoundsOptions: this.fitBoundsOptions(),
          locale: this.locale(),
          cooperativeGestures: this.cooperativeGestures(),
          cancelPendingTileRequestsWhileZooming:
            this.cancelPendingTileRequestsWhileZooming(),
          centerClampedToGround: this.centerClampedToGround(),
          elevation: this.elevation(),
          maplibreLogo: this.maplibreLogo(),
          maxCanvasSize: this.maxCanvasSize(),
          maxTileCacheZoomLevels: this.maxTileCacheZoomLevels(),
          pixelRatio: this.pixelRatio(),
          rollEnabled: this.rollEnabled(),
          transformCameraUpdate: this.transformCameraUpdate(),
          transformConstrain: this.transformConstrain(),
          validateStyle: this.validateStyle(),
          zoomSnap: this.zoomSnap(),
          anisotropicFilterPitch: this.anisotropicFilterPitch(),
          reduceMotion: this.reduceMotion(),
          terrainSkirtLength: this.terrainSkirtLength(),
          zoomLevelsToOverscale: this.zoomLevelsToOverscale(),
          aroundCenter: this.aroundCenter(),

          terrain: this.terrain(),
          projection: this.projection(),
        },
        mapEvents: this,
      });
      this.trackCameraOnMap();
      const cursorStyle = this.cursorStyle();
      if (cursorStyle) {
        this.mapService.changeCanvasCursor(cursorStyle);
      }
      const missingStyleImageResolver = this.missingStyleImageResolver();
      if (missingStyleImageResolver) {
        this.mapService.setMissingStyleImageResolver(missingStyleImageResolver);
      }
    });

    afterEveryRender(() => {
      this.mapService.clearMapElements();
    });
  }

  ngOnDestroy(): void {
    this.mapService.destroyMap();
  }

  /**
   * Mirrors the map's camera back into the models once it settles, so a
   * two-way binding keeps following the user's pans, rotations and zooms.
   *
   * This cannot feed back into `ngOnChanges`: that only runs for bindings the
   * parent updates, not for a model written from inside the component.
   */
  private trackCameraOnMap(): void {
    this.mapService.mapCreated$.subscribe(() => {
      this.mapService.mapInstance.on('moveend', () => {
        const map = this.mapService.mapInstance;
        this.center.set(map.getCenter().toArray());
        this.zoom.set(map.getZoom());
        this.bearing.set(map.getBearing());
        this.pitch.set(map.getPitch());
        this.roll.set(map.getRoll());
      });
    });
  }

  async ngOnChanges(changes: SimpleChanges) {
    await firstValueFrom(this.mapService.mapCreated$);
    const zoom = this.zoom();
    const bearing = this.bearing();
    const pitch = this.pitch();
    const center = this.center();
    const roll = this.roll();

    if (changes.cursorStyle && !changes.cursorStyle.isFirstChange()) {
      this.mapService.changeCanvasCursor(changes.cursorStyle.currentValue);
    }
    if (
      changes.missingStyleImageResolver &&
      !changes.missingStyleImageResolver.isFirstChange()
    ) {
      this.mapService.setMissingStyleImageResolver(
        changes.missingStyleImageResolver.currentValue ?? null
      );
    }
    if (changes.minZoom && !changes.minZoom.isFirstChange()) {
      this.mapService.updateMinZoom(changes.minZoom.currentValue);
    }
    if (changes.maxZoom && !changes.maxZoom.isFirstChange()) {
      this.mapService.updateMaxZoom(changes.maxZoom.currentValue);
    }
    if (changes.minPitch && !changes.minPitch.isFirstChange()) {
      this.mapService.updateMinPitch(changes.minPitch.currentValue);
    }
    if (changes.maxPitch && !changes.maxPitch.isFirstChange()) {
      this.mapService.updateMaxPitch(changes.maxPitch.currentValue);
    }
    if (changes.zoomSnap && !changes.zoomSnap.isFirstChange()) {
      this.mapService.updateZoomSnap(changes.zoomSnap.currentValue);
    }
    if (
      changes.anisotropicFilterPitch &&
      !changes.anisotropicFilterPitch.isFirstChange()
    ) {
      this.mapService.updateAnisotropicFilterPitch(
        changes.anisotropicFilterPitch.currentValue ?? null
      );
    }
    if (
      changes.transformConstrain &&
      !changes.transformConstrain.isFirstChange()
    ) {
      this.mapService.updateTransformConstrain(
        changes.transformConstrain.currentValue ?? null
      );
    }
    if (
      changes.renderWorldCopies &&
      !changes.renderWorldCopies.isFirstChange()
    ) {
      this.mapService.updateRenderWorldCopies(
        changes.renderWorldCopies.currentValue
      );
    }
    if (changes.scrollZoom && !changes.scrollZoom.isFirstChange()) {
      this.mapService.updateScrollZoom(changes.scrollZoom.currentValue);
    }
    if (changes.dragRotate && !changes.dragRotate.isFirstChange()) {
      this.mapService.updateDragRotate(changes.dragRotate.currentValue);
    }
    if (changes.touchPitch && !changes.touchPitch.isFirstChange()) {
      this.mapService.updateTouchPitch(changes.touchPitch.currentValue);
    }
    if (changes.touchZoomRotate && !changes.touchZoomRotate.isFirstChange()) {
      this.mapService.updateTouchZoomRotate(
        changes.touchZoomRotate.currentValue
      );
    }
    if (changes.doubleClickZoom && !changes.doubleClickZoom.isFirstChange()) {
      this.mapService.updateDoubleClickZoom(
        changes.doubleClickZoom.currentValue
      );
    }
    if (changes.keyboard && !changes.keyboard.isFirstChange()) {
      this.mapService.updateKeyboard(changes.keyboard.currentValue);
    }
    if (changes.dragPan && !changes.dragPan.isFirstChange()) {
      this.mapService.updateDragPan(changes.dragPan.currentValue);
    }
    if (changes.boxZoom && !changes.boxZoom.isFirstChange()) {
      this.mapService.updateBoxZoom(changes.boxZoom.currentValue);
    }
    if (changes.mapStyle && !changes.mapStyle.isFirstChange()) {
      this.mapService.updateStyle(changes.mapStyle.currentValue);
    }
    if (changes.maxBounds && !changes.maxBounds.isFirstChange()) {
      this.mapService.updateMaxBounds(changes.maxBounds.currentValue);
    }
    if (
      changes.fitBounds &&
      changes.fitBounds.currentValue &&
      !changes.fitBounds.isFirstChange()
    ) {
      this.mapService.fitBounds(
        changes.fitBounds.currentValue,
        this.fitBoundsOptions()
      );
    }
    if (
      changes.fitScreenCoordinates &&
      changes.fitScreenCoordinates.currentValue
    ) {
      if (
        (center || zoom || pitch || this.fitBounds()) &&
        changes.fitScreenCoordinates.isFirstChange()
      ) {
        console.warn(
          '[ngx-maplibre-gl] center / zoom / pitch / fitBounds inputs are being overridden by fitScreenCoordinates input'
        );
      }
      this.mapService.fitScreenCoordinates(
        changes.fitScreenCoordinates.currentValue,
        bearing ?? 0,
        this.movingOptions()
      );
    }
    if (
      this.centerWithPanTo() &&
      changes.center &&
      !changes.center.isFirstChange() &&
      !changes.zoom &&
      !changes.bearing &&
      !changes.pitch &&
      !changes.roll
    ) {
      this.mapService.panTo(this.center()!, this.panToOptions());
    } else if (
      (changes.center && !changes.center.isFirstChange()) ||
      (changes.zoom && !changes.zoom.isFirstChange()) ||
      (changes.bearing &&
        !changes.bearing.isFirstChange() &&
        !changes.fitScreenCoordinates) ||
      (changes.pitch && !changes.pitch.isFirstChange()) ||
      (changes.roll && !changes.roll.isFirstChange())
    ) {
      this.mapService.move(
        this.movingMethod(),
        this.movingOptions(),
        changes.zoom ? zoom : undefined,
        changes.center ? center : undefined,
        changes.bearing ? bearing : undefined,
        changes.pitch ? pitch : undefined,
        changes.roll ? roll : undefined
      );
    }
    if (changes.terrain && !changes.terrain.isFirstChange()) {
      this.mapService.setTerrain(changes.terrain.currentValue);
    }
    if (changes.projection && !changes.projection.isFirstChange()) {
      this.mapService.setProjection(changes.projection.currentValue);
    }
    if (changes.elevation && !changes.elevation.isFirstChange()) {
      this.mapService.setCenterElevation(changes.elevation.currentValue);
    }
  }
}
