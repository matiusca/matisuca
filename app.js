/*
==========================================================
MATIUSCA
app.js
==========================================================
*/

document.addEventListener("DOMContentLoaded", () => {

    mostrarProductos(productos);

    configurarFiltros();

});


/*=========================================================
MOSTRAR PRODUCTOS
=========================================================*/

function mostrarProductos(listaProductos){

    const contenedor = document.getElementById("productos");

    contenedor.innerHTML = "";

    listaProductos.forEach(producto => {

        const tarjeta = document.createElement("div");

        tarjeta.className = "producto";

        tarjeta.innerHTML = `

            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="producto-info">

                <h3>${producto.nombre}</h3>

                <p>${producto.descripcion}</p>

                <div class="precio">
                    ${producto.precio}
                </div>

                <a
                    class="btn"
                    target="_blank"
                    href="${crearLinkWhatsapp(producto)}">

                    <i class="fa-brands fa-whatsapp"></i>

                    Consultar por WhatsApp

                </a>

            </div>

        `;

        contenedor.appendChild(tarjeta);

    });

}


/*=========================================================
LINK WHATSAPP
=========================================================*/

function crearLinkWhatsapp(producto){

    const telefono = "56971968408";

    const mensaje =

`Hola 😊

Me interesa el siguiente aro:

*${producto.nombre}*

Precio: ${producto.precio}

¿Está disponible?`;

    return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

}


/*=========================================================
FILTROS
=========================================================*/

function configurarFiltros(){

    const botones = document.querySelectorAll(".filtro");

    botones.forEach(boton => {

        boton.addEventListener("click", () => {

            botones.forEach(b=>b.classList.remove("activo"));

            boton.classList.add("activo");

            const categoria = boton.dataset.categoria;

            if(categoria==="Todos"){

                mostrarProductos(productos);

                return;

            }

            const filtrados = productos.filter(p=>p.categoria===categoria);

            mostrarProductos(filtrados);

        });

    });

}


/*=========================================================
SCROLL SUAVE MENÚ
=========================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const destino=document.querySelector(this.getAttribute("href"));

        if(destino){

            destino.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/*=========================================================
HEADER AL HACER SCROLL
=========================================================*/

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>40){

        header.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

    }else{

        header.style.boxShadow="0 8px 30px rgba(0,0,0,.08)";

    }

});


/*=========================================================
ANIMACIÓN AL APARECER
=========================================================*/

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity=1;

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.15
});

function observarTarjetas(){

    document.querySelectorAll(".producto").forEach(card=>{

        card.style.opacity=0;

        card.style.transform="translateY(30px)";

        card.style.transition=".5s";

        observer.observe(card);

    });

}


/*=========================================================
ACTUALIZAR OBSERVER
=========================================================*/

const mostrarOriginal = mostrarProductos;

mostrarProductos = function(lista){

    mostrarOriginal(lista);

    observarTarjetas();

}