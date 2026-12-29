const { contextBridge, ipcRenderer } = require('electron');
const call = n => (...a) => ipcRenderer.invoke(n, ...a);
contextBridge.exposeInMainWorld('arcade', {
  view: call('view'), install: call('install'), play: call('play'), join: call('join'), remove: call('remove'), seen: call('seen'), refresh: call('refresh'), set: call('set'), getLauncher: call('get-launcher'), report: call('report'),
  onView: f => ipcRenderer.on('view', (_e, v) => f(v)), onSay: f => ipcRenderer.on('say', (_e, t) => f(t))
});
