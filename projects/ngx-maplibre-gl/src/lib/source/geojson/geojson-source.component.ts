import {
  Component,
  InputSignal,
  OnChanges,
  SimpleChanges,
  NgZone,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import type { GeoJSONSource, GeoJSONSourceSpecification } from 'maplibre-gl';
import { Subject } from 'rxjs';
import { debounceTime, switchMap, tap } from 'rxjs/operators';
import { SourceDirective } from '../source.directive';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

/**
 * `mgl-geojson-source` - a geojson source component
 * @see [geojson](https://maplibre.org/maplibre-gl-js/docs/API/classes/maplibregl.GeoJSONSource/)
 *
 * @category Source Components
 *
 * @example
 * ```html
 * ...
 * <mgl-map ...>
 *   <mgl-geojson-source id="symbols-source">
 *     <mgl-feature
 *       *ngFor="let geometry of geometries"
 *       [geometry]="geometry"
 *     ></mgl-feature>
 *   </mgl-geojson-source>
 *   ...
 *   <mgl-geojson-source
 *     id="earthquakes"
 *     [data]="earthquakes"
 *     [cluster]="true"
 *     [clusterMaxZoom]="14"
 *     [clusterRadius]="50"
 *   ></mgl-geojson-source>
 * </mgl-map>
 *
 * ```
 */
@Component({
  selector: 'mgl-geojson-source',
  template: '',
  hostDirectives: [{ directive: SourceDirective, inputs: ['id'] }],
})
export class GeoJSONSourceComponent implements OnChanges {
  /** Init injections */
  private readonly sourceDirective = inject(SourceDirective);

  /** Init injection */
  private readonly ngZone = inject(NgZone);

  // Explicit InputSignal<GeoJSONSourceSpecification[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /**
   * Dynamic input
   *
   * Accepts `undefined` so an async value - a `resource` that has not resolved,
   * or an `async` pipe before its first emission - can be bound directly. Until
   * it arrives the source holds an empty feature collection.
   */
  readonly data: InputSignal<GeoJSONSourceSpecification['data'] | undefined> =
    input<GeoJSONSourceSpecification['data'] | undefined>({
      type: 'FeatureCollection',
      features: [],
    });

  /** The bound data, or an empty collection while an async value is pending. */
  private readonly resolvedData = computed<GeoJSONSourceSpecification['data']>(
    () => this.data() ?? { type: 'FeatureCollection', features: [] }
  );

  /** Dynamic input */
  readonly maxzoom: InputSignal<GeoJSONSourceSpecification['maxzoom']> =
    input();

  /** Dynamic input */
  readonly attribution: InputSignal<GeoJSONSourceSpecification['attribution']> =
    input();

  /** Dynamic input */
  readonly buffer: InputSignal<GeoJSONSourceSpecification['buffer']> = input();

  /** Dynamic input */
  readonly tolerance: InputSignal<GeoJSONSourceSpecification['tolerance']> =
    input();

  /** Dynamic input */
  readonly cluster: InputSignal<GeoJSONSourceSpecification['cluster']> =
    input();

  /** Dynamic input */
  readonly clusterRadius: InputSignal<
    GeoJSONSourceSpecification['clusterRadius']
  > = input();

  /** Dynamic input */
  readonly clusterMaxZoom: InputSignal<
    GeoJSONSourceSpecification['clusterMaxZoom']
  > = input();

  /** Dynamic input */
  readonly clusterMinPoints: InputSignal<
    GeoJSONSourceSpecification['clusterMinPoints']
  > = input();

  /** Dynamic input */
  readonly clusterProperties: InputSignal<
    GeoJSONSourceSpecification['clusterProperties']
  > = input();

  /** Dynamic input */
  readonly lineMetrics: InputSignal<GeoJSONSourceSpecification['lineMetrics']> =
    input();

  /** Dynamic input */
  readonly generateId: InputSignal<GeoJSONSourceSpecification['generateId']> =
    input();

  /** Dynamic input */
  readonly promoteId: InputSignal<GeoJSONSourceSpecification['promoteId']> =
    input();

  /** Dynamic input */
  readonly filter: InputSignal<GeoJSONSourceSpecification['filter']> = input();

  private readonly updateFeatureDataSubject = new Subject<void>();

  private readonly featureIdCounter = signal(0);

  constructor() {
    this.sourceDirective.loadSource$
      .pipe(
        tap(() =>
          this.sourceDirective.addSource(this.getGeoJSONSourceSpecification())
        ),
        switchMap(() => this.updateFeature()),
        takeUntilDestroyed()
      )
      .subscribe();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!this.sourceDirective.sourceId()) {
      return;
    }
    if (
      (changes.maxzoom && !changes.maxzoom.isFirstChange()) ||
      (changes.attribution && !changes.attribution.isFirstChange()) ||
      (changes.buffer && !changes.buffer.isFirstChange()) ||
      (changes.tolerance && !changes.tolerance.isFirstChange()) ||
      (changes.cluster && !changes.cluster.isFirstChange()) ||
      (changes.clusterRadius && !changes.clusterRadius.isFirstChange()) ||
      (changes.clusterMaxZoom && !changes.clusterMaxZoom.isFirstChange()) ||
      (changes.clusterMinPoints && !changes.clusterMinPoints.isFirstChange()) ||
      (changes.clusterProperties &&
        !changes.clusterProperties.isFirstChange()) ||
      (changes.lineMetrics && !changes.lineMetrics.isFirstChange()) ||
      (changes.generateId && !changes.generateId.isFirstChange()) ||
      (changes.promoteId && !changes.promoteId.isFirstChange()) ||
      (changes.filter && !changes.filter.isFirstChange())
    ) {
      this.sourceDirective.refresh();
    }
    if (changes.data && !changes.data.isFirstChange()) {
      const source = this.sourceDirective.getSource<GeoJSONSource>();
      if (source === undefined) {
        return;
      }
      source.setData(changes.data.currentValue);
    }
  }

  /**
   * For clustered sources, fetches the zoom at which the given cluster expands.
   * @param clusterId The value of the cluster's cluster_id property.
   */
  async getClusterExpansionZoom(clusterId: number) {
    const source = this.sourceDirective.getSource<GeoJSONSource>()!;
    return this.ngZone.run(async () => {
      return source.getClusterExpansionZoom(clusterId);
    });
  }

  /**
   * For clustered sources, fetches the children of the given cluster on the next zoom level (as an array of GeoJSON features).
   * @param clusterId The value of the cluster's cluster_id property.
   */
  async getClusterChildren(clusterId: number) {
    const source = this.sourceDirective.getSource<GeoJSONSource>()!;
    return this.ngZone.run(async () => {
      return source.getClusterChildren(clusterId);
    });
  }

  /**
   * For clustered sources, fetches the original points that belong to the cluster (as an array of GeoJSON features).
   * @param clusterId The value of the cluster's cluster_id property.
   * @param limit The maximum number of features to return.
   * @param offset The number of features to skip (e.g. for pagination).
   */
  async getClusterLeaves(clusterId: number, limit: number, offset: number) {
    const source = this.sourceDirective.getSource<GeoJSONSource>()!;
    return this.ngZone.run(async () => {
      return source.getClusterLeaves(clusterId, limit, offset);
    });
  }

  _addFeature(feature: GeoJSON.Feature<GeoJSON.GeometryObject>) {
    const collection = <GeoJSON.FeatureCollection<GeoJSON.GeometryObject>>(
      this.resolvedData()
    );
    collection.features.push(feature);
    this.updateFeatureDataSubject.next();
  }

  _removeFeature(feature: GeoJSON.Feature<GeoJSON.GeometryObject>) {
    const collection = <GeoJSON.FeatureCollection<GeoJSON.GeometryObject>>(
      this.resolvedData()
    );
    const index = collection.features.indexOf(feature);
    if (index > -1) {
      collection.features.splice(index, 1);
    }
    this.updateFeatureDataSubject.next();
  }

  updateFeatureData() {
    this.updateFeatureDataSubject.next();
  }

  _getNewFeatureId() {
    this.featureIdCounter.update((featureIdCounter) => ++featureIdCounter);
    return this.featureIdCounter();
  }

  private getGeoJSONSourceSpecification(): GeoJSONSourceSpecification {
    return {
      type: 'geojson',
      data: this.resolvedData(),
      maxzoom: this.maxzoom(),
      attribution: this.attribution(),
      buffer: this.buffer(),
      tolerance: this.tolerance(),
      cluster: this.cluster(),
      clusterRadius: this.clusterRadius(),
      clusterMaxZoom: this.clusterMaxZoom(),
      clusterMinPoints: this.clusterMinPoints(),
      clusterProperties: this.clusterProperties(),
      lineMetrics: this.lineMetrics(),
      generateId: this.generateId(),
      promoteId: this.promoteId(),
      filter: this.filter(),
    };
  }

  private updateFeature() {
    return this.updateFeatureDataSubject.pipe(debounceTime(0)).pipe(
      tap(() => {
        const source = this.sourceDirective.getSource<GeoJSONSource>();
        if (source === undefined) {
          return;
        }
        source.setData(this.resolvedData());
      })
    );
  }
}
