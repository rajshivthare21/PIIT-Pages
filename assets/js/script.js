// Navbar Dropdown
$(document).ready(function() {
  $('.dropdown').hover(function() {
      $(this).find('.dropdown-menu').addClass('show');
      console.log('Added');
  }, function() {
      $(this).find('.dropdown-menu').removeClass('show');
  });

});