
        // Constants
        const CONSTANTS = {
            DEFAULT_STUDY_TIME: 120,
            DEFAULT_ANSWER_TIME: 10,
            POINTS_PER_CORRECT: 100,
            BONUS_TIME_POINTS: 10,
            REGIONS: {
                'Europe': 'Europa',
                'Asia': 'Asia',
                'Africa': 'África',
                'North America': 'América del Norte',
                'South America': 'América del Sur',
                'Oceania': 'Oceanía',
                'Central America': 'América Central',
                'Middle East': 'Medio Oriente'
            }
        };

        // Translations
        const translations = {
            es: {
                'app-title': 'Ríos y Cordilleras del Mundo',
                'app-subtitle': 'Explora la geografía física del planeta',
                'region-title': 'Selecciona por Regiones',
                'manual-title': 'Selección Manual',
                'config-title': 'Configuración',
                'study-time-label': 'Tiempo de estudio',
                'answer-time-label': 'Tiempo por respuesta',
                'questions-label': 'Número de preguntas',
                'start-btn': 'Comenzar Aprendizaje',
                'learning-title': 'Tiempo de Estudio',
                'learning-instruction': 'Memoriza los siguientes elementos:',
                'score-label': 'Puntuación',
                'question-counter-label': 'Pregunta',
                'correct-label': 'Correctas',
                'results-title': '¡Juego Terminado!',
                'results-message': '¡Excelente trabajo!',
                'total-questions-label': 'Preguntas',
                'correct-answers-label': 'Correctas',
                'accuracy-label': 'Precisión',
                'avg-time-label': 'Tiempo promedio',
                'restart-btn': 'Jugar de Nuevo',
                'search-placeholder': 'Buscar ríos o cordilleras...',
                'all-questions': 'Todas',
                'minutes': 'minutos',
                'seconds': 'segundos',
                'river': 'Río',
                'mountain': 'Cordillera',
                'length': 'Longitud',
                'flow': 'Caudal',
                'highest-peak': 'Pico más alto',
                'elevation': 'Altitud',
                'view-map': 'Ver en el Mapa',
                'select-items': 'Por favor, selecciona al menos un elemento para comenzar.',
                'time-up': '¡Tiempo agotado!',
                'correct': '¡Correcto!',
                'incorrect': 'Incorrecto',
                'km': 'km',
                'm': 'm',
                'm³/s': 'm³/s',
                'presets-title': 'Presets',
                'presets-subtitle': 'Selecciona un preset para comenzar rápidamente',
                'load-preset': 'Cargar',
                'items-count': 'elementos',
                'preset-rivers': 'Ríos',
                'preset-mountains': 'Cordilleras',
                'preset-mixed': 'Mixto'
            },
            en: {
                'app-title': 'World Rivers and Mountains',
                'app-subtitle': 'Explore the physical geography of the planet',
                'region-title': 'Select by Regions',
                'manual-title': 'Manual Selection',
                'config-title': 'Configuration',
                'study-time-label': 'Study time',
                'answer-time-label': 'Time per answer',
                'questions-label': 'Number of questions',
                'start-btn': 'Start Learning',
                'learning-title': 'Study Time',
                'learning-instruction': 'Memorize the following elements:',
                'score-label': 'Score',
                'question-counter-label': 'Question',
                'correct-label': 'Correct',
                'results-title': 'Game Over!',
                'results-message': 'Excellent work!',
                'total-questions-label': 'Questions',
                'correct-answers-label': 'Correct',
                'accuracy-label': 'Accuracy',
                'avg-time-label': 'Avg time',
                'restart-btn': 'Play Again',
                'search-placeholder': 'Search rivers or mountains...',
                'all-questions': 'All',
                'minutes': 'minutes',
                'seconds': 'seconds',
                'river': 'River',
                'mountain': 'Mountain Range',
                'length': 'Length',
                'flow': 'Flow',
                'highest-peak': 'Highest Peak',
                'elevation': 'Elevation',
                'view-map': 'View on Map',
                'select-items': 'Please select at least one element to start.',
                'time-up': 'Time\'s up!',
                'correct': 'Correct!',
                'incorrect': 'Incorrect',
                'km': 'km',
                'm': 'm',
                'm³/s': 'm³/s',
                'presets-title': 'Presets',
                'presets-subtitle': 'Select a preset to start quickly',
                'load-preset': 'Load',
                'items-count': 'items',
                'preset-rivers': 'Rivers',
                'preset-mountains': 'Mountains',
                'preset-mixed': 'Mixed'
            }
        };

        // Game State
        let gameState = {
            currentLang: 'es',
            currentType: 'rivers',
            selectedItems: [],
            selectedRegions: new Set(),
            selectedCountries: new Set(),
            studyTime: CONSTANTS.DEFAULT_STUDY_TIME,
            answerTime: CONSTANTS.DEFAULT_ANSWER_TIME,
            questionsCount: 'all',
            score: 0,
            currentQuestionIndex: 0,
            correctAnswers: 0,
            totalQuestions: 0,
            questionStartTime: 0,
            totalAnswerTime: 0,
            studyTimer: null,
            questionTimer: null,
            questions: [],
            map: null,
            markers: [],
            presets: []
        };

        // Initialize App
        document.addEventListener('DOMContentLoaded', () => {
            initializeApp();
        });

        function initializeApp() {
            setupLanguageSelector();
            setupTypeSelector();
            populateRegions();
            populateItemsList();
            setupEventListeners();
            updateTranslations();
            loadPresets();
        }

        function setupLanguageSelector() {
            const langButtons = document.querySelectorAll('.lang-btn');
            langButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    langButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    gameState.currentLang = btn.dataset.lang;
                    updateTranslations();
                    populateRegions();
                    populateItemsList();
                });
            });
        }

        function setupTypeSelector() {
            const typeButtons = document.querySelectorAll('.type-btn');
            typeButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    typeButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    gameState.currentType = btn.dataset.type;
                    gameState.selectedItems = [];
                    gameState.selectedRegions.clear();
                    gameState.selectedCountries.clear();
                    populateRegions();
                    populateItemsList();
                });
            });
        }

        function updateTranslations() {
            const lang = gameState.currentLang;
            const trans = translations[lang];
            
            Object.keys(trans).forEach(key => {
                const element = document.getElementById(key);
                if (element) {
                    if (element.tagName === 'INPUT' && element.type === 'text') {
                        element.placeholder = trans[key];
                    } else if (element.tagName === 'BUTTON' && element.id === 'start-btn') {
                        element.textContent = trans[key];
                    } else if (!element.classList.contains('lang-btn') && !element.classList.contains('type-btn')) {
                        element.textContent = trans[key];
                    }
                }
            });

            // Update select options
            const studyTimeSelect = document.getElementById('study-time');
            const answerTimeSelect = document.getElementById('answer-time');
            const questionsSelect = document.getElementById('questions-count');
            
            if (studyTimeSelect) {
                studyTimeSelect.options[0].text = `1 ${trans['minutes']}`;
                studyTimeSelect.options[1].text = `2 ${trans['minutes']}`;
                studyTimeSelect.options[2].text = `3 ${trans['minutes']}`;
                studyTimeSelect.options[3].text = `5 ${trans['minutes']}`;
            }
            
            if (answerTimeSelect) {
                answerTimeSelect.options[0].text = `5 ${trans['seconds']}`;
                answerTimeSelect.options[1].text = `10 ${trans['seconds']}`;
                answerTimeSelect.options[2].text = `15 ${trans['seconds']}`;
                answerTimeSelect.options[3].text = `20 ${trans['seconds']}`;
            }
            
            if (questionsSelect) {
                questionsSelect.options[4].text = trans['all-questions'];
            }
        }

        function populateRegions() {
            const regionsGrid = document.getElementById('regions-grid');
            regionsGrid.innerHTML = '';
            
            Object.entries(CONSTANTS.REGIONS).forEach(([key, value]) => {
                const chip = document.createElement('div');
                chip.className = 'region-chip';
                chip.dataset.region = key;
                chip.textContent = gameState.currentLang === 'es' ? value : key;
                
                if (gameState.selectedRegions.has(key)) {
                    chip.classList.add('selected');
                }
                
                chip.addEventListener('click', () => toggleRegion(key));
                regionsGrid.appendChild(chip);
            });
        }

        function toggleRegion(region) {
            const chip = document.querySelector(`[data-region="${region}"]`);
            
            if (gameState.selectedRegions.has(region)) {
                gameState.selectedRegions.delete(region);
                chip.classList.remove('selected');
            } else {
                gameState.selectedRegions.add(region);
                chip.classList.add('selected');
            }
            
            updateSelectedItems();
            populateCountries();
        }

        function populateCountries() {
            const countriesGrid = document.getElementById('countries-grid');
            countriesGrid.innerHTML = '';
            
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            const countries = new Set();
            
            data.forEach(item => {
                if (gameState.selectedRegions.has(item.region)) {
                    if (gameState.currentType === 'rivers') {
                        countries.add(item.country);
                    } else {
                        item.countries.forEach(country => countries.add(country));
                    }
                }
            });
            
            countries.forEach(country => {
                const chip = document.createElement('div');
                chip.className = 'country-chip';
                chip.dataset.country = country;
                chip.textContent = country;
                
                if (gameState.selectedCountries.has(country)) {
                    chip.classList.add('selected');
                }
                
                chip.addEventListener('click', () => toggleCountry(country));
                countriesGrid.appendChild(chip);
            });
        }

        function toggleCountry(country) {
            const chip = document.querySelector(`[data-country="${country}"]`);
            
            if (gameState.selectedCountries.has(country)) {
                gameState.selectedCountries.delete(country);
                chip.classList.remove('selected');
            } else {
                gameState.selectedCountries.add(country);
                chip.classList.add('selected');
            }
            
            updateSelectedItems();
        }

        function updateSelectedItems() {
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            gameState.selectedItems = [];
            
            data.forEach((item, index) => {
                if (gameState.selectedRegions.has(item.region)) {
                    if (gameState.currentType === 'rivers') {
                        if (gameState.selectedCountries.size === 0 || gameState.selectedCountries.has(item.country)) {
                            gameState.selectedItems.push(index);
                        }
                    } else {
                        const hasSelectedCountry = item.countries.some(country => 
                            gameState.selectedCountries.has(country)
                        );
                        if (gameState.selectedCountries.size === 0 || hasSelectedCountry) {
                            gameState.selectedItems.push(index);
                        }
                    }
                }
            });
            
            populateItemsList();
        }

        function populateItemsList() {
            const list = document.getElementById('items-list');
            list.innerHTML = '';
            
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            
            data.forEach((item, index) => {
                const div = document.createElement('div');
                div.className = 'item';
                div.dataset.index = index;
                
                const name = gameState.currentLang === 'es' ? item.name : item.en.name;
                const location = gameState.currentLang === 'es' 
                    ? (item.country || item.countries.join(', '))
                    : (item.en.country || item.en.countries.join(', '));
                const type = translations[gameState.currentLang][item.type];
                
                let details = '';
                if (item.type === 'river') {
                    details = `${translations[gameState.currentLang]['length']}: ${item.length}${translations[gameState.currentLang]['km']} | ${translations[gameState.currentLang]['flow']}: ${item.flow}${translations[gameState.currentLang]['m³/s']}`;
                } else {
                    details = `${translations[gameState.currentLang]['highest-peak']}: ${item.highestPeak} (${item.elevation}${translations[gameState.currentLang]['m']})`;
                }
                
                div.innerHTML = `
                    <div>
                        <span>${name}</span>
                        <span class="item-type">${type}</span>
                    </div>
                    <div class="item-details">${location} - ${details}</div>
                `;
                
                if (gameState.selectedItems.includes(index)) {
                    div.classList.add('selected');
                }
                
                div.addEventListener('click', () => toggleItem(index));
                list.appendChild(div);
            });
        }

        function toggleItem(index) {
            const item = document.querySelector(`[data-index="${index}"]`);
            
            const itemIndex = gameState.selectedItems.indexOf(index);
            if (itemIndex > -1) {
                gameState.selectedItems.splice(itemIndex, 1);
                item.classList.remove('selected');
            } else {
                gameState.selectedItems.push(index);
                item.classList.add('selected');
            }
        }

        // Presets Functions
        async function loadPresets() {
            try {
                const response = await fetch('presets.json');
                const data = await response.json();
                gameState.presets = data || [];
                populatePresets();
            } catch (error) {
                console.error('Error loading presets:', error);
                gameState.presets = [];
            }
        }

        function populatePresets() {
            const presetsGrid = document.getElementById('presets-grid');
            if (!presetsGrid) return;
            
            presetsGrid.innerHTML = '';
            
            if (gameState.presets.length === 0) {
                presetsGrid.innerHTML = `<p style="color: var(--text-tertiary); text-align: center;">No hay presets disponibles</p>`;
                return;
            }
            
            gameState.presets.forEach(preset => {
                const presetName = gameState.currentLang === 'es' ? preset.name.es : preset.name.en;
                const item = document.createElement('div');
                item.className = 'preset-card';
                
                const typeLabel = preset.type === 'rivers' 
                    ? translations[gameState.currentLang]['preset-rivers']
                    : preset.type === 'mountains' 
                        ? translations[gameState.currentLang]['preset-mountains']
                        : translations[gameState.currentLang]['preset-mixed'];
                
                item.innerHTML = `
                    <div class="preset-info">
                        <span class="preset-name">${presetName}</span>
                        <span class="preset-type">${typeLabel}</span>
                        <span class="preset-count">${preset.items.length} ${translations[gameState.currentLang]['items-count']}</span>
                    </div>
                    <button class="load-preset-btn" onclick="loadPreset('${preset.id}')">${translations[gameState.currentLang]['load-preset']}</button>
                `;
                
                presetsGrid.appendChild(item);
            });
        }

        function loadPreset(presetId) {
            const preset = gameState.presets.find(p => p.id === presetId);
            if (!preset) return;
            
            // Set the type based on preset
            if (preset.type !== 'mixed') {
                const typeBtn = document.querySelector(`.type-btn[data-type="${preset.type}"]`);
                if (typeBtn) {
                    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
                    typeBtn.classList.add('active');
                    gameState.currentType = preset.type;
                    gameState.selectedItems = [];
                    gameState.selectedRegions.clear();
                    gameState.selectedCountries.clear();
                    populateRegions();
                    populateItemsList();
                }
            }
            
            // Map item names to indices
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            const selectedIndices = [];
            
            preset.items.forEach(itemName => {
                // Try to find by Spanish Name first then English
                const foundIndex = data.findIndex(item => 
                    item.name === itemName || 
                    (item.en && item.en.name === itemName)
                );
                if (foundIndex !== -1) {
                    selectedIndices.push(foundIndex);
                }
            });
            
            gameState.selectedItems = selectedIndices;
            
            // Set configuration from preset
            gameState.studyTime = preset.studyTime || CONSTANTS.DEFAULT_STUDY_TIME;
            gameState.answerTime = preset.answerTime || CONSTANTS.DEFAULT_ANSWER_TIME;
            gameState.questionsCount = preset.questionsCount || 'all';
            
            // Update UI configuration
            document.getElementById('study-time').value = gameState.studyTime;
            document.getElementById('answer-time').value = gameState.answerTime;
            document.getElementById('questions-count').value = gameState.questionsCount;
            
            // Update items list selection
            populateItemsList();
            
            // Scroll to setup section
            document.getElementById('setup-section').scrollIntoView({ behavior: 'smooth' });
        }

        function setupEventListeners() {
            // Search functionality
            const searchInput = document.getElementById('search-input');
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                const items = document.querySelectorAll('.item');
                
                items.forEach(item => {
                    const text = item.textContent.toLowerCase();
                    if (text.includes(searchTerm)) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
            
            // Configuration changes
            document.getElementById('study-time').addEventListener('change', (e) => {
                gameState.studyTime = parseInt(e.target.value);
            });
            
            document.getElementById('answer-time').addEventListener('change', (e) => {
                gameState.answerTime = parseInt(e.target.value);
            });
            
            document.getElementById('questions-count').addEventListener('change', (e) => {
                gameState.questionsCount = e.target.value;
            });
            
            // Start button
            document.getElementById('start-btn').addEventListener('click', startGame);
            
            // Restart button
            document.getElementById('restart-btn').addEventListener('click', resetGame);
            
            // Map modal
            document.getElementById('close-map').addEventListener('click', closeMap);
            document.getElementById('map-modal').addEventListener('click', (e) => {
                if (e.target.id === 'map-modal') {
                    closeMap();
                }
            });
            
            // View all on map buttons
            document.getElementById('view-map-btn').addEventListener('click', showAllOnMap);
            document.getElementById('view-all-map').addEventListener('click', showAllOnMap);
        }

        function startGame() {
            if (gameState.selectedItems.length === 0) {
                showNotification(translations[gameState.currentLang]['select-items']);
                return;
            }
            
            // Prepare questions
            prepareQuestions();
            
            // Hide setup, show learning phase
            document.getElementById('setup-section').style.display = 'none';
            document.getElementById('presets-section').style.display = 'none';
            document.getElementById('learning-phase').style.display = 'block';
            
            // Start learning timer
            startLearningPhase();
        }

        function prepareQuestions() {
            const availableItems = [...gameState.selectedItems];
            const numQuestions = gameState.questionsCount === 'all' 
                ? availableItems.length 
                : Math.min(parseInt(gameState.questionsCount), availableItems.length);
            
            // Shuffle and select questions
            const shuffled = availableItems.sort(() => Math.random() - 0.5);
            gameState.questions = shuffled.slice(0, numQuestions);
            gameState.totalQuestions = gameState.questions.length;
        }

        function startLearningPhase() {
            // Display selected items
            const display = document.getElementById('items-display');
            display.innerHTML = '';
            
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            
            gameState.selectedItems.forEach(index => {
                const item = data[index];
                const card = document.createElement('div');
                card.className = 'item-card';
                
                const name = gameState.currentLang === 'es' ? item.name : item.en.name;
                const location = gameState.currentLang === 'es' 
                    ? (item.country || item.countries.join(', '))
                    : (item.en.country || item.en.countries.join(', '));
                
                let details = '';
                if (item.type === 'river') {
                    details = `${translations[gameState.currentLang]['length']}: ${item.length}${translations[gameState.currentLang]['km']} | ${translations[gameState.currentLang]['flow']}: ${item.flow}${translations[gameState.currentLang]['m³/s']}`;
                } else {
                    details = `${translations[gameState.currentLang]['highest-peak']}: ${item.highestPeak} (${item.elevation}${translations[gameState.currentLang]['m']})`;
                }
                
                card.innerHTML = `
                    <div class="item-name">${name}</div>
                    <div class="item-location">${location}</div>
                    <div class="item-extra">${details}</div>
                    <button class="view-map-btn" onclick="showOnMap(${index})">${translations[gameState.currentLang]['view-map']}</button>
                `;
                display.appendChild(card);
            });
            
            // Start timer
            let timeLeft = gameState.studyTime;
            const timerDisplay = document.getElementById('study-timer');
            
            gameState.studyTimer = setInterval(() => {
                timeLeft--;
                const minutes = Math.floor(timeLeft / 60);
                const seconds = timeLeft % 60;
                timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                
                if (timeLeft <= 0) {
                    clearInterval(gameState.studyTimer);
                    startQuizPhase();
                }
            }, 1000);
        }

        function showOnMap(index) {
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            const item = data[index];
            
            // Open map modal
            document.getElementById('map-modal').style.display = 'block';
            document.getElementById('map-title').textContent = 
                `Mapa: ${gameState.currentLang === 'es' ? item.name : item.en.name}`;
            
            // Initialize map if not already done
            if (!gameState.map) {
                initializeMap();
            }
            
            // Clear previous markers
            clearMapMarkers();
            
            // Add marker for this item
            addMarkerToMap(item);
            
            // Center map on this item
            gameState.map.setView(item.coords, 6);
        }

        function showAllOnMap() {
            // Open map modal
            document.getElementById('map-modal').style.display = 'block';
            document.getElementById('map-title').textContent = 'Mapa: Todos los Elementos Seleccionados';
            
            // Initialize map if not already done
            if (!gameState.map) {
                initializeMap();
            }
            
            // Clear previous markers
            clearMapMarkers();
            
            // Add markers for all selected items
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            const bounds = [];
            
            gameState.selectedItems.forEach(index => {
                const item = data[index];
                addMarkerToMap(item);
                bounds.push(item.coords);
            });
            
            // Fit map to show all markers
            if (bounds.length > 0) {
                gameState.map.fitBounds(bounds);
            }
        }

        function initializeMap() {
            // Create map
            gameState.map = L.map('world-map').setView([20, 0], 2);
            
            // Add tile layer
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 18
            }).addTo(gameState.map);
        }

        function addMarkerToMap(item) {
            const name = gameState.currentLang === 'es' ? item.name : item.en.name;
            const location = gameState.currentLang === 'es' 
                ? (item.country || item.countries.join(', '))
                : (item.en.country || item.en.countries.join(', '));
            
            let popupContent = `<strong>${name}</strong><br>`;
            popupContent += `${translations[gameState.currentLang][item.type]}<br>`;
            popupContent += `${location}<br>`;
            
            if (item.type === 'river') {
                popupContent += `${translations[gameState.currentLang]['length']}: ${item.length}${translations[gameState.currentLang]['km']}<br>`;
                popupContent += `${translations[gameState.currentLang]['flow']}: ${item.flow}${translations[gameState.currentLang]['m³/s']}`;
            } else {
                popupContent += `${translations[gameState.currentLang]['highest-peak']}: ${item.highestPeak}<br>`;
                popupContent += `${translations[gameState.currentLang]['elevation']}: ${item.elevation}${translations[gameState.currentLang]['m']}`;
            }
            
            popupContent += `<br><a href="${item.wiki}" target="_blank">Wikipedia</a>`;
            
            // Create custom icon
            let iconClass = '';
            let iconHtml = '';
            
            if (item.type === 'river') {
                iconHtml = '<div class="river-marker"></div>';
            } else {
                iconHtml = '<div class="mountain-marker"></div>';
            }
            
            const customIcon = L.divIcon({
                className: 'custom-div-icon',
                html: iconHtml,
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            });
            
            // Add marker to map
            const marker = L.marker(item.coords, { icon: customIcon })
                .addTo(gameState.map)
                .bindPopup(popupContent);
            
            gameState.markers.push(marker);
        }

        function clearMapMarkers() {
            // Remove all markers from map
            gameState.markers.forEach(marker => {
                gameState.map.removeLayer(marker);
            });
            gameState.markers = [];
        }

        function closeMap() {
            document.getElementById('map-modal').style.display = 'none';
        }

        function startQuizPhase() {
            // Hide learning, show quiz
            document.getElementById('learning-phase').style.display = 'none';
            document.getElementById('quiz-phase').style.display = 'block';
            
            // Reset quiz state
            gameState.currentQuestionIndex = 0;
            gameState.correctAnswers = 0;
            gameState.score = 0;
            gameState.totalAnswerTime = 0;
            
            updateScoreDisplay();
            showNextQuestion();
        }

        function showNextQuestion() {
            if (gameState.currentQuestionIndex >= gameState.questions.length) {
                endGame();
                return;
            }
            
            const itemIndex = gameState.questions[gameState.currentQuestionIndex];
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            const item = data[itemIndex];
            
            const name = gameState.currentLang === 'es' ? item.name : item.en.name;
            
            // Update question counter
            document.getElementById('question-counter').textContent = 
                `${gameState.currentQuestionIndex + 1}/${gameState.totalQuestions}`;
            
            // Update question text
            let questionText = '';
            if (item.type === 'river') {
                questionText = `${translations[gameState.currentLang]['river']} ${name}: ¿Por qué países pasa?`;
            } else {
                questionText = `${translations[gameState.currentLang]['mountain']} ${name}: ¿Qué países incluye?`;
            }
            document.getElementById('question-text').textContent = questionText;
            
            // Generate options
            generateOptions(item);
            
            // Start question timer
            startQuestionTimer();
        }

        function generateOptions(correctItem) {
            const optionsGrid = document.getElementById('options-grid');
            optionsGrid.innerHTML = '';
            
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            const correctAnswer = correctItem.type === 'river' 
                ? (correctItem.country || '')
                : (correctItem.countries.join(', '));
            
            // Get wrong answers
            const wrongAnswers = [];
            const availableItems = data.filter((_, index) => 
                !gameState.questions.includes(index) && index !== data.indexOf(correctItem)
            );
            
            while (wrongAnswers.length < 3 && availableItems.length > 0) {
                const randomIndex = Math.floor(Math.random() * availableItems.length);
                const item = availableItems[randomIndex];
                const answer = item.type === 'river' 
                    ? (item.country || '')
                    : (item.countries.join(', '));
                
                if (!wrongAnswers.includes(answer) && answer !== correctAnswer) {
                    wrongAnswers.push(answer);
                }
                availableItems.splice(randomIndex, 1);
            }
            
            // Combine and shuffle options
            const allOptions = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);
            
            // Create option buttons
            allOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-btn';
                button.textContent = option;
                button.addEventListener('click', () => checkAnswer(option, correctAnswer, button));
                optionsGrid.appendChild(button);
            });
        }

        function startQuestionTimer() {
            let timeLeft = gameState.answerTime;
            const timerDisplay = document.getElementById('question-timer');
            gameState.questionStartTime = Date.now();
            
            clearInterval(gameState.questionTimer);
            gameState.questionTimer = setInterval(() => {
                timeLeft--;
                timerDisplay.textContent = timeLeft;
                
                if (timeLeft <= 0) {
                    clearInterval(gameState.questionTimer);
                    handleTimeUp();
                }
            }, 1000);
        }

        function checkAnswer(selected, correct, button) {
            clearInterval(gameState.questionTimer);
            
            const answerTime = (Date.now() - gameState.questionStartTime) / 1000;
            gameState.totalAnswerTime += answerTime;
            
            // Disable all buttons
            const buttons = document.querySelectorAll('.option-btn');
            buttons.forEach(btn => btn.disabled = true);
            
            if (selected === correct) {
                button.classList.add('correct');
                gameState.correctAnswers++;
                const timeBonus = Math.floor((gameState.answerTime - answerTime) * CONSTANTS.BONUS_TIME_POINTS);
                gameState.score += CONSTANTS.POINTS_PER_CORRECT + Math.max(0, timeBonus);
                showNotification(translations[gameState.currentLang]['correct'], 'success');
            } else {
                button.classList.add('incorrect');
                // Show correct answer
                buttons.forEach(btn => {
                    if (btn.textContent === correct) {
                        btn.classList.add('correct');
                    }
                });
                showNotification(translations[gameState.currentLang]['incorrect'], 'error');
            }
            
            updateScoreDisplay();
            
            // Next question after delay
            setTimeout(() => {
                gameState.currentQuestionIndex++;
                showNextQuestion();
            }, 2000);
        }

        function handleTimeUp() {
            const buttons = document.querySelectorAll('.option-btn');
            buttons.forEach(btn => btn.disabled = true);
            
            // Show correct answer
            const itemIndex = gameState.questions[gameState.currentQuestionIndex];
            const data = gameState.currentType === 'rivers' ? RIVERS_DATA : MOUNTAINS_DATA;
            const item = data[itemIndex];
            const correctAnswer = item.type === 'river' 
                ? (item.country || '')
                : (item.countries.join(', '));
            
            buttons.forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
            
            showNotification(translations[gameState.currentLang]['time-up'], 'warning');
            
            setTimeout(() => {
                gameState.currentQuestionIndex++;
                showNextQuestion();
            }, 2000);
        }

        function updateScoreDisplay() {
            document.getElementById('score-value').textContent = gameState.score;
            document.getElementById('correct-count').textContent = gameState.correctAnswers;
        }

        function endGame() {
            clearInterval(gameState.questionTimer);
            
            // Hide quiz, show results
            document.getElementById('quiz-phase').style.display = 'none';
            document.getElementById('results-phase').style.display = 'block';
            
            // Calculate statistics
            const accuracy = Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100);
            const avgTime = gameState.totalAnswerTime / gameState.totalQuestions;
            
            // Update results display
            document.getElementById('final-score').textContent = gameState.score;
            document.getElementById('total-questions').textContent = gameState.totalQuestions;
            document.getElementById('correct-answers').textContent = gameState.correctAnswers;
            document.getElementById('accuracy').textContent = `${accuracy}%`;
            document.getElementById('avg-time').textContent = `${avgTime.toFixed(1)}s`;
            
            // Update message based on performance
            let message = '';
            if (accuracy >= 90) {
                message = gameState.currentLang === 'es' ? '¡Excelente trabajo!' : 'Excellent work!';
            } else if (accuracy >= 70) {
                message = gameState.currentLang === 'es' ? '¡Muy bien!' : 'Very good!';
            } else if (accuracy >= 50) {
                message = gameState.currentLang === 'es' ? '¡Buen intento!' : 'Good effort!';
            } else {
                message = gameState.currentLang === 'es' ? 'Sigue practicando' : 'Keep practicing';
            }
            document.getElementById('results-message').textContent = message;
        }

        function resetGame() {
            // Reset game state
            gameState.currentQuestionIndex = 0;
            gameState.correctAnswers = 0;
            gameState.score = 0;
            gameState.questions = [];
            
            // Hide all phases, show setup
            document.getElementById('results-phase').style.display = 'none';
            document.getElementById('quiz-phase').style.display = 'none';
            document.getElementById('learning-phase').style.display = 'none';
            document.getElementById('setup-section').style.display = 'grid';
            document.getElementById('presets-section').style.display = 'block';
            
            // Clear selections
            gameState.selectedItems = [];
            gameState.selectedRegions.clear();
            gameState.selectedCountries.clear();
            populateRegions();
            populateItemsList();
        }

        function showNotification(message, type = 'info') {
            // Create notification element
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                padding: 15px 30px;
                background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : type === 'warning' ? 'var(--warning)' : 'var(--primary)'};
                color: white;
                border-radius: 10px;
                font-weight: 600;
                z-index: 1000;
                animation: slideIn 0.3s ease;
            `;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            // Remove after 2 seconds
            setTimeout(() => {
                notification.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 2000);
        }

        // Add fadeOut animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
