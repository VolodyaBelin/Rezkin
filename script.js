async function selectUniversity(uniCode) {
    const displayBlock = document.getElementById('dynamic-content');
    try {
        const response = await fetch('universities.json');
        const universities = await response.json();
        const uni = universities[uniCode];

        if (uni) {
            const imageHtml = uni.image ? `<img src="${uni.image}" alt="${uni.title}" class="content-preview-img">` : '';
            const videoHtml = uni.video ? `
                <div class="video-container">
                    <iframe src="${uni.video}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>` : '';
            displayBlock.innerHTML = `
                <h2 style="color: rgb(98, 98, 247); margin-bottom: 15px;">${uni.title}</h2>
                <hr style="border: 0; border-top: 1px solid rgb(104, 169, 223); margin: 15px 0;">
                
                <div class="content-body">
                    ${imageHtml}
                    <p class="content-text">${uni.description}</p>
                </div>
                ${videoHtml}
            `;
        } else {
            displayBlock.innerHTML = `
                <h2>Оберіть університет вище</h2>
                <p>Натисніть на будь-яку картку для отримання довідки</p>
            `;
        }

    } catch (error) {
        console.error("Помилка завантаження/десериалізації:", error);
        displayBlock.innerHTML = `<h2>Помилка завантаження даних. Перевірте роботу сервера.</h2>`;
    }
    displayBlock.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}