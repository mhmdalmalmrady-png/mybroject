let statusBadge = document.getElementById('status-badge');
let statusBtn = document.getElementById('status-btn');
let jobTitle = document.getElementById('job-title');
let themeBtn = document.getElementById('theme-btn');

function changeTheme(){
      if(themeBtn.textContent==="الوضع الليلي")
        {
            themeBtn.textContent='الوضع النهاري';
            document.body.classList.add('dark');
            
        }
      else {
            themeBtn.textContent='الوضع الليلي';
            document.body.classList.remove('dark');
      }
}

function changeStatus()
{   
    if(statusBadge.textContent==='متاح للعمل')
    {
          statusBadge.textContent='مشغول حالياً';
          statusBtn.textContent='تحويل الحاله الى متاح';
          statusBadge.classList.add('busy');
          jobTitle.classList.add('busy');
    }
         
    else
    {
          statusBadge.textContent='متاح للعمل';
          statusBtn.textContent='تحويل الحاله الى مشغول';
             statusBadge.classList.remove('busy');
          jobTitle.classList.remove('busy');
       
    }
  
}
statusBtn.addEventListener('click',changeStatus);
themeBtn.addEventListener('click',changeTheme);
