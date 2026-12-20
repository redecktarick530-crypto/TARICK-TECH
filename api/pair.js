const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');
module.exports = async (req, res) => {
  try{
    const number = req.query.number;
    if(!number) return res.json({ error:'No number' });
    const { state, saveCreds } = await useMultiFileAuthState('./tmp-'+number);
    const sock = makeWASocket({ logger: pino({ level:'silent' }), printQRInTerminal:false, auth: state, browser: ["TARICK MD","Chrome","1.0"] });
    sock.ev.on('creds.update', saveCreds);
    setTimeout(async ()=>{
      try{
        const code = await sock.requestPairingCode(number);
        res.json({ code });
      }catch(e){ res.json({ error: e.message }); }
    }, 3000);
  }catch(e){ res.json({ error: e.message }); }
};
