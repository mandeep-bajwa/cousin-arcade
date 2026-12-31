const { contextBridge, ipcRenderer } = require('electron');
const call = n => (...a) => ipcRenderer.invoke(n, ...a);
contextBridge.exposeInMainWorld('arcade', {
  view: call('view'), install: call('install'), play: call('play'), join: call('join'), remove: call('remove'), seen: call('seen'), refresh: call('refresh'), set: call('set'), getLauncher: call('get-launcher'), report: call('report'), friends: call('friends'), friendsSave: call('friends-save'), copy: call('copy'),
  onView: f => ipcRenderer.on('view', (_e, v) => f(v)), onDoing: f => ipcRenderer.on('doing', (_e, s) => f(s)), onSay: f => ipcRenderer.on('say', (_e, t) => f(t))
});
