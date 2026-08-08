window.addEventListener('DOMContentLoaded', function() {
  fetch('data.json')
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      var catalogGrid = document.getElementById('catalog-grid');
      data.catalog.forEach(function(item) {
        var card = document.createElement('article');
        card.className = 'catalog-card';
        card.innerHTML = '<img src="' + item.image + '" alt="' + item.title + '" />' +
          '<div><h3>' + item.title + '</h3><p>' + item.description + '</p></div>';
        catalogGrid.appendChild(card);
      });

      var brandGrid = document.getElementById('brand-grid');
      data.otherBrands.forEach(function(item) {
        var card = document.createElement('article');
        card.className = 'brand-card';
        card.innerHTML = '<img src="' + item.image + '" alt="Imagen ' + item.name + '" />' +
          '<div><h3>' + item.name + '</h3><p>' + item.description + '</p></div>';
        brandGrid.appendChild(card);
      });
    })
    .catch(function(error) {
      console.error('No se pudo cargar data.json:', error);
    });
});
