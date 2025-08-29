
    const menuBtn = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const icon = menuBtn.querySelector('i');

    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      // Cambiar icono de hamburguesa a X
      if (sidebar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
