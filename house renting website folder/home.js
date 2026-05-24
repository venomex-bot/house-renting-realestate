function onloadanimation(){
    const header_nav_animate = document.querySelector(".header-menu");
    header_nav_animate.classList.add("header-menu-animate");

    const find_your_dream_home_text_div = document.querySelector(".find-your-dream-home-text-div");
    find_your_dream_home_text_div.classList.add("find-your-dream-home-text-div-animate");
    const   search_houses_form_div = document.querySelector(".search-houses-form-div");
    search_houses_form_div.classList.add("search-houses-form-div-animate");

}


window.addEventListener("load",(e)=>{
    onloadanimation();
})