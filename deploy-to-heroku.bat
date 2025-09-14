@echo off
echo InstaLook Heroku Deployment Helper
echo =================================
echo.
echo This script will help you deploy your InstaLook application to Heroku.
echo Please follow the steps below:
echo.
echo Step 1: Initializing Git repository
cd /d "c:\Users\Administrator\Desktop\New folder"
git init
git add .
git commit -m "Initial commit for Heroku deployment"
echo ✓ Git repository initialized and files committed
echo.
echo Step 2: Creating Heroku app
echo Please enter a unique name for your Heroku app (e.g., instalook-yourname):
set /p appname="App name: "
heroku create %appname%
echo ✓ Heroku app created
echo.
echo Step 3: Setting environment variables
heroku config:set BOT_TOKEN=6813339214:AAF2pQR3_5E_wNw4IfJtgssNT6CAl84dBsY
heroku config:set CHAT_ID=6493278841
echo ✓ Environment variables set
echo.
echo Step 4: Deploying to Heroku
git push heroku master
echo.
echo Deployment completed!
echo.
echo To open your application, run: heroku open
echo Your app will be available at: https://%appname%.herokuapp.com
echo.
echo Press any key to exit...
pause >nul