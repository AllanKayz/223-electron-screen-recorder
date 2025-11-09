const imageInput = document.getElementById('imageInput');
const outputFormat = document.getElementById('outputFormat');
const convertBtn = document.getElementById('convertBtn');
const message = document.getElementById('message');

const { Jimp, dialog } = window.electron;

convertBtn.addEventListener('click', async () => {
  if (imageInput.files.length === 0) {
    message.textContent = 'Please select an image file.';
    return;
  }

  const imagePath = imageInput.files[0].path;
  const format = outputFormat.value;

  try {
    const image = await Jimp.read(imagePath);

    const { filePath } = await dialog.showSaveDialog({
      buttonLabel: 'Save Image',
      defaultPath: `converted-image.${format}`,
      filters: [
        { name: 'Images', extensions: [format] }
      ]
    });

    if (filePath) {
      await image.writeAsync(filePath);
      message.textContent = 'Image converted successfully!';
    }
  } catch (error) {
    console.error(error);
    message.textContent = 'Error converting image. See console for details.';
  }
});
