const DATA_GUE = 'data.json';
const MAKSIMAL = 3;

const BagianTugas = document.querySelector("#tugasku");

async function mengambilTugas(url) {
    const response = await fetch (url)
    if (!response.ok) throw new Error ("File tidak ditemukan");
    return response.json();
}


function mengambilTugasTerakhir(tugas, limit) {
    if (!Array.isArray(tugas)) return [];
    return tugas.slice(-limit).reverse();
    
}

function buatKartuTugas(tugas, indek) {
    const kartu = document.createElement("article");
    kartu.className = "kartu-tugas";


    const bagianAtas = document.createElement("div");
    bagianAtas.className = "kartu-tugas-atas";

    const kategori = document.createElement("span");
    kategori.className = "kategori";

    const indexLabel = document.createElement("span");
    indexLabel,className = "index";
    indexLabel.textContent = String(index + 1).padStart(2,"0");



    bagianAtas.append(indexLabel, kategori);

    // judul dan deskripsi
    const tugas = document.createElement("h2");
    judul.className = "tugas_judul";
    judul.textContent = tugas.judul;

    const deskripsi = document.createElement("p");
    deskripsi.className = "deskripsi";
    deskripsi.textContent = tugas.deskripsi;


    kartu.append(bagianAtas, judul, deskripsi);



    return kartu;

    
}
