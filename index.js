



function toggleMenu(){
    try{
    // console.log('clicked');
    const menu = document.querySelector('.menu-links');
    const icon = document.querySelector('.hamburger-icon');
    menu.classList.toggle('open');
    icon.classList.toggle('open');

    } catch(err){
        console.log(err.messaage)
    }
}



function viewResume(){
    //  window.open('./resume.pdf', '_blank', 'noopener,noreferrer');
     const link = document.createElement('a');
  link.href = './resume.pdf';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

