// Basis Pengetahuan (Rules)
const knowledgeBase = {
    diseases: {
        "GERD": {
            name: "Gastroesophageal Reflux Disease (GERD)",
            description: "Kondisi kronis dimana asam lambung naik ke esofagus",
            severity: "Tinggi",
            recommendation: "Hindari makanan pedas, asam, dan berlemak. Makan porsi kecil tapi sering. Jangan langsung tidur setelah makan.",
            medication: "Antasida, H2 Receptor Antagonists, Proton Pump Inhibitors"
        },
        "Gastritis": {
            name: "Gastritis Akut",
            description: "Peradangan lapisan lambung",
            severity: "Sedang",
            recommendation: "Hindari alkohol, rokok, dan makanan yang mengiritasi lambung. Kelola stres dengan baik.",
            medication: "Antasida, Antibiotik (jika ada infeksi H. pylori)"
        },
        "Dispepsia": {
            name: "Dispepsia Fungsional",
            description: "Gangguan pencernaan tanpa kelainan organik",
            severity: "Ringan-Sedang",
            recommendation: "Makan secara teratur, kunyah makanan dengan baik. Hindari makanan berlemak dan minuman berkarbonasi.",
            medication: "Antasida, Prokinetik"
        },
        "Maag": {
            name: "Tukak Lambung (Maag)",
            description: "Luka pada lapisan lambung atau duodenum",
            severity: "Sedang-Tinggi",
            recommendation: "Hindari NSAID, alkohol, dan rokok. Makan makanan lunak dan mudah dicerna.",
            medication: "PPI, Antibiotik, Cytoprotective Agents"
        }
    },
    
    rules: [
        {
            id: "R1",
            disease: "GERD",
            symptoms: ["nyeri_dada", "asam_naik", "sulit_menelan", "batuk_kronis"],
            threshold: 3,
            confidence: 0.9
        },
        {
            id: "R2",
            disease: "GERD",
            symptoms: ["nyeri_dada", "asam_naik", "suara_serak"],
            threshold: 2,
            confidence: 0.8
        },
        {
            id: "R3",
            disease: "Gastritis",
            symptoms: ["sakit_perut", "mual", "perut_kembung", "nafsu_makan_turun"],
            threshold: 3,
            confidence: 0.85
        },
        {
            id: "R4",
            disease: "Dispepsia",
            symptoms: ["perut_kembung", "cepat_kenyang", "sendawa", "mual"],
            threshold: 3,
            confidence: 0.75
        },
        {
            id: "R5",
            disease: "Maag",
            symptoms: ["sakit_perut", "mual", "muntah", "perut_kembung", "nafsu_makan_turun"],
            threshold: 4,
            confidence: 0.88
        }
    ],
    
    symptoms: [
        { id: "nyeri_dada", name: "Nyeri dada atau heartburn", description: "Rasa panas atau terbakar di dada" },
        { id: "asam_naik", name: "Asam lambung naik ke tenggorokan", description: "Rasa asam atau pahit di mulut" },
        { id: "sulit_menelan", name: "Sulit menelan (disfagia)", description: "Kesulitan saat menelan makanan" },
        { id: "batuk_kronis", name: "Batuk kronis", description: "Batuk terus menerus tanpa sebab jelas" },
        { id: "suara_serak", name: "Suara serak", description: "Perubahan suara menjadi serak" },
        { id: "sakit_perut", name: "Sakit perut bagian atas", description: "Nyeri atau tidak nyaman di ulu hati" },
        { id: "mual", name: "Mual", description: "Perasaan ingin muntah" },
        { id: "perut_kembung", name: "Perut kembung", description: "Perut terasa penuh dan begah" },
        { id: "nafsu_makan_turun", name: "Nafsu makan menurun", description: "Tidak selera makan" },
        { id: "cepat_kenyang", name: "Cepat kenyang", description: "Merasa kenyang padahal baru makan sedikit" },
        { id: "sendawa", name: "Sering sendawa", description: "Sendawa berlebihan" },
        { id: "muntah", name: "Muntah", description: "Muntah setelah makan atau minum" }
    ]
};

// Sistem Pakar dengan Forward Chaining
class ExpertSystem {
    constructor() {
        this.selectedSymptoms = new Set();
        this.inferenceSteps = [];
    }
    
