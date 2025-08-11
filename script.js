const imageInput = document.getElementById('imageInput');
const imageGrid = document.getElementById('imageGrid');
const result = document.getElementById('result');

imageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    const img = new Image();
    img.onload = function() {
      generateRotatedImages(img);
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

function generateRotatedImages(img) {
  const rotations = [0, 90, 180, 270];
  const canvases = [];

  rotations.forEach((deg) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (deg === 90 || deg === 270) {
      canvas.width = img.height;
      canvas.height = img.width;
    } else {
      canvas.width = img.width;
      canvas.height = img.height;
    }

    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((deg * Math.PI) / 180);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);

    canvases.push({ canvas, rotation: deg });
  });

  // Shuffle the canvases so the original isn't always in the same spot
  canvases.sort(() => Math.random() - 0.5);

  imageGrid.innerHTML = '';
  result.innerText = '';

  canvases.forEach((item) => {
    imageGrid.appendChild(item.canvas);
    item.canvas.addEventListener('click', () => {
      if (item.rotation === 0) {
        result.innerText = '✅ Correct! That is the original image.';
        result.style.color = 'green';
      } else {
        result.innerText = '❌ Incorrect. Try again!';
        result.style.color = 'red';
      }
    });
  });
}
