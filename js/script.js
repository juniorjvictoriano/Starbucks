// Cambiar imagen principal al hacer clic en miniaturas
function imgSlider(anything) {
    document.querySelector('.starbucks').src = anything;
}

//Mostrar popup profesional al hacer clic en “Aprenda más”
document.addEventListener('DOMContentLoaded', () => {
    const btnAprender = document.getElementById('btnAprender');

    if (btnAprender) {
    btnAprender.addEventListener('click', function (event) {
        event.preventDefault();

        Swal.fire({
            title: 'Más que café ☕',
            html: `
                <p style="font-size:1rem; margin-bottom:1em; line-height:1.5;">
                    Starbucks es mucho más que una cafetería: es un espacio para conectar, relajarte y explorar sabores auténticos.
                </p>
                <ul style="text-align:left; padding-left:1.2em; font-size:0.95rem; color:#444;">
                    <li>☕ Café 100% arábica seleccionado cuidadosamente.</li>
                    <li>🎨 Experiencias personalizadas para cada paladar.</li>
                    <li>🌱 Fuerte compromiso con la sostenibilidad y la comunidad.</li>
                </ul>
            `,
            imageUrl: 'img/img2.png',
            imageWidth: 200,
            imageHeight: 200,
            imageAlt: 'Café Starbucks',
            confirmButtonText: '¡Genial!',
            confirmButtonColor: '#00704A',
            background: '#fff',
            color: '#333',
            backdrop: 'rgba(0, 112, 74, 0.4)',
            allowOutsideClick: false,
            showClass: {
                popup: 'swal2-show swal2-animate-enter'
            },
            hideClass: {
                popup: 'swal2-hide swal2-animate-leave'
            }
        });
    });
}

});
