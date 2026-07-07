// const inputUrl = document.getElementById('input-url');
// const addButton = document.getElementById('add-button');
// const deleteAll = document.getElementById('delete-all');
// const editBookmark = document.getElementById('edit');
// const delelteBookmark = document.getElementById('delete');
// const resaultInput = document.querySelector('.resault-input');
// const editUrl = document.getElementById('edit-url');
// const header = document.getElementById('header');
// const section = document.getElementById('section');
// const resaultData = document.getElementById('resault-data');
// const main = document.querySelector('main');
// let bookmark = [];

// addButton.addEventListener('click', () => {
//     const bookmark = {
//         url: inputUrl.value,
//         id: Date.now()
// } // Mengambil data dari input

//     const getData = JSON.parse(localStorage.getItem('dataBookmark')) || []; // Mengambil data dari local stroge 

//     getData.push(bookmark); // push data ke variabel let agar data bisa bertambah dan tidak terganti 

//     localStorage.setItem('dataBookmark', JSON.stringify(getData));  // Membuat data dari input import ke local storage untuk mudah di ambil/edit  data nya

//     document.location.reload() // Berfungsi untuk mereload browser

// });



// function listBookmark () {
//     const getData = JSON.parse(localStorage.getItem('dataBookmark')); // Mengambil data dari local storage untuk di tulis ke html

//     resaultInput.innerHTML = getData.map(getData => 
//         `<div class="resault-data" id="resault-data" data-id='${getData.id}'>
//                     <p>${getData.url}</p>
//                     <div class="button">
//                         <button id="edit">Edit</button>
//                         <button id="delete">Delete</button>
//                     </div>
//                 </div>`
//     ).join(''); // Ini adalah class html yang akan di cetak pada saat ada data yang sudah di ambil di getData
// };

// resaultInput.addEventListener('click', (e) => {
//     const editButton = e.target.closest('#edit');
//     if(editButton) {
//         header.classList.toggle('blur');
//         section.classList.toggle('hidden');
//         editUrl.classList.remove('hidden');   
//     }
// })

// let data = JSON.parse(localStorage.getItem('dataBookmark')) || [];

// let corrutId = null;

// function editUrl (id) {
//     corrutId = id;
//     const bookmarkId = data.find(item => item.id === id);
    
//     const inputEdit = document.getElementById('input-edit').value;

//     const index = data.findIndex(item => item.id === corrutId);

//     if(index !== -1) {
//         data[index].text = newText;
//         localStorage.setItem('dataBookmark', JSON.parse(data));
//         renderItems();
//     }
// }


// main.addEventListener('click', (e) => {
//     const mainEdit = e.target.closest('#addEdit');
//     const dataId = e.target.closest('.resault-data');
//     if(mainEdit) {
        
//         const bookmarkId = dataId.getAttribute(data-id);

//         console.log(bookmarkId);
//         console.log(inputEdit);

//         editUrl()

//     }

    
// });


// listBookmark();
// // localStorage.clear();


const resaultInput = document.querySelector('.resault-input');
const editUrlPanel = document.getElementById('edit-url'); // rename biar gak bentrok
const inputEditEl = document.getElementById('input-edit');
const main = document.querySelector('main');

let data = JSON.parse(localStorage.getItem('dataBookmark')) || [];
let currentId = null;

function listBookmark() {
    data = JSON.parse(localStorage.getItem('dataBookmark')) || [];
    resaultInput.innerHTML = data.map(item => `
        <div class="resault-data" data-id="${item.id}">
            <p>${item.url}</p>
            <div class="button">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        </div>
    `).join('');
}

// 1. Klik tombol Edit → buka form, simpan id yang sedang diedit
resaultInput.addEventListener('click', (e) => {
    const editButton = e.target.closest('.edit-btn');
    if (editButton) {
        const parentItem = e.target.closest('.resault-data');
        currentId = Number(parentItem.dataset.id); // ambil data-id di sini

        const bookmarkItem = data.find(item => item.id === currentId);
        inputEditEl.value = bookmarkItem.url; // isi input dengan data lama

        header.classList.toggle('blur');
        section.classList.toggle('hidden');
        editUrlPanel.classList.remove('hidden');
    }
});

// 2. Klik tombol Simpan di form edit → update localStorage
document.getElementById('addEdit').addEventListener('click', () => {
    const index = data.findIndex(item => item.id === currentId);

    if (index !== -1) {
        data[index].url = inputEditEl.value; // pakai field 'url', bukan 'text'
        localStorage.setItem('dataBookmark', JSON.stringify(data)); // stringify, bukan parse
        listBookmark();
    }

    editUrlPanel.classList.add('hidden'); // tutup form setelah simpan
});

listBookmark();