$(".card").on("click",function(){
    $(".detail").addclass("active");
})

$(".close-detail").on("click",function(){
    $(".details").removeClass("active")
})