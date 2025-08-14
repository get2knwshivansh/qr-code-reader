const video = document.getElementById('video');
const resultDiv = document.getElementById('result');
const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');

navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
  .then(stream => {
    video.srcObject = stream;
    requestAnimationFrame(scanQRCode);
  })
  .catch(err => {
    resultDiv.textContent = 'Camera access denied!';
  });

function scanQRCode() {
  if (video.readyState === video.HAVE_ENOUGH_DATA) {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (code) {
      resultDiv.textContent = `QR Code Data: ${code.data}`;
    }
  }
  requestAnimationFrame(scanQRCode);
}
