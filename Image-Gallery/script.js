const galleryImg=document.querySelectorAll('.gallery-item img');
const lightbox=document.getElementById('lightbox');
const lightboxImg=document.getElementById('lightbox-img');  
const closebtn=document.querySelector('.close');


galleryImg.forEach(e => {
    e.addEventListener('click',()=>{
        lightbox.classList.add('show');
        lightboxImg.src=e.src;
    });
    
});

closebtn.addEventListener('click',()=>{
    lightbox.classList.remove('show');
});
lightbox.addEventListener('click',(e)=>{
    if(e.target!==lightboxImg){
        lightbox.classList.remove('show');
    }
})