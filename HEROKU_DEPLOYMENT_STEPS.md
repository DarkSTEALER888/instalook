# Heroku Deployment Steps

Follow these exact steps to deploy your InstaLook application to Heroku:

## Step 1: Install Heroku CLI

1. Download Heroku CLI from: https://devcenter.heroku.com/articles/heroku-cli
2. Install it on your computer
3. Restart your command prompt/terminal after installation

## Step 2: Create Heroku Account

1. Go to https://signup.heroku.com/
2. Create a free account
3. Verify your email address

## Step 3: Login to Heroku CLI

Open a new command prompt/terminal and run:
```bash
heroku login
```

This will open a browser window where you need to login to your Heroku account.

## Step 4: Prepare Your Application

Make sure all files are ready (they already are in your folder):
- server.js
- index.html
- package.json
- app.json
- .gitignore

## Step 5: Initialize Git Repository

Run these commands in your project folder:
```bash
cd "c:\Users\Administrator\Desktop\New folder"
git init
git add .
git commit -m "Initial commit for Heroku deployment"
```

## Step 6: Create Heroku App

Run this command:
```bash
heroku create instalook-yourname
```
(Replace "yourname" with something unique)

## Step 7: Set Environment Variables

Run these commands to set your Telegram credentials:
```bash
heroku config:set BOT_TOKEN=6813339214:AAF2pQR3_5E_wNw4IfJtgssNT6CAl84dBsY
heroku config:set CHAT_ID=6493278841
```

## Step 8: Deploy to Heroku

Run this command:
```bash
git push heroku master
```

## Step 9: Open Your Application

After deployment is complete, run:
```bash
heroku open
```

Or note the URL provided after deployment and open it in your browser.

## Troubleshooting

If you encounter any issues:

1. **Check logs**:
   ```bash
   heroku logs --tail
   ```

2. **Verify environment variables**:
   ```bash
   heroku config
   ```

3. **Restart the application**:
   ```bash
   heroku restart
   ```

## Important Notes

⚠️ **WARNING**: This application is for educational purposes only. Capturing and transmitting login credentials without user consent may be illegal and unethical. Only use this for legitimate security testing on systems you own or have explicit permission to test.

After deployment, your application will be accessible via a public URL like:
https://instalook-yourname.herokuapp.com

And Telegram integration will work from anywhere in the world!