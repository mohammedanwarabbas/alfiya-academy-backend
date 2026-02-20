const AWS = require('aws-sdk');
const { awsRegion, supportEmail } = require('../config/env');

const ses = new AWS.SES({ region: awsRegion });

async function sendEmail({ to, subject, htmlMessage, textMessage }) {
  if (!supportEmail) {
    throw new Error('EMAIL_FROM is not configured in environment');
  }

  if (!htmlMessage && !textMessage) {
    throw new Error('html message content or text message content must be provided');
  }

  if(!htmlMessage) {
    htmlMessage = textMessage.replace(/\n/g, '<br>');
  }

  if(!textMessage) {
    textMessage = htmlMessage.replace(/<br\s*\/?>/g, '\n');
  }

  const params = {
    Destination: {
      ToAddresses: [to],
    },
    Message: {
      Body: {
        Html: {
          Data: htmlMessage,
        },
        Text: {
          Data: textMessage,
        },
      },
      Subject: {
        Data: subject,
      },
    },
    Source: supportEmail,
  };

  return ses.sendEmail(params).promise();
}

module.exports = { sendEmail };