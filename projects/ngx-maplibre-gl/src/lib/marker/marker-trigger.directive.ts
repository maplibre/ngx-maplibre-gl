import { Directive } from '@angular/core';

/**
 * A native button that activates its enclosing `mgl-marker`'s popup.
 * Provide visible button text or an accessible name. Use one trigger per marker.
 * @category Directives
 * @see https://www.w3.org/WAI/ARIA/apg/patterns/button/
 */
@Directive({
  selector: 'button[mglMarkerTrigger]',
  host: {
    type: 'button',
    // eslint-disable-next-line @typescript-eslint/naming-convention
    '(keypress)': 'onKeypress($event)',
  },
})
export class MarkerTriggerDirective {
  protected onKeypress(event: KeyboardEvent) {
    // MapLibre's wrapper handles keypress, but the button already generates a click.
    if (event.code === 'Enter' || event.code === 'Space') {
      event.stopPropagation();
    }
  }
}
