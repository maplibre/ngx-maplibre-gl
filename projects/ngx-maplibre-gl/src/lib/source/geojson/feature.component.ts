import {
  Component,
  InputSignal,
  forwardRef,
  OnDestroy,
  OnInit,
  input,
  model,
  inject,
} from '@angular/core';
import { GeoJSONSourceComponent } from './geojson-source.component';

/**
 * `mgl-feature` - a feature component
 * [ngx] inside {@link GeoJSONSourceComponent} only
 *
 * @category Source Components
 */
@Component({
  selector: 'mgl-feature',
  template: '',
})
export class FeatureComponent implements OnInit, OnDestroy {
  /** Init injection */
  private readonly geoJSONSourceComponent = inject<GeoJSONSourceComponent>(
    forwardRef(() => GeoJSONSourceComponent)
  );
  /** Init input */
  readonly id = model<number>(); 
  /** Init input */
  readonly geometry = input.required<GeoJSON.GeometryObject>();
  
  // Explicit InputSignal<...> annotation prevents TypeScript from expanding
  // the indexed access type into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Init input */
  readonly properties: InputSignal<
    GeoJSON.Feature<GeoJSON.GeometryObject>['properties'] | undefined
  > = input();

  private feature: GeoJSON.Feature<GeoJSON.GeometryObject>;

  ngOnInit() {
    const id = this.id();
    if (!id) {
      this.id.set(this.geoJSONSourceComponent._getNewFeatureId());
    }
    const properties = this.properties();
    this.feature = {
      type: 'Feature',
      geometry: this.geometry(),
      properties: properties ?? {},
    };
    this.feature.id = this.id();
    this.geoJSONSourceComponent._addFeature(this.feature);
  }

  ngOnDestroy(): void {
    this.geoJSONSourceComponent._removeFeature(this.feature);
  }

  updateCoordinates(coordinates: number[]) {
    (<GeoJSON.Point>this.feature.geometry).coordinates = coordinates;
    this.geoJSONSourceComponent.updateFeatureData();
  }
}
