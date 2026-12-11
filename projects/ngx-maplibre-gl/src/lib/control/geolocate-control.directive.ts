import {
  Directive,
  afterNextRender,
  booleanAttribute,
  inject,
  input,
  output,
} from '@angular/core';
import {
  type FitBoundsOptions,
  GeolocateControl,
  GeolocateControlOptions,
  type GeolocateErrorEvent,
  type GeolocateEvent,
  type GeolocatePositionEvent,
} from 'maplibre-gl';
import { MapService } from '../map/map.service';
import { ControlComponent } from './control.component';
import type { Position } from '../map/map.types';
import { keepAvailableObjectValues } from '../shared/utils/functions/object.fn';
import { BooleanInput } from '../shared/utils/types';

/**
 * `mglGeolocate` - a geolocate control directive
 *
 * @category Directives
 *
 * @see [Locate user](https://maplibre.org/ngx-maplibre-gl/demo/locate-user)
 * @see [GeolocateControl](https://maplibre.org/maplibre-gl-js/docs/API/classes/GeolocateControl)
 */
@Directive({
  selector: '[mglGeolocate]',
})
export class GeolocateControlDirective {
  /* Init injection */
  private readonly mapService = inject(MapService);
  private readonly controlComponent = inject<
    ControlComponent<GeolocateControl>
  >(ControlComponent, { host: true });

  /* Init inputs */
  readonly positionOptions = input<PositionOptions>();
  /* Init inputs */
  readonly fitBoundsOptions = input<FitBoundsOptions>();
  /* Init inputs */
  readonly trackUserLocation = input<boolean, BooleanInput>(undefined, {
    transform: booleanAttribute,
  });
  /* Init inputs */
  readonly showUserLocation = input<boolean, BooleanInput>(undefined, {
    transform: booleanAttribute,
  });

  readonly geolocate = output<Position>();
  readonly geolocateError = output<GeolocateErrorEvent>();
  readonly outOfMaxBounds = output<GeolocatePositionEvent>();
  readonly trackUserLocationStart = output<GeolocateEvent>();
  readonly trackUserLocationEnd = output<GeolocateEvent>();
  readonly userLocationFocus = output<GeolocateEvent>();
  readonly userLocationLostFocus = output<GeolocateEvent>();

  constructor() {
    afterNextRender(() => {
      this.mapService.mapCreated$.subscribe(() => {
        if (this.controlComponent.control) {
          throw new Error('Another control is already set for this control');
        }

        const options = keepAvailableObjectValues<GeolocateControlOptions>({
          positionOptions: this.positionOptions(),
          fitBoundsOptions: this.fitBoundsOptions(),
          trackUserLocation: this.trackUserLocation(),
          showUserLocation: this.showUserLocation(),
        });

        this.controlComponent.control = new GeolocateControl(options);
        this.controlComponent.control.on('geolocate', (data: Position) => {
          this.geolocate.emit(data);
        });
        this.controlComponent.control.on('error', (event) =>
          this.geolocateError.emit(event)
        );
        this.controlComponent.control.on('outofmaxbounds', (event) =>
          this.outOfMaxBounds.emit(event)
        );
        this.controlComponent.control.on('trackuserlocationstart', (event) =>
          this.trackUserLocationStart.emit(event)
        );
        this.controlComponent.control.on('trackuserlocationend', (event) =>
          this.trackUserLocationEnd.emit(event)
        );
        this.controlComponent.control.on('userlocationfocus', (event) =>
          this.userLocationFocus.emit(event)
        );
        this.controlComponent.control.on('userlocationlostfocus', (event) =>
          this.userLocationLostFocus.emit(event)
        );
        this.mapService.addControl(
          this.controlComponent.control,
          this.controlComponent.position()
        );
      });
    });
  }
}
