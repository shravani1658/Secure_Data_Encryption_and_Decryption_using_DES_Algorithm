// TEXT ENCRYPTION
function encryptText() {
    const text = inputText.value;
    const key = document.getElementById("key").value;
    if (!text || !key) return alert("Enter text and key");

    outputText.value = CryptoJS.DES.encrypt(text, key).toString();
}

// TEXT DECRYPTION
function decryptText() {
    const text = inputText.value;
    const key = document.getElementById("key").value;
    if (!text || !key) return alert("Enter cipher and key");

    const bytes = CryptoJS.DES.decrypt(text, key);
    outputText.value = bytes.toString(CryptoJS.enc.Utf8);
}

// FILE ENCRYPTION
function encryptFile() {
    const file = fileInput.files[0];
    const key = document.getElementById("key").value;
    if (!file || !key) return alert("Select file and key");

    const reader = new FileReader();
    reader.onload = () => {
        const encrypted = CryptoJS.DES.encrypt(reader.result, key).toString();
        outputText.value = encrypted;
        downloadFile(encrypted, "encrypted_" + file.name);
    };
    reader.readAsText(file);
}

// FILE DECRYPTION
function decryptFile() {
    const file = fileInput.files[0];
    const key = document.getElementById("key").value;
    if (!file || !key) return alert("Select file and key");

    const reader = new FileReader();
    reader.onload = () => {
        const bytes = CryptoJS.DES.decrypt(reader.result, key);
        const decrypted = bytes.toString(CryptoJS.enc.Utf8);
        outputText.value = decrypted;
        downloadFile(decrypted, "decrypted_" + file.name);
    };
    reader.readAsText(file);
}

// COPY OUTPUT
function copyOutput() {
    outputText.select();
    document.execCommand("copy");
    alert("Copied to clipboard");
}

// DOWNLOAD OUTPUT TEXT
function downloadOutput() {
    if (!outputText.value) return alert("No output to download");
    downloadFile(outputText.value, "output.txt");
}

// FILE DOWNLOAD HELPER
function downloadFile(data, filename) {
    const blob = new Blob([data], { type: "text/plain" });
    const link = document.getElementById("downloadLink");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.style.display = "block";
    link.click();
}

// RESET OUTPUT
function resetOutput() {
    document.getElementById("outputText").value = "";
    document.getElementById("inputText").value = "";
    document.getElementById("fileInput").value = "";
    document.getElementById("key").value = "";
}
