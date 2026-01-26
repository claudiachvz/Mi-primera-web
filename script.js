let loadMoreBtn = document.querySelector('#load-more');
let currentItem = 4;

if(loadMoreBtn) {
    loadMoreBtn.onclick = () => {
        let boxes = [...document.querySelectorAll('.box-container .box')];
        for(var i = currentItem; i< currentItem + 4; i++) {
             boxes[i].style.display = 'inline-block';
        }
        currentItem += 4; 
        if(currentItem >= boxes.length)
            loadMoreBtn.style.display = 'none'
    }
}


//carrito

const carrito =document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const Lisa = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

cargarEventListeners ();

function cargarEventListeners() {
    const botonesAgregar = document.querySelectorAll('.agregar-carrito');
    botonesAgregar.forEach(boton => boton.addEventListener('click', comprarElemento));
    const imgCarrito = document.getElementById('img-carrito');
    imgCarrito.addEventListener('click', toggleCarrito);
    carrito.addEventListener('click', eliminarElemento);
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);

}

function toggleCarrito() {
    const carrito = document.getElementById('carrito');
    carrito.style.display = carrito.style.display === 'none' || carrito.style.display === '' ? 'block' : 'none';
}

function comprarElemento(e) {
    e.preventDefault();

    const elemento = e.target.parentElement.parentElement;
    leerDatosElemento (elemento);
}


function leerDatosElemento(elemento) {
    const infoElemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent,
        precio: elemento.querySelector('.precio').textContent,
        id: elemento.querySelector('.agregar-carrito').getAttribute('data-id')
    }
    insertCarrito(infoElemento)
}


function insertCarrito(elemento) {

    const row = document.createElement('tr');
    row.innerHTML = `
        <td>
            <img src="${elemento.imagen}" width=100 />
        </td>

        <td>
           ${elemento.titulo}
        </td>

        <td>
            ${elemento.precio}
        </td>
    
        <td>

            <a href="#" class="borrar-elemento" data-id="${elemento.id}">X</a>

        </td>
    `;

    Lisa.appendChild(row)
 

}


function eliminarElemento(e) { 

    e.preventDefault();
    let elemento, elementoId;

    if(e.target.classList.contains('borrar-elemento')) {
        elemento = e.target.parentElement.parentElement;
        elementoId = elemento.querySelector('a').getAttribute('data-id');
        elemento.remove();
    }   

}

function vaciarCarrito() {
    while(Lisa.firstChild) {
        Lisa.removeChild(Lisa.firstChild);
    }  
    return false;
}   