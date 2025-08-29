

document.addEventListener('DOMContentLoaded', function () {
    const qrText = document.getElementById('qr-text');
    const generateBtn = document.getElementById('generate-btn');
    const qrcodeDiv = document.getElementById('qrcode');
    const downloadLink = document.getElementById('download-link');

    generateBtn.addEventListener('click', generateQRCode);

    qrText.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            generateQRCode();
        }
    });

    function generateQRCode() {
        const text = qrText.value.trim();

        if (text === '') {
            alert('Please enter a URL or text to generate a QR code');
            return;
        }

        // Clear previous QR code
        qrcodeDiv.innerHTML = '';

        // Generate new QR code
        QRCode.toDataURL(text, {
            width: 200,
            height: 200,
            margin: 1,
            color: {
                dark: '#000000',
                light: '#ffffff'
            }
        }, function (err, url) {
            if (err) {
                console.error(err);
                alert('An error occurred while generating the QR code');
                return;
            }

            const img = document.createElement('img');
            img.src = url;
            img.alt = 'QR Code';
            qrcodeDiv.appendChild(img);

            // Set up download link
            downloadLink.href = url;
            downloadLink.style.display = 'block';
        });
    }

    // Generate a QR code on load with a demo URL
    qrText.value = 'https://bhushangavhane.netlify.app/';
    generateQRCode();
});
