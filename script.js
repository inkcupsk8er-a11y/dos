const images = document.querySelectorAll('.gallery-container img');
const selectedList = document.getElementById('selected-list');

// Función para añadir un elemento a la lista
const addToList = (name) => {
    // Evitar duplicados
    const existingItems = Array.from(selectedList.children).map(li => li.textContent);
    if (existingItems.includes(name)) {
        return; // Si ya existe, no hacer nada
    }

    const listItem = document.createElement('li');
    listItem.textContent = name;

    // Añadir funcionalidad para eliminar al hacer clic
    listItem.addEventListener('click', () => {
        listItem.remove();
    });

    selectedList.appendChild(listItem);
};

// Añadir evento a cada imagen
images.forEach(img => {
    img.addEventListener('click', () => {
        const planetName = img.dataset.name; // Obtener nombre del atributo data-name
        addToList(planetName);
    });
});