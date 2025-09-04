'use strict';

    const btnDonar = document.querySelector('.btn-donar');
    btnDonar.addEventListener('click', () => {
        alert('¡Gracias por donar!');
    });

    const adoptarBtns = document.querySelectorAll('.btn-adoptar');

    adoptarBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!btn.classList.contains('adopted')) {
                btn.classList.add('adopted');
                btn.textContent = 'Adoptado';
            }
        });
    });

    const filterLabel = document.querySelector('.filter-label');
    const filterSelect = document.querySelector('.tree-filter');

    filterSelect.addEventListener('change', () => {
        const selected = filterSelect.value;
        filterLabel.textContent = 'Mostrando: ' + selected;
    });
