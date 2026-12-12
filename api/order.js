// Vercel Serverless Function: Telegram bot token is read only on the server.
const rateLimit = new Map();
const esc = (s='') => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
module.exports = async function handler(req, res) {
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'POST') return res.status(405).json({success:false,error:'Method not allowed'});
  const ip = (req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const now = Date.now(), prev = rateLimit.get(ip) || 0;
  if (now - prev < 8000) return res.status(429).json({success:false,error:'Juda tez yuborildi. Biroz kuting.'});
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return res.status(500).json({success:false,error:'Serverda Telegram sozlamalari kiritilmagan.'});
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    if (body.website) return res.status(400).json({success:false,error:'Invalid request'});
    const name = String(body.name||'').trim(), phone=String(body.phone||'').trim(), address=String(body.address||'').trim();
    const payment=String(body.payment||'').trim(), note=String(body.note||'').trim();
    if (name.length<3 || name.length>80 || !/^[+0-9()\-\s]{7,22}$/.test(phone) || address.length<5 || address.length>180) return res.status(400).json({success:false,error:'Ma’lumotlarni to‘g‘ri kiriting.'});
    if (!Array.isArray(body.items) || body.items.length<1 || body.items.length>36) return res.status(400).json({success:false,error:'Buyurtma tarkibi noto‘g‘ri.'});
    let lines=[], total=0;
    for (const item of body.items) {
      const title=String(item.name||'').slice(0,100), qty=Number(item.quantity), price=Number(item.price);
      if (!title || !Number.isInteger(qty) || qty<1 || qty>20 || !Number.isSafeInteger(price) || price<1 || price>100000000) return res.status(400).json({success:false,error:'Mahsulot ma’lumotlari noto‘g‘ri.'});
      total += qty*price;
      if (total>500000000) return res.status(400).json({success:false,error:'Buyurtma summasi limitdan oshdi.'});
      lines.push(`${lines.length+1}. <b>${esc(title)}</b>\n   Soni: ${qty} ta\n   Narxi: ${new Intl.NumberFormat('uz-UZ').format(price*qty)} so‘m`);
    }
    if (Number(body.total)!==total) return res.status(400).json({success:false,error:'Umumiy summa mos kelmadi.'});
    const message = `🛍 <b>YANGI BUYURTMA — TABLOX</b>\n\n👤 Mijoz: ${esc(name)}\n📞 Telefon: ${esc(phone)}\n📍 Manzil: ${esc(address)}\n💳 To‘lov: ${esc(payment.slice(0,40))}\n\n📦 <b>BUYURTMA:</b>\n${lines.join('\n\n')}\n\n💰 <b>Umumiy summa: ${new Intl.NumberFormat('uz-UZ').format(total)} so‘m</b>\n\n📝 Izoh: ${esc(note.slice(0,300) || 'Yo‘q')}`;
    const tg = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({chat_id:TELEGRAM_CHAT_ID,text:message,parse_mode:'HTML',disable_web_page_preview:true})
    });
    const result = await tg.json();
    if (!tg.ok || !result.ok) return res.status(502).json({success:false,error:'Telegram xabarni qabul qilmadi.'});
    rateLimit.set(ip, now);
    return res.status(200).json({success:true});
  } catch (error) {
    return res.status(500).json({success:false,error:'Server xatosi. Keyinroq urinib ko‘ring.'});
  }
};