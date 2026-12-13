const API='/api/employees';let employees=[];
const $=id=>document.getElementById(id);
function message(text){$('message').textContent=text;setTimeout(()=>$('message').textContent='',4500)}
async function request(url,options={}){const r=await fetch(url,{headers:{'Content-Type':'application/json'},...options});if(!r.ok){let t=await r.text();throw new Error(t.includes('Email already exists')?'Email already exists':`Request failed (${r.status})`)}return r.status===204?null:r.json()}
async function load(){try{employees=await request(API);render()}catch(e){$('rows').innerHTML='<tr><td colspan="6" class="empty">Could not load employees. Check MongoDB Atlas connection and try again.</td></tr>';message(e.message)}}
function render(){ $('total').textContent=employees.length;$('active').textContent=employees.filter(e=>e.status==='Active').length;$('departments').textContent=new Set(employees.map(e=>e.department).filter(Boolean)).size;
$('rows').innerHTML=employees.length?employees.map(e=>`<tr><td>${esc(e.name)}<br><small style="color:#9aa3b5;font-weight:400">${esc(e.email)}</small></td><td>${esc(e.department||'—')}</td><td>${esc(e.designation||'—')}</td><td>${esc(e.phone||'—')}</td><td><span class="status ${e.status==='Active'?'':'inactive'}">${esc(e.status||'Active')}</span></td><td><button class="action" onclick="editEmployee('${e.id}')">Edit</button><button class="action delete" onclick="removeEmployee('${e.id}')">Delete</button></td></tr>`).join(''):'<tr><td colspan="6" class="empty">No employees yet. Click “Add Employee” to create one.</td></tr>'}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function openForm(e){$('employeeForm').reset();$('id').value=e?.id||'';$('formTitle').textContent=e?'Edit Employee':'Add Employee';['name','email','department','designation','phone','status'].forEach(k=>$(k).value=e?.[k]??(k==='status'?'Active':''));$('modal').classList.remove('hidden')}
function closeForm(){$('modal').classList.add('hidden')}
window.editEmployee=id=>{const e=employees.find(x=>x.id===id);if(e)openForm(e)};
window.removeEmployee=async id=>{if(!confirm('Delete this employee?'))return;try{await request(`${API}/${id}`,{method:'DELETE'});message('Employee deleted.');load()}catch(e){message(e.message)}};
$('addBtn').onclick=()=>openForm();$('closeBtn').onclick=closeForm;$('cancelBtn').onclick=closeForm;
$('employeeForm').onsubmit=async ev=>{ev.preventDefault();const id=$('id').value;const data={};['name','email','department','designation','phone','status'].forEach(k=>data[k]=$(k).value.trim());try{await request(id?`${API}/${id}`:API,{method:id?'PUT':'POST',body:JSON.stringify(data)});closeForm();message(id?'Employee updated.':'Employee added.');await load()}catch(e){message(e.message)}};
load();
