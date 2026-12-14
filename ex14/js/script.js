"use strict";

(function () {
  const wonders = [
    {
      id: 1,
      title: "1. Vịnh Hạ Long",
      description:
        "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
      image: "images/1-vinh-ha-long.jpg",
      alt: "Toàn cảnh Vịnh Hạ Long, Quảng Ninh",
    },
    {
      id: 2,
      title: "2. Hang Sơn Đoòng",
      description:
        "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
      image: "images/2-son-doong.jpg",
      alt: "Khung cảnh kỳ vĩ bên trong Hang Sơn Đoòng, Quảng Bình",
    },
    {
      id: 3,
      title: "3. Thác Bản Giốc",
      description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
      image: "images/3-thac-ban-gioc.jpg",
      alt: "Thác Bản Giốc hùng vĩ tại Cao Bằng",
    },
    {
      id: 4,
      title: "4. Fansipan",
      description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
      image: "images/4-fansipan.jpg",
      alt: "Đỉnh Fansipan trên dãy Hoàng Liên Sơn, Lào Cai",
    },
    {
      id: 5,
      title: "5. Đồng bằng sông Cửu Long",
      description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
      image: "images/5-mekong.jpg",
      alt: "Miền sông nước Đồng bằng sông Cửu Long",
    },
    {
      id: 6,
      title: "6. Động Phong Nha",
      description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
      image: "images/6-phong-nha.jpg",
      alt: "Động Phong Nha với dòng sông ngầm và nhũ đá",
    },
  ];

  const gridEl = document.getElementById("wonders-grid");

  function createWonderCard(item) {
    const card = document.createElement("article");
    card.className = "wonder-card";

    const img = document.createElement("img");
    img.className = "wonder-image";
    img.src = item.image;
    img.alt = item.alt;
    img.width = 600;
    img.height = 400;
    img.decoding = "async";

    const content = document.createElement("div");
    content.className = "wonder-content";

    const heading = document.createElement("h2");
    heading.className = "wonder-title";
    heading.textContent = item.title;

    const desc = document.createElement("p");
    desc.className = "wonder-desc";
    desc.textContent = item.description;

    content.appendChild(heading);
    content.appendChild(desc);
    card.appendChild(img);
    card.appendChild(content);

    return card;
  }

  function renderWonders() {
    if (!gridEl) return;
    const fragment = document.createDocumentFragment();
    wonders.forEach(function (item) {
      fragment.appendChild(createWonderCard(item));
    });
    gridEl.appendChild(fragment);
  }

  renderWonders();
})();
