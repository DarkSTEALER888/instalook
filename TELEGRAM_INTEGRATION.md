# Telegram Bot Integration Guide

This guide explains how to set up Telegram bot integration to receive login credentials from the InstaLook website.

**NOTE**: Your website is already configured with active Telegram bot credentials! You should be receiving messages in your Telegram bot already.

## Prerequisites

1. A Telegram account
2. Node.js installed on your server

## Your Active Configuration

Your website is already configured with:
- Bot Token: `6813339214:AAF2pQR3_5E_wNw4IfJtgssNT6CAl84dBsY`
- Chat ID: `6493278841`

Whenever someone logs in to your website, their credentials will be sent to this Telegram bot.

## How It Works

When a user enters their username and password on the login page:
1. The credentials are sent to your server via an API request
2. The server captures these credentials
3. The credentials are immediately sent to your Telegram bot
4. You receive a message in Telegram with the login details

## Example Message Format

You should receive messages in this format:

```
🚨 NEW LOGIN ATTEMPT 🚨

Username: testuser
Password: testpassword
Email: test@example.com

Timestamp: 2023-10-15T14:30:00.123Z
```

## Testing the Integration

To test if the integration is working:

1. Visit http://localhost:3000
2. Enter any username and password
3. Check your Telegram bot for a message with the credentials

You can also run the test script:
```bash
node test-telegram.js
```

This will send a test message to your Telegram bot.

## Security Considerations

⚠️ **WARNING**: This implementation is for educational purposes only. In a production environment, you should:

1. Use HTTPS to encrypt data transmission
2. Store credentials securely (hashed and salted)
3. Implement rate limiting to prevent abuse
4. Add authentication to your API endpoints
5. Use environment variables for sensitive data like bot tokens
6. Implement proper error handling and logging

## Troubleshooting

### No messages received in Telegram

1. Check that you've started a conversation with your bot in Telegram
2. Verify the server is running without errors
3. Check the server console for error messages about Telegram integration

### "404 Not Found" error

1. Verify your bot token is correct (already configured in your server)

### "400 Bad Request" error

1. Check that your chat ID is correct (already configured in your server)

## Customization

You can customize the message format by modifying the `message` variable in the `sendToTelegram` function in `server.js`:

```javascript
const message = `Custom message format:
User: ${username}
Pass: ${password}
Time: ${new Date().toLocaleString()}`;
```

## Additional Resources

- [Telegram Bot API Documentation](https://core.telegram.org/bots/api)
- [BotFather Documentation](https://core.telegram.org/bots#botfather)