import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMaplibreWorker } from '@maplibre/ngx-maplibre-gl/config';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import { vi } from 'vitest';
import { MapComponent } from '../map/map.component';
import { PopupComponent } from '../popup/popup.component';
import { MarkerTriggerDirective } from './marker-trigger.directive';
import { MarkerComponent } from './marker.component';

@Component({
  imports: [
    MapComponent,
    MarkerComponent,
    MarkerTriggerDirective,
    PopupComponent,
  ],
  template: `
    <mgl-map [mapStyle]="{ version: 8, sources: {}, layers: [] }">
      <mgl-marker #marker [lngLat]="[0, 0]" (markerClick)="clicked($event)">
        <button mglMarkerTrigger>Show details</button>
      </mgl-marker>
      <mgl-popup [marker]="marker">Details</mgl-popup>
      <mgl-marker #plain [lngLat]="[1, 1]">Plain marker</mgl-marker>
      <mgl-popup [marker]="plain">Other details</mgl-popup>
    </mgl-map>
  `,
})
class TriggerTestComponent {
  readonly marker = viewChild.required<MarkerComponent>('marker');
  readonly plain = viewChild.required<MarkerComponent>('plain');
  readonly clicked = vi.fn();
}

describe('MarkerTriggerDirective', () => {
  const setup = async () => {
    TestBed.configureTestingModule({
      providers: [provideMaplibreWorker(workerUrl)],
    });
    const fixture = TestBed.createComponent(TriggerTestComponent);
    await fixture.whenStable();
    const host = fixture.componentInstance;
    const marker = host.marker().markerInstance()!;
    const button = marker.getElement().querySelector('button')!;
    return { host, marker, button };
  };

  it('keeps only the native button in the tab order for opted-in markers', async () => {
    const { host, marker, button } = await setup();
    expect(marker.getElement().tabIndex).toBe(-1);
    expect(button.tabIndex).toBe(0);
    expect(button.type).toBe('button');
    expect(host.plain().markerInstance()!.getElement().tabIndex).toBe(0);
  });

  it('emits the original click once and keeps MapLibre in control of the popup', async () => {
    const { host, marker, button } = await setup();
    const event = new MouseEvent('click', { bubbles: true });
    button.dispatchEvent(event);
    expect(host.clicked).toHaveBeenCalledExactlyOnceWith(event);
    expect(marker.getPopup().isOpen()).toBe(true);
    host.marker().togglePopup();
    expect(marker.getPopup().isOpen()).toBe(false);
  });

  it('respects a disabled trigger', async () => {
    const { host, marker, button } = await setup();
    button.disabled = true;
    button.click();
    expect(host.clicked).not.toHaveBeenCalled();
    expect(marker.getPopup().isOpen()).toBe(false);
  });
});
