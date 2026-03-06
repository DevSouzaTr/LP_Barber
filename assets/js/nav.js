const navHeader = document.getElementById("navigation-header");
const bannerDesk = document.getElementById("banner-desk");

window.addEventListener("scroll",function(){
   const bannerHeight = bannerDesk.offsetHeight;
   const scrollPosition = this.window.scrollY;


   if(scrollPosition > bannerHeight - 100) {
     navHeader.style.transform = "translate(0)";

   } else {
      navHeader.style.transform = "translateY(-100%)";
   }

});