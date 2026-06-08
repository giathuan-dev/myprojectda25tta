let d, r;
    do{
        r = Number(window.prompt("Nhập chiều rộng: "));
        d = Number(window.prompt("Nhập chiều dài: "));
        if(d <= 0 || r <= 0){
            window.alert("Nhập lại: ");
        }
    }while(d <= 0 || r <= 0);
    if( d > r || d < r ){
        window.alert(`Diện tích hình chữ nhật là: ${d*r}`);
    }else{
        window.alert(`Diện tích hình vuông là: ${d*d}`);
    }