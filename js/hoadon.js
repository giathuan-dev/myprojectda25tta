const sl = document.getElementByClass("soluong");
const vnd = document.getElementByClass("vnd");
const kq = document.getElementByClass("kq");
for( let i = 0; i < sl.length; i++){
    kq[i].innerHTML = Number (sl[i].innerHTML) * Number (vnd[i].innerHTML);
    tong += Number (kq[i].innerHTML);
}
 document.getElementById("Thanhtien").innerHTML = tong;