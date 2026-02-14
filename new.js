document.addEventListener('DOMContentLoaded', () => {
    const profileImage = document.getElementById('profileImage');

    // Changer l'image avec une option préinstallée
    document.querySelectorAll('.option').forEach(img => {
        img.addEventListener('click', () => {
            profileImage.src = img.src;
        });
    });

    // Créer l'input pour uploader une image
    const uploadInput = document.createElement('input');
    uploadInput.type = 'file';
    uploadInput.accept = 'image/*';
    uploadInput.style.display = 'block';
    uploadInput.style.margin = '15px auto';

    // Ajouter l'input après les images préinstallées
    const imageOptions = document.getElementById('imageOptions');
    imageOptions.parentNode.insertBefore(uploadInput, imageOptions.nextSibling);

    // Changer l'image avec l'image uploadée
    uploadInput.addEventListener('change', function () {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                profileImage.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
});