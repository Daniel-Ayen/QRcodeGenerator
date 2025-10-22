// Function to generate the QR code
function generateQRCode() {
    // 1. Get the input text
    const qrText = document.getElementById('qrText').value;
    
    // 2. Get the container element for the QR code
    const qrcodeContainer = document.getElementById('qrcode');
    
    // Check if the input is empty
    if (!qrText) {
        alert("Please enter some text or a URL to generate a QR code.");
        // Clear any previous QR code
        qrcodeContainer.innerHTML = ''; 
        return;
    }

    // 3. Clear any existing QR code before generating a new one
    // The qrcode.js library *adds* a canvas/img, so we must manually clear the container.
    qrcodeContainer.innerHTML = ''; 

    // 4. Generate the QR code
    // The 'QRCode' is a constructor function provided by the library.
    new QRCode(qrcodeContainer, {
        text: qrText,       // The data to encode
        width: 256,         // Width of the QR code
        height: 256,        // Height of the QR code
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H // Error correction level (L, M, Q, H)
    });
}