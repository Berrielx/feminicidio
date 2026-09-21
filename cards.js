document.addEventListener('DOMContentLoaded', () => {

    for (let i = 1; i <= 3; i++) {

        const mito = document.getElementById(`mito-${i}`);
        const fato = document.getElementById(`fato-${i}`);

        if (mito && fato) {

            mito.addEventListener('click', () => {

                fato.classList.toggle('hidden');

            });

        }
    }

});