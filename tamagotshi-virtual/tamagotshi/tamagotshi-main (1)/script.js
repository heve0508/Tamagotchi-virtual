document.addEventListener('DOMContentLoaded', () => {
    // --- Elementos do DOM ---
    const petMoodEl = document.getElementById('pet-mood');
    const petImageEl = document.getElementById('pet-image');
    const petNameEl = document.getElementById('pet-name');

    const statusHungerEl = document.getElementById('status-hunger');
    const statusHappinessEl = document.getElementById('status-happiness');
    const statusEnergyEl = document.getElementById('status-energy');
    const statusCleanlinessEl = document.getElementById('status-cleanliness');
    const statusAgeEl = document.getElementById('status-age');
    const statusHealthEl = document.getElementById('status-health');
    const statusXpBar = document.getElementById('status-xp-bar');
    const statusXpLevel = document.getElementById('status-xp-level');
    const hungerBar = document.getElementById('hunger-bar');
    const happinessBar = document.getElementById('happiness-bar');
    const energyBar = document.getElementById('energy-bar');
    const cleanlinessBar = document.getElementById('cleanliness-bar');
    const healthBar = document.getElementById('health-bar');

    const actionFeedBtn = document.getElementById('action-feed');
    const actionPlayBtn = document.getElementById('action-play');
    const actionSleepBtn = document.getElementById('action-sleep');
    const actionCleanBtn = document.getElementById('action-clean');
    const actionCustomizeBtn = document.getElementById('action-customize');

    const saveGameBtn = document.getElementById('save-game-btn');
    const loadGameBtn = document.getElementById('load-game-btn');
    const resetGameBtn = document.getElementById('reset-game-btn');

    const messageBox = document.getElementById('message-box');
    const messageText = document.getElementById('message-text');
    const closeMessageBtn = document.getElementById('close-message-btn');

    const customizeModal = document.getElementById('customize-modal');
    const petNameInput = document.getElementById('pet-name-input');
    const saveCustomizeBtn = document.getElementById('save-customize-btn');
    const closeCustomizeBtn = document.getElementById('close-customize-btn');
    const colorOptions = document.querySelectorAll('.color-option');

    const gameModal = document.getElementById('game-modal');
    const flappyBirdModal = document.getElementById('flappy-bird-modal');
    const aventuraModal = document.getElementById('aventura-modal');
    const sudokuModal = document.getElementById('sudoku-modal');
    const closeGameModalBtn = document.getElementById('close-game-modal');
    const gameFlappyBirdBtn = document.getElementById('game-flappy-bird');
    const gameAventuraBtn = document.getElementById('game-aventura');
    const gameSudokuBtn = document.getElementById('game-sudoku');
    const closeFlappyBirdBtn = document.getElementById('close-flappy-bird');
    const flappyScoreEl = document.getElementById('flappy-score');
    const flappyRestartBtn = document.getElementById('flappy-restart-btn');
    const flappyCloseBtn = document.getElementById('flappy-close-btn');
    const flappyGameOverButtons = document.getElementById('flappy-gameover-buttons');
    const aventuraLevelEl = document.getElementById('aventura-level');
    const aventuraRestartBtn = document.getElementById('aventura-restart-btn');
    const aventuraNextBtn = document.getElementById('aventura-next-btn');
    const aventuraCloseBtn = document.getElementById('aventura-close-btn');
    const closeAventuraBtn = document.getElementById('close-aventura');
    const aventuraCompleteButtons = document.getElementById('aventura-complete-buttons');
    const sudokuTimerEl = document.getElementById('sudoku-timer');
    const sudokuEasyBtn = document.getElementById('sudoku-easy-btn');
    const sudokuMediumBtn = document.getElementById('sudoku-medium-btn');
    const sudokuHardBtn = document.getElementById('sudoku-hard-btn');
    const closeSudokuBtn = document.getElementById('close-sudoku');
    const sudokuRestartBtn = document.getElementById('sudoku-restart-btn');
    const sudokuCloseBtn = document.getElementById('sudoku-close-btn');
    const sudokuCompleteButtons = document.getElementById('sudoku-complete-buttons');

    // --- Verificação de elementos do DOM ---
    if (!actionCustomizeBtn) console.error('Botão action-customize não encontrado!');
    if (!customizeModal) console.error('Modal customize-modal não encontrado!');
    if (!petNameInput) console.error('Input pet-name-input não encontrado!');
    if (!statusXpBar) console.error('Barra de XP status-xp-bar não encontrada!');
    if (!statusXpLevel) console.error('Nível de XP status-xp-level não encontrado!');
    if (!gameModal) console.error('Modal game-modal não encontrado!');
    if (!flappyBirdModal) console.error('Modal flappy-bird-modal não encontrado!');
    if (!flappyRestartBtn || !flappyCloseBtn || !flappyGameOverButtons) console.error('Elementos de game over do Flappy Bird não encontrados!');
    if (!aventuraModal) console.error('Modal aventura-modal não encontrado!');
    if (!gameAventuraBtn) console.error('Botão game-aventura não encontrado!');
    if (!aventuraLevelEl) console.error('Elemento aventura-level não encontrado!');
    if (!aventuraRestartBtn || !aventuraNextBtn || !aventuraCloseBtn || !closeAventuraBtn || !aventuraCompleteButtons) console.error('Elementos do Aventura não encontrados!');
    if (!sudokuModal) console.error('Modal sudoku-modal não encontrado!');
    if (!gameSudokuBtn) console.error('Botão game-sudoku não encontrado!');
    if (!sudokuTimerEl || !sudokuEasyBtn || !sudokuMediumBtn || !sudokuHardBtn || !closeSudokuBtn || !sudokuRestartBtn || !sudokuCloseBtn || !sudokuCompleteButtons) console.error('Elementos do Sudoku não encontrados!');

    // --- Configurações do Jogo ---
    const GAME_INTERVAL_MS = 2500;
    const AGE_INTERVAL_SECONDS = 10;
    const MAX_STAT = 100;
    const MIN_STAT = 0;
    const LOW_STAT_THRESHOLD = 30;

    // --- Definições do Pet (Evolução e Aparência) ---
    const PET_STAGES = [
        { name: 'Ovo', image: 'img/ovodragao', minAge: 0, maxAge: 1 },
        { name: 'Bebê', image: 'img/dragaobebe', minAge: 1, maxAge: 5 },
        { name: 'Criança', image: 'img/dragaocrianca', minAge: 5, maxAge: 15 },
        { name: 'Adolescente', image: 'img/dragaoadolescente', minAge: 15, maxAge: 30 },
        { name: 'Adulto', image: 'img/dragaoadulto', minAge: 30, maxAge: Infinity }
    ];

    // --- Estado do Tamagotchi ---
    let tamagotchi = {
        name: 'Ovo',
        hunger: MAX_STAT,
        happiness: MAX_STAT,
        energy: MAX_STAT,
        cleanliness: MAX_STAT,
        health: MAX_STAT,
        ageDays: 0,
        xp: 0,
        lastUpdateTime: Date.now(),
        isSleeping: false,
        isSick: false,
        isAlive: true,
        backgroundColor: '#f8f9fa'
    };

    let gameIntervalId = null;
    let ageCounter = 0;
    let p5Instance = null;
    let p5AventuraInstance = null;
    let p5SudokuInstance = null;
    let isPlayingFlappyBird = false;
    let isPlayingAventura = false;
    let isPlayingSudoku = false;
    let currentAventuraLevel = parseInt(localStorage.getItem('aventuraHighestLevel')) || 1;
    let highScore = parseInt(localStorage.getItem('flappyBirdHighScore')) || 0;

    // --- Funções Auxiliares ---

    function showMessage(message) {
        messageText.textContent = message;
        messageBox.style.display = 'flex';
    }

    function hideMessage() {
        messageBox.style.display = 'none';
    }

    function interpolateColor(progress) {
        const r1 = 0xdc, g1 = 0x35, b1 = 0x45; // Vermelho (#dc3545)
        const r2 = 0x28, g2 = 0xa7, b2 = 0x45; // Verde (#28a745)
        const r = Math.round(r1 + (r2 - r1) * progress);
        const g = Math.round(g1 + (g2 - g1) * progress);
        const b = Math.round(b1 + (b1 - b2) * progress);
        return `rgb(${r}, ${g}, ${b})`;
    }

    function updateDisplay() {
        petNameEl.textContent = tamagotchi.name;
        petImageEl.innerHTML = getPetEmoji();
        petMoodEl.textContent = getPetMoodEmoji();

        statusHungerEl.textContent = `${tamagotchi.hunger}%`;
        statusHappinessEl.textContent = `${tamagotchi.happiness}%`;
        statusEnergyEl.textContent = `${tamagotchi.energy}%`;
        statusCleanlinessEl.textContent = `${tamagotchi.cleanliness}%`;
        statusAgeEl.textContent = `${tamagotchi.ageDays} dias`;
        statusHealthEl.textContent = `${tamagotchi.health}%`;

        const currentStage = PET_STAGES.find(stage => tamagotchi.ageDays >= stage.minAge && tamagotchi.ageDays < stage.maxAge) || PET_STAGES[PET_STAGES.length - 1];
        statusXpLevel.textContent = `Nível: ${currentStage.name}`;
        statusXpBar.style.width = `${tamagotchi.xp}%`;
        statusXpBar.style.backgroundColor = interpolateColor(tamagotchi.xp / 100);

        hungerBar.style.width = `${tamagotchi.hunger}%`;
        hungerBar.style.backgroundColor = interpolateColor(tamagotchi.hunger / 100);
        happinessBar.style.width = `${tamagotchi.happiness}%`;
        happinessBar.style.backgroundColor = interpolateColor(tamagotchi.happiness / 100);
        energyBar.style.width = `${tamagotchi.energy}%`;
        energyBar.style.backgroundColor = interpolateColor(tamagotchi.energy / 100);
        cleanlinessBar.style.width = `${tamagotchi.cleanliness}%`;
        cleanlinessBar.style.backgroundColor = interpolateColor(tamagotchi.cleanliness / 100);
        healthBar.style.width = `${tamagotchi.health}%`;
        healthBar.style.backgroundColor = interpolateColor(tamagotchi.health / 100);

        statusHungerEl.classList.toggle('low', tamagotchi.hunger < LOW_STAT_THRESHOLD);
        statusHappinessEl.classList.toggle('low', tamagotchi.happiness < LOW_STAT_THRESHOLD);
        statusEnergyEl.classList.toggle('low', tamagotchi.energy < LOW_STAT_THRESHOLD);
        statusCleanlinessEl.classList.toggle('low', tamagotchi.cleanliness < LOW_STAT_THRESHOLD);
        statusHealthEl.classList.toggle('low', tamagotchi.health < LOW_STAT_THRESHOLD);

        document.querySelector('.tamagotchi-display').style.backgroundColor = tamagotchi.backgroundColor;

        actionSleepBtn.disabled = tamagotchi.isSleeping;
        actionFeedBtn.disabled = !tamagotchi.isAlive || tamagotchi.isSleeping;
        actionPlayBtn.disabled = !tamagotchi.isAlive || tamagotchi.isSleeping;
        actionCleanBtn.disabled = !tamagotchi.isAlive || tamagotchi.isSleeping;
        actionCustomizeBtn.disabled = !tamagotchi.isAlive || tamagotchi.isSleeping;
    }

    function getPetEmoji() {
        if (!tamagotchi.isAlive) return '<img src="img/fantasma" alt="Ghost">';
        if (tamagotchi.isSleeping) return '<img src="img/dragaodormindo" alt="Sleeping">';
        
        for (const stage of PET_STAGES) {
            if (tamagotchi.ageDays >= stage.minAge && tamagotchi.ageDays < stage.maxAge) {
                return `<img src="${stage.image}" alt="${stage.name}">`;
            }
        }
        return '<img src="img/ovodragao" alt="Ovo">';
    }

    function getPetMoodEmoji() {
        if (!tamagotchi.isAlive) return '💀';
        if (tamagotchi.isSleeping) return '💤';
        if (tamagotchi.isSick) return '🤢';

        const avgHappiness = (tamagotchi.hunger + tamagotchi.happiness + tamagotchi.energy + tamagotchi.cleanliness) / 4;

        if (avgHappiness > 80) return '🤩';
        if (avgHappiness > 60) return '😊';
        if (avgHappiness > 40) return '😐';
        if (avgHappiness > 20) return '😟';
        return '😭';
    }

    function clampStat(stat) {
        return Math.max(MIN_STAT, Math.min(MAX_STAT, stat));
    }

    function performAction(actionType) {
        if (!tamagotchi.isAlive) {
            showMessage('Seu Tamagotchi não está mais vivo.');
            return;
        }
        if (tamagotchi.isSleeping) {
            showMessage('Seu Tamagotchi está dormindo.');
            return;
        }

        switch (actionType) {
            case 'feed':
                if (tamagotchi.hunger === MAX_STAT) {
                    showMessage('Seu Tamagotchi não está com fome.');
                    return;
                }
                tamagotchi.hunger = clampStat(tamagotchi.hunger + 20);
                tamagotchi.happiness = clampStat(tamagotchi.happiness + 5);
                showMessage('Você alimentou seu Tamagotchi!');
                break;
            case 'play':
                if (tamagotchi.happiness === MAX_STAT) {
                    showMessage('Seu Tamagotchi já está muito feliz.');
                    return;
                }
                gameModal.style.display = 'flex';
                return;
            case 'sleep':
                if (tamagotchi.energy === MAX_STAT) {
                    showMessage('Seu Tamagotchi não está com sono.');
                    return;
                }
                tamagotchi.isSleeping = true;
                petImageEl.style.transform = 'scale(0.8)';
                showMessage('Seu Tamagotchi foi dormir.');
                break;
            case 'clean':
                if (tamagotchi.cleanliness === MAX_STAT) {
                    showMessage('Seu Tamagotchi já está limpo.');
                    return;
                }
                tamagotchi.cleanliness = MAX_STAT;
                tamagotchi.happiness = clampStat(tamagotchi.happiness + 10);
                showMessage('Você limpou seu Tamagotchi!');
                break;
        }
        updateDisplay();
        saveGame();
    }

    function openCustomizeModal() {
        if (!tamagotchi.isAlive) {
            showMessage('Seu Tamagotchi não pode ser personalizado agora.');
            return;
        }
        if (tamagotchi.isSleeping) {
            showMessage('Seu Tamagotchi está dormindo.');
            return;
        }
        petNameInput.value = tamagotchi.name === 'Ovo' ? '' : tamagotchi.name;
        customizeModal.style.display = 'flex';
    }

    function calculateXP() {
        const currentStage = PET_STAGES.find(stage => tamagotchi.ageDays >= stage.minAge && tamagotchi.ageDays < stage.maxAge) || PET_STAGES[PET_STAGES.length - 1];
        const nextStage = PET_STAGES.find(stage => stage.minAge > tamagotchi.ageDays) || currentStage;
        if (currentStage.maxAge === Infinity) {
            tamagotchi.xp = 100;
        } else {
            const stageRange = nextStage.minAge - currentStage.minAge;
            const progressInStage = tamagotchi.ageDays - currentStage.minAge;
            tamagotchi.xp = clampStat((progressInStage / stageRange) * 100);
        }
    }

    function gameLoop() {
        if (!tamagotchi.isAlive) {
            clearInterval(gameIntervalId);
            gameIntervalId = null;
            return;
        }

        ageCounter++;
        if (ageCounter >= AGE_INTERVAL_SECONDS) {
            tamagotchi.ageDays++;
            ageCounter = 0;
            const currentStage = PET_STAGES.find(stage => tamagotchi.ageDays >= stage.minAge && tamagotchi.ageDays < stage.maxAge);
            if (currentStage && tamagotchi.name !== currentStage.name && tamagotchi.name === 'Ovo') {
                tamagotchi.name = currentStage.name;
                tamagotchi.xp = 0;
                showMessage(`Seu Tamagotchi evoluiu para a fase ${currentStage.name}!`);
            }
        }

        calculateXP();

        if (!tamagotchi.isSleeping) {
            const isPlayingMiniGame = isPlayingFlappyBird || isPlayingAventura || isPlayingSudoku;
            const hungerDecrease = isPlayingMiniGame ? 0.5 : 1;
            const happinessDecrease = isPlayingMiniGame ? 0.3 : 0.5;
            const energyDecrease = isPlayingMiniGame ? 0.3 : 0.5;
            const cleanlinessDecrease = isPlayingMiniGame ? 0.2 : 0.3;

            tamagotchi.hunger = clampStat(tamagotchi.hunger - hungerDecrease);
            tamagotchi.happiness = clampStat(tamagotchi.happiness - happinessDecrease);
            tamagotchi.energy = clampStat(tamagotchi.energy - energyDecrease);
            tamagotchi.cleanliness = clampStat(tamagotchi.cleanliness - cleanlinessDecrease);
        } else {
            tamagotchi.energy = clampStat(tamagotchi.energy + 5);
            tamagotchi.happiness = clampStat(tamagotchi.happiness + 2);
            tamagotchi.health = clampStat(tamagotchi.health + 1);

            if (tamagotchi.energy >= MAX_STAT) {
                tamagotchi.isSleeping = false;
                petImageEl.style.transform = 'scale(1)';
                showMessage('Seu Tamagotchi acordou!');
            }
        }

        let healthPenalty = 0;
        if (tamagotchi.hunger < LOW_STAT_THRESHOLD) healthPenalty += 5;
        if (tamagotchi.happiness < LOW_STAT_THRESHOLD) healthPenalty += 3;
        if (tamagotchi.energy < LOW_STAT_THRESHOLD) healthPenalty += 2;
        if (tamagotchi.cleanliness < LOW_STAT_THRESHOLD) healthPenalty += 4;

        tamagotchi.health = clampStat(tamagotchi.health - healthPenalty);

        if (!tamagotchi.isSick && tamagotchi.health < LOW_STAT_THRESHOLD && Math.random() < 0.05) {
            tamagotchi.isSick = true;
            showMessage('Seu Tamagotchi ficou doente! Cuide bem dele.');
        } else if (tamagotchi.isSick && tamagotchi.health >= LOW_STAT_THRESHOLD + 20) {
            tamagotchi.isSick = false;
            showMessage('Seu Tamagotchi se recuperou da doença!');
        }

        if (tamagotchi.health <= MIN_STAT) {
            tamagotchi.isAlive = false;
            showMessage('Seu Tamagotchi faleceu... 😢');
            clearInterval(gameIntervalId);
            gameIntervalId = null;
            updateDisplay();
            saveGame();
            return;
        }

        updateDisplay();
        saveGame();
    }

    function saveGame() {
        localStorage.setItem('tamagotchiSave', JSON.stringify(tamagotchi));
        localStorage.setItem('flappyBirdHighScore', highScore);
        localStorage.setItem('aventuraHighestLevel', currentAventuraLevel);
    }

    function loadGame() {
        const savedState = localStorage.getItem('tamagotchiSave');
        const savedHighScore = localStorage.getItem('flappyBirdHighScore');
        const savedAventuraLevel = localStorage.getItem('aventuraHighestLevel');
        if (savedState) {
            const loadedTamagotchi = JSON.parse(savedState);
            Object.assign(tamagotchi, loadedTamagotchi);
            tamagotchi.lastUpdateTime = Date.now();

            if (tamagotchi.isSleeping) {
                petImageEl.style.transform = 'scale(0.8)';
            } else {
                petImageEl.style.transform = 'scale(1)';
            }

            highScore = parseInt(savedHighScore) || 0;
            currentAventuraLevel = parseInt(savedAventuraLevel) || 1;

            calculateXP();
            showMessage('Jogo carregado com sucesso!');
            updateDisplay();
            startGameLoop();
        } else {
            showMessage('Nenhum jogo salvo encontrado.');
        }
    }

    function resetGame() {
        if (confirm('Tem certeza que deseja reiniciar o jogo? Todo o progresso será perdido!')) {
            clearInterval(gameIntervalId);
            gameIntervalId = null;
            tamagotchi = {
                name: 'Ovo',
                hunger: MAX_STAT,
                happiness: MAX_STAT,
                energy: MAX_STAT,
                cleanliness: MAX_STAT,
                health: MAX_STAT,
                ageDays: 0,
                xp: 0,
                lastUpdateTime: Date.now(),
                isSleeping: false,
                isSick: false,
                isAlive: true,
                backgroundColor: '#f8f9fa'
            };
            highScore = 0;
            currentAventuraLevel = 1;
            localStorage.removeItem('tamagotchiSave');
            localStorage.removeItem('flappyBirdHighScore');
            localStorage.removeItem('aventuraHighestLevel');
            petImageEl.style.transform = 'scale(1)';
            showMessage('Jogo reiniciado!');
            updateDisplay();
            startGameLoop();
        }
    }

    function startGameLoop() {
        if (gameIntervalId) {
            clearInterval(gameIntervalId);
        }
        gameIntervalId = setInterval(gameLoop, GAME_INTERVAL_MS);
    }

    // --- Personalização ---
    colorOptions.forEach(button => {
        button.style.backgroundColor = button.dataset.color;
        button.addEventListener('click', () => {
            tamagotchi.backgroundColor = button.dataset.color;
            document.querySelector('.tamagotchi-display').style.backgroundColor = tamagotchi.backgroundColor;
        });
    });

    saveCustomizeBtn.addEventListener('click', () => {
        const newName = petNameInput.value.trim();
        if (!newName) {
            showMessage('Por favor, insira um nome válido.');
            return;
        }
        if (newName !== 'Ovo') {
            tamagotchi.name = newName;
        }
        updateDisplay();
        saveGame();
        customizeModal.style.display = 'none';
        showMessage('Personalização salva!');
    });

    closeCustomizeBtn.addEventListener('click', () => {
        customizeModal.style.display = 'none';
    });

    // --- Manipuladores de Eventos ---
    actionFeedBtn.addEventListener('click', () => performAction('feed'));
    actionPlayBtn.addEventListener('click', () => performAction('play'));
    actionSleepBtn.addEventListener('click', () => performAction('sleep'));
    actionCleanBtn.addEventListener('click', () => performAction('clean'));
    actionCustomizeBtn.addEventListener('click', openCustomizeModal);
    saveGameBtn.addEventListener('click', saveGame);
    loadGameBtn.addEventListener('click', loadGame);
    resetGameBtn.addEventListener('click', resetGame);
    closeMessageBtn.addEventListener('click', hideMessage);

    // --- Game Modal Handlers ---
    closeGameModalBtn.addEventListener('click', () => {
        gameModal.style.display = 'none';
    });

    gameModal.addEventListener('click', (e) => {
        if (e.target === gameModal) {
            gameModal.style.display = 'none';
        }
    });

    // --- Flappy Bird Game ---
    let player, pipes, score, gameState, playerImg;

    function startFlappyBird() {
        if (p5Instance) {
            p5Instance.remove();
        }

        isPlayingFlappyBird = true;

        p5Instance = new p5((p) => {
            p.preload = () => {
                const currentStage = PET_STAGES.find(stage => tamagotchi.ageDays >= stage.minAge && tamagotchi.ageDays < stage.maxAge) || PET_STAGES[0];
                playerImg = p.loadImage(currentStage.image);
            };

            p.setup = () => {
                p.createCanvas(300, 400).parent('flappy-bird-canvas');
                player = {
                    y: p.height / 2,
                    velocity: 0,
                    gravity: 0.6,
                    lift: -8,
                    size: 40
                };
                pipes = [];
                score = 0;
                gameState = 'playing';
                flappyScoreEl.textContent = `Pontuação: ${score}`;
                flappyGameOverButtons.style.display = 'none';
                closeFlappyBirdBtn.style.display = 'block';
                p.frameRate(60);
                pipes.push(createPipe(p));
            };

            p.draw = () => {
                p.background(135, 206, 235); // Sky blue

                if (gameState === 'playing') {
                    // Update player
                    player.velocity += player.gravity;
                    player.y += player.velocity;
                    if (player.y > p.height - player.size) {
                        player.y = p.height - player.size;
                        player.velocity = 0;
                    }
                    if (player.y < 0) {
                        player.y = 0;
                        player.velocity = 0;
                    }

                    // Ajustar dificuldade com base na pontuação
                    let pipeSpeed = 1.5 + Math.min(0.5 * Math.floor(score / 10), 3.5);
                    let pipeInterval = score >= 20 ? 60 : (120 - Math.floor(score / 10) * 20);
                    let gapSize = score >= 20 ? 120 : (150 - Math.floor(score / 10) * 10);

                    // Update pipes
                    if (p.frameCount % pipeInterval === 0) {
                        pipes.push(createPipe(p, gapSize));
                    }

                    for (let i = pipes.length - 1; i >= 0; i--) {
                        let pipe = pipes[i];
                        pipe.x -= pipeSpeed;

                        // Check collision
                        if (pipe.x < 100 && pipe.x + 50 > 100 - player.size / 2) {
                            if (player.y < pipe.gapTop || player.y + player.size > pipe.gapTop + gapSize) {
                                gameState = 'gameover';
                                if (score > highScore) {
                                    highScore = score;
                                    localStorage.setItem('flappyBirdHighScore', highScore);
                                }
                                flappyGameOverButtons.style.display = 'block';
                                closeFlappyBirdBtn.style.display = 'none';
                            }
                        }

                        // Score
                        if (pipe.x + 50 < 100 && !pipe.scored) {
                            score++;
                            pipe.scored = true;
                            flappyScoreEl.textContent = `Pontuação: ${score}`;
                        }

                        // Remove off-screen pipes
                        if (pipe.x < -50) {
                            pipes.splice(i, 1);
                        }
                    }

                    // Draw pipes
                    p.fill(34, 139, 34); // Green
                    pipes.forEach(pipe => {
                        p.rect(pipe.x, 0, 50, pipe.gapTop);
                        p.rect(pipe.x, pipe.gapTop + gapSize, 50, p.height - pipe.gapTop - gapSize);
                    });

                    // Draw player
                    p.image(playerImg, 100 - player.size / 2, player.y, player.size, player.size);
                } else if (gameState === 'gameover') {
                    p.fill(255);
                    p.textSize(32);
                    p.textAlign(p.CENTER, p.CENTER);
                    p.text('Game Over', p.width / 2, p.height / 2 - 20);
                    p.textSize(20);
                    p.text(`${tamagotchi.name} bateu!`, p.width / 2, p.height / 2 + 20);
                }
            };

            p.mousePressed = () => {
                if (gameState === 'playing') {
                    player.velocity = player.lift;
                }
            };

            p.keyPressed = () => {
                if (p.keyCode === 32 && gameState === 'playing') {
                    player.velocity = player.lift;
                }
            };

            function createPipe(p, gapSize = 150) {
                let gapTop = p.random(100, p.height - gapSize - 100);
                return {
                    x: p.width + 100,
                    gapTop: gapTop,
                    scored: false
                };
            }
        }, document.getElementById('flappy-bird-canvas'));

        gameModal.style.display = 'none';
        flappyBirdModal.style.display = 'flex';
        tamagotchi.happiness = clampStat(tamagotchi.happiness + 25);
        tamagotchi.energy = clampStat(tamagotchi.energy - 15);
        updateDisplay();
        saveGame();
    }

    // Manipuladores dos botões de game over Flappy Bird
    flappyRestartBtn.addEventListener('click', () => {
        if (p5Instance) {
            p5Instance.setup();
            flappyGameOverButtons.style.display = 'none';
            closeFlappyBirdBtn.style.display = 'block';
        }
    });

    flappyCloseBtn.addEventListener('click', () => {
        flappyBirdModal.style.display = 'none';
        if (p5Instance) {
            p5Instance.remove();
            p5Instance = null;
        }
        isPlayingFlappyBird = false;
        showMessage('Você terminou de jogar Flappy Bird!');
        updateDisplay();
        saveGame();
    });

    closeFlappyBirdBtn.addEventListener('click', () => {
        flappyBirdModal.style.display = 'none';
        if (p5Instance) {
            p5Instance.remove();
            p5Instance = null;
        }
        isPlayingFlappyBird = false;
        showMessage('Você terminou de jogar Flappy Bird!');
        updateDisplay();
        saveGame();
    });

    flappyBirdModal.addEventListener('click', (e) => {
        if (e.target === flappyBirdModal) {
            flappyBirdModal.style.display = 'none';
            if (p5Instance) {
                p5Instance.remove();
                p5Instance = null;
            }
            isPlayingFlappyBird = false;
            showMessage('Você terminou de jogar Flappy Bird!');
            updateDisplay();
            saveGame();
        }
    });

    // --- Aventura Game ---
    function startAventura() {
        if (p5AventuraInstance) {
            p5AventuraInstance.remove();
        }

        isPlayingAventura = true;

        p5AventuraInstance = new p5((p) => {
            let playerImg;
            let map;
            let playerX, playerY;
            let keyX = -1, keyY = -1;
            let portalX, portalY;
            let hasKey = false;
            let gameState = 'playing';
            let tileSizeX, tileSizeY;
            p.needReload = false;

            const levels = [
                [
                    "################",
                    "#....#......#..#",
                    "#P...#......#..#",
                    "#....#...####..#",
                    "#....#.........#",
                    "#....#.........#",
                    "#.####.........#",
                    "#....#.........#",
                    "#...####.......#",
                    "#...#..........#",
                    "#...#.....#..K.#",
                    "#.........#....#",
                    "#.........######",
                    "#...#..........#",
                    "#...#........O.#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P.............#",
                    "#...###........#",
                    "#.....#........#",
                    "#.....#....##..#",
                    "#.....#...#....#",
                    "#...###...#....#",
                    "#.........######",
                    "#.......###....#",
                    "#.#...###......#",
                    "#.#............#",
                    "#.###......##..#",
                    "#...#......#...#",
                    "#...#.....K#...#",
                    "#...#......#.O.#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P...#...#.....#",
                    "#....#...#..#..#",
                    "#.#..#...#..#..#",
                    "#.#..#.###.....#",
                    "#.####.........#",
                    "#..............#",
                    "#####.....######",
                    "#...#.....#....#",
                    "#...#.....#....#",
                    "#...#.##..#..###",
                    "#......####....#",
                    "####.K.........#",
                    "#......#.......#",
                    "#......#..O....#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P.............#",
                    "#..............#",
                    "#...###...###..#",
                    "#......#.#...#.#",
                    "#.#.....#.....##",
                    "#.#...........##",
                    "#.#.....K.....##",
                    "#..#.........#.#",
                    "#...#.......#..#",
                    "#....#.....#...#",
                    "#.....#...#....#",
                    "#......#.#.....#",
                    "#..............#",
                    "#.........O....#",
                    "################",
                ].map(row => row.split('')),
                [
                    "#################",
                    "#P.....#.....#..#",
                    "#.####.#.###.#..#",
                    "#....#.#.#.#.#..#",
                    "#....#.#.#.#.#..#",
                    "#.####.#.#.###..#",
                    "#......#.#......#",
                    "######.#.#.######",
                    "#......#.#......#",
                    "#.######.#.####.#",
                    "#.#......#....#.#",
                    "#.#......#.K..#.#",
                    "#.######.####.#.#",
                    "#.............#.#",
                    "#........O....#.#",
                    "#################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P.............#",
                    "#...#...#####..#",
                    "#...#...#...#..#",
                    "#...#...#...#..#",
                    "#####...#...#..#",
                    "#...#####...#..#",
                    "#...........#..#",
                    "##..#####...#..#",
                    "##..#...#...#..#",
                    "##..#...#####..#",
                    "##..#..........#",
                    "#.#.#.....K....#",
                    "#.#.#####......#",
                    "#..#......O....#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P..##########.#",
                    "###K#........#.#",
                    "#.#.#.#.##.#.#.#",
                    "#.#.#.#..#.#.#.#",
                    "#.#.#.##.#.#.#.#",
                    "#.#.#.#..#.#.#.#",
                    "#.#.#.#.##.#.#.#",
                    "#.#.#.#.O#.#.#.#",
                    "#.#.#.####.#.#.#",
                    "#.#.#......#.#.#",
                    "#.#.########.#.#",
                    "#.#..........#.#",
                    "#.############.#",
                    "#..............#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P....#........#",
                    "#.###.#.#####..#",
                    "#...#.#.#...#..#",
                    "#...#.###...#..#",
                    "#...#...#####..#",
                    "#...#####...#..#",
                    "#...........#..#",
                    "#.#####.#####..#",
                    "#.#...#.#......#",
                    "#.#...#.#####..#",
                    "#.###.#.....#..#",
                    "#...#.#...K.#..#",
                    "#...#.#.....#..#",
                    "#...#.....O.#..#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P....#........#",
                    "#.###.#.######.#",
                    "#...#.#....#...#",
                    "#...#.###..#...#",
                    "#...#...#..#...#",
                    "#.#####.#..#...#",
                    "#.......#..#...#",
                    "#.#####.#..#...#",
                    "#.#...#.#..#...#",
                    "#.#...#.####...#",
                    "#.#...#....#...#",
                    "#.###.####K#...#",
                    "#..............#",
                    "#.........O....#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P...#.........#",
                    "#.###.#####.##.#",
                    "#...#.....#.#..#",
                    "#.#####...#.#..#",
                    "#.....#...#.####",
                    "#.....#...#....#",
                    "#..###.###.....#",
                    "#......#...#####",
                    "#.#####....#...#",
                    "#.#...#####....#",
                    "#.#......K#....#",
                    "#.####.#####...#",
                    "#..............#",
                    "#.........O....#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P....#........#",
                    "#.###.#.#####..#",
                    "#...#.#.....#..#",
                    "#...#.#####.#..#",
                    "#...#...#...#..#",
                    "#.#####.#...#..#",
                    "#.......#...#..#",
                    "#.#####.#####..#",
                    "#.#...#........#",
                    "#.#...#####.##.#",
                    "#.###.......#..#",
                    "#...#####.#K#..#",
                    "#.........#....#",
                    "#.......O.#....#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P...#.........#",
                    "#.###.#####.##.#",
                    "#...#.....#.#..#",
                    "#...#####.#.#..#",
                    "#........#..#..#",
                    "#.#####..#.##..#",
                    "#.....#.##..#..#",
                    "#####.#.#...#..#",
                    "#...#.#.#...#..#",
                    "#...#.###...#..#",
                    "#...#...#####..#",
                    "#...###....K#..#",
                    "#.......####...#",
                    "#.........O....#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P.............#",
                    "#.###.#.#####..#",
                    "#...#.#.#...#..#",
                    "#...#.#.#...#..#",
                    "#...#.###......#",
                    "#...#####...#..#",
                    "#.....#.....#..#",
                    "#.#####.#####..#",
                    "#.#...#.#...#..#",
                    "#.#...#.###....#",
                    "#.###.#...#K#..#",
                    "#...#.#...#.#..#",
                    "#...#.#...##...#",
                    "#...#.....O#...#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P...#.........#",
                    "#.###.#####.##.#",
                    "#...#.....#.#..#",
                    "#...#####.#.#..#",
                    "#........#..#..#",
                    "#.#####..#.##..#",
                    "#.....#.....#..#",
                    "#####.####.....#",
                    "#...#.....##...#",
                    "#...#####..#...#",
                    "#...#...#..#...#",
                    "#...#..K####...#",
                    "#...#..........#",
                    "#...#.....O....#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P...#.........#",
                    "#.###.#####.##.#",
                    "#...#.....#.#..#",
                    "#...#####.#.#..#",
                    "#...#...#.#.#..#",
                    "#...#.###.#.#..#",
                    "#...#####.#.#..#",
                    "#.........#.#..#",
                    "#.#####...#.#..#",
                    "#.#...#####.#..#",
                    "#.#.....#...#..#",
                    "#.#####K#...#..#",
                    "#.......#...#..#",
                    "#.......O...#..#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P....#........#",
                    "#.###.#.######.#",
                    "#...#.#........#",
                    "#...#.###..#...#",
                    "#...#...#..#...#",
                    "#.#####.#..#...#",
                    "#.......#..#...#",
                    "#.#####.#..#...#",
                    "#.#...#.#..#...#",
                    "#.#...#.####...#",
                    "#.#...#....#...#",
                    "#.###.####K#...#",
                    "#.....#........#",
                    "#.....#...O....#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P...#.........#",
                    "#.###.#####.##.#",
                    "#...#.....#.#..#",
                    "#...#####.#.#..#",
                    "#........#..#..#",
                    "#.#####..#.##..#",
                    "#.....#..#..#..#",
                    "#####.####..#..#",
                    "#...#....#..#..#",
                    "#...####....#..#",
                    "#...#....####..#",
                    "#...#..K#......#",
                    "#...#...#......#",
                    "#...#...O......#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P....#........#",
                    "#.###.#.#####..#",
                    "#...#.#.#...#..#",
                    "#...#.###...#..#",
                    "#...#...#####..#",
                    "#...#####...#..#",
                    "#...........#..#",
                    "#.#####.#####..#",
                    "#.#...#.#......#",
                    "#.#...#.#####..#",
                    "#.###.#...#K#..#",
                    "#...#.#...#.#..#",
                    "#...#.#...#.#..#",
                    "#O..#.......#..#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P...#.........#",
                    "#.###.#####.##.#",
                    "#...#.....#.#..#",
                    "#...#####.#.#O.#",
                    "#........#..#..#",
                    "#.#####..#.##..#",
                    "#.....#..#..#..#",
                    "#####.####..#..#",
                    "#...#.....#,...#",
                    "#...#####..#...#",
                    "#...#......#...#",
                    "#...#..K####...#",
                    "#...#..........#",
                    "#...#..........#",
                    "################",
                ].map(row => row.split('')),
                [
                    "################",
                    "#P....#........#",
                    "#.###.#.######.#",
                    "#...#.#....#...#",
                    "#...#.###..#...#",
                    "#...#...#..#...#",
                    "#.#####.#..#...#",
                    "#.......#..#...#",
                    "#.#####.#..#...#",
                    "#.#...#.#..#...#",
                    "#.#...#.####...#",
                    "#.#...#...K....#",
                    "#.###.######...#",
                    "#..............#",
                    "#.........O....#",
                    "################",
                ].map(row => row.split(''))
            ];

            p.preload = () => {
                const currentStage = PET_STAGES.find(stage => tamagotchi.ageDays >= stage.minAge && tamagotchi.ageDays < stage.maxAge) || PET_STAGES[0];
                playerImg = p.loadImage(currentStage.image);
            };

            p.setup = () => {
                p.createCanvas(300, 300).parent('aventura-canvas');
                loadLevel();
            };

            function loadLevel() {
                aventuraLevelEl.textContent = `Nível: ${currentAventuraLevel}`;
                map = levels[currentAventuraLevel - 1];
                const rows = map.length;
                const cols = map[0].length;
                tileSizeX = p.width / cols;
                tileSizeY = p.height / rows;
                hasKey = false;
                gameState = 'playing';
                keyX = -1;
                keyY = -1;
                for (let y = 0; y < rows; y++) {
                    for (let x = 0; x < cols; x++) {
                        if (map[y][x] === 'P') {
                            playerX = x;
                            playerY = y;
                            map[y][x] = '.';
                        } else if (map[y][x] === 'K') {
                            keyX = x;
                            keyY = y;
                            map[y][x] = '.';
                        } else if (map[y][x] === 'O') {
                            portalX = x;
                            portalY = y;
                            map[y][x] = '.';
                        }
                    }
                }
                aventuraCompleteButtons.style.display = 'none';
                closeAventuraBtn.style.display = 'block';
                if (currentAventuraLevel < 20) {
                    aventuraNextBtn.style.display = 'block';
                } else {
                    aventuraNextBtn.style.display = 'none';
                }
            }

            p.draw = () => {
                if (p.needReload) {
                    loadLevel();
                    p.needReload = false;
                }
                p.background(255);
                const rows = map.length;
                const cols = map[0].length;
                for (let y = 0; y < rows; y++) {
                    for (let x = 0; x < cols; x++) {
                        if (map[y][x] === '#') {
                            p.fill(100);
                            p.rect(x * tileSizeX, y * tileSizeY, tileSizeX, tileSizeY);
                        }
                    }
                }
                if (keyX >= 0) {
                    p.textSize(Math.min(tileSizeX, tileSizeY) * 0.8);
                    p.textAlign(p.CENTER, p.CENTER);
                    p.text('🔑', (keyX + 0.5) * tileSizeX, (keyY + 0.5) * tileSizeY);
                }
                p.fill(0, 0, 255);
                p.rect(portalX * tileSizeX, portalY * tileSizeY, tileSizeX, tileSizeY);
                p.image(playerImg, playerX * tileSizeX, playerY * tileSizeY, tileSizeX, tileSizeY);

                if (gameState === 'won') {
                    p.fill(0);
                    p.textSize(32);
                    p.textAlign(p.CENTER, p.CENTER);
                    p.text('Nível Completado!', p.width / 2, p.height / 2);
                }
            };

            p.keyPressed = () => {
                if (gameState !== 'playing') return;
                let dx = 0, dy = 0;
                if (p.keyCode === 37 || p.key.toUpperCase() === 'A') dx = -1; // left
                if (p.keyCode === 39 || p.key.toUpperCase() === 'D') dx = 1; // right
                if (p.keyCode === 38 || p.key.toUpperCase() === 'W') dy = -1; // up
                if (p.keyCode === 40 || p.key.toUpperCase() === 'S') dy = 1; // down
                if (dx === 0 && dy === 0) return;
                const nx = playerX + dx;
                const ny = playerY + dy;
                const rows = map.length;
                const cols = map[0].length;
                if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && map[ny][nx] !== '#') {
                    playerX = nx;
                    playerY = ny;
                    if (nx === keyX && ny === keyY) {
                        hasKey = true;
                        keyX = -1;
                        keyY = -1;
                    }
                    if (nx === portalX && ny === portalY) {
                        if (hasKey) {
                            gameState = 'won';
                            aventuraCompleteButtons.style.display = 'block';
                            closeAventuraBtn.style.display = 'none';
                            tamagotchi.happiness = clampStat(tamagotchi.happiness + 10);
                            updateDisplay();
                            saveGame();
                        }
                    }
                }
            };
        }, document.getElementById('aventura-canvas'));

        gameModal.style.display = 'none';
        aventuraModal.style.display = 'flex';
        tamagotchi.happiness = clampStat(tamagotchi.happiness + 25);
        tamagotchi.energy = clampStat(tamagotchi.energy - 15);
        updateDisplay();
        saveGame();
    }

    // Manipuladores dos botões do Aventura
    aventuraRestartBtn.addEventListener('click', () => {
        if (p5AventuraInstance) {
            p5AventuraInstance.needReload = true;
            aventuraCompleteButtons.style.display = 'none';
            closeAventuraBtn.style.display = 'block';
        }
    });

    aventuraNextBtn.addEventListener('click', () => {
        currentAventuraLevel++;
        if (currentAventuraLevel > 20) {
            aventuraModal.style.display = 'none';
            if (p5AventuraInstance) {
                p5AventuraInstance.remove();
                p5AventuraInstance = null;
            }
            isPlayingAventura = false;
            showMessage('Parabéns! Você completou todos os níveis de Aventura!');
            tamagotchi.happiness = clampStat(tamagotchi.happiness + 50); // Bonus for completing all levels
            updateDisplay();
            saveGame();
        } else {
            if (p5AventuraInstance) {
                p5AventuraInstance.needReload = true;
                aventuraCompleteButtons.style.display = 'none';
                closeAventuraBtn.style.display = 'block';
            }
        }
    });

    aventuraCloseBtn.addEventListener('click', () => {
        aventuraModal.style.display = 'none';
        if (p5AventuraInstance) {
            p5AventuraInstance.remove();
            p5AventuraInstance = null;
        }
        isPlayingAventura = false;
        showMessage('Você jogou Aventura!');
        updateDisplay();
        saveGame();
    });

    closeAventuraBtn.addEventListener('click', () => {
        aventuraModal.style.display = 'none';
        if (p5AventuraInstance) {
            p5AventuraInstance.remove();
            p5AventuraInstance = null;
        }
        isPlayingAventura = false;
        showMessage('Você jogou Aventura!');
        updateDisplay();
        saveGame();
    });

    aventuraModal.addEventListener('click', (e) => {
        if (e.target === aventuraModal) {
            aventuraModal.style.display = 'none';
            if (p5AventuraInstance) {
                p5AventuraInstance.remove();
                p5AventuraInstance = null;
            }
            isPlayingAventura = false;
            showMessage('Você jogou Aventura!');
            updateDisplay();
            saveGame();
        }
    });

    // --- Sudoku Game ---
    function startSudoku() {
        if (p5SudokuInstance) {
            p5SudokuInstance.remove();
        }

        isPlayingSudoku = true;

        p5SudokuInstance = new p5((p) => {
            let grid;
            let solution;
            let original;
            let selectedCell = null;
            let gameState = 'playing';
            let timer = 0;
            let timerInterval;
            let difficulty = 'easy';
            let cellSize;

            p.setup = () => {
                p.createCanvas(300, 300).parent('sudoku-canvas');
                startNewGame(difficulty);
                sudokuTimerEl.textContent = 'Tempo: 00:00';
                sudokuCompleteButtons.style.display = 'none';
                closeSudokuBtn.style.display = 'block';
                sudokuEasyBtn.style.backgroundColor = '#ff8c00';
                sudokuMediumBtn.style.backgroundColor = '#ff8c00';
                sudokuHardBtn.style.backgroundColor = '#ff8c00';
                startTimer();
            };

            function startTimer() {
                timer = 0;
                if (timerInterval) clearInterval(timerInterval);
                timerInterval = setInterval(() => {
                    timer++;
                    let minutes = Math.floor(timer / 60);
                    let seconds = timer % 60;
                    sudokuTimerEl.textContent = `Tempo: ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
                }, 1000);
            }

            function stopTimer() {
                if (timerInterval) clearInterval(timerInterval);
            }

            function startNewGame(diff) {
                difficulty = diff;
                let filledCells;
                if (difficulty === 'easy') filledCells = 45;
                else if (difficulty === 'medium') filledCells = 35;
                else filledCells = 25;

                // Gerar grade completa (solução)
                solution = Array(9).fill().map(() => Array(9).fill(0));
                fillDiagonal(solution);
                fillRemaining(solution, 0, 3);

                // Copiar para grade do jogador e original
                grid = solution.map(row => row.slice());
                original = solution.map(row => row.slice());

                // Remover células para criar o puzzle
                let cellsToRemove = 81 - filledCells;
                while (cellsToRemove > 0) {
                    let row = Math.floor(Math.random() * 9);
                    let col = Math.floor(Math.random() * 9);
                    if (grid[row][col] !== 0) {
                        grid[row][col] = 0;
                        original[row][col] = 0;
                        cellsToRemove--;
                    }
                }

                gameState = 'playing';
                selectedCell = null;
                startTimer();
            }

            function fillDiagonal(grid) {
                for (let i = 0; i < 9; i += 3) {
                    fillBox(grid, i, i);
                }
            }

            function fillBox(grid, row, col) {
                let num;
                for (let i = 0; i < 3; i++) {
                    for (let j = 0; j < 3; j++) {
                        do {
                            num = Math.floor(Math.random() * 9) + 1;
                        } while (!isSafe(grid, row + i, col + j, num));
                        grid[row + i][col + j] = num;
                    }
                }
            }

            function isSafe(grid, row, col, num) {
                for (let x = 0; x < 9; x++) {
                    if (grid[row][x] === num || grid[x][col] === num) return false;
                }
                let startRow = row - row % 3;
                let startCol = col - col % 3;
                for (let i = 0; i < 3; i++) {
                    for (let j = 0; j < 3; j++) {
                        if (grid[i + startRow][j + startCol] === num) return false;
                    }
                }
                return true;
            }

            function fillRemaining(grid, row, col) {
                if (col >= 9 && row < 8) {
                    row++;
                    col = 0;
                }
                if (row >= 9 && col >= 9) return true;
                if (row < 3) {
                    if (col < 3) col = 3;
                } else if (row < 6) {
                    if (col === Math.floor(row / 3) * 3) col += 3;
                } else {
                    if (col === 6) {
                        row++;
                        col = 0;
                        if (row >= 9) return true;
                    }
                }
                for (let num = 1; num <= 9; num++) {
                    if (isSafe(grid, row, col, num)) {
                        grid[row][col] = num;
                        if (fillRemaining(grid, row, col + 1)) return true;
                        grid[row][col] = 0;
                    }
                }
                return false;
            }

            function isGridComplete() {
                for (let row = 0; row < 9; row++) {
                    for (let col = 0; col < 9; col++) {
                        if (grid[row][col] === 0) return false;
                    }
                }
                return true;
            }

            function isGridCorrect() {
                for (let row = 0; row < 9; row++) {
                    for (let col = 0; col < 9; col++) {
                        if (grid[row][col] !== solution[row][col]) return false;
                    }
                }
                return true;
            }

            p.draw = () => {
                p.background(255);
                cellSize = p.width / 9;

                // Desenhar grade
                p.stroke(0);
                p.strokeWeight(1);
                for (let i = 0; i <= 9; i++) {
                    if (i % 3 === 0) p.strokeWeight(3);
                    else p.strokeWeight(1);
                    p.line(i * cellSize, 0, i * cellSize, p.height);
                    p.line(0, i * cellSize, p.width, i * cellSize);
                }

                // Desenhar números
                p.textAlign(p.CENTER, p.CENTER);
                p.textSize(cellSize * 0.5);
                for (let row = 0; row < 9; row++) {
                    for (let col = 0; col < 9; col++) {
                        if (grid[row][col] !== 0) {
                            p.fill(original[row][col] !== 0 ? 0 : grid[row][col] === solution[row][col] ? [40, 167, 69] : [220, 53, 69]);
                            p.text(grid[row][col], col * cellSize + cellSize / 2, row * cellSize + cellSize / 2);
                        }
                    }
                }

                // Destacar célula selecionada
                if (selectedCell && gameState === 'playing') {
                    p.noFill();
                    p.stroke(255, 140, 0);
                    p.strokeWeight(2);
                    p.rect(selectedCell.col * cellSize, selectedCell.row * cellSize, cellSize, cellSize);
                }

                // Mensagem de vitória
                if (gameState === 'won') {
                    p.fill(0);
                    p.textSize(32);
                    p.textAlign(p.CENTER, p.CENTER);
                    p.text('Parabéns!', p.width / 2, p.height / 2 - 20);
                    p.text('Puzzle Completado!', p.width / 2, p.height / 2 + 20);
                }
            };

            p.mousePressed = () => {
                if (gameState !== 'playing') return;
                let col = Math.floor(p.mouseX / cellSize);
                let row = Math.floor(p.mouseY / cellSize);
                if (row >= 0 && row < 9 && col >= 0 && col < 9) {
                    if (original[row][col] !== 0) {
                        selectedCell = null;
                    } else {
                        selectedCell = { row, col };
                    }
                }
            };

            p.keyPressed = () => {
                if (gameState !== 'playing' || !selectedCell) return;
                let { row, col } = selectedCell;
                if (p.key >= '1' && p.key <= '9') {
                    grid[row][col] = parseInt(p.key);
                    if (isGridComplete() && isGridCorrect()) {
                        gameState = 'won';
                        stopTimer();
                        sudokuCompleteButtons.style.display = 'block';
                        closeSudokuBtn.style.display = 'none';
                        tamagotchi.happiness = clampStat(tamagotchi.happiness + 10);
                        updateDisplay();
                        saveGame();
                        showMessage('Parabéns! Você completou o Sudoku!');
                    }
                } else if (p.keyCode === p.BACKSPACE || p.key === '0') {
                    if (original[row][col] === 0) {
                        grid[row][col] = 0;
                    }
                }
            };
        }, document.getElementById('sudoku-canvas'));

        // Manipuladores de dificuldade
        sudokuEasyBtn.addEventListener('click', () => {
            if (p5SudokuInstance) {
                p5SudokuInstance.setup('easy');
                sudokuEasyBtn.style.backgroundColor = '#e07b00';
                sudokuMediumBtn.style.backgroundColor = '#ff8c00';
                sudokuHardBtn.style.backgroundColor = '#ff8c00';
            }
        });

        sudokuMediumBtn.addEventListener('click', () => {
            if (p5SudokuInstance) {
                p5SudokuInstance.setup('medium');
                sudokuEasyBtn.style.backgroundColor = '#ff8c00';
                sudokuMediumBtn.style.backgroundColor = '#e07b00';
                sudokuHardBtn.style.backgroundColor = '#ff8c00';
            }
        });

        sudokuHardBtn.addEventListener('click', () => {
            if (p5SudokuInstance) {
                p5SudokuInstance.setup('hard');
                sudokuEasyBtn.style.backgroundColor = '#ff8c00';
                sudokuMediumBtn.style.backgroundColor = '#ff8c00';
                sudokuHardBtn.style.backgroundColor = '#e07b00';
            }
        });

        sudokuRestartBtn.addEventListener('click', () => {
            if (p5SudokuInstance) {
                p5SudokuInstance.setup(difficulty);
                sudokuCompleteButtons.style.display = 'none';
                closeSudokuBtn.style.display = 'block';
            }
        });

        sudokuCloseBtn.addEventListener('click', () => {
            sudokuModal.style.display = 'none';
            if (p5SudokuInstance) {
                p5SudokuInstance.remove();
                p5SudokuInstance = null;
            }
            if (timerInterval) clearInterval(timerInterval);
            isPlayingSudoku = false;
            showMessage('Você terminou de jogar Sudoku!');
            updateDisplay();
            saveGame();
        });

        closeSudokuBtn.addEventListener('click', () => {
            sudokuModal.style.display = 'none';
            if (p5SudokuInstance) {
                p5SudokuInstance.remove();
                p5SudokuInstance = null;
            }
            if (timerInterval) clearInterval(timerInterval);
            isPlayingSudoku = false;
            showMessage('Você terminou de jogar Sudoku!');
            updateDisplay();
            saveGame();
        });

        sudokuModal.addEventListener('click', (e) => {
            if (e.target === sudokuModal) {
                sudokuModal.style.display = 'none';
                if (p5SudokuInstance) {
                    p5SudokuInstance.remove();
                    p5SudokuInstance = null;
                }
                if (timerInterval) clearInterval(timerInterval);
                isPlayingSudoku = false;
                showMessage('Você terminou de jogar Sudoku!');
                updateDisplay();
                saveGame();
            }
        });

        gameModal.style.display = 'none';
        sudokuModal.style.display = 'flex';
        tamagotchi.happiness = clampStat(tamagotchi.happiness + 25);
        tamagotchi.energy = clampStat(tamagotchi.energy - 15);
        updateDisplay();
        saveGame();
    }

    // --- Manipuladores de Seleção de Jogos ---
    gameFlappyBirdBtn.addEventListener('click', startFlappyBird);
    gameAventuraBtn.addEventListener('click', startAventura);
    gameSudokuBtn.addEventListener('click', startSudoku);

    // --- Inicialização do Jogo ---
    startGameLoop();
    updateDisplay();
});