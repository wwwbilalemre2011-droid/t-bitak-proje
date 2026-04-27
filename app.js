// 1. SORU LİSTESİ
const questions = [
    { q: "Mustafa Kemal, 'Geldikleri gibi giderler!' sözünü nerede söylemiştir?", a: "İstanbul", options: ["Samsun", "İstanbul", "Çanakkale", "Ankara"] },
    { q: "İlk askeri başarı olan Tobruk Zaferi hangi savaşta kazanılmıştır?", a: "Trablusgarp Savaşı", options: ["Balkan Savaşları", "I. Dünya Savaşı", "Trablusgarp Savaşı", "Kurtuluş Savaşı"] },
    { q: "Temsil Heyeti'nin tüm cemiyetleri birleştirdiği kongre hangisidir?", a: "Sivas Kongresi", options: ["Erzurum Kongresi", "Sivas Kongresi", "Amasya Görüşmeleri", "Balıkesir Kongresi"] },
    { q: "Düzenli ordunun kazandığı ilk zafer hangisidir?", a: "I. İnönü Zaferi", options: ["I. İnönü Zaferi", "II. İnönü Zaferi", "Sakarya Meydan Muharebesi", "Büyük Taarruz"] },
    { q: "Atatürk'e 'Mareşallik' rütbesi hangi savaştan sonra verilmiştir?", a: "Sakarya Meydan Muharebesi", options: ["Çanakkale Savaşı", "Sakarya Meydan Muharebesi", "Büyük Taarruz", "II. İnönü Zaferi"] },
    { q: "Türkiye Cumhuriyeti'nin tapusu kabul edilen antlaşma hangisidir?", a: "Lozan Antlaşması", options: ["Gümrü Antlaşması", "Ankara Antlaşması", "Mudanya Mütarekesi", "Lozan Antlaşması"] },
    { q: "Harf İnkılabı hangi yıl gerçekleşmiştir?", a: "1928", options: ["1923", "1925", "1928", "1934"] },
    { q: "Türk kadınına milletvekili seçme ve seçilme hakkı ne zaman verildi?", a: "5 Aralık 1934", options: ["29 Ekim 1923", "3 Nisan 1930", "5 Aralık 1934", "17 Şubat 1926"] },
    { q: "Boğazlar üzerinde tam hakimiyet sağlayan sözleşme hangisidir?", a: "Montrö Sözleşmesi", options: ["Lozan Antlaşması", "Montrö Sözleşmesi", "Mudanya Mütarekesi", "Ankara Antlaşması"] },
    { q: "Atatürk'ün vefatından sonra 1939'da anavatana katılan şehir hangisidir?", a: "Hatay", options: ["Musul", "Batum", "Hatay", "Edirne"] }
];

let currentIdx = 0;
let score = 0;

// 2. QUIZ FONKSİYONLARI (Global düzeyde olmalı)
function startQuiz() {
    currentIdx = 0;
    score = 0;
    const modal = document.getElementById('quiz-modal');
    if(modal) {
        modal.style.display = "flex";
        updateQuestion();
    }
}

function closeQuiz() {
    const modal = document.getElementById('quiz-modal');
    if(modal) modal.style.display = "none";
}

function updateQuestion() {
    const qData = questions[currentIdx];
    const progressEl = document.getElementById('progress');
    const questionTextEl = document.getElementById('question-text');
    const btnGrid = document.getElementById('answer-buttons');

    if (progressEl) progressEl.innerText = `Soru: ${currentIdx + 1} / ${questions.length}`;
    if (questionTextEl) questionTextEl.innerText = qData.q;
    
    if (btnGrid) {
        btnGrid.innerHTML = '';
        // Şıkları karıştır
        const shuffledOptions = [...qData.options].sort(() => Math.random() - 0.5);
        
        shuffledOptions.forEach(opt => {
            const btn = document.createElement('button');
            btn.innerText = opt;
            btn.className = "quiz-answer-btn"; // Stil için class eklendi
            btn.onclick = () => checkAns(opt, qData.a);
            btnGrid.appendChild(btn);
        });
    }
}

