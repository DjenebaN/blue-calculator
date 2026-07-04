/* main.js → opens a window */

const { app, BrowserWindow } = require("electron")

/* go get Electron / take only these two tools / take only these two tools */
/* “Open my toolbox and give me the app controller and window maker” */

/* “Whenever the app starts, do these steps to create a window” */
function createWindow() { /*we are going to build a “browser window” (your app screen)*/
    const window = new BrowserWindow({
        width: 350,
        height: 600
    })

    window.loadFile("index.html") /*Now we tell the window what to display: Open index.html inside this window. So your HTML becomes your app UI*/
}

app.whenReady().then(createWindow) /* wait until Electron is fully loaded then run your function. When the app is ready, open the window */
