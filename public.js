const sbReady = window.supabase && window.SUPABASE_URL && !window.SUPABASE_URL.includes("YOUR-PROJECT");
const db = sbReady ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY) : null;
document.getElementById('year').textContent = new Date().getFullYear();
const courseSelect = document.getElementById('courseSelect');
async function loadCourses(){
  if(!db){courseSelect.innerHTML='<option value="">Website setup is pending</option>';return;}
  const {data,error}=await db.from('courses').select('id,name,fee,duration').eq('is_active',true).order('sort_order');
  if(error){courseSelect.innerHTML='<option value="">Courses temporarily unavailable</option>';return;}
  courseSelect.innerHTML='<option value="">Choose a course</option>'+data.map(c=>`<option value="${c.id}">${escapeHtml(c.name)} — ${c.fee==null?'Contact institute':'₹'+Number(c.fee).toLocaleString('en-IN')}</option>`).join('');
  document.getElementById('courseList').innerHTML=data.map(c=>`<article class="course-card"><div class="course-icon">💻</div><h3>${escapeHtml(c.name)}</h3><p>${escapeHtml(c.duration||'Duration to be confirmed')}</p><p><b>${c.fee==null?'Contact institute':'₹'+Number(c.fee).toLocaleString('en-IN')}</b></p></article>`).join('');
}
function escapeHtml(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
loadCourses();
document.getElementById('applicationForm').addEventListener('submit',async e=>{
  e.preventDefault();const msg=document.getElementById('formMessage');
  if(!db){msg.textContent='Website setup is incomplete. Connect the Supabase project before accepting applications.';return;}
  const f=new FormData(e.currentTarget);const payload=Object.fromEntries(f.entries());
  payload.date_of_birth=payload.date_of_birth||null;payload.guardian_name=payload.guardian_name||null;payload.address=payload.address||null;payload.education=payload.education||null;
  const {data,error}=await db.from('applications').insert(payload).select('application_number').single();
  if(error){msg.textContent='Could not submit application. Please check your details or contact the institute.';return;}
  msg.textContent='Application submitted. Your reference number is '+data.application_number+'. Keep it for future follow-up.';
  e.currentTarget.reset();
});