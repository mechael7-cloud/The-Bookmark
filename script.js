const inputUrl = document.getElementById('input-url');
const addButton = document.getElementById('add-button');
const deleteAll = document.getElementById('delete-all');
const editBookmark = document.getElementById('edit');
const delelteBookmark = document.getElementById('delete');
const resaultInput = document.querySelector('.resault-input');
const editUrl = document.getElementById('edit-url');
const header = document.getElementById('header');
const section = document.getElementById('section');
const resaultData = document.getElementById('resault-data');
let bookmark = [];

addButton.addEventListener('click', () => {
    const bookmark = {
        url: inputUrl.value,
        id: Date.now()
} // Mengambil data dari input

    const getData = JSON.parse(localStorage.getItem('dataBookmark')) || []; // Mengambil data dari local stroge 

    getData.push(bookmark); // push data ke variabel let agar data bisa bertambah dan tidak terganti 

    localStorage.setItem('dataBookmark', JSON.stringify(getData));  // Membuat data dari input import ke local storage untuk mudah di ambil/edit  data nya

    document.location.reload() // Berfungsi untuk mereload browser

});



function listBookmark () {
    const getData = JSON.parse(localStorage.getItem('dataBookmark')); // Mengambil data dari local storage untuk di tulis ke html

    resaultInput.innerHTML = getData.map(getData => 
        `<div class="resault-data" id="resault-data" data-id ='${getData.id}'>
                    <p>${getData.url}</p>
                    <div class="button">
                        <button id="edit">Edit</button>
                        <button id="delete">Delete</button>
                    </div>
                </div>`
    ).join(''); // Ini adalah class html yang akan di cetak pada saat ada data yang sudah di ambil di getData
};

resaultInput.addEventListener('click', (e) => {
    const editButton = e.target.closest('#edit');
    if(editButton) {
        header.classList.toggle('blur');
        section.classList.toggle('hidden');
        editUrl.classList.add('show');   
    }
})



listBookmark();
// localStorage.clear();