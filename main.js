const { app, BrowserWindow, Menu, shell } = require('electron');

const ONLINE_URL = 'https://claude.ai/artifact/Gk2pnXifZhXFcSkmLWYCTC';

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 820, minWidth: 380, minHeight: 600,
    title: 'Darkman Accounting Pro',
    backgroundColor: '#0d0d12',
    autoHideMenuBar: true,
    webPreferences: { partition: 'persist:darkman' }
  });
  Menu.setApplicationMenu(null);
  win.loadURL(ONLINE_URL);

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\/([a-z0-9-]+\.)*(claude\.ai|anthropic\.com)\//.test(url)) return { action: 'allow' };
    if (/^https:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('did-fail-load', (e, code, desc, url, isMain) => {
    if (!isMain || code === -3) return;
    const page = '<body dir="rtl" style="background:#0d0d12;color:#eee;font-family:Tahoma;text-align:center;padding-top:20vh"><h2>اتصال به اینترنت برقرار نشد</h2><p>اینترنت را بررسی کنید و برنامه را دوباره باز کنید.</p></body>';
    win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(page));
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
