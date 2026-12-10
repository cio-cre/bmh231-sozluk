let kavramlar = [];
let seciliHafta = "Tümü";
let aramaMetni = "";

const kartListesiEl = document.getElementById("kart-listesi");
const durumIletisiEl = document.getElementById("durum-iletisi");
const aramaKutusuEl = document.getElementById("kavram-arama");
const haftaDugmeleri = document.querySelectorAll(".hafta-btn");
const temaDugmesiEl = document.getElementById("tema-dugmesi");

function kartOlustur(kavram) {
  const article = document.createElement("article");
  article.className = "kart";

  const ust = document.createElement("div");
  ust.className = "kart-ust";

  const h2 = document.createElement("h2");
  h2.textContent = kavram.terim;

  const spanIngilizce = document.createElement("span");
  spanIngilizce.className = "ingilizce";
  spanIngilizce.textContent = kavram.ingilizce;
  h2.appendChild(spanIngilizce);

  const etiket = document.createElement("p");
  etiket.className = "etiket";
  etiket.textContent = "Hafta " + kavram.hafta;

  ust.appendChild(h2);
  ust.appendChild(etiket);

  const tanim = document.createElement("p");
  tanim.className = "tanim";
  tanim.textContent = kavram.tanim;

  const ornek = document.createElement("p");
  ornek.className = "ornek";

  const ornekEtiket = document.createElement("strong");
  ornekEtiket.textContent = "Örnek: ";

  ornek.appendChild(ornekEtiket);
  ornek.appendChild(document.createTextNode(kavram.ornek));

  article.appendChild(ust);
  article.appendChild(tanim);
  article.appendChild(ornek);

  return article;
}

function kartlariCiz(liste) {
  kartListesiEl.textContent = "";

  if (liste.length === 0) {
    durumIletisiEl.textContent = "Aramanıza uygun kavram yok.";
    return;
  }

  durumIletisiEl.textContent = liste.length + " kavram gösteriliyor";

  liste.forEach((kavram) => {
    const kart = kartOlustur(kavram);
    kartListesiEl.appendChild(kart);
  });
}

function filtreleVeCiz() {
  const aranan = aramaMetni.trim().toLocaleLowerCase("tr");

  const suzulmus = kavramlar.filter((kavram) => {
    const haftaUygun =
      seciliHafta === "Tümü" || String(kavram.hafta) === seciliHafta;

    if (!haftaUygun) {
      return false;
    }

    if (aranan === "") {
      return true;
    }

    const terimKucuk = kavram.terim.toLocaleLowerCase("tr");
    const tanimKucuk = kavram.tanim.toLocaleLowerCase("tr");
    return terimKucuk.includes(aranan) || tanimKucuk.includes(aranan);
  });

  kartlariCiz(suzulmus);
}

async function kavramlariYukle() {
  durumIletisiEl.textContent = "Kavramlar yükleniyor...";
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }
    kavramlar = await yanit.json();
    filtreleVeCiz();
  } catch (hata) {
    durumIletisiEl.textContent =
      "Kavramlar yüklenirken bir hata oluştu (" + hata.message + ").";
  }
}

aramaKutusuEl.addEventListener("input", (olay) => {
  aramaMetni = olay.target.value;
  filtreleVeCiz();
});

haftaDugmeleri.forEach((dugme) => {
  dugme.addEventListener("click", () => {
    haftaDugmeleri.forEach((btn) => btn.classList.remove("secili"));
    dugme.classList.add("secili");
    seciliHafta = dugme.dataset.hafta;
    filtreleVeCiz();
  });
});

temaDugmesiEl.addEventListener("click", () => {
  const koyuAktif = document.body.classList.toggle("koyu-tema");
  temaDugmesiEl.setAttribute("aria-pressed", String(koyuAktif));
  temaDugmesiEl.textContent = koyuAktif ? "Açık Tema" : "Koyu Tema";
});

kavramlariYukle();
