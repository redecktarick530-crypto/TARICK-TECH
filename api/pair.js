const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try{
    const number = req.query.number;
    if(!number) return res.json({ error:'No number' });
    const { state, saveCreds } = await useMultiFileAuthState('./tmp-'+number+'-'+Date.now());
    const sock = makeWASocket({ logger: pino({ level:'silent' }), printQRInTerminal:false, auth: state, browser: ["TARICK MD","Chrome","1.0"] });
    sock.ev.on('creds.update', saveCreds);
    // Hakuna kusubiri 3 sec tena - omba Code mara moja!
    const code = await sock.requestPairingCode(number);
    res.json({ code });
  }catch(e){ res.json({ error: e.message }); }
};
