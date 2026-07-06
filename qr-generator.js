function generateQR() {
    const id = document.getElementById("studentId").value;
    const name = document.getElementById("studentName").value;

    const qrArea = document.getElementById("qrArea");
    qrArea.innerHTML = "";

    const box = document.createElement("div");
    box.className = "qr-box";

    const label = document.createElement("p");
    label.innerHTML = `<b>${name}</b><br>${id}`;

    const qr = document.createElement("div");

    new QRCode(qr, {
        text: id,
        width: 200,
        height: 200
    });

    box.appendChild(label);
    box.appendChild(qr);

    qrArea.appendChild(box);
}