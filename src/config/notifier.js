const db=require('./db'),{sendEmail}=require('./mailer');
const BASE=process.env.BASE_URL||'http://localhost:3000';
async function notify({userId,type,referenceId,message,subject,title,body,ctaText,ctaUrl}){
  try{
    if(userId)await db.query('INSERT INTO notifications (user_id,type,reference_id,message) VALUES ($1,$2,$3,$4)',[userId,type||'general',referenceId||null,message]);
    if(userId){const u=await db.query('SELECT email FROM users WHERE id=$1',[userId]);if(u.rows.length&&u.rows[0].email)await sendEmail({to:u.rows[0].email,subject:subject||'تحديث جديد - AliTech Electronics',title:title||'تحديث جديد',body:body||`<p>${message}</p>`,ctaText,ctaUrl});}
  }catch(e){console.error('notify:',e.message);}
}
async function notifyAdmins({type,referenceId,message,subject,title,body,ctaText,ctaUrl}){
  try{
    const a=await db.query("SELECT id,email FROM users WHERE role IN ('admin','manager')");
    for(const ad of a.rows){
      await db.query('INSERT INTO notifications (user_id,type,reference_id,message) VALUES ($1,$2,$3,$4)',[ad.id,type,referenceId||null,message]);
      if(ad.email)await sendEmail({to:ad.email,subject:subject||'تنبيه إداري - AliTech Electronics',title:title||'تنبيه جديد',body:body||`<p>${message}</p>`,ctaText,ctaUrl});
    }
  }catch(e){console.error('notifyAdmins:',e.message);}
}
module.exports={notify,notifyAdmins,BASE};