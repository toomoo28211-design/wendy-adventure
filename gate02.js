// Public OAuth client ID only. No client secret, GAS URL or HMAC key.
const CLIENT_ID='503516505684-ij66i2t7094ud8k7ce7suhgfieriq39q.apps.googleusercontent.com';
const result=document.getElementById('result');
let busy=false;
async function handleCredential(response){
 if(busy)return;
 busy=true;result.textContent='正在驗證身分…';
 try{
  if(typeof response?.credential!=='string')throw new Error('credential');
  const r=await fetch('https://wendy-launch-gate02.lin898000.workers.dev/diagnostics/bind',{method:'POST',headers:{Authorization:'Bearer '+response.credential},cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(45000)});
  const j=await r.json();
  if(r.ok&&j.success===true&&j.apiEnabled===false&&j.sandbox===true&&j.subjectBound===true&&j.businessExecuted===false&&j.transportVerified===true&&typeof j.newBinding==='boolean'&&j.version==='launch-gate02'&&((j.memberId==='ANDREW'&&j.role==='admin')||(j.memberId==='WENDY'&&j.role==='member'))){result.textContent='驗證成功\n'+(j.memberId==='ANDREW'?'彥安｜管理員 Admin':'巧葳｜會員 Member')+'\n'+(j.newBinding?'首次綁定成功':'既有綁定確認')+'\n業務 API：停用';}
  else result.textContent='驗證未通過（HTTP '+r.status+'）';
 }catch{result.textContent='驗證未完成，請確認網路及測試設定。';}finally{busy=false;}
}
window.addEventListener('load',()=>{
 if(location.origin!=='https://toomoo28211-design.github.io'){result.textContent='請從指定 GitHub Pages 網址開啟。';return;}
 if(!window.google?.accounts?.id){result.textContent='Google 登入元件未載入。';return;}
 window.google.accounts.id.initialize({client_id:CLIENT_ID,callback:handleCredential,auto_select:false});
 window.google.accounts.id.renderButton(document.getElementById('google-button'),{theme:'outline',size:'large',text:'signin_with'});
 result.textContent='請選擇 Google 帳號。';
});

document.getElementById("logout").onclick=()=>{if(busy)return;google.accounts.id.disableAutoSelect();result.textContent="已清除本頁登入結果，請重新選擇帳號。";};
