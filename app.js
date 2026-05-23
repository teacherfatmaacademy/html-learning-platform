function startPlatform(){
 const name=document.getElementById('studentName').value;
 if(!name){alert('أدخلي الاسم');return;}
 localStorage.setItem('studentName',name);
 window.location.href='dashboard.html';
}