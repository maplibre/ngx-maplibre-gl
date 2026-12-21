import {
  Component,
  DestroyRef,
  ElementRef,
  InputSignal,
  OnChanges,
  OnDestroy,
  OnInit,
  type SimpleChanges,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  contentChild,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import type { Marker, MarkerOptions } from 'maplibre-gl';
import type { LngLatLikeOrPosition } from '../map/map.types';
import { MapService } from '../map/map.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { BooleanInput, ContentStyle } from '../shared/utils/types';
import { MarkerTriggerDirective } from './marker-trigger.directive';

/**
 * `mgl-marker` - a marker component
 * @see [Marker](https://maplibre.org/maplibre-gl-js/docs/API/classes/Marker/)
 *
 * @category Components
 *
 * @example
 * ```html
 * ...
 * <mgl-map ...>
 *   <mgl-marker #marker [lngLat]="[-66.324462890625, -16.024695711685304]">
 *     <button mglMarkerTrigger type="button">Show details</button>
 *   </mgl-marker>
 *   <mgl-popup [marker]="marker">Location details</mgl-popup>
 * </mgl-map>
 * ```
 *
 * Note: Only use this if you **really** need to use HTML/Angular component to render your symbol. These markers are slow compared to a `Layer` of symbol because they're not rendered using WebGL.
 */
@Component({
  selector: 'mgl-marker',
  template: `
    <div
      #content
      [class]="className()"
      [style]="contentStyle()"
      [attr.tabindex]="trigger() ? -1 : undefined"
    >
      <ng-content />
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
})
export class MarkerComponent implements OnChanges, OnInit, OnDestroy {
  /** Init injection */
  private readonly mapService = inject(MapService);
  private readonly destroyRef = inject(DestroyRef);

  // Explicit InputSignal<MarkerOptions[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Init inputs */
  readonly offset: InputSignal<MarkerOptions['offset']> = input();
  readonly anchor: InputSignal<MarkerOptions['anchor']> = input();
  readonly clickTolerance: InputSignal<MarkerOptions['clickTolerance']> =
    input();
  readonly color: InputSignal<MarkerOptions['color']> = input();
  readonly scale: InputSignal<MarkerOptions['scale']> = input();
  readonly opacity: InputSignal<MarkerOptions['opacity']> = input();
  readonly opacityWhenCovered: InputSignal<
    MarkerOptions['opacityWhenCovered']
  > = input();
  readonly subpixelPositioning: InputSignal<
    MarkerOptions['subpixelPositioning']
  > = input();
  /** Dynamic input */
  readonly feature = input<GeoJSON.Feature<GeoJSON.Point>>();
  readonly lngLat = input<LngLatLikeOrPosition>();
  readonly draggable: InputSignal<MarkerOptions['draggable']> = input();
  readonly popupShown = input<boolean, BooleanInput>(undefined, {
    transform: booleanAttribute,
  });
  readonly className = input<string>();
  readonly contentStyle = input<ContentStyle>();
  readonly pitchAlignment: InputSignal<MarkerOptions['pitchAlignment']> =
    input();
  readonly rotationAlignment: InputSignal<MarkerOptions['rotationAlignment']> =
    input();
  readonly rotation: InputSignal<MarkerOptions['rotation']> = input();

  /** Original click, including native keyboard activation. */
  readonly markerClick = output<MouseEvent>();
  readonly markerDragStart = output<Marker>();
  readonly markerDragEnd = output<Marker>();
  readonly markerDrag = output<Marker>();

  readonly content = viewChild.required<ElementRef<HTMLDivElement>>('content');
  protected readonly trigger = contentChild(MarkerTriggerDirective, {
    read: ElementRef<HTMLButtonElement>,
  });

  readonly markerInstance = signal<Marker | null>(null);

  constructor() {
    afterNextRender(() => {
      this.mapService.mapCreated$
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          const marker = this.mapService.addMarker({
            markersOptions: {
              element: this.content().nativeElement,
              feature: this.feature(),
              lngLat: this.lngLat(),
              offset: this.offset(),
              anchor: this.anchor(),
              color: this.color(),
              scale: this.scale(),
              draggable: !!this.draggable(),
              clickTolerance: this.clickTolerance(),
              rotation: this.rotation(),
              rotationAlignment: this.rotationAlignment(),
              pitchAlignment: this.pitchAlignment(),
              opacity: this.opacity(),
              opacityWhenCovered: this.opacityWhenCovered(),
              subpixelPositioning: this.subpixelPositioning(),
            },
            markersEvents: {
              markerDragStart: this.markerDragStart,
              markerDrag: this.markerDrag,
              markerDragEnd: this.markerDragEnd,
            },
          });
          const click = marker.on('click', ({ originalEvent }) =>
            this.onMarkerClick(marker, originalEvent),
          );
          this.destroyRef.onDestroy(() => click.unsubscribe());
          this.markerInstance.set(marker);
        });
    });
  }

  ngOnDestroy(): void {
    this.removeMarker();
  }

  ngOnInit() {
    if (this.feature() && this.lngLat()) {
      throw new Error('feature and lngLat input are mutually exclusive');
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    const markerInstance = this.markerInstance()!;
    if (changes.lngLat && !changes.lngLat.isFirstChange()) {
      markerInstance.setLngLat(changes.lngLat.currentValue);
    }

    if (changes.feature && !changes.feature.isFirstChange()) {
      markerInstance.setLngLat(
        changes.feature.currentValue.geometry.coordinates,
      );
    }
    if (changes.draggable && !changes.draggable.isFirstChange()) {
      markerInstance.setDraggable(!!changes.draggable.currentValue);
    }
    if (changes.popupShown && !changes.popupShown.isFirstChange()) {
      changes.popupShown.currentValue
        ? markerInstance.getPopup().addTo(this.mapService.mapInstance)
        : markerInstance.getPopup().remove();
    }
    if (changes.pitchAlignment && !changes.pitchAlignment.isFirstChange()) {
      markerInstance.setPitchAlignment(changes.pitchAlignment.currentValue);
    }
    if (
      changes.rotationAlignment &&
      !changes.rotationAlignment.isFirstChange()
    ) {
      markerInstance.setRotationAlignment(
        changes.rotationAlignment.currentValue,
      );
    }
    if (changes.rotation && !changes.rotation.isFirstChange()) {
      markerInstance.setRotation(changes.rotation.currentValue);
    }
  }

  private onMarkerClick(marker: Marker, event: MouseEvent) {
    const button = this.trigger()?.nativeElement;
    // MapLibre can reject a keyboard click based on the last pointer position.
    // Toggle directly and keep the map from handling the same click twice.
    if (
      event.detail === 0 &&
      button &&
      event.composedPath().includes(button) &&
      marker.getPopup()
    ) {
      event.stopPropagation();
      marker.togglePopup();
    }
    this.markerClick.emit(event);
  }

  removeMarker() {
    this.mapService.removeMarker(this.markerInstance()!);
    this.markerInstance.set(null);
  }

  togglePopup() {
    this.markerInstance()!.togglePopup();
  }
}
