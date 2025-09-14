# InstaLook Deployment Guide

## Deployment Options

This application can be deployed to various cloud platforms. Below are instructions for the most popular options.

## Heroku Deployment (Recommended)

Heroku is the easiest option for beginners and offers a free tier.

### Prerequisites
1. Create a Heroku account at https://signup.heroku.com/
2. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli

### Deployment Steps

1. Login to Heroku CLI:
   ```bash
   heroku login
   ```

2. Initialize Git repository (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

3. Create Heroku app:
   ```bash
   heroku create your-app-name
   ```

4. Set environment variables:
   ```bash
   heroku config:set BOT_TOKEN=6813339214:AAF2pQR3_5E_wNw4IfJtgssNT6CAl84dBsY
   heroku config:set CHAT_ID=6493278841
   ```

5. Deploy the application:
   ```bash
   git push heroku master
   ```

6. Open the application:
   ```bash
   heroku open
   ```

## Railway Deployment

Railway is a modern alternative to Heroku with a $5 credit for new users.

### Deployment Steps

1. Create a Railway account at https://railway.app/
2. Connect your GitHub repository or upload files directly
3. Add environment variables in the Railway dashboard:
   - BOT_TOKEN: 6813339214:AAF2pQR3_5E_wNw4IfJtgssNT6CAl84dBsY
   - CHAT_ID: 6493278841
4. Deploy!

## Render Deployment

Render offers a free tier for web services with automatic SSL.

### Deployment Steps

1. Create a Render account at https://render.com/
2. Create a new Web Service
3. Connect your Git repository or upload files
4. Set environment variables:
   - BOT_TOKEN: 6813339214:AAF2pQR3_5E_wNw4IfJtgssNT6CAl84dBsY
   - CHAT_ID: 6493278841
5. Set build command to `npm install`
6. Set start command to `npm start`
7. Deploy!

## Environment Variables

For security, it's recommended to use environment variables for sensitive data:

- `BOT_TOKEN` - Your Telegram bot token
- `CHAT_ID` - Your Telegram chat ID
- `PORT` - Port for the server (default: 3000)

## Scaling

- Free tiers are usually limited to 512MB RAM and 1GB disk space
- For production use, consider upgrading to a paid plan
- Implement proper error handling and logging for production

## Security Considerations

⚠️ **WARNING**: This application is for educational purposes only. Capturing and transmitting login credentials without user consent may be illegal and unethical. Only use this for legitimate security testing on systems you own or have explicit permission to test.

1. Never commit sensitive data (tokens, passwords) to Git
2. Use environment variables for configuration
3. Implement rate limiting
4. Add authentication to API endpoints
5. Use HTTPS (automatic on most platforms)

## Troubleshooting

### Common Issues

1. **Application crashes on startup**:
   - Check environment variables are set correctly
   - Verify all dependencies are installed

2. **Telegram messages not received**:
   - Ensure you've started a conversation with your bot in Telegram
   - Check the server logs for Telegram API errors

3. **404 errors**:
   - Verify file paths in server.js
   - Check that all static files are included in deployment

### Checking Logs

On Heroku:
```bash
heroku logs --tail
```

On Railway/Render:
- Check the dashboard logs section

## Custom Domain

Most platforms allow you to connect a custom domain:

1. Purchase a domain from a registrar
2. Update DNS settings to point to your deployed application
3. Configure SSL certificate (usually automatic)

## Backup and Monitoring

- Regularly backup your environment variables
- Monitor application usage and errors
- Set up alerts for downtime