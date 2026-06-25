

function coeur(ele){
    ele.classList.toggle('text-danger')
}
function caount(x,id,price){
    const element=document.getElementById(id)
    
    const c=eval(element.textContent+"+"+x.toString())
    if(c>0)
        element.textContent=c
    else element.textContent=0
    const elem=document.getElementsByClassName("total")[0]
    
    const b=eval(elem.textContent+"+"+price.toString())
    if(b>0)
        elem.textContent=b
    else elem.textContent=0


    
}
function supp(id){
    const element=document.getElementById(id)
    element.style.display="none"
}


    
