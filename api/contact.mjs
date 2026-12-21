// Server-side only. Never put a Resend key in frontend code.
const destination = 'marketing@sekurindo.co.id';
const respond = (status, body, extra = {}) => Response.json(body, {
  status, headers: {'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff', ...extra}
});
const fail = (status, error) => respond(status, {ok:false,error});
export default {
  async fetch(request) {
    if (request.method !== 'POST') return respond(405,{ok:false,error:'Metode tidak didukung.'},{Allow:'POST'});
    const origin = request.headers.get('origin');
    if (origin && origin !== new URL(request.url).origin) return fail(403,'Asal permintaan tidak valid.');
    if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return fail(415,'Format permintaan tidak valid.');
    let data;
    try {
      const reader = request.body?.getReader();
      if (!reader) return fail(400,'Data tidak valid.');
      const decoder = new TextDecoder();
      let raw = '', size = 0;
      while (true) {
        const {done,value} = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 24000) { await reader.cancel(); return fail(413,'Pesan terlalu besar.'); }
        raw += decoder.decode(value,{stream:true});
      }
      data = JSON.parse(raw + decoder.decode());
    } catch { return fail(400,'Data formulir tidak valid.'); }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return fail(400,'Data formulir tidak valid.');
    if (data.website) return fail(400,'Pengiriman tidak valid.');
    const limits = {name:120,email:254,phone:50,subject:150,message:5000};
    const values = {};
    for (const [field,max] of Object.entries(limits)) {
      const value = data[field] ?? '';
      if (typeof value !== 'string' || value.trim().length > max) return fail(400,'Mohon periksa isian formulir.');
      values[field] = value.trim();
    }
    const {name,email,phone,subject,message} = values;
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail(400,'Nama, email valid dan pesan wajib diisi.');
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !from) return fail(503,'Layanan formulir belum dikonfigurasi. Hubungi marketing@sekurindo.co.id.');
    try {
      const response = await fetch('https://api.resend.com/emails',{
        method:'POST',
        headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},
        body:JSON.stringify({
          from,to:[destination],reply_to:email,
          subject:'[Sekurindo Website] '+(subject || 'Pesan baru').replace(/[\r\n]+/g,' '),
          text:['Pesan baru dari website Sekurindo','Nama: '+name,'Email: '+email,'Telepon: '+(phone||'-'),'Subjek: '+(subject||'-'),'','Pesan:',message].join('\n')
        }),
        signal:AbortSignal.timeout(12000)
      });
      const result=await response.json().catch(()=>null);
      if (!response.ok || !result?.id) {
        console.error('Sekurindo email provider failure:',response.status, result?.name || 'unknown');
        return fail(502,'Pesan belum dapat dikirim. Silakan coba lagi atau hubungi marketing@sekurindo.co.id.');
      }
      return respond(200,{ok:true});
    } catch { return fail(502,'Terjadi gangguan pengiriman. Silakan coba lagi.'); }
  }
};
