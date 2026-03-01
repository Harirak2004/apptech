document.addEventListener("DOMContentLoaded", () => {
    const companyList = document.getElementById("companyList");
    const overlay = document.getElementById("overlay");
    const butClose = document.getElementById("butClose");

    // ฟังก์ชันโหลดข้อมูลบริษัท
    function loadCompanies() {
        fetch("companies.json")
            .then(response => response.json())
            .then(data => {
                data.forEach(company => {
                    const card = createCompanyCard(company);
                    companyList.appendChild(card);
                });
            })
            .catch(error => console.error("Error loading companies:", error));
    }

    // ฟังก์ชันสร้างการ์ดแต่ละใบ
    function createCompanyCard(company) {
        const article = document.createElement("article");
        article.className = "card";

        article.innerHTML = `
            <img src="${company.img}" alt="${company.name}">
            <h2>${company.name}</h2>
            <p>${company.desc}</p>
            <button class="open-btn">รายละเอียด</button>
        `;

        const btn = article.querySelector(".open-btn");
        btn.addEventListener("click", () => {
            document.getElementById("overlayLogo").src = company.img;
            document.getElementById("overlayTitle").textContent = company.name;
            document.getElementById("overlayDesc").textContent = company.desc;
            document.getElementById("overlayLink").href = company.url;
            overlay.style.display = "flex";
        });

        return article;
    }

    // ปิด Overlay
    butClose.addEventListener("click", () => {
        overlay.style.display = "none";
    });

    loadCompanies();
});