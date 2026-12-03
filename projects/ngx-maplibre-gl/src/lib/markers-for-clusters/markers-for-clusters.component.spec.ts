import { createSpyObj, type SpyObj } from '../../testing/spy-obj';
import { Component, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideMaplibreWorker } from '@maplibre/ngx-maplibre-gl/config';
import {
  Evented,
  type GeoJSONSource,
  type MapGeoJSONFeature,
  type StyleSpecification,
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import { firstValueFrom, NEVER, of } from 'rxjs';
import { MapComponent } from '../map/map.component';
import { MapService } from '../map/map.service';
import {
  ClusterPointDirective,
  MarkersForClustersComponent,
  PointDirective,
} from './markers-for-clusters.component';

@Component({
  imports: [
    MapComponent,
    MarkersForClustersComponent,
    ClusterPointDirective,
    PointDirective,
  ],
  providers: [provideMaplibreWorker(workerUrl)],
  template: `
    <mgl-map
      style="width: 320px; height: 240px"
      [mapStyle]="style"
      [center]="[12.3, 12.2]"
      [zoom]="4"
    >
      <mgl-markers-for-clusters source="events">
        <ng-template mglClusterPoint let-feature>
          <button [attr.data-marker-id]="feature.properties.cluster_id">
            {{ feature.properties.point_count }}
          </button>
        </ng-template>
        <ng-template mglPoint let-feature>
          <button [attr.data-marker-id]="feature.properties.name">{{ feature.properties.name }}</button>
        </ng-template>
      </mgl-markers-for-clusters>
    </mgl-map>
  `,
})
class ClusterTestComponent {
  readonly markers = viewChild.required(MarkersForClustersComponent);
  readonly style: StyleSpecification = {
    version: 8,
    sources: {
      events: {
        type: 'geojson',
        cluster: true,
        data: {
          type: 'FeatureCollection',
          features: [
            [12, 12, 2],
            [12.6, 12, 4],
            [12.3, 12.5, 4],
          ].flatMap(([lng, lat, count], group) =>
            Array.from({ length: count }, (_, index) => ({
              type: 'Feature' as const,
              properties: { name: `event-${group}-${index}` },
              geometry: {
                type: 'Point' as const,
                coordinates: [lng + index * 0.02, lat],
              },
            })),
          ),
        },
      },
    },
    layers: [],
  };
}

const getMapServiceStub = (mapInstance?: Evented) =>
  createSpyObj<MapService>([], {
    mapInstance,
    mapCreated$: mapInstance ? of(undefined) : NEVER,
    mapLoaded$: NEVER,
  });

describe('MarkersForClustersComponent', () => {
  let mapServiceStub: SpyObj<MapService>;
  let fixture: ComponentFixture<MarkersForClustersComponent>;
  let component: MarkersForClustersComponent;

  const setup = async (mapInstance?: Evented) => {
    mapServiceStub = getMapServiceStub(mapInstance);

    await TestBed.configureTestingModule({
      imports: [MarkersForClustersComponent],
      providers: [{ provide: MapService, useValue: mapServiceStub }],
    }).compileComponents();

    fixture = TestBed.createComponent(MarkersForClustersComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('source', 'earthquakes');
  };

  it('should replace a parent cluster when its children render after the camera stops', async () => {
    const cluster = (id: number): GeoJSON.Feature<GeoJSON.Point> => ({
      type: 'Feature',
      id,
      geometry: { type: 'Point', coordinates: [0, 0] },
      properties: { cluster: true },
    });
    const parent = [cluster(1)];
    const children = [cluster(2), cluster(3), cluster(4)];
    let rendered = parent;
    class ClusterMap extends Evented {
      getLayer = () => ({});
      isSourceLoaded = () => true;
      queryRenderedFeatures = () => rendered;
    }
    const map = new ClusterMap();
    await setup(map);
    fixture.detectChanges();

    const sourceData = { sourceId: 'earthquakes', sourceDataType: 'content' };
    map.fire('data', sourceData);
    map.fire('sourcedata', sourceData);
    map.fire('render');
    expect(component.clusterPoints()).toEqual(parent);

    map.fire('moveend');
    map.fire('render');
    map.fire('data', sourceData);
    map.fire('sourcedata', sourceData);
    rendered = children;
    map.fire('render');
    expect(component.clusterPoints()).toEqual(children);
  });

  it('should keep working without options', async () => {
    await setup();

    expect(component.markerOptions()).toEqual({});
    expect(component.clusterOptions()).toEqual({});
  });

  it('should apply markerOptions to points and clusterMarkerOptions as override', async () => {
    await setup();
    fixture.componentRef.setInput('markerOptions', {
      offset: [1, 2],
      anchor: 'top',
    });
    fixture.componentRef.setInput('clusterMarkerOptions', { anchor: 'bottom' });

    expect(component.markerOptions()).toEqual({ offset: [1, 2], anchor: 'top' });
    expect(component.clusterOptions()).toEqual({
      offset: [1, 2],
      anchor: 'bottom',
    });
  });

  it('should keep markerOptions when only clusterMarkerOptions is set', async () => {
    await setup();
    fixture.componentRef.setInput('markerOptions', { offset: [1, 2] });
    fixture.componentRef.setInput('clusterMarkerOptions', { anchor: 'bottom' });

    expect(component.markerOptions()).toEqual({ offset: [1, 2] });
    expect(component.clusterOptions()).toEqual({
      offset: [1, 2],
      anchor: 'bottom',
    });
  });
});

describe('HTML cluster markers on a MapLibre map', () => {
  it('should match the rendered layer when expanding to subclusters, expanding to points and zooming out', async () => {
    const fixture = TestBed.createComponent(ClusterTestComponent);
    fixture.detectChanges();
    const service = fixture.debugElement
      .query(By.directive(MapComponent))
      .injector.get(MapService);
    await firstValueFrom(service.mapLoaded$);
    const map = service.mapInstance;
    const layers = [fixture.componentInstance.markers().layerId];

    const expectMarkersAtCounts = async (expectedCounts: number[]) => {
      for (;;) {
        await map.once('render');
        const features = map.queryRenderedFeatures({ layers });
        const counts = features
          .map(({ properties }) => properties.point_count ?? 1)
          .sort((left, right) => left - right);
        if (counts.join(',') !== expectedCounts.join(',')) continue;

        fixture.detectChanges();
        const buttons = (fixture.nativeElement as HTMLElement)
          .querySelectorAll<HTMLButtonElement>('button[data-marker-id]');
        expect(Array.from(buttons, (button) => button.dataset.markerId).sort()).toEqual(
          features
            .map(({ properties }) => String(properties.cluster_id ?? properties.name))
            .sort(),
        );
        return features;
      }
    };
    const expand = async (cluster: MapGeoJSONFeature) => {
      const source = map.getSource<GeoJSONSource>('events')!;
      const zoom = await source.getClusterExpansionZoom(cluster.properties.cluster_id);
      const [lng, lat] = (cluster.geometry as GeoJSON.Point).coordinates;
      map.easeTo({ center: [lng, lat], zoom, duration: 100 });
    };

    const [parent] = await expectMarkersAtCounts([10]);
    await expand(parent);
    const children = await expectMarkersAtCounts([2, 4, 4]);
    await expand(children.find(({ properties }) => properties.point_count === 2)!);
    await expectMarkersAtCounts([1, 1]);
    map.easeTo({ center: [12.3, 12.2], zoom: 4, duration: 100 });
    await expectMarkersAtCounts([10]);
  });
});
