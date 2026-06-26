
function CreateItem(obj) {
    const containerItem = document.createElement("div");
    containerItem.setAttribute("class", "containerItem");
    const containerImage = document.createElement("div");
    containerImage.setAttribute("class", "containerImage");
    const Image = document.createElement("img");
    Image.setAttribute("src", obj.image);
    Image.setAttribute("alt", obj.name);
    containerImage.appendChild(Image); 
    const containerInfo = document.createElement("div");
    containerInfo.setAttribute("class", "containerInfo");
    const name = document.createElement("p");
    name.innerHTML = obj.name;
    const price = document.createElement("p");
    price.innerHTML = obj.price;
    const description = document.createElement("p");
    description.innerHTML = obj.description;
    const link = document.createElement("a");
    link.setAttribute("href", `page11.html?masp=${obj.id}`); 
    link.innerHTML = "Xem chi tiết";
    containerInfo.appendChild(name);
    containerInfo.appendChild(price);
    containerInfo.appendChild(description);
    containerInfo.appendChild(link);
    containerItem.appendChild(containerImage);
    containerItem.appendChild(containerInfo);
    document.getElementById("productlist").appendChild(containerItem);
}
function CreateItemv2(obj) {
    const list = document.getElementById("productlist");
    list.innerHTML += `
        <div class="col-lg-3 col-md-5 col-sm-6 mb-5">
            <div class="card product-item h-100 border-0 shadow p-3 mb-5 bg-body rounded">
                
                <div class="product-img ratio ratio-1x1 overflow-hidden">
                    <img class="card-img-top object-fit-cover" src="${obj.image}" alt="${obj.name}">
                </div>
                
                <div class="card-body d-flex flex-column text-center">
                    <h5 class="card-title fw-bold">${obj.name}</h5>
                    <h4 class="text-danger fw-bold">${obj.price}</h4>
                    <p class="card-text text-muted flex-grow-1">${obj.description}</p>
                    
                    <a href="page11.html?masp=${obj.id}" class="btn btn-primary rounded-pill mt-auto">
                        Xem thêm
                    </a>
                </div>

            </div>
        </div>
    `;
}

function CreateItemList(array) {
    let i = 0;
    while (i < array.length) {
        CreateItemv2(array[i]);
        i++;
    }
}