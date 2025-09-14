// Test script to verify Telegram integration
const https = require('https');

// Your Telegram bot credentials
const BOT_TOKEN = '6813339214:AAF2pQR3_5E_wNw4IfJtgssNT6CAl84dBsY';
const CHAT_ID = '6493278841';

// Test message
const message = "✅ Telegram integration test successful! This is a test message from the InstaLook website.";
const encodedMessage = encodeURIComponent(message);
const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodedMessage}`;

console.log('Testing Telegram integration...');
console.log('Bot Token:', BOT_TOKEN);
console.log('Chat ID:', CHAT_ID);
console.log('Sending test message...');

// Send the request
https.get(url, (res) => {
    console.log(`Status Code: ${res.statusCode}`);
    if (res.statusCode === 200) {
        console.log('✅ Test message sent to Telegram successfully!');
        console.log('Check your Telegram bot for the message.');
    } else {
        console.log('❌ Failed to send test message to Telegram');
        console.log('Response status:', res.statusCode);
    }
}).on('error', (err) => {
    console.error('Error sending to Telegram:', err.message);
});