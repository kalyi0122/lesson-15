let result = document.querySelector(".result")

let API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/list"

async function getService() {

    try {
        const res = await fetch(API)
        const data = await res.json()

        console.log(data);

        result.innerHTML = data.map((item) => {
            return `<div class="card">
            <img src="${item.image}" alt="" />
            <div class="card-text">
                <h5>${item.title}</h5>
                <p>${item.price}</p>
            </div>
            <div class="card-btns">
                <button id"box" onclick="openModal('${item.id}')" class="update">Update</button>
                <button onclick="deleteProduct('${item.id}')" 
                class="delete">Delete</button>
            </div>

       </div> `
        }).join("")

    } catch (error) {

    }

}
getService()

async function deleteProduct(id) {
    const ask = confirm("siz ochurosuzbu")
    if (ask) {
        try {
            const res = await fetch(`${API}/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
            })
            const data = await res.json()
            if (res.status == 200) {
            }
            console.log(data);
        } catch (error) {
            alert(error.message)
        }
    }

}
const block = document.querySelector(".block")
const closeBtn = document.querySelector(".rigth")
const submitBtn = document.querySelector(".left")
const titleModal = document.querySelector("#title")
const priceModal = document.querySelector("#price")
const imageModal = document.querySelector("#image")

async function openModal(id) {
    block.style.display = "flex"
    try {
        const res = await fetch(`${API}/${id}`)
        const data = await res.json()

        console.log(data);

        // Заполняем модалку данными карточки
        titleModal.value = data.title
        priceModal.value = data.price
        imageModal.value = data.image
        
        // Когда жмём "сохранить" → вызываем update
        submitBtn.onclick = function () {
            updateService(data.id)
        }
    } catch (error) {
        console.log(error)
    }
}

function closeModal() {
    block.style.display = "none"
}
closeBtn.onclick = closeModal

async function updateService(id) {
    const payload = {
        title: titleModal.value,
        price: priceModal.value,
        image: imageModal.value,
    }
    try{
        const res = await fetch(`${API}/${id}`,{
            method: "PUT",
            headers: {
                    "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        const data = await res.json()
        console.log(data);
        block.style.display = "none"

        closeModal();
        getProduct();
    } catch (error){
        console.log(error);
    }
    
}