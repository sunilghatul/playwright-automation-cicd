import path from 'node:path';
import { test, expect } from '@fixtures/baseTest';
import { fromProjectRoot } from '@utils/dataReader';
import practiceSites from '@data/practiceSites.json';

const { fileUpload } = practiceSites;
const sampleFiles = fileUpload.files.map(fromProjectRoot);

test.describe('File upload', { tag: '@external' }, () => {
  test('uploads a single file from the project', async ({ fileUploadPage }) => {
    await fileUploadPage.open();
    await fileUploadPage.upload(sampleFiles[0]);

    await expect(fileUploadPage.resultHeading).toHaveText(fileUpload.successHeading);
    await expect(fileUploadPage.uploadedFiles).toContainText(path.basename(sampleFiles[0]));
  });

  test('uploads a file created in memory (no file on disk needed)', async ({ fileUploadPage }) => {
    const { name, mimeType, content } = fileUpload.inMemoryFile;

    await fileUploadPage.open();
    await fileUploadPage.upload({ name, mimeType, buffer: Buffer.from(content) });

    await expect(fileUploadPage.resultHeading).toHaveText(fileUpload.successHeading);
    await expect(fileUploadPage.uploadedFiles).toContainText(name);
  });

  test('selects several files in a multiple-file input', async ({ multipleFileUploadPage }) => {
    await multipleFileUploadPage.open();
    await multipleFileUploadPage.fileInput.setInputFiles(sampleFiles);

    expect(await multipleFileUploadPage.selectedFileNames()).toEqual(sampleFiles.map((file) => path.basename(file)));
  });
});
