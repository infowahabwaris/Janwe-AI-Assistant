const { app, BrowserWindow, Tray, Menu, ipcMain } = require('electron')
const path = require('path')
const { spawn } = require('child_process')
const http = require('http')

let mainWindow
let tray
let backendProcess
let ollamaProcess

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    },
    // icon: path.join(__dirname, 'icon.ico')
  })

  // Load the Next.js dev server or production build
  const startUrl = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:3001'
    : `file://${path.join(__dirname, '../frontend/out/index.html')}`
  
  mainWindow.loadURL(startUrl)
  
  // Custom title bar controls
  ipcMain.on('window-minimize', () => mainWindow.minimize())
  ipcMain.on('window-maximize', () => {
    if (mainWindow.isMaximized()) mainWindow.unmaximize()
    else mainWindow.maximize()
  })
  ipcMain.on('window-close', () => app.quit())
}

function startServices() {
  // Start Ollama
  ollamaProcess = spawn('ollama', ['serve'], {
    detached: true,
    stdio: 'ignore'
  })
  
  // Start Backend
  backendProcess = spawn('python', ['main.py'], {
    cwd: path.join(__dirname, '../backend'),
    detached: false,
    stdio: 'pipe'
  })
  
  backendProcess.stdout.on('data', (data) => {
    console.log(`Backend: ${data}`)
  })
  
  backendProcess.stderr.on('data', (data) => {
    console.error(`Backend Error: ${data}`)
  })
}

function createTray() {
  // tray = new Tray(path.join(__dirname, 'icon.ico'))
  // const contextMenu = Menu.buildFromTemplate([
  //   { label: 'Show JANWE', click: () => mainWindow.show() },
  //   { label: 'Hide', click: () => mainWindow.hide() },
  //   { type: 'separator' },
  //   { label: 'Exit', click: () => app.quit() }
  // ])
  // tray.setToolTip('JANWE AI Assistant')
  // tray.setContextMenu(contextMenu)
  
  // tray.on('double-click', () => mainWindow.show())
}

app.whenReady().then(() => {
  // createTray()
  createWindow()
  // startServices() // Handled by JANWE.bat for now
})

app.on('window-all-closed', (e) => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('before-quit', () => {
  if (backendProcess) backendProcess.kill()
  if (ollamaProcess) process.kill(-ollamaProcess.pid)
})
