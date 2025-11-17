function validateForm() {
  const nama = document.getElementById("nama").value.trim();
  const nomerhp = document.getElementById("nomerhp").value.trim();
  const alamat = document.getElementById("alamat").value.trim();
  const errorMsg = document.getElementById("error-msg");

  if (nama === "") {
    errorMsg.textContent = "Nama tidak boleh kosong.";
    return false;
  }

  if (!/^[A-Za-z\s]+$/.test(nama)) {
    errorMsg.textContent = "Nama hanya boleh huruf.";
    return false;
  }

  if (nomerhp === "") {
    errorMsg.textContent = "Nomor HP tidak boleh kosong.";
    return false;
  }

  if (alamat === "") {
    errorMsg.textContent = "Alamat tidak boleh kosong.";
    return false;
  }

  errorMsg.textContent = "";

  window.location.href = "succes.html";
  return false;
}
  