    // Forward Chaining Algorithm
    forwardChain() {
        this.inferenceSteps = [];
        const results = [];
        
        // Iterasi melalui semua rules
        knowledgeBase.rules.forEach(rule => {
            const matchedSymptoms = rule.symptoms.filter(symptom => 
                this.selectedSymptoms.has(symptom)
            );
            
            const matchCount = matchedSymptoms.length;
            const matchPercentage = (matchCount / rule.threshold) * 100;
            
            // Catat langkah inferensi
            this.inferenceSteps.push({
                rule: rule.id,
                matched: matchedSymptoms,
                matchCount,
                threshold: rule.threshold,
                percentage: matchPercentage
            });
            
            // Jika gejala memenuhi threshold
            if (matchCount >= rule.threshold) {
                const confidence = rule.confidence * (matchCount / rule.symptoms.length);
                results.push({
                    disease: rule.disease,
                    confidence: confidence,
                    matchedSymptoms: matchedSymptoms,
                    rule: rule.id
                });
            }
        });
        
        // Urutkan berdasarkan confidence tertinggi
        results.sort((a, b) => b.confidence - a.confidence);
        
        return results;
    }
    
    // Hitung certainty factor
    calculateCertaintyFactor(matchCount, totalSymptoms) {
        return (matchCount / totalSymptoms) * 100;
    }
}

// UI Controller
class UIController {
    constructor() {
        this.expertSystem = new ExpertSystem();
        this.init();
    }
    
    init() {
        this.renderSymptoms();
        this.renderRules();
        this.setupEventListeners();
    }
    
    renderSymptoms() {
        const container = document.getElementById('symptoms-list');
        container.innerHTML = '';
        
        knowledgeBase.symptoms.forEach(symptom => {
            const symptomElement = document.createElement('div');
            symptomElement.className = 'symptom-item';
            symptomElement.innerHTML = `
                <label>
                    <input type="checkbox" data-id="${symptom.id}">
                    <span>
                        <strong>${symptom.name}</strong>
                        <small>${symptom.description}</small>
                    </span>
                </label>
            `;
            container.appendChild(symptomElement);
        });
    }
    
    renderRules() {
        const container = document.getElementById('rules-display');
        container.innerHTML = '<div class="rules-list"></div>';
        const rulesList = container.querySelector('.rules-list');
        
        knowledgeBase.rules.forEach(rule => {
            const ruleElement = document.createElement('div');
            ruleElement.className = 'rule-item';
            ruleElement.innerHTML = `
                <strong>${rule.id}:</strong> Jika ${rule.symptoms.map(s => 
                    `<span class="symptom-tag">${this.getSymptomName(s)}</span>`
                ).join(' + ')}<br>
                <em>Maka kemungkinan: ${knowledgeBase.diseases[rule.disease].name}</em>
                <br><small>Threshold: ${rule.threshold} gejala | Confidence: ${(rule.confidence * 100).toFixed(0)}%</small>
            `;
            rulesList.appendChild(ruleElement);
        });
    }
    
    getSymptomName(id) {
        const symptom = knowledgeBase.symptoms.find(s => s.id === id);
        return symptom ? symptom.name.split('(')[0].trim() : id;
    }
    
