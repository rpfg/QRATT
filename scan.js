const studentName = document.getElementById("studentName");
const status = document.getElementById("status");
const time = document.getElementById("time");

function onScanSuccess(decodedText) {
    const now = new Date();

    studentName.textContent = decodedText;
    status.textContent = "Scanned ✔";
    time.textContent = now.toLocaleTimeString();

    console.log("QR:", decodedText);

    // later: send to Google Sheets here
}

function onScanError(error) {
    // ignore errors
}

const html5QrCode = new Html5Qrcode("reader");

Html5Qrcode.getCameras().then(devices => {
    if (devices.length) {
        html5QrCode.start(
            devices[0].id,
            {
                fps: 10,
                qrbox: 250
            },
            onScanSuccess,
            onScanError
        );
    }
});