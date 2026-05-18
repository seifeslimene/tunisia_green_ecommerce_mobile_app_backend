const { Expo } = require('expo-server-sdk');

let expo = new Expo();

const pushNotification = async (tokens, content, data) => {
  let messages = [];

  for (let pushToken of tokens) {
    if (!Expo.isExpoPushToken(pushToken)) {
      console.error(`Push token ${pushToken} is not a valid Expo push token`);
      continue;
    }

    messages.push({
      to: pushToken,
      sound: 'default',
      title: content.title,
      body: content.body,
      data: { data },
    });
  }
  try {
    await expo.sendPushNotificationsAsync(messages);
  } catch (error) {
    console.error(`error sending the push notification :( ${error}`);
  }
};

module.exports = pushNotification;
