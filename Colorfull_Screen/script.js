  const body = document.querySelector('body');
  const buttons = document.querySelectorAll('button');

  const col = '0123456789ABCDEF';
  
  let si;
  function change(){
    let str = "#";
    for(let i=0;i<6;i++){
    str += col[Math.floor(Math.random()*16)];
  }
  return str;
  }
  
  buttons.forEach(function(button){
    button.addEventListener('click',function(e){
      if(e.target.id==='start'){
        if (!si) {
        si = setInterval(function () {
            body.style.backgroundColor = change();
        }, 100);
    }
      }
      else if(e.target.id === 'stop'){
        clearInterval(si);
        si=null;
      }

    })
  });