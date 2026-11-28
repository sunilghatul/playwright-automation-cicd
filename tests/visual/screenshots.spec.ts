import fs from 'node:fs';
import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { orangeHrm } = practiceSites;

// Screenshots are written to the test's own output folder and attached to the HTML report.

test.describe('Screenshots', { tag: '@external' }, () => {
  test.beforeEach(async ({ orangeHrmContactPage }) => {
    await orangeHrmContactPage.open();
  });

  test('captures the visible page, the full page and a clipped area', async ({ page }, testInfo) => {
    const shots = {
      'visible-page.png': {},
      'full-page.png': { fullPage: true },
      'clipped-area.png': { clip: orangeHrm.screenshotClip },
    };

    for (const [fileName, options] of Object.entries(shots)) {
      const filePath = testInfo.outputPath(fileName);
      await page.screenshot({ path: filePath, ...options });
      await testInfo.attach(fileName, { path: filePath, contentType: 'image/png' });
      expect(fs.statSync(filePath).size).toBeGreaterThan(0);
    }
  });

  test('captures a single element as PNG and as JPEG', async ({ orangeHrmContactPage }, testInfo) => {
    const pngPath = testInfo.outputPath('logo.png');
    const jpegPath = testInfo.outputPath('logo.jpg');

    await orangeHrmContactPage.logo.screenshot({ path: pngPath });
    await orangeHrmContactPage.logo.screenshot({ path: jpegPath, type: 'jpeg', quality: 100 });

    await testInfo.attach('logo.png', { path: pngPath, contentType: 'image/png' });
    await testInfo.attach('logo.jpg', { path: jpegPath, contentType: 'image/jpeg' });
    expect(fs.statSync(pngPath).size).toBeGreaterThan(0);
    expect(fs.statSync(jpegPath).size).toBeGreaterThan(0);
  });
});
