const { contextBridge, remote } = require('electron');
const Jimp = require('jimp');
const { dialog } = remote;

contextBridge.exposeInMainWorld('electron', {
  Jimp: Jimp,
  dialog: dialog,
});
