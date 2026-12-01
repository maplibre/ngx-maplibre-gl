import {
  Component,
  DestroyRef,
  ElementRef,
  InputSignal,
  OnChanges,
  OnDestroy,
  OnInit,
  type SimpleChanges,
  afterNextRender,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import type { Offset, Popup, PopupOptions } from 'maplibre-gl';
import type { LngLatLikeOrPosition } from '../map/map.types';
import { MapService } from '../map/map.service';
import { MarkerComponent } from '../marker/marker.component';
import { tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { ContentStyle } from '../shared/utils/types';

/**
 * `mgl-popup` - a popup component
 * @see [Popup](https://maplibre.org/maplibre-gl-js/docs/API/classes/Popup/)
 *
 * @category Components
 *
 * @example
 * ```html
 * ...
 * <mgl-map ...>
 *   <mgl-popup [lngLat]="[-96, 37.8]" [closeOnClick]="false">
 *     <h1>Hello world !</h1>
 *   </mgl-popup>
 *   ...
 *   <mgl-marker #myMarker ...> ... </mgl-marker>
 *   <mgl-popup [marker]="myMarker"> Hello from marker ! </mgl-popup>
 * </mgl-map>
 * ```
 */
@Component({
  selector: 'mgl-popup',
  template: `
    <div #content data-cy="mgl-popup" [style]="contentStyle()">
      <ng-content />
    </div>
  `,
})
export class PopupComponent implements OnChanges, OnInit, OnDestroy {
  /** Init injection */
  private readonly destroyRef = inject(DestroyRef);
  private readonly mapService = inject(MapService);

  // Explicit InputSignal<PopupOptions[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Init input */
  readonly closeButton: InputSignal<PopupOptions['closeButton']> = input();

  /** Init input */
  readonly closeOnClick: InputSignal<PopupOptions['closeOnClick']> = input();

  /** Init input */
  readonly closeOnMove: InputSignal<PopupOptions['closeOnMove']> = input();

  /** Init input */
  readonly focusAfterOpen: InputSignal<PopupOptions['focusAfterOpen']> =
    input();

  /** Init input */
  readonly anchor: InputSignal<PopupOptions['anchor']> = input();

  /** Init input */
  readonly className: InputSignal<PopupOptions['className']> = input();

  /** Init input */
  readonly contentStyle = input<ContentStyle>();

  /** Init input */
  readonly locationOccludedOpacity: InputSignal<
    PopupOptions['locationOccludedOpacity']
  > = input();

  /**
   * Dynamic input [ngx]
   * Mutually exclusive with `lngLat`
   */
  readonly feature = input<GeoJSON.Feature<GeoJSON.Point>>();

  /** Dynamic input */
  readonly lngLat = input<LngLatLikeOrPosition>();

  /**
   * Dynamic input [ngx]
   * The targeted marker
   */
  readonly marker = input<MarkerComponent>();

  /** Dynamic input */
  readonly offset = input<Offset>();

  /** Dynamic input */
  readonly maxWidth: InputSignal<PopupOptions['maxWidth']> = input();

  /** Dynamic input */
  readonly subpixelPositioning: InputSignal<
    PopupOptions['subpixelPositioning']
  > = input();

  /** Dynamic input */
  readonly padding: InputSignal<PopupOptions['padding']> = input();

  readonly popupClose = output<void>();
  readonly popupOpen = output<void>();

  /** @hidden */
  readonly content = viewChild.required<ElementRef<HTMLDivElement>>('content');

  private popupInstance: Popup | null = null;

  constructor() {
    afterNextRender(() => {
      this.popupInstance = this.createPopup();
      this.addPopup(this.popupInstance)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe();
    });
  }

  ngOnInit() {
    if (
      (this.lngLat() && this.marker()) ||
      (this.feature() && this.lngLat()) ||
      (this.feature() && this.marker())
    ) {
      throw new Error('marker, lngLat, feature input are mutually exclusive');
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.feature && !changes.feature.isFirstChange()) {
      const newlngLat = this.getLngLat(this.lngLat(), this.feature());
      this.mapService.removePopupFromMap(this.popupInstance!);
      const popupInstanceTmp = this.createPopup();
      this.mapService.addPopupToMap(popupInstanceTmp, newlngLat);
      this.popupInstance = popupInstanceTmp;
    }

    if (changes.lngLat && !changes.lngLat.isFirstChange()) {
      this.popupInstance!.setLngLat(changes.lngLat.currentValue);
    }

    if (changes.marker && !changes.marker.isFirstChange()) {
      const previousMarker: MarkerComponent = changes.marker.previousValue;
      const previousMarkerInstance = previousMarker.markerInstance();

      if (previousMarkerInstance) {
        this.mapService.removePopupFromMarker(previousMarkerInstance);
      }

      const markerInstance = this.marker()?.markerInstance();
      if (markerInstance && this.popupInstance) {
        this.mapService.addPopupToMarker(markerInstance, this.popupInstance);
      }
    }
    if (
      changes.offset &&
      !changes.offset.isFirstChange() &&
      this.popupInstance
    ) {
      this.popupInstance.setOffset(changes.offset.currentValue);
    }

    if (
      changes.maxWidth &&
      !changes.maxWidth.isFirstChange() &&
      this.popupInstance
    ) {
      this.popupInstance.setMaxWidth(changes.maxWidth.currentValue);
    }

    if (
      changes.subpixelPositioning &&
      !changes.subpixelPositioning.isFirstChange() &&
      this.popupInstance
    ) {
      this.popupInstance.setSubpixelPositioning(
        changes.subpixelPositioning.currentValue,
      );
    }

    if (
      changes.padding &&
      !changes.padding.isFirstChange() &&
      this.popupInstance
    ) {
      this.popupInstance.setPadding(changes.padding.currentValue);
    }
  }

  ngOnDestroy(): void {
    this.removePopupFromMarker();
  }

  private createPopup() {
    return this.mapService.createPopup(
      {
        popupOptions: {
          closeButton: this.closeButton(),
          closeOnClick: this.closeOnClick(),
          closeOnMove: this.closeOnMove(),
          focusAfterOpen: this.focusAfterOpen(),
          anchor: this.anchor(),
          offset: this.offset(),
          className: this.className(),
          maxWidth: this.maxWidth(),
          subpixelPositioning: this.subpixelPositioning(),
          locationOccludedOpacity: this.locationOccludedOpacity(),
          padding: this.padding(),
        },
        popupEvents: {
          popupOpen: this.popupOpen,
          popupClose: this.popupClose,
        },
      },
      this.content().nativeElement,
    );
  }

  private addPopup(popup: Popup) {
    return this.mapService.mapCreated$.pipe(
      tap(() => {
        const lngLat = this.lngLat();
        const feature = this.feature();
        const markerInstance = this.marker()?.markerInstance();
        if (lngLat || feature) {
          this.mapService.addPopupToMap(popup, this.getLngLat(lngLat, feature));
        } else if (markerInstance) {
          this.mapService.addPopupToMarker(markerInstance, popup);
        } else {
          throw new Error(
            'mgl-popup need either lngLat/marker/feature to be set',
          );
        }
      }),
    );
  }

  removePopupFromMarker() {
    if (this.popupInstance) {
      const markerInstance = this.marker()?.markerInstance();
      if (this.lngLat() || this.feature()) {
        this.mapService.removePopupFromMap(this.popupInstance);
      } else if (markerInstance) {
        this.mapService.removePopupFromMarker(markerInstance);
      } else {
        this.mapService.removePopupFromMap(this.popupInstance);
      }
    }
    this.popupInstance = null;
  }

  getLngLat(
    lngLat: LngLatLikeOrPosition | undefined,
    feature: GeoJSON.Feature<GeoJSON.Point> | undefined,
  ): LngLatLikeOrPosition {
    if (lngLat) {
      return lngLat;
    } else if (feature) {
      return feature.geometry.coordinates;
    }
    throw new Error('lngLat or feature value is required');
  }
}