    setupEventListeners() {
        // Checkbox symptoms
        document.getElementById('symptoms-list').addEventListener('change', (e) => {
            if (e.target.type === 'checkbox') {
                const symptomId = e.target.dataset.id;
                if (e.target.checked) {
                    this.expertSystem.selectedSymptoms.add(symptomId);
                    e.target.closest('.symptom-item').classList.add('selected');
                } else {
                    this.expertSystem.selectedSymptoms.delete(symptomId);
                    e.target.closest('.symptom-item').classList.remove('selected');
                }
            }
        });
        
        // Diagnose button
        document.getElementById('diagnose-btn').addEventListener('click', () => {
            this.performDiagnosis();
        });
        
        // Reset button
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.resetDiagnosis();
        });
    }
    
    performDiagnosis() {
        if (this.expertSystem.selectedSymptoms.size === 0) {
            alert('Pilih setidaknya satu gejala terlebih dahulu!');
            return;
        }
        
        // Jalankan forward chaining
        const results = this.expertSystem.forwardChain();
        
        // Tampilkan proses inferensi
        this.displayInferenceSteps();
        
        // Tampilkan hasil
        this.displayResults(results);
    }
    
    displayInferenceSteps() {
        const container = document.getElementById('inference-steps');
        container.innerHTML = '<h4>Langkah-langkah Inferensi:</h4>';
        
        this.expertSystem.inferenceSteps.forEach(step => {
            const stepElement = document.createElement('div');
            stepElement.className = 'step';
            
            const matchedNames = step.matched.map(s => this.getSymptomName(s));
            
            stepElement.innerHTML = `
                <strong>${step.rule}:</strong> Cocok ${step.matchCount} gejala 
                (${matchedNames.join(', ')})<br>
                <small>Threshold: ${step.threshold} | Match: ${step.percentage.toFixed(0)}%</small>
            `;
            
            container.appendChild(stepElement);
        });
    }
    
    displayResults(results) {
        const container = document.getElementById('result-container');
        
        if (results.length === 0) {
            container.innerHTML = `
                <div class="diagnosis-result">
                    <div class="no-result">
                        <i class="fas fa-question-circle" style="font-size: 4rem; color: #f39c12;"></i>
                        <h3>Tidak Ada Diagnosis yang Cocok</h3>
                        <p>Gejala yang dipilih tidak memenuhi kriteria diagnosa penyakit asam lambung yang diketahui.</p>
                        <p>Disarankan untuk konsultasi dengan dokter spesialis pencernaan.</p>
                    </div>
                </div>
            `;
            return;
        }
        
        const topResult = results[0];
        const diseaseInfo = knowledgeBase.diseases[topResult.disease];
        
        // Format confidence
        const confidencePercent = (topResult.confidence * 100).toFixed(1);
        let confidenceLevel = "Rendah";
        let confidenceColor = "#e74c3c";
        
        if (topResult.confidence > 0.7) {
            confidenceLevel = "Tinggi";
            confidenceColor = "#27ae60";
        } else if (topResult.confidence > 0.4) {
            confidenceLevel = "Sedang";
            confidenceColor = "#f39c12";
        }
        
        container.innerHTML = `
            <div class="diagnosis-result">
                <h2 class="disease-name">${diseaseInfo.name}</h2>
                <p><strong>Deskripsi:</strong> ${diseaseInfo.description}</p>
                
                <div class="confidence" style="border-left-color: ${confidenceColor}">
                    <h4><i class="fas fa-chart-line"></i> Tingkat Keyakinan Diagnosis</h4>
                    <div class="confidence-bar">
                        <div class="confidence-fill" style="width: ${confidencePercent}%; background: ${confidenceColor}"></div>
                    </div>
                    <p>${confidencePercent}% (${confidenceLevel})</p>
                    <small>Berdasarkan ${topResult.matchedSymptoms.length} gejala yang cocok dengan Rule ${topResult.rule}</small>
                </div>
                
                <div class="severity">
                    <h4><i class="fas fa-exclamation-triangle"></i> Tingkat Keparahan</h4>
                    <p>${diseaseInfo.severity}</p>
                </div>
                
                <div class="recommendation">
                    <h4><i class="fas fa-hand-holding-heart"></i> Rekomendasi</h4>
                    <p>${diseaseInfo.recommendation}</p>
                </div>
                
                <div class="medication">
                    <h4><i class="fas fa-pills"></i> Pengobatan yang Mungkin</h4>
                    <p>${diseaseInfo.medication}</p>
                    <small><i>Catatan: Konsultasikan dengan dokter sebelum mengonsumsi obat</i></small>
                </div>
                
                <div class="matched-symptoms">
                    <h4><i class="fas fa-check-circle"></i> Gejala yang Cocok</h4>
                    <div class="symptoms-tags">
                        ${topResult.matchedSymptoms.map(s => 
                            `<span class="symptom-tag">${this.getSymptomName(s)}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>
        `;
    }
    
    resetDiagnosis() {
        // Reset selected symptoms
        this.expertSystem.selectedSymptoms.clear();
        
        // Uncheck all checkboxes
        document.querySelectorAll('#symptoms-list input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = false;
            checkbox.closest('.symptom-item').classList.remove('selected');
        });
        
        // Reset results display
        document.getElementById('result-container').innerHTML = `
            <div class="initial-message">
                <i class="fas fa-heartbeat"></i>
                <p>Pilih gejala yang Anda alami, lalu klik "Mulai Diagnosis"</p>
            </div>
        `;
        
        // Clear inference steps
        document.getElementById('inference-steps').innerHTML = '';
    }
}

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', () => {
    new UIController();
});