function checkAns(selected, correct) {
    if (selected === correct) score++;
    
    currentIdx++;
    if (currentIdx < questions.length) {
        updateQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const container = document.getElementById('quiz-container');
    if (container) {
        container.innerHTML = `
            <span class="close" onclick="closeQuiz()">&times;</span>
            <h3>Sonuç: ${score} / ${questions.length}</h3>
            <p style="margin:20px 0;">${score >= 7 ? 'Harika! Tarih bilgin çok güçlü.' : 'Biraz daha çalışmalısın.'}</p>
            <button onclick="location.reload()" style="padding:10px 20px; background:#d32f2f; color:white; border:none; border-radius:5px; cursor:pointer;">Tekrar Dene / Kapat</button>
        `;
    }
}

// 3. HARİTA VE LİSTELEME (Sayfa yüklenince çalışacaklar)
document.addEventListener('DOMContentLoaded', () => {
    const eventsContainer = document.getElementById('timeline-events');
    const allItems = Array.from(document.querySelectorAll('.timeline-item'));

    // Harita başlatma
    const map = L.map('mapid').setView([39.9334, 32.8597], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    // Markerları ekle
    allItems.forEach(item => {
        const lat = parseFloat(item.getAttribute('data-lat'));
        const lng = parseFloat(item.getAttribute('data-lng'));
        
        if (!isNaN(lat) && !isNaN(lng)) {
            const marker = L.marker([lat, lng]).addTo(map);
           const title = item.querySelector('.timeline-title').innerText;
const description = item.querySelector('.timeline-description').innerText;

// Hem başlığı hem de açıklamayı biraz CSS ile biçimlendirerek ekliyoruz
marker.bindPopup(`
    <div style="max-width: 250px;">
        <b style="font-size: 1.1em; color: #1a237e;">${title}</b>
        <hr style="margin: 8px 0; border: 0; border-top: 1px solid #e8eaf6;">
        <p style="font-size: 0.9rem; margin: 0; color: #636e72; line-height: 1.4;">${description}</p>
    </div>
`);
            
            item.addEventListener('click', () => {
                map.flyTo([lat, lng], 8);
                marker.openPopup();
            });
        }
    });

    // Arama fonksiyonu
    const searchInput = document.getElementById('timeline-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            allItems.forEach(item => {
                const text = item.innerText.toLowerCase();
                item.style.display = text.includes(term) ? "block" : "none";
            });
        });
    }searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    markers.clearLayers(); // Önce tüm markerları temizle

    allItems.forEach(item => {
        const text = item.innerText.toLowerCase();
        if (text.includes(term)) {
            item.style.display = 'block';
            
            // Eğer arama terimine uyuyorsa marker'ı geri ekle
            const lat = parseFloat(item.getAttribute('data-lat'));
            const lng = parseFloat(item.getAttribute('data-lng'));
            const marker = L.marker([lat, lng]).bindPopup(item.querySelector('.timeline-title').innerText);
            markers.addLayer(marker);
        } else {
            item.style.display = 'none';
        }
    });
});
});let autoplayInterval = null;
let currentIndex = 0;
const timelineItems = document.querySelectorAll('.timeline-item');

function toggleAutoplay() {
    const btn = document.getElementById('autoplay-button');
    const icon = btn.querySelector('.play-icon');
    const text = btn.querySelector('.play-text');

    if (autoplayInterval) {
        // Durdurma Modu
        clearInterval(autoplayInterval);
        autoplayInterval = null;
        icon.innerText = "▶";
        text.innerText = "Zaman Akışını Başlat";
        btn.style.backgroundColor = "var(--primary)";
    } else {
        // Başlatma Modu
        icon.innerText = "⏸";
        text.innerText = "Akışı Durdur";
        btn.style.backgroundColor = "#d32f2f"; // Durdurma rengi (kırmızımsı)
        
        autoplayInterval = setInterval(() => {
            if (currentIndex >= timelineItems.length) {
                currentIndex = 0; // Başa dön
            }
            
            // Olayı tetikle
            timelineItems[currentIndex].click();
            
            // Paneli o öğeye kaydır (scrolling)
            timelineItems[currentIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            currentIndex++;
        }, 3000); // 3 saniyede bir sonraki olaya geçer
    }
}