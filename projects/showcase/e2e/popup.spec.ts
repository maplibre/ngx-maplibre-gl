import { beforeEach, describe, test } from './support/fixtures';
import { E2eDriver } from './support/e2e-driver';

describe('Popup', () => {
  const { when, get, then, beforeAndAfter } = new E2eDriver();

  beforeAndAfter();

  beforeEach(async () => {
    await when.visitMapPage('/demo/popup');
    await when.waitForMapToIdle();
  });

  test('shows a popup containing "Hello world !" when the map loads', async () => {
    await then(get.mglPopup()).shouldExist();
    await then(get.mapLibrePopUpContent()).shouldHaveText('Hello world !');
  });

  test('hides the popup when its close button is clicked', async () => {
    await when.clickPopupCloseButton();
    await then(get.mglPopup()).shouldNotExist();
  });
});

describe('Marker trigger', () => {
  const { when, get, then, beforeAndAfter } = new E2eDriver();

  beforeAndAfter();

  beforeEach(async () => {
    await when.visitMapPage('/demo/set-popup');
    await then(get.markerTrigger()).shouldHaveAccessibleName(
      'Washington Monument',
    );
  });

  test('tabs directly to the button and opens the popup with Enter', async () => {
    await when.focusMap();
    await when.press('Tab');
    await then(get.markerTrigger()).shouldBeFocused();
    await when.press('Enter');
    await then(get.mglPopup()).shouldBeVisible();
  });

  test('Space opens the popup after a pointer click without scrolling', async () => {
    await when.makePageScrollable();
    await when.clickMarkerTrigger();
    await then(get.mglPopup()).shouldBeVisible();
    await when.clickMarkerTrigger();
    await then(get.mglPopup()).shouldNotExist();

    await when.focusMap();
    await when.press('Tab');
    await then(get.markerTrigger()).shouldBeFocused();
    const before = await get.scrollPosition().get();
    await when.press('Space');
    await then(get.mglPopup()).shouldBeVisible();
    await then(get.scrollPosition()).shouldEqual(before);
  });
});
