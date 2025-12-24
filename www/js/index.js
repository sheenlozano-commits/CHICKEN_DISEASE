// Chicken Disease Expert System with Firebase Integration
// firebase-config.js - Use YOUR specific credentials
const firebaseConfig = {
    apiKey: "AIzaSyCR_DF_7iUgujGAsC1cxRr-FhvtJ2t1AFQ",
    authDomain: "chickendisease-60eae.firebaseapp.com",
    projectId: "chickendisease-60eae",
    storageBucket: "chickendisease-60eae.firebasestorage.app",
    messagingSenderId: "923654987356",
    appId: "1:923654987356:web:your-web-app-id" // You'll need to add a web app
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize services
const db = firebase.firestore();
const auth = firebase.auth();
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Check if Firebase is initialized
    if (!firebase.apps.length) {
        console.error("Firebase not initialized. Please check your firebase-config.js file.");
    }
    
    // Disease database with updated confidence thresholds
    const diseases = [
        {
            id: 1,
            name: "Avian Influenza (Bird Flu)",
            description: "A highly contagious viral infection affecting the respiratory, digestive, and nervous systems of birds. Can range from mild to severe forms with high mortality rates.",
            symptoms: ["Wheezing or coughing", "Sneezing", "Swollen head or face", "Purple discoloration of wattles", "Diarrhea", "Loss of appetite", "Reduced egg production", "Sudden death"],
            treatment: "No specific treatment for birds. Infected flocks must be quarantined and often culled to prevent spread. Supportive care may help in mild cases.",
            prevention: "Implement strict biosecurity measures, control wild bird access, disinfect equipment regularly, and vaccinate if available in your area.",
            vetAdvice: "Immediately contact a veterinarian and government authorities if you suspect avian influenza. This is a reportable disease in many countries.",
            additionalNotes: "Some strains of avian influenza can infect humans. Use protective equipment when handling sick birds.",
            confidenceThreshold: 3,
            keySymptoms: ["Sudden death", "Purple discoloration of wattles", "Swollen head or face"]
        },
        {
            id: 2,
            name: "Newcastle Disease",
            description: "A contagious viral disease that affects respiratory, nervous, and digestive systems. Severity ranges from mild to fatal.",
            symptoms: ["Wheezing or coughing", "Sneezing", "Twisting of head and neck", "Paralysis of legs and wings", "Greenish diarrhea", "Loss of appetite", "Depression", "Swelling around eyes"],
            treatment: "No specific treatment. Supportive care with electrolytes and vitamins may help. Vaccination is the primary control method.",
            prevention: "Vaccinate flocks, practice strict biosecurity, quarantine new birds, and disinfect facilities regularly.",
            vetAdvice: "Contact a veterinarian for proper diagnosis and vaccination guidance. Report outbreaks to authorities if required.",
            additionalNotes: "Newcastle disease vaccines are widely available and effective when properly administered.",
            confidenceThreshold: 3,
            keySymptoms: ["Twisting of head and neck", "Paralysis of legs and wings", "Greenish diarrhea"]
        },
        {
            id: 3,
            name: "Infectious Bronchitis",
            description: "A highly contagious viral respiratory disease that can also affect the kidneys and reproductive system.",
            symptoms: ["Wheezing or coughing", "Sneezing", "Nasal discharge", "Watery eyes", "Reduced egg production", "Misshapen eggs with thin shells", "Depression", "Loss of appetite"],
            treatment: "No direct treatment. Provide warm, draft-free environment, electrolytes in water, and possibly antibiotics for secondary bacterial infections.",
            prevention: "Vaccination, biosecurity measures, and good ventilation in coops.",
            vetAdvice: "Consult a veterinarian for vaccination program and to rule out other respiratory diseases.",
            additionalNotes: "Recovered birds may continue to shed the virus for weeks, posing risk to other chickens.",
            confidenceThreshold: 3,
            keySymptoms: ["Misshapen eggs with thin shells", "Nasal discharge", "Watery eyes"]
        },
        {
            id: 4,
            name: "Fowl Cholera",
            description: "A bacterial disease caused by Pasteurella multocida that can occur as acute septicemia or chronic localized infection.",
            symptoms: ["Swollen wattles", "Purple discoloration of wattles", "Labored breathing", "Diarrhea", "Loss of appetite", "Sudden death", "Lameness", "Nasal discharge"],
            treatment: "Antibiotics such as sulfonamides, tetracyclines, or erythromycin. Treat entire flock as directed by a veterinarian.",
            prevention: "Vaccination, rodent control, proper sanitation, and avoiding overcrowding.",
            vetAdvice: "Consult a veterinarian for appropriate antibiotic treatment and to confirm diagnosis.",
            additionalNotes: "Can be spread by wild birds, rodents, and contaminated equipment. Recovered birds may become carriers.",
            confidenceThreshold: 3,
            keySymptoms: ["Swollen wattles", "Lameness", "Sudden death"]
        },
        {
            id: 5,
            name: "Marek's Disease",
            description: "A highly contagious viral disease that causes tumors in nerves, organs, and skin. Most common in young chickens.",
            symptoms: ["Paralysis of legs and wings", "Weight loss", "Grey iris or irregular pupil", "Labored breathing", "Loss of appetite", "Depression", "Enlarged feather follicles"],
            treatment: "No treatment for infected birds. Vaccination of day-old chicks is the only effective control.",
            prevention: "Vaccinate all chicks, practice strict biosecurity, and maintain all-in/all-out flock management.",
            vetAdvice: "Consult a veterinarian for proper diagnosis and vaccination guidance.",
            additionalNotes: "The virus persists in the environment for long periods and is spread through feather dander.",
            confidenceThreshold: 2,
            keySymptoms: ["Paralysis of legs and wings", "Grey iris or irregular pupil", "Weight loss"]
        },
        {
            id: 6,
            name: "Coccidiosis",
            description: "A parasitic disease of the intestinal tract caused by protozoa. Common in young birds kept in crowded or wet conditions.",
            symptoms: ["Bloody diarrhea", "Weight loss", "Pale combs and wattles", "Ruffled feathers", "Loss of appetite", "Depression", "Dehydration", "Huddling together"],
            treatment: "Anticoccidial drugs such as amprolium or sulfa drugs. Provide electrolytes and vitamins in water.",
            prevention: "Use anticoccidial feed for young birds, keep litter dry, avoid overcrowding, and practice good sanitation.",
            vetAdvice: "Consult a veterinarian for proper diagnosis and treatment plan, as other diseases can cause similar symptoms.",
            additionalNotes: "Some degree of exposure helps build immunity, but overwhelming infection causes disease.",
            confidenceThreshold: 2,
            keySymptoms: ["Bloody diarrhea", "Pale combs and wattles", "Huddling together"]
        },
        {
            id: 7,
            name: "Infectious Coryza",
            description: "A bacterial respiratory disease characterized by nasal discharge, facial swelling, and conjunctivitis.",
            symptoms: ["Swollen head or face", "Nasal discharge", "Sneezing", "Watery eyes", "Swelling around eyes", "Loss of appetite", "Reduced egg production", "Rattling breathing"],
            treatment: "Antibiotics such as erythromycin or sulfonamides. Treat entire flock as infection spreads quickly.",
            prevention: "Vaccination, biosecurity, all-in/all-out management, and avoiding mixing age groups.",
            vetAdvice: "Consult a veterinarian for appropriate antibiotic treatment and to confirm diagnosis.",
            additionalNotes: "Recovered birds may become carriers and shed bacteria intermittently, infecting new birds.",
            confidenceThreshold: 3,
            keySymptoms: ["Swollen head or face", "Swelling around eyes", "Rattling breathing"]
        }
    ];

    // Symptoms database grouped by category
    const symptomsByCategory = {
        respiratory: [
            { id: "s1", name: "Wheezing or coughing", diseases: [1, 2, 3] },
            { id: "s2", name: "Sneezing", diseases: [1, 2, 3, 7] },
            { id: "s3", name: "Nasal discharge", diseases: [3, 4, 7] },
            { id: "s4", name: "Labored breathing", diseases: [1, 4, 5] },
            { id: "s5", name: "Rattling breathing", diseases: [7] }
        ],
        digestive: [
            { id: "s6", name: "Diarrhea", diseases: [1, 2, 4] },
            { id: "s7", name: "Bloody diarrhea", diseases: [6] },
            { id: "s8", name: "Greenish diarrhea", diseases: [2] },
            { id: "s9", name: "Loss of appetite", diseases: [1, 2, 3, 4, 5, 6, 7] },
            { id: "s10", name: "Weight loss", diseases: [5, 6] }
        ],
        general: [
            { id: "s11", name: "Swollen head or face", diseases: [1, 7] },
            { id: "s12", name: "Swollen wattles", diseases: [4] },
            { id: "s13", name: "Purple discoloration of wattles", diseases: [1, 4] },
            { id: "s14", name: "Twisting of head and neck", diseases: [2] },
            { id: "s15", name: "Paralysis of legs and wings", diseases: [2, 5] },
            { id: "s16", name: "Pale combs and wattles", diseases: [6] },
            { id: "s17", name: "Watery eyes", diseases: [3, 7] },
            { id: "s18", name: "Swelling around eyes", diseases: [2, 7] },
            { id: "s19", name: "Grey iris or irregular pupil", diseases: [5] },
            { id: "s20", name: "Reduced egg production", diseases: [1, 3, 7] },
            { id: "s21", name: "Misshapen eggs with thin shells", diseases: [3] },
            { id: "s22", name: "Depression", diseases: [2, 3, 5, 6] },
            { id: "s23", name: "Ruffled feathers", diseases: [6] },
            { id: "s24", name: "Sudden death", diseases: [1, 4] },
            { id: "s25", name: "Lameness", diseases: [4] },
            { id: "s26", name: "Huddling together", diseases: [6] }
        ]
    };

    // DOM Elements
    const analyzeBtn = document.getElementById('analyze-btn');
    const resetBtn = document.getElementById('reset-btn');
    const selectedCountElement = document.getElementById('selected-count');
    const diagnosisResult = document.getElementById('diagnosis-result');
    const noResult = document.getElementById('no-result');
    const noMatch = document.getElementById('no-match');
    
    // State
    let selectedSymptoms = [];
    let currentDiagnosis = null;
    let sessionId = generateSessionId();
    
    // Initialize the application
    function init() {
        populateSymptoms();
        populateDiseases();
        updateSelectedCount();
        setupEventListeners();
        
        // Record session start in Firebase
        recordSessionStart();
        
        // Load statistics (optional)
        // loadStatistics();
    }
    
    // Generate a unique session ID
    function generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    // Record session start in Firebase
    async function recordSessionStart() {
        try {
            await db.collection('sessions').doc(sessionId).set({
                sessionId: sessionId,
                startTime: firebase.firestore.FieldValue.serverTimestamp(),
                userAgent: navigator.userAgent,
                screenResolution: `${window.screen.width}x${window.screen.height}`,
                platform: navigator.platform
            });
            console.log('Session recorded in Firebase');
        } catch (error) {
            console.error('Error recording session:', error);
        }
    }
    
    // Populate symptoms checkboxes
    function populateSymptoms() {
        // Respiratory symptoms
        const respiratoryContainer = document.getElementById('respiratory-symptoms');
        symptomsByCategory.respiratory.forEach(symptom => {
            respiratoryContainer.appendChild(createSymptomCheckbox(symptom));
        });
        
        // Digestive symptoms
        const digestiveContainer = document.getElementById('digestive-symptoms');
        symptomsByCategory.digestive.forEach(symptom => {
            digestiveContainer.appendChild(createSymptomCheckbox(symptom));
        });
        
        // General symptoms
        const generalContainer = document.getElementById('general-symptoms');
        symptomsByCategory.general.forEach(symptom => {
            generalContainer.appendChild(createSymptomCheckbox(symptom));
        });
    }
    
    // Create symptom checkbox element
    function createSymptomCheckbox(symptom) {
        const div = document.createElement('div');
        div.className = 'symptom-item';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = symptom.id;
        checkbox.value = symptom.id;
        checkbox.dataset.diseases = symptom.diseases.join(',');
        
        const label = document.createElement('label');
        label.htmlFor = symptom.id;
        label.textContent = symptom.name;
        
        div.appendChild(checkbox);
        div.appendChild(label);
        
        // Add event listener
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                selectedSymptoms.push({
                    id: this.id,
                    name: symptom.name,
                    diseases: symptom.diseases
                });
            } else {
                selectedSymptoms = selectedSymptoms.filter(s => s.id !== this.id);
            }
            updateSelectedCount();
        });
        
        return div;
    }
    
    // Populate disease reference cards
    function populateDiseases() {
        const container = document.getElementById('diseases-container');
        
        diseases.forEach(disease => {
            const card = document.createElement('div');
            card.className = 'disease-card';
            
            // Limit symptoms display for card
            const displayedSymptoms = disease.symptoms.slice(0, 5);
            
            card.innerHTML = `
                <h3>${disease.name}</h3>
                <p>${disease.description.substring(0, 150)}...</p>
                <div class="disease-symptoms">
                    <h4>Common Symptoms:</h4>
                    <ul>
                        ${displayedSymptoms.map(s => `<li>${s}</li>`).join('')}
                        ${disease.symptoms.length > 5 ? `<li>+ ${disease.symptoms.length - 5} more</li>` : ''}
                    </ul>
                </div>
            `;
            
            container.appendChild(card);
        });
    }
    
    // Update selected symptoms count
    function updateSelectedCount() {
        selectedCountElement.textContent = selectedSymptoms.length;
    }
    
    // Setup event listeners
    function setupEventListeners() {
        analyzeBtn.addEventListener('click', analyzeSymptoms);
        resetBtn.addEventListener('click', resetSelections);
        
        // Add beforeunload event to record session end
        window.addEventListener('beforeunload', recordSessionEnd);
    }
    
    // Record session end in Firebase
    async function recordSessionEnd() {
        try {
            await db.collection('sessions').doc(sessionId).update({
                endTime: firebase.firestore.FieldValue.serverTimestamp(),
                duration: Date.now() - parseInt(sessionId.split('_')[1])
            });
        } catch (error) {
            console.error('Error recording session end:', error);
        }
    }
    
    // Calculate match score for a disease
    function calculateMatchScore(disease, matchedSymptoms) {
        let score = 0;
        
        // Base score: number of matched symptoms
        score = matchedSymptoms.length;
        
        // Bonus points for key symptoms
        matchedSymptoms.forEach(symptomName => {
            if (disease.keySymptoms.includes(symptomName)) {
                score += 2; // Extra weight for key symptoms
            }
        });
        
        // Adjust for symptom importance (some symptoms are more specific)
        const specificSymptoms = ["Bloody diarrhea", "Twisting of head and neck", "Paralysis of legs and wings", 
                                  "Misshapen eggs with thin shells", "Grey iris or irregular pupil"];
        
        matchedSymptoms.forEach(symptomName => {
            if (specificSymptoms.includes(symptomName)) {
                score += 1; // Extra weight for very specific symptoms
            }
        });
        
        return score;
    }
    
    // Analyze selected symptoms
    async function analyzeSymptoms() {
        if (selectedSymptoms.length === 0) {
            alert('Please select at least one symptom before analyzing.');
            return;
        }
        
        // Show loading state
        analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
        analyzeBtn.disabled = true;
        
        try {
            // Get selected symptom names
            const selectedSymptomNames = selectedSymptoms.map(s => s.name);
            
            // Record symptom selection in Firebase
            await recordSymptomSelection(selectedSymptomNames);
            
            // Calculate match scores for all diseases
            const diseaseScores = diseases.map(disease => {
                // Find which symptoms match this disease
                const matchedSymptoms = disease.symptoms.filter(symptom => 
                    selectedSymptomNames.includes(symptom)
                );
                
                // Calculate match score
                const matchScore = calculateMatchScore(disease, matchedSymptoms);
                
                // Calculate percentage match
                const matchPercentage = Math.round((matchedSymptoms.length / selectedSymptoms.length) * 100);
                
                return {
                    disease: disease,
                    matchedSymptoms: matchedSymptoms,
                    matchCount: matchedSymptoms.length,
                    matchScore: matchScore,
                    matchPercentage: matchPercentage,
                    hasKeySymptoms: disease.keySymptoms.some(keySymptom => 
                        selectedSymptomNames.includes(keySymptom)
                    )
                };
            });
            
            // Sort by match score (highest first)
            diseaseScores.sort((a, b) => b.matchScore - a.matchScore);
            
            // Find the best match
            let bestMatch = null;
            
            // Criteria for a valid diagnosis:
            // 1. At least 2 matched symptoms
            // 2. Match percentage at least 40%
            // 3. Highest match score among qualifying diseases
            
            const qualifyingMatches = diseaseScores.filter(score => 
                score.matchCount >= 2 && score.matchPercentage >= 40
            );
            
            if (qualifyingMatches.length > 0) {
                // Take the best match from qualifying ones
                bestMatch = qualifyingMatches[0];
                
                // If we have multiple diseases with same score, check for key symptoms
                if (qualifyingMatches.length > 1 && qualifyingMatches[0].matchScore === qualifyingMatches[1].matchScore) {
                    // Prefer diseases that have key symptoms matched
                    const bestWithKeySymptoms = qualifyingMatches.find(match => match.hasKeySymptoms);
                    if (bestWithKeySymptoms) {
                        bestMatch = bestWithKeySymptoms;
                    }
                }
            } else if (selectedSymptoms.length === 1) {
                // Special case: if only one symptom selected, show possible matches
                const possibleMatches = diseaseScores.filter(score => score.matchCount === 1);
                if (possibleMatches.length > 0) {
                    // Sort by importance of symptom
                    possibleMatches.sort((a, b) => {
                        const aHasKey = a.disease.keySymptoms.some(k => selectedSymptomNames.includes(k));
                        const bHasKey = b.disease.keySymptoms.some(k => selectedSymptomNames.includes(k));
                        return bHasKey - aHasKey;
                    });
                    
                    bestMatch = possibleMatches[0];
                }
            }
            
            // Display results
            if (bestMatch && bestMatch.matchCount > 0) {
                currentDiagnosis = bestMatch;
                displayDiagnosis(bestMatch);
                
                // Record diagnosis in Firebase
                await recordDiagnosis(bestMatch, selectedSymptomNames);
            } else {
                showNoMatch();
                
                // Record no-match in Firebase
                await recordNoMatch(selectedSymptomNames);
            }
            
        } catch (error) {
            console.error('Error during analysis:', error);
            alert('An error occurred during analysis. Please try again.');
        } finally {
            // Reset button state
            analyzeBtn.innerHTML = '<i class="fas fa-search"></i> Analyze Symptoms';
            analyzeBtn.disabled = false;
        }
    }
    
    // Record symptom selection in Firebase
    async function recordSymptomSelection(symptoms) {
        try {
            await db.collection('symptomSelections').add({
                sessionId: sessionId,
                symptoms: symptoms,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                symptomCount: symptoms.length
            });
            
            // Update symptom frequency statistics
            symptoms.forEach(async symptom => {
                const statRef = db.collection('statistics').doc('symptomFrequency');
                await db.runTransaction(async (transaction) => {
                    const doc = await transaction.get(statRef);
                    if (doc.exists) {
                        const data = doc.data();
                        const currentCount = data[symptom] || 0;
                        transaction.update(statRef, { [symptom]: currentCount + 1 });
                    } else {
                        const initialData = {};
                        symptoms.forEach(s => initialData[s] = 1);
                        transaction.set(statRef, initialData);
                    }
                });
            });
        } catch (error) {
            console.error('Error recording symptoms:', error);
        }
    }
    
    // Record diagnosis in Firebase
    async function recordDiagnosis(matchData, selectedSymptoms) {
        try {
            const diagnosisData = {
                sessionId: sessionId,
                diseaseName: matchData.disease.name,
                diseaseId: matchData.disease.id,
                confidence: matchData.matchPercentage,
                matchedSymptoms: matchData.matchedSymptoms,
                selectedSymptoms: selectedSymptoms,
                matchCount: matchData.matchCount,
                hasKeySymptoms: matchData.hasKeySymptoms,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            };
            
            await db.collection('diagnoses').add(diagnosisData);
            
            // Update disease frequency statistics
            const diseaseStatRef = db.collection('statistics').doc('diseaseFrequency');
            await db.runTransaction(async (transaction) => {
                const doc = await transaction.get(diseaseStatRef);
                if (doc.exists) {
                    const data = doc.data();
                    const currentCount = data[matchData.disease.name] || 0;
                    transaction.update(diseaseStatRef, { 
                        [matchData.disease.name]: currentCount + 1,
                        lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
                    });
                } else {
                    const initialData = {
                        [matchData.disease.name]: 1,
                        lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
                    };
                    transaction.set(diseaseStatRef, initialData);
                }
            });
            
        } catch (error) {
            console.error('Error recording diagnosis:', error);
        }
    }
    
    // Record no-match in Firebase
    async function recordNoMatch(selectedSymptoms) {
        try {
            await db.collection('noMatches').add({
                sessionId: sessionId,
                symptoms: selectedSymptoms,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                symptomCount: selectedSymptoms.length
            });
        } catch (error) {
            console.error('Error recording no-match:', error);
        }
    }
    
    // Display diagnosis results
    function displayDiagnosis(matchData) {
        // Hide other result states
        noResult.style.display = 'none';
        noMatch.style.display = 'none';
        
        // Show diagnosis result
        diagnosisResult.style.display = 'block';
        
        const disease = matchData.disease;
        const matchCount = matchData.matchCount;
        const matchedSymptoms = matchData.matchedSymptoms;
        const totalDiseaseSymptoms = disease.symptoms.length;
        
        // Calculate confidence percentage - improved formula
        const baseConfidence = Math.min(100, Math.round((matchCount / totalDiseaseSymptoms) * 100));
        const adjustedConfidence = Math.min(100, baseConfidence + (matchData.hasKeySymptoms ? 15 : 0));
        
        // Update diagnosis information
        document.getElementById('disease-name').textContent = disease.name;
        document.getElementById('confidence-value').textContent = `${adjustedConfidence}%`;
        document.getElementById('disease-description').textContent = disease.description;
        document.getElementById('treatment-advice').textContent = disease.treatment;
        document.getElementById('prevention-advice').textContent = disease.prevention;
        document.getElementById('vet-advice').textContent = disease.vetAdvice;
        document.getElementById('additional-notes').textContent = disease.additionalNotes;
        
        // Update matched symptoms list
        const symptomsList = document.getElementById('matched-symptoms-list');
        symptomsList.innerHTML = '';
        
        matchedSymptoms.forEach(symptom => {
            const li = document.createElement('li');
            li.textContent = symptom;
            
            // Highlight key symptoms
            if (disease.keySymptoms.includes(symptom)) {
                li.innerHTML = `<strong>${symptom} (Key Symptom)</strong>`;
            }
            
            symptomsList.appendChild(li);
        });
        
        // Add note if not all selected symptoms matched
        if (matchCount < selectedSymptoms.length) {
            const unmatchedCount = selectedSymptoms.length - matchCount;
            const li = document.createElement('li');
            li.style.color = '#666';
            li.style.fontStyle = 'italic';
            li.textContent = `Note: ${unmatchedCount} selected symptom(s) not typical for this disease`;
            symptomsList.appendChild(li);
        }
        
        // Add feedback buttons
        const feedbackDiv = document.createElement('div');
        feedbackDiv.className = 'feedback-buttons';
        feedbackDiv.innerHTML = `
            <p style="margin-top: 15px; font-weight: 600;">Was this diagnosis helpful?</p>
            <button id="feedback-yes" class="feedback-btn yes-btn">
                <i class="fas fa-thumbs-up"></i> Yes
            </button>
            <button id="feedback-no" class="feedback-btn no-btn">
                <i class="fas fa-thumbs-down"></i> No
            </button>
        `;
        
        // Check if feedback buttons already exist
        const existingFeedback = symptomsList.querySelector('.feedback-buttons');
        if (!existingFeedback) {
            symptomsList.appendChild(feedbackDiv);
            
            // Add feedback event listeners
            document.getElementById('feedback-yes').addEventListener('click', () => {
                recordFeedback(true);
                showFeedbackThankYou(true);
            });
            
            document.getElementById('feedback-no').addEventListener('click', () => {
                recordFeedback(false);
                showFeedbackThankYou(false);
            });
        }
        
        // Update confidence badge color based on confidence level
        const confidenceBadge = document.getElementById('confidence-badge');
        if (adjustedConfidence >= 70) {
            confidenceBadge.style.backgroundColor = '#2c8c5a'; // Green - High confidence
        } else if (adjustedConfidence >= 50) {
            confidenceBadge.style.backgroundColor = '#f0b400'; // Yellow - Moderate confidence
        } else {
            confidenceBadge.style.backgroundColor = '#e74c3c'; // Red - Low confidence
        }
        
        // Scroll to results
        diagnosisResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // Record user feedback in Firebase
    async function recordFeedback(isHelpful) {
        if (!currentDiagnosis) return;
        
        try {
            await db.collection('feedback').add({
                sessionId: sessionId,
                diseaseName: currentDiagnosis.disease.name,
                diseaseId: currentDiagnosis.disease.id,
                isHelpful: isHelpful,
                confidence: currentDiagnosis.matchPercentage,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            });
            
            // Update feedback statistics
            const feedbackStatRef = db.collection('statistics').doc('feedback');
            await db.runTransaction(async (transaction) => {
                const doc = await transaction.get(feedbackStatRef);
                if (doc.exists) {
                    const data = doc.data();
                    const helpfulCount = data.helpful || 0;
                    const unhelpfulCount = data.unhelpful || 0;
                    
                    if (isHelpful) {
                        transaction.update(feedbackStatRef, { 
                            helpful: helpfulCount + 1,
                            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
                        });
                    } else {
                        transaction.update(feedbackStatRef, { 
                            unhelpful: unhelpfulCount + 1,
                            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
                        });
                    }
                } else {
                    const initialData = {
                        helpful: isHelpful ? 1 : 0,
                        unhelpful: isHelpful ? 0 : 1,
                        lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
                    };
                    transaction.set(feedbackStatRef, initialData);
                }
            });
            
        } catch (error) {
            console.error('Error recording feedback:', error);
        }
    }
    
    // Show feedback thank you message
    function showFeedbackThankYou(isHelpful) {
        const feedbackDiv = document.querySelector('.feedback-buttons');
        if (feedbackDiv) {
            feedbackDiv.innerHTML = `
                <div style="background-color: ${isHelpful ? '#d4edda' : '#f8d7da'}; 
                            color: ${isHelpful ? '#155724' : '#721c24'}; 
                            padding: 10px; 
                            border-radius: 5px; 
                            margin-top: 10px;">
                    <i class="fas ${isHelpful ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                    <strong>Thank you for your feedback!</strong>
                    <p style="margin: 5px 0 0 0;">Your response has been recorded.</p>
                </div>
            `;
        }
    }
    
    // Show no match found
    function showNoMatch() {
        noResult.style.display = 'none';
        diagnosisResult.style.display = 'none';
        noMatch.style.display = 'block';
        
        // Scroll to results
        noMatch.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // Reset all selections
    function resetSelections() {
        // Clear selected symptoms array
        selectedSymptoms = [];
        
        // Uncheck all checkboxes
        document.querySelectorAll('.symptom-item input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = false;
        });
        
        // Update count
        updateSelectedCount();
        
        // Reset results display
        diagnosisResult.style.display = 'none';
        noMatch.style.display = 'none';
        noResult.style.display = 'block';
        
        // Clear current diagnosis
        currentDiagnosis = null;
    }
    
    // Load and display statistics (optional feature)
    async function loadStatistics() {
        try {
            const statRef = db.collection('statistics').doc('diseaseFrequency');
            const doc = await statRef.get();
            
            if (doc.exists) {
                const data = doc.data();
                console.log('Disease frequency statistics:', data);
                
                // You could display these statistics in the UI
                // For example, show the most frequently diagnosed diseases
            }
        } catch (error) {
            console.error('Error loading statistics:', error);
        }
    }
    
    // Add CSS for feedback buttons
    const style = document.createElement('style');
    style.textContent = `
        .feedback-buttons {
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px dashed #ddd;
        }
        
        .feedback-btn {
            padding: 8px 20px;
            margin-right: 10px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s;
        }
        
        .yes-btn {
            background-color: #4CAF50;
            color: white;
        }
        
        .yes-btn:hover {
            background-color: #45a049;
            transform: translateY(-2px);
        }
        
        .no-btn {
            background-color: #f44336;
            color: white;
        }
        
        .no-btn:hover {
            background-color: #da190b;
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(style);
    
    // Initialize the application
    init();
});