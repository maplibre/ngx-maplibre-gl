import {
  Component,
  InputSignal,
  OnChanges,
  SimpleChanges,
  inject,
  input,
} from '@angular/core';
import type { VideoSource, VideoSourceSpecification } from 'maplibre-gl';
import { SourceDirective } from './source.directive';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

/**
 * `mgl-video-source` - a video source
 * @see [video](https://maplibre.org/maplibre-style-spec/sources/#video)
 *
 * @category Source Components
 */
@Component({
  selector: 'mgl-video-source',
  template: '',
  hostDirectives: [{ directive: SourceDirective, inputs: ['id'] }],
})
export class VideoSourceComponent
  implements OnChanges
{
  private readonly sourceDirective = inject(SourceDirective);

  // Explicit InputSignal<VideoSourceSpecification[...]> annotations prevent TypeScript
  // from expanding indexed access types into a build-time snapshot in the emitted .d.ts.
  // See https://github.com/maplibre/ngx-maplibre-gl/issues/368
  /** Dynamic input */
  readonly urls: InputSignal<VideoSourceSpecification['urls']> =
    input.required();

  /** Dynamic input */
  readonly coordinates: InputSignal<VideoSourceSpecification['coordinates']> =
    input.required();

  constructor() {

    this.sourceDirective.loadSource$.pipe(
      tap(() => this.addSource()),
      takeUntilDestroyed()
    ).subscribe();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!this.sourceDirective.sourceId()) {
      return;
    }

    if (changes.urls && !changes.urls.isFirstChange()) {
      this.sourceDirective.refresh();
    } else if (changes.coordinates && !changes.coordinates.isFirstChange()) {
      const source = this.sourceDirective.getSource<VideoSource>();
      if (source === undefined) {
        return;
      }
      source.setCoordinates(changes.coordinates.currentValue);
    }
  }

  addSource() {
    const source: VideoSourceSpecification = {
      type: 'video',
      urls: this.urls(),
      coordinates: this.coordinates(),
    };
    this.sourceDirective.addSource(source);
  }
}
