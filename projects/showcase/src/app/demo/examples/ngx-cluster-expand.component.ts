import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  ClusterPointDirective,
  ControlComponent,
  GeoJSONSourceComponent,
  MapComponent,
  MarkersForClustersComponent,
  PointDirective,
} from '@maplibre/ngx-maplibre-gl';
import type { LngLatLike, Map } from 'maplibre-gl';

const INITIAL_CENTER: LngLatLike = [12.3, 12.2];
const INITIAL_ZOOM = 4;

/** Three groups of 2, 4 and 4 points, close enough to form one cluster of 10 at the initial zoom. */
const GROUPS: [lng: number, lat: number, count: number][] = [
  [12, 12, 2],
  [12.6, 12, 4],
  [12.3, 12.5, 4],
];

/**
 * Clicking a cluster zooms to its expansion zoom, so it splits into its
 * children: the HTML markers follow what the map renders.
 */
@Component({
  selector: 'showcase-demo',
  template: `
    <mgl-map
      [mapStyle]="'https://demotiles.maplibre.org/style.json'"
      [zoom]="initialZoom"
      [center]="initialCenter"
      [canvasContextAttributes]="{ preserveDrawingBuffer: true }"
      (mapLoad)="map = $event"
    >
      <mgl-control>
        <button
          mat-raised-button
          (click)="resetZoom()"
          data-cy="reset-zoom-button"
        >
          Reset zoom
        </button>
      </mgl-control>
      <mgl-geojson-source
        #clusterSource
        id="events"
        [data]="events"
        [cluster]="true"
      />
      <mgl-markers-for-clusters source="events">
        <ng-template mglClusterPoint let-feature>
          <button
            class="marker-cluster"
            data-cy="cluster-marker"
            (click)="expand(clusterSource, feature)"
          >
            {{ feature.properties.point_count }}
          </button>
        </ng-template>
        <ng-template mglPoint let-feature>
          <div class="marker" data-cy="point-marker">
            {{ feature.properties.name }}
          </div>
        </ng-template>
      </mgl-markers-for-clusters>
    </mgl-map>
  `,
  styleUrls: ['./examples.css', './ngx-cluster-html.component.css'],
  imports: [
    MapComponent,
    ControlComponent,
    GeoJSONSourceComponent,
    MarkersForClustersComponent,
    PointDirective,
    ClusterPointDirective,
    MatButtonModule,
  ],
})
export class NgxClusterExpandComponent {
  readonly initialCenter = INITIAL_CENTER;
  readonly initialZoom = INITIAL_ZOOM;

  map?: Map;

  readonly events: GeoJSON.FeatureCollection<GeoJSON.Point> = {
    type: 'FeatureCollection',
    features: GROUPS.flatMap(([lng, lat, count], group) =>
      Array.from({ length: count }, (_, index) => ({
        type: 'Feature' as const,
        properties: { name: `event-${group + 1}.${index + 1}` },
        geometry: {
          type: 'Point' as const,
          coordinates: [lng + index * 0.02, lat],
        },
      }))
    ),
  };

  async expand(
    source: GeoJSONSourceComponent,
    cluster: GeoJSON.Feature<GeoJSON.Point>
  ) {
    const zoom = await source.getClusterExpansionZoom(
      cluster.properties!['cluster_id']
    );
    this.map?.easeTo({
      center: cluster.geometry.coordinates as [number, number],
      zoom,
    });
  }

  resetZoom() {
    this.map?.easeTo({ center: INITIAL_CENTER, zoom: INITIAL_ZOOM });
  }
}
