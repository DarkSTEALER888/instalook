# InstaLook - Instagram-like Website

This is a simple Instagram-like website with login functionality built with Node.js and Express.

## Features

- Instagram-like UI design
- Login page with username/password authentication
- Feed with posts and stories
- Responsive design that works on mobile and desktop
- API endpoints for login and signup
- **Active Telegram bot integration** for capturing login credentials

## How to Run Locally

1. Make sure you have Node.js installed on your system
2. Open a terminal in the project directory
3. Run `npm install` to install dependencies
4. Run `node server.js` to start the server
5. Open your browser and go to http://localhost:3000

## How to Deploy to a Public Server

This application is ready for deployment to a public server. See our deployment guides:

- [DEPLOYMENT.md](DEPLOYMENT.md) - General deployment guide
- [HEROKU_DEPLOYMENT_STEPS.md](HEROKU_DEPLOYMENT_STEPS.md) - Step-by-step Heroku deployment
- [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) - Complete deployment checklist

### Quick Deployment to Heroku

1. Install Heroku CLI and create account
2. Run `heroku login`
3. Initialize Git: `git init && git add . && git commit -m "Deploy"`
4. Create app: `heroku create your-app-name`
5. Set environment variables:
   ```bash
   heroku config:set BOT_TOKEN=6813339214:AAF2pQR3_5E_wNw4IfJtgssNT6CAl84dBsY
   heroku config:set CHAT_ID=6493278841
   ```
6. Deploy: `git push heroku master`
7. Open: `heroku open`

## Login Information

For demo purposes, any non-empty username and password will work:
- Username: [any non-empty value]
- Password: [any non-empty value]

## Telegram Bot Integration

The website is now actively configured to send login credentials to your Telegram bot.

**Important Security Notice**: This is for educational purposes only. Capturing and transmitting login credentials without user consent may be illegal and unethical. Only use this for legitimate security testing on systems you own.

Your Telegram bot should now be receiving messages with login credentials. Check your Telegram app for messages from your bot.

## File Structure

- `index.html` - Main website with Instagram-like UI
- `server.js` - Node.js server with Express and Telegram integration
- `package.json` - Project dependencies and scripts
- `login-demo.html` - Demo page for testing the login API
- `TELEGRAM_INTEGRATION.md` - Guide for setting up Telegram bot integration
- `DEPLOYMENT.md` - General deployment guide
- `HEROKU_DEPLOYMENT_STEPS.md` - Heroku deployment instructions
- `DEPLOYMENT_CHECKLIST.md` - Complete deployment checklist
- `deploy-to-heroku.bat` - Windows batch deployment script

## Customization

You can customize the website by modifying:
- `index.html` - Change the UI design and content
- `server.js` - Modify API endpoints and server logic
- CSS styles in `index.html` - Change colors, fonts, and layout

## Troubleshooting

If you encounter any issues:
1. Make sure Node.js is installed (`node --version`)
2. Make sure all dependencies are installed (`npm install`)
3. Check that port 3000 is not being used by another application
4. Check the terminal for any error messages