fetch('media.json')
  .then(res => res.json())
  .then(items => {
    const gallery = document.getElementById('gallery');
    items.forEach(item => {
      if(item.type === 'image'){
        const img = document.createElement('img');
        img.src = item.src;
        gallery.appendChild(img);
      } else if(item.type === 'video'){
        const video = document.createElement('video');
        video.src = item.src;
        video.controls = true;
        gallery.appendChild(video);
      }
    });
  });

document.getElementById('year').textContent = new Date().getFullYear();
