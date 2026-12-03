import { beforeEach, describe, test } from './support/fixtures';
import { E2eDriver } from './support/e2e-driver';

describe('Expand HTML clusters', () => {
  const { when, get, then, beforeAndAfter } = new E2eDriver();

  beforeAndAfter();

  beforeEach(async () => {
    await when.visitMapPage('/demo/ngx-cluster-expand');
    await when.waitForMapToIdle();
    await then(get.markerLabels()).shouldEqual(['10']);
  });

  test('replaces a cluster marker with its children once the map zooms in', async () => {
    await when.clickClusterMarker(10);

    await then(get.markerLabels()).shouldEqual(['2', '4', '4']);
  });

  test('replaces a cluster marker with its points once the map zooms in', async () => {
    await when.clickClusterMarker(10);
    await then(get.markerLabels()).shouldEqual(['2', '4', '4']);

    await when.clickClusterMarker(2);

    await then(get.markerLabels()).shouldEqual(['event-1.1', 'event-1.2']);
  });

  test('replaces the children with their parent cluster once the map zooms back out', async () => {
    await when.clickClusterMarker(10);
    await then(get.markerLabels()).shouldEqual(['2', '4', '4']);

    await when.clickResetZoomButton();

    await then(get.markerLabels()).shouldEqual(['10']);
  });
});
