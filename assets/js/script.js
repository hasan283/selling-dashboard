// Sidebar Code
$('.open-btn').on('click', function () {
    $('#side_nav').addClass('active'); // Open sidebar
    $('#overlay').fadeIn(); // Show overlay
    $('body').addClass('no-scroll'); // Disable body scroll
    $(this).hide(); // Hide open button
    $('.close-btn').show(); // Show close button
});

$('.close-btn, #overlay').on('click', function () {
    $('#side_nav').removeClass('active'); // Close sidebar
    $('#overlay').fadeOut(); // Hide overlay
    $('body').removeClass('no-scroll'); // Enable body scroll
    $('.close-btn').hide(); // Hide close button
    $('.open-btn').show(); // Show open button
});


// inspect hide
document.body.setAttribute('oncontextmenu', 'return false;');
document.onkeydown = function (e) {
    if (Event.keyCode == 123) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }
}

