const { JWT } = require('google-auth-library');

// Ye values aapke diye huye Service Account JSON se hain
const serviceAccount = {
  "client_email": "firebase-adminsdk-fbsvc@fir-app-new-apcd001.iam.gserviceaccount.com",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQDY5bOrg9rbUd9N\nxWUVe57D1VPe5sWD8fq/DwjpqTyr1vjr4uXYFgl4XDDxmsDnxtUgfv5HgAjKodLT\n5asxojTsS6wxDO3w6zfGCCTLsL3M9GRwRylxjGKz094VbvXxoKPNpqZOmyVP7gbV\nPar0KkOgMUtBAghFoGVZ9JqPQ7YzQ4FyCrgjYBay2rnLw3rffFnbEpgm0tpGH97m\nxtXdNtG3cClEji8mpfztTOwNO7DNM5qBbQ7vS6vi4gQuuPCTNtSG9C2TYHjgpQbB\n/QXbXcTMBX5RHcrmAh8Be2ZP5aG57jFssEPsNWP7hwJKXxD48UaydRgMWj8KKY4e\nZ/8zylMFAgMBAAECggEADFtY/ZjQ+duNVJTXrSSL7bQN7hSJEZSfIiedBkbeGuiJ\ng1LVbZajBBVO51M90aNjyZ3cJotDG1w8MrzfOgz3y+brXY4GUX2GtQSj9NDSBC1M\noMYetJ/e90f6QcLx3+OBgYb3HmJU+vVG58fDVHUpJ763MiU6y5190kt1Syhis6l2\nUVm8RLv0+kmI7pqPbHOubkyzQALKCeAEXvHp2DhlvlJCTVTdGBmY1rPaamQcz0cq\nuN/aWuhiGBGbWbshUZZ3YOnYdwMtqgI42st7dAc/kBq3kXtQUAs/rWiPuh/JEZNj\n/jxHj1LPPTVBHR5BLAlhj60vfjWoJ4CrK4D4Hj26rwKBgQD1+z2xMsdAIrvVyTzC\n7sHSLNRrHiHIaN7gOu5dnkBrw7HLZy7nEDW/hXM+JT10CYc5B3KgPPzupkf5Gqje\nIoK8m3p3e/YXN4QiQm3kzghUkXVe298rIOQnPJbc6JHCjDRlamGcf7NDs922VSub\nDf0uEIsZJKmBAQjnZe58gBAfwwKBgQDhuzYKHA716GBT1hOHJ942Vjem6e5NMFt6\na2ASIVb0GyQGoyuDdBWvDvvyW7GxEkAHKQTN4Xa4GsIVb5dTgcUwXVGPsPaVjSJs\nkFIVKYjHvbqGcTbZaIstHYmQCqse8IjZyCjOfee/lrsGqxBufGjses7y9F1V+lDl\nL1ezJi+dlwKBgFAl/uH/86BYMO/l1CCH/ytmZAhLFyLf2M8jJIvohoEWkJYAFu4+\n/+RZrUUwiSeH+0F/xb+kX527HHR0VVWb1RFzb6IDCBpkgm9PSdNltp0nkCDKb5rz\n6qNGQLnWJbhISsJIuWluypBiyPkiI0Uwd7BMv6X/piNcnPQY6G40pAxVAoGAG4bw\n+Bqj2GkWFiMtDnZWKtoovzoXzWHwReWCObPHHs2Qfx6217j4S/jP0KZN7QIEvNrL\nsy+jgqAAuwx4r75LhbJbl+JEr8geQo728421GGaSsIJt5eVR05aeh+pFI+jBR42Z\nLFU+Rabj99Q0lMSnJu9y/T2/hBSaeNhlIXuuotECgYBA17qWdvTflA7A/5TQynLn\nLk5gqd0VQ2Z9QDs0E8nf2323mh4j+xANIC0EIpHqffyX+QcLQfjOL0WmIU03oDgw\nkq2xOAbqOaPgzgI1+Rw6sYb2XIkaDobXiTivYWWDuq2Liay6jU0oIoI5ZWKLy3yt\nKvHJSQe1p57H+haniCOyzA==\n-----END PRIVATE KEY-----\n",
  };

async function getAccessToken() {
  const client = new JWT({
    email: serviceAccount.client_email,
    key: serviceAccount.private_key,
    scopes: ['https://www.googleapis.com/auth/firebase.messaging'],
  });

  try {
    const tokens = await client.authorize();
    console.log('\n--- AAPKA NAYA FCM ACCESS TOKEN ---');
    console.log(tokens.access_token);
    console.log('------------------------------------\n');
    console.log('Is token ko copy karein aur script.js mein FCM_ACCESS_TOKEN ki jagah paste karein.');
    console.log('Yaad rahe: Ye token 1 ghante baad expire ho jayega.');
  } catch (error) {
    console.error('Error fetching access token:', error);
  }
}

getAccessToken();