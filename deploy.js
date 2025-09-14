// Deployment script for the InstaLook website
// This script prepares the application for deployment to a cloud platform

const fs = require('fs');
const path = require('path');

console.log('Preparing application for deployment...');

// Create a deployment package
const deploymentFiles = [
    'index.html',
    'server.js',
    'package.json'
];

console.log('Files to include in deployment:');
deploymentFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`  ✓ ${file}`);
    } else {
        console.log(`  ✗ ${file} (missing)`);
    }
});

// Create a deployment README
const deployReadme = `
# InstaLook Deployment Guide

## Deployment Options

1. **Heroku** (Recommended for beginners):
   - Free tier available
   - Easy deployment with Git
   - Automatic SSL

2. **Railway**:
   - Modern alternative to Heroku
   - Free tier with $5 credit
   - Easy deployment

3. **Render**:
   - Free tier for web services
   - Automatic SSL
   - Easy deployment from Git

4. **Vercel** (for frontend only):
   - Free tier available
   - Great for static sites

## Heroku Deployment Steps

1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Create a Heroku account: https://signup.heroku.com/
3. Login to Heroku CLI: \`heroku login\`
4. Clone this repository or copy files to a new directory
5. Initialize Git repository:
   \`\`\`
   git init
   git add .
   git commit -m "Initial commit"
   \`\`\`
6. Create Heroku app:
   \`\`\`
   heroku create your-app-name
   \`\`\`
7. Set environment variables (important for security):
   \`\`\`
   heroku config:set BOT_TOKEN=your-bot-token
   heroku config:set CHAT_ID=your-chat-id
   \`\`\`
8. Deploy:
   \`\`\`
   git push heroku master
   \`\`\`

## Environment Variables

For security, you should use environment variables for sensitive data:

- \`BOT_TOKEN\` - Your Telegram bot token
- \`CHAT_ID\` - Your Telegram chat ID

Update server.js to use environment variables:
\`\`\`
const BOT_TOKEN = process.env.BOT_TOKEN || 'your-default-token';
const CHAT_ID = process.env.CHAT_ID || 'your-default-chat-id';
\`\`\`

## Scaling

- Free tiers are usually limited to 512MB RAM and 1GB disk space
- For production use, consider upgrading to a paid plan
- Implement proper error handling and logging for production

## Security Considerations

1. Never commit sensitive data (tokens, passwords) to Git
2. Use environment variables for configuration
3. Implement rate limiting
4. Add authentication to API endpoints
5. Use HTTPS (automatic on most platforms)
`;

fs.writeFileSync('DEPLOYMENT.md', deployReadme);
console.log('✓ Created DEPLOYMENT.md');

console.log('\nDeployment preparation complete!');
console.log('Next steps:');
console.log('1. Review DEPLOYMENT.md for deployment options');
console.log('2. Choose a deployment platform');
console.log('3. Follow the instructions for your chosen platform');