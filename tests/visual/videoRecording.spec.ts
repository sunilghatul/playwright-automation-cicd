import { test, expect } from '@fixtures/baseTest';
import { OrangeHrmContactPage } from '@pages/practice/OrangeHrmContactPage';
import practiceSites from '@data/practiceSites.json';

const { videoSize } = practiceSites.orangeHrm;

// The config already keeps a video for every failed test (video: 'retain-on-failure').
// This shows how to record one explicitly with a custom context, and attach it to the report.

test('records a video of a session and attaches it to the report', { tag: '@external' }, async ({ browser }, testInfo) => {
  const context = await browser.newContext({
    recordVideo: { dir: testInfo.outputPath('videos'), size: videoSize },
  });
  const page = await context.newPage();
  const orangeHrmPage = new OrangeHrmContactPage(page);

  await orangeHrmPage.open();
  await expect(orangeHrmPage.logo).toBeVisible();

  await context.close(); // the video file is finished when the context closes
  const videoPath = await page.video()!.path();
  await testInfo.attach('session-video', { path: videoPath, contentType: 'video/webm' });
});
