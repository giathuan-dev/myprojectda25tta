function bcc(){
    let n = document.getElementById("So").value;
    let tem = "";

    for(let i = 1; i <= 10; i++){
        tem += `${n} x ${i} = ${n * i} <br>`;
    }

    document.getElementById("tem").innerHTML = tem;
}