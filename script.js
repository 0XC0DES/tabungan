let data = JSON.parse(localStorage.getItem("rekap")) || [];

const bulanList = [
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function tambahData() {
  const nama = document.getElementById("nama").value;
  const bulan = document.getElementById("bulan").value;
  const jumlah = parseInt(document.getElementById("jumlah").value);
  const file = document.getElementById("bukti").files[0];

  if (!nama || !jumlah || !file) {
    alert("Lengkapi semua data!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    let orang = data.find((d) => d.nama === nama);

    if (!orang) {
      orang = {
        nama,
        bulan: {},
        bukti: {},
        status: {},
      };
      data.push(orang);
    }

    orang.bulan[bulan] = jumlah;
    orang.bukti[bulan] = e.target.result;
    orang.status[bulan] = "Pending";

    save();
    render();
  };

  reader.readAsDataURL(file);
}

function toggleStatus(index, bulan) {
  let item = data[index];

  item.status[bulan] = item.status[bulan] === "Pending" ? "Sukses" : "Pending";

  save();
  render();
}

function render() {
  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";

  data.forEach((item, index) => {
    let total = 0;

    let row = `<tr>
      <td>${index + 1}</td>
      <td>${item.nama}</td>`;

    bulanList.forEach((b) => {
      const val = item.bulan[b] || 0;
      total += val;

      row += `<td>${val}</td>`;
    });

    row += `<td>${total}</td>`;

    // STATUS (ambil dari bulan terakhir yang diisi)
    let lastStatus = Object.values(item.status).pop() || "-";
    let statusClass =
      lastStatus === "Sukses" ? "status-sukses" : "status-pending";

    row += `<td class="${statusClass}" onclick="toggleStatus(${index}, '${Object.keys(item.status).pop()}')">
      ${lastStatus}
    </td>`;

    // BUKTI
    let lastBukti = Object.values(item.bukti).pop();

    row += `<td>
      ${lastBukti ? `<img src="${lastBukti}" onclick="window.open('${lastBukti}')">` : "-"}
    </td>`;

    row += `</tr>`;

    tbody.innerHTML += row;
  });

  // ANIMASI
  gsap.from("tr", {
    opacity: 0,
    y: 20,
    duration: 0.4,
    stagger: 0.05,
  });
}

function save() {
  localStorage.setItem("rekap", JSON.stringify(data));
}

render();
