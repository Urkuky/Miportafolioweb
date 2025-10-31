$(function () {
  $('.open-video').on('click', function () {
    const videoId = $(this).data('video-id');
    const url = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1`;
    $('#youtubeFrame').attr('src', url);
  });

  const modalEl = document.getElementById('videoModal');
  modalEl.addEventListener('hidden.bs.modal', function () {
    $('#youtubeFrame').attr('src', '');
  });
});