// ================================================
// GAME ENGINE - ASEP'S ADVENTURE ISLAND
// ================================================

// ========== CONSTANTS ==========

const CANVAS_WIDTH = 1280;
const CANVAS_HEIGHT = 720;
const GROUND_Y = 580;
let WORLD_WIDTH = 1800;
const GRAVITY = 0.5;
const PLAYER_SPEED = 5;
const PLAYER_RUN_SPEED = 8;
const JUMP_STRENGTH = -17;
const ASSETS_PATH = 'Assets/';

// ========== SCREEN MANAGEMENT ==========

let currentScreen = 'splashScreen';
let gameState = {
    currentLevel: 1,
    totalStars: 0,
    playerHealth: 3,
    isPaused: false,
    isMuted: false,
    musicVolume: 0.7,
    sfxVolume: 0.7,
    gameRunning: false,
    screenScale: 1
};

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    currentScreen = screenId;
}

function startGame() {
    playSound('clickSound');
    gameState.currentLevel = 1;
    gameState.totalStars = 0;
    gameState.playerHealth = 3;
    initializeGame();
    showScreen('gameScreen');
    startGameLoop();
}

function showOptions() {
    playSound('clickSound');
    showScreen('optionsMenu');
}

function backToMenu() {
    playSound('clickSound');
    showScreen('mainMenu');
}

function resumeGame() {
    playSound('clickSound');
    gameState.isPaused = false;
    document.getElementById('pauseMenu').classList.add('hidden');
}

function goToMenu() {
    playSound('clickSound');
    stopGameLoop();
    showScreen('mainMenu');
    stopAllSounds();
    playMenuMusic();
}

function retryGame() {
    playSound('clickSound');
    startGame();
}

function nextLevel() {
    playSound('clickSound');
    gameState.currentLevel++;
    if (gameState.currentLevel > 5) {
        goToMenu();
    } else {
        initializeGame();
        showScreen('gameScreen');
        startGameLoop();
    }
}

function exitGame() {
    playSound('clickSound');
    alert('Terima kasih telah memainkan Asep\'s Adventure Island!');
}

// ========== AUDIO MANAGEMENT ==========

const audioElements = {
    menuMusic: null,
    gameMusic: null,
    jumpSound: null,
    attackSound: null,
    throwSound: null,
    hurtSound: null,
    enemyDieSound: null,
    playerDieSound: null,
    checkpointSound: null,
    starSound: null,
    victorySound: null,
    clickSound: null
};

function initializeAudio() {
    Object.keys(audioElements).forEach(key => {
        audioElements[key] = document.getElementById(key);
        if (audioElements[key]) {
            audioElements[key].volume = gameState.sfxVolume;
        }
    });
    if (audioElements.menuMusic) audioElements.menuMusic.volume = gameState.musicVolume;
    if (audioElements.gameMusic) audioElements.gameMusic.volume = gameState.musicVolume;
}

function playSound(soundName) {
    if (gameState.isMuted || !audioElements[soundName]) return;
    try {
        const audio = audioElements[soundName];
        audio.currentTime = 0;
        audio.play().catch(err => console.log('Sound play error:', err));
    } catch (e) {
        console.log('Error playing sound:', e);
    }
}

function stopSound(soundName) {
    if (audioElements[soundName]) {
        audioElements[soundName].pause();
        audioElements[soundName].currentTime = 0;
    }
}

function stopAllSounds() {
    Object.keys(audioElements).forEach(key => {
        if (audioElements[key]) {
            audioElements[key].pause();
            audioElements[key].currentTime = 0;
        }
    });
}

function playMenuMusic() {
    if (!gameState.isMuted && audioElements.menuMusic) {
        audioElements.menuMusic.volume = gameState.musicVolume;
        audioElements.menuMusic.play().catch(err => console.log('Music play error:', err));
    }
}

function playGameMusic() {
    if (!gameState.isMuted && audioElements.gameMusic) {
        audioElements.gameMusic.volume = gameState.musicVolume;
        audioElements.gameMusic.loop = true;
        audioElements.gameMusic.play().catch(err => console.log('Music play error:', err));
    }
}

function updateVolume() {
    const musicVolume = document.getElementById('musicVolume');
    const sfxVolume = document.getElementById('sfxVolume');
    
    if (musicVolume) {
        gameState.musicVolume = musicVolume.value / 100;
        document.getElementById('musicVolumeLabel').textContent = musicVolume.value + '%';
        if (audioElements.menuMusic) audioElements.menuMusic.volume = gameState.musicVolume;
        if (audioElements.gameMusic) audioElements.gameMusic.volume = gameState.musicVolume;
    }
    
    if (sfxVolume) {
        gameState.sfxVolume = sfxVolume.value / 100;
        document.getElementById('sfxVolumeLabel').textContent = sfxVolume.value + '%';
        Object.keys(audioElements).forEach(key => {
            if (key !== 'menuMusic' && key !== 'gameMusic' && audioElements[key]) {
                audioElements[key].volume = gameState.sfxVolume;
            }
        });
    }
}

// ========== IMAGE MANAGEMENT ==========

const imageCache = {};

function loadImage(path) {
    if (imageCache[path]) {
        return imageCache[path];
    }
    const img = new Image();
    img.src = path;
    imageCache[path] = img;
    return img;
}

function preloadImages() {
    // Character
    loadImage(ASSETS_PATH + 'Karakter/Diam.png');
    loadImage(ASSETS_PATH + 'Karakter/Berjalan.png');
    loadImage(ASSETS_PATH + 'Karakter/Berlari.png');
    loadImage(ASSETS_PATH + 'Karakter/Melompat.png');
    loadImage(ASSETS_PATH + 'Karakter/Menyerang.png');
    loadImage(ASSETS_PATH + 'Karakter/Melempar.png');
    loadImage(ASSETS_PATH + 'Karakter/Terkena serangan.png');
    loadImage(ASSETS_PATH + 'Karakter/Mati.png');
    
    // Background
    for (let i = 1; i <= 5; i++) {
        loadImage(ASSETS_PATH + 'Background/Bg_' + i + '.png');
    }
    
    // Enemy
    loadImage(ASSETS_PATH + 'Enemy/Enemy _1/Enemy_diam.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy _1/Enemy_berjalan.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy _1/Enemy_menyerang.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy _1/Enemy_mati.png');
    
    loadImage(ASSETS_PATH + 'Enemy/Enemy_2/Enemy_diam.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_2/Enemy_berjalan.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_2/Enemy_menyerang.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_2/Enemy_mati.png');
    
    loadImage(ASSETS_PATH + 'Enemy/Enemy_3/Enemy_diam.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_3/Enemy_berjalan.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_3/Enemy_menyerang.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_3/Enemy_mati.png');
    
    loadImage(ASSETS_PATH + 'Enemy/Enemy_4(terbang)/Enemy_diam.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_4(terbang)/Enemy_melaju.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_4(terbang)/Enemy_menyerang.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_4(terbang)/Enemy_mati.png');
    
    loadImage(ASSETS_PATH + 'Enemy/Enemy_5/Enemy_diam.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_5/Enemy_berjalan.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_5/Enemy_menyerang.png');
    loadImage(ASSETS_PATH + 'Enemy/Enemy_5/Enemy_mati.png');
    
    // Obstacles
    loadImage(ASSETS_PATH + 'Rintangan/Rintangan_batu.png');
    loadImage(ASSETS_PATH + 'Rintangan/Rintangan_batu_berduri.png');
    loadImage(ASSETS_PATH + 'Rintangan/Rintangan_duri_gantung.png');
    loadImage(ASSETS_PATH + 'Rintangan/Rintangan_kayu_tancap.png');
    
    // Point
    loadImage(ASSETS_PATH + 'Point/Point_bintang.png');
    loadImage(ASSETS_PATH + 'Point/Point_bintang_terambil.png');
    
    // Checkpoint
    loadImage(ASSETS_PATH + 'Save_Checkpoint/Ceckpoint.png');
}


// ========== TRIM / ANCHOR DRAW HELPERS ==========
// Menghapus area kosong/transparan saat render, supaya sprite idle/jalan/lari/serang
// tidak berubah kecil-besar dan semua object bisa menapak tepat di atas rumput.
function getTrimRect(img, sx = 0, sy = 0, sw = img.width, sh = img.height) {
    if (!img || !img.complete || sw <= 0 || sh <= 0) return { sx, sy, sw, sh };
    const key = `${Math.round(sx)}_${Math.round(sy)}_${Math.round(sw)}_${Math.round(sh)}`;
    if (!img._trimCache) img._trimCache = {};
    if (img._trimCache[key]) return img._trimCache[key];

    try {
        const off = document.createElement('canvas');
        off.width = Math.max(1, Math.floor(sw));
        off.height = Math.max(1, Math.floor(sh));
        const octx = off.getContext('2d', { willReadFrequently: true });
        octx.drawImage(img, sx, sy, sw, sh, 0, 0, off.width, off.height);
        const data = octx.getImageData(0, 0, off.width, off.height).data;
        let minX = off.width, minY = off.height, maxX = -1, maxY = -1;

        for (let y = 0; y < off.height; y++) {
            for (let x = 0; x < off.width; x++) {
                const i = (y * off.width + x) * 4;
                const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
                // Alpha kecil dan background putih dianggap kosong.
                const isWhite = r > 245 && g > 245 && b > 245;
                if (a > 35 && !isWhite) {
                    if (x < minX) minX = x;
                    if (y < minY) minY = y;
                    if (x > maxX) maxX = x;
                    if (y > maxY) maxY = y;
                }
            }
        }

        let rect;
        if (maxX < minX || maxY < minY) {
            rect = { sx, sy, sw, sh };
        } else {
            rect = {
                sx: sx + minX,
                sy: sy + minY,
                sw: Math.max(1, maxX - minX + 1),
                sh: Math.max(1, maxY - minY + 1)
            };
        }
        img._trimCache[key] = rect;
        return rect;
    } catch (err) {
        return { sx, sy, sw, sh };
    }
}

function drawTrimmedImage(ctx, img, x, y, width, height, flip = false, bottomOffset = 0) {
    if (!img || !img.complete) return false;
    const rect = getTrimRect(img, 0, 0, img.width, img.height);
    const drawY = y + bottomOffset;
    ctx.save();
    if (flip) {
        ctx.translate(x + width, drawY);
        ctx.scale(-1, 1);
        ctx.drawImage(img, rect.sx, rect.sy, rect.sw, rect.sh, 0, 0, width, height);
    } else {
        ctx.drawImage(img, rect.sx, rect.sy, rect.sw, rect.sh, x, drawY, width, height);
    }
    ctx.restore();
    return true;
}

// ========== STATE IMAGE RENDERER ==========
// Asset karakter dan enemy di project ini adalah gambar per-state, bukan sprite-sheet
// berisi frame rapi. Jadi gambar TIDAK dipotong per-frame lagi agar gerakan
// tidak acak/anomali dan ukuran tidak berubah-ubah.

class SpriteSheet {
    constructor(imagePath, frameCount, frameWidth, frameHeight) {
        this.image = loadImage(imagePath);
        this.frameCount = frameCount || 1;
        this.frameTimer = 0;
        this.frameSpeed = 8;
        this.currentFrame = 0;
        this.animDone = false;
    }

    update() {
        this.frameTimer++;
        if (this.frameTimer >= this.frameSpeed) {
            this.frameTimer = 0;
            if (this.currentFrame < this.frameCount - 1) {
                this.currentFrame++;
            } else {
                this.animDone = true; // sudah sampai frame terakhir
            }
        }
    }

    draw(ctx, x, y, width, height, flip = false) {
        if (!this.image || !this.image.complete) {
            ctx.fillStyle = 'rgba(200, 100, 100, 0.5)';
            ctx.fillRect(x, y, width, height);
            return;
        }

        // Asset di game ini adalah gambar penuh per-state (bukan spritesheet strip).
        // Selalu render gambar penuh, trim area transparan/putih saja.
        const rect = getTrimRect(this.image, 0, 0, this.image.width, this.image.height);

        ctx.save();
        if (flip) {
            ctx.translate(x + width, y);
            ctx.scale(-1, 1);
            ctx.drawImage(this.image, rect.sx, rect.sy, rect.sw, rect.sh, 0, 0, width, height);
        } else {
            ctx.drawImage(this.image, rect.sx, rect.sy, rect.sw, rect.sh, x, y, width, height);
        }
        ctx.restore();
    }

    reset() {
        this.frameTimer = 0;
        this.currentFrame = 0;
        this.animDone = false;
    }
}

// ========== PLAYER CLASS ==========

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 88;
        this.height = 100;
        this.velocityX = 0;
        this.velocityY = 0;
        this.isJumping = false;
        this.isRunning = false;
        this.isFalling = false;
        this.state = 'idle'; // idle, walking, running, jumping, attacking, throwing, hurt, dead
        this.direction = 1; // 1 for right, -1 for left
        this.health = 3;
        this.checkpointX = x;
        this.checkpointY = y;
        this.starsCollected = 0;
        this.damageTimer = 0;
        this.attackTimer = 0;
        this.deadTimer = 0;
        
        // Sprites
        this.sprites = {
            idle: new SpriteSheet(ASSETS_PATH + 'Karakter/Diam.png', 4, 100, 100),
            walking: new SpriteSheet(ASSETS_PATH + 'Karakter/Berjalan.png', 6, 100, 100),
            running: new SpriteSheet(ASSETS_PATH + 'Karakter/Berlari.png', 6, 100, 100),
            jumping: new SpriteSheet(ASSETS_PATH + 'Karakter/Melompat.png', 2, 100, 100),
            attacking: new SpriteSheet(ASSETS_PATH + 'Karakter/Menyerang.png', 4, 100, 100),
            throwing: new SpriteSheet(ASSETS_PATH + 'Karakter/Melempar.png', 4, 100, 100),
            hurt: new SpriteSheet(ASSETS_PATH + 'Karakter/Terkena serangan.png', 3, 100, 100),
            dead: new SpriteSheet(ASSETS_PATH + 'Karakter/Mati.png', 3, 100, 100)
        };
    }

    setCheckpoint(x, y) {
        this.checkpointX = x;
        this.checkpointY = y;
    }

    update(keys, platform, enemies, obstacles, collectibles) {
        // Saat mati: update sprite mati dan hitung timer, skip semua logic lain
        if (this.state === 'dead') {
            this.sprites.dead.update();
            if (this.deadTimer === undefined) this.deadTimer = 0;
            this.deadTimer++;
            return;
        }

        // Damage timer
        if (this.damageTimer > 0) {
            this.damageTimer--;
            if (this.damageTimer === 0) {
                this.state = 'idle';
            }
        }

        // Attack timer
        if (this.attackTimer > 0) {
            this.attackTimer--;
        }

        // Input handling
        let moving = false;
        let inputDirection = 0;

        if (keys['a'] || keys['ArrowLeft']) {
            inputDirection = -1;
            moving = true;
        } else if (keys['d'] || keys['ArrowRight']) {
            inputDirection = 1;
            moving = true;
        }

        if (inputDirection !== 0) {
            this.direction = inputDirection;
        }

        // Apply gravity
        this.velocityY += GRAVITY;
        if (this.velocityY > 20) this.velocityY = 20;

        // Check platform collision
        const onPlatform = platform.checkCollision(this);

        if (!onPlatform) {
            this.isFalling = true;
        } else {
            this.isFalling = false;
            this.velocityY = 0;
            this.isJumping = false;

            // Jump
            if (keys[' '] && !this.isJumping) {
                this.velocityY = JUMP_STRENGTH;
                this.isJumping = true;
                this.state = 'jumping';
                playSound('jumpSound');
            }
        }

        // Horizontal movement
        this.isRunning = keys['Shift'] && moving;
        const speed = this.isRunning ? PLAYER_RUN_SPEED : PLAYER_SPEED;

        if (moving && this.damageTimer === 0) {
            this.velocityX = inputDirection * speed;
            if (this.isRunning && this.state !== 'jumping') {
                this.state = 'running';
            } else if (!this.isRunning && this.state !== 'jumping') {
                this.state = 'walking';
            }
        } else {
            this.velocityX *= 0.8;
            if (this.damageTimer === 0 && this.state !== 'jumping') {
                this.state = 'idle';
            }
        }

        // Attack / lempar batu
        if (keys['f'] && this.attackTimer === 0 && this.damageTimer === 0) {
            this.state = 'attacking';
            this.attackTimer = 24;
            playSound('attackSound');
            playSound('throwSound');

            const px = this.direction === 1 ? this.x + this.width - 6 : this.x - 18;
            const py = this.y + this.height * 0.45;
            gameObjects.projectiles.push(new Projectile(px, py, this.direction));

            // Serangan jarak dekat juga aktif, jadi musuh yang menempel langsung kena.
            const attackBox = {
                x: this.direction === 1 ? this.x + this.width - 10 : this.x - 55,
                y: this.y + 10,
                width: 65,
                height: this.height - 20
            };
            enemies.forEach(enemy => {
                if (enemy.state !== 'dead' &&
                    attackBox.x < enemy.x + enemy.width &&
                    attackBox.x + attackBox.width > enemy.x &&
                    attackBox.y < enemy.y + enemy.height &&
                    attackBox.y + attackBox.height > enemy.y) {
                    enemy.takeDamage();
                }
            });
        }

        // Move
        this.x += this.velocityX;
        this.y += this.velocityY;

        // World boundary
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > WORLD_WIDTH) this.x = WORLD_WIDTH - this.width;
        if (this.y > CANVAS_HEIGHT) {
            this.takeDamage();
        }

        // Obstacle collision
        obstacles.forEach(obstacle => {
            if (this.isCollidingWith(obstacle)) {
                this.takeDamage();
            }
        });

        // Collectible collision
        collectibles.forEach((collectible) => {
            if (!collectible.collected && this.isCollidingWith(collectible)) {
                this.starsCollected++;
                gameState.totalStars = this.starsCollected;
                collectible.collected = true;
                playSound('starSound');
            }
        });

        // Enemy collision
        enemies.forEach(enemy => {
            if (enemy.state !== 'dead' && this.isCollidingWith(enemy) && this.damageTimer === 0) {
                this.takeDamage();
            }
        });

        if (this.attackTimer > 0 && this.damageTimer === 0 && this.state !== 'jumping') {
            this.state = 'attacking';
        }

        // Update sprite
        this.sprites[this.state].update();
    }

    takeDamage() {
        if (this.damageTimer > 0 || this.state === 'dead') return;
        
        this.health--;
        this.damageTimer = 60;
        this.state = 'hurt';
        playSound('hurtSound');
        
        if (this.health <= 0) {
            this.state = 'dead';
            playSound('playerDieSound');
        }
    }

    isCollidingWith(object) {
        return this.x < object.x + object.width &&
               this.x + this.width > object.x &&
               this.y < object.y + object.height &&
               this.y + this.height > object.y;
    }

    draw(ctx) {
        const sprite = this.sprites[this.state];
        let alpha = 1;

        if (this.state === 'dead') {
            // Tidak ada efek kedip saat mati, tampilkan penuh
            alpha = 1;
        } else if (this.damageTimer > 0) {
            alpha = this.damageTimer % 10 < 5 ? 0.5 : 1;
        }

        ctx.globalAlpha = alpha;
        sprite.draw(ctx, this.x, this.y, this.width, this.height, this.direction === -1);
        ctx.globalAlpha = 1;
    }

    resetToCheckpoint() {
        this.x = this.checkpointX;
        this.y = this.checkpointY;
        this.velocityX = 0;
        this.velocityY = 0;
        this.state = 'idle';
        this.damageTimer = 0;
    }
}

// ========== PLATFORM CLASS ==========

class Platform {
    constructor(levels) {
        this.levels = levels;
        this.platforms = [];
        this.createPlatforms();
    }

    createPlatforms() {
        // Hanya tanah utama. Pijakan kotak transparan di atas dihapus karena tidak ada asset pijakan.
        // Semua object berdiri sejajar pada rumput hijau menggunakan GROUND_Y.
        const levelWidths = {
            1: 2200,
            2: 2200,
            3: 2200,
            4: 2200,
            5: 2400
        };
        this.platforms = [
            { x: 0, y: GROUND_Y, width: levelWidths[this.levels] || 2200, height: 100 }
        ];
    }

    checkCollision(player) {
        for (let platform of this.platforms) {
            if (player.x + player.width > platform.x &&
                player.x < platform.x + platform.width &&
                player.y + player.height >= platform.y &&
                player.y + player.height <= platform.y + platform.height + 5 &&
                player.velocityY >= 0) {
                player.y = platform.y - player.height;
                return true;
            }
        }
        return false;
    }

    draw(ctx) {
        // Platform tidak digambar, karena tanah/rumput sudah menjadi bagian dari background.
    }
}

// ========== ENEMY CLASS ==========

class Enemy {
    constructor(x, y, type = 1) {
        this.x = x;
        this.y = y;
        this.width = type === 4 ? 110 : 105;
        this.height = type === 4 ? 82 : 78;
        this.type = type;
        this.velocityX = type === 4 ? 3 : 2;
        this.velocityY = 0;
        this.direction = -1;
        this.state = 'idle';
        this.health = 1;
        this.deadTimer = 0;
        this.patrolRange = 300;
        this.patrolStart = x;
        this.actionTimer = 0;
        this.isFlying = type === 4;

        const paths = {
            1: ['Enemy _1', 4, 100],
            2: ['Enemy_2', 4, 100],
            3: ['Enemy_3', 4, 100],
            4: ['Enemy_4(terbang)', 4, 100],
            5: ['Enemy_5', 4, 100]
        };

        const [folder, frames, size] = paths[type] || paths[1];
        this.sprites = {
            idle: new SpriteSheet(ASSETS_PATH + 'Enemy/' + folder + '/Enemy_diam.png', 2, size, size),
            walking: new SpriteSheet(ASSETS_PATH + 'Enemy/' + folder + '/Enemy_' + (type === 4 ? 'melaju' : 'berjalan') + '.png', 2, size, size),
            attacking: new SpriteSheet(ASSETS_PATH + 'Enemy/' + folder + '/Enemy_menyerang.png', 2, size, size),
            dead: new SpriteSheet(ASSETS_PATH + 'Enemy/' + folder + '/Enemy_mati.png', 2, size, size)
        };
    }

    update(player, obstacles, platforms) {
        if (this.state === 'dead') {
            if (this.sprites.dead) this.sprites.dead.update();
            this.deadTimer--;
            return;
        }

        this.actionTimer++;

        // Calculate direction to player
        const dx = player.x - this.x;
        const distX = Math.abs(dx);

        if (distX < 200) {
            this.state = 'attacking';
            // Face the player
            this.direction = dx > 0 ? 1 : -1;

            // Attack lunge: move TOWARD player, then pull back
            // Use a 60-frame attack cycle: first 20 frames lunge, last 40 frames hold/retreat
            const attackPhase = this.actionTimer % 60;
            if (attackPhase < 20) {
                // Lunge toward player
                this.x += this.velocityX * this.direction;
            } else if (attackPhase < 30) {
                // Pull back away from player
                this.x -= this.velocityX * this.direction * 0.7;
            }
            // else: idle in place during rest of cycle
        } else {
            this.state = this.actionTimer % 120 < 60 ? 'idle' : 'walking';
            // While walking, face and move toward player if in patrol range
            if (this.state === 'walking') {
                this.direction = dx > 0 ? 1 : -1;
                this.x += this.velocityX * this.direction;
            }
        }

        // Patrol boundary - prevent enemy from wandering too far
        if (this.x < this.patrolStart - this.patrolRange) {
            this.x = this.patrolStart - this.patrolRange;
            this.direction = 1;
        } else if (this.x > this.patrolStart + this.patrolRange) {
            this.x = this.patrolStart + this.patrolRange;
            this.direction = -1;
        }

        // Gravity untuk enemy non-flying
        if (!this.isFlying) {
            this.velocityY += GRAVITY;
            if (this.velocityY > 20) this.velocityY = 20;

            // Platform collision
            let onPlatform = false;
            if (platforms) {
                for (let platform of platforms.platforms) {
                    if (this.x + this.width > platform.x &&
                        this.x < platform.x + platform.width &&
                        this.y + this.height >= platform.y &&
                        this.y + this.height <= platform.y + platform.height + 5 &&
                        this.velocityY >= 0) {
                        this.velocityY = 0;
                        this.y = platform.y - this.height;
                        onPlatform = true;
                        break;
                    }
                }
            }

            this.y += this.velocityY;
        } else {
            // Flying enemy
            this.y = this.y + Math.sin(this.actionTimer * 0.05) * 0.5;
        }

        this.sprites[this.state].update();
    }

    takeDamage() {
        if (this.state === 'dead') return;
        this.health--;
        playSound('enemyDieSound');
        if (this.health <= 0) {
            this.state = 'dead';
            this.deadTimer = 28;
        }
    }

    draw(ctx) {
        const sprite = this.sprites[this.state];
        // direction 1 = facing right (no flip), direction -1 = facing left (flip)
        sprite.draw(ctx, this.x, this.y, this.width, this.height, this.direction === -1);
    }
}

// ========== OBSTACLE CLASS ==========

class Obstacle {
    constructor(x, y, type = 1) {
        this.x = x;
        this.y = y;
        this.type = type;
        
        const obstacles = {
            1: { width: 96, height: 66, image: 'Rintangan_batu.png' },
            2: { width: 125, height: 70, image: 'Rintangan_batu_berduri.png' },
            3: { width: 135, height: 76, image: 'Rintangan_duri_gantung.png' },
            4: { width: 155, height: 72, image: 'Rintangan_kayu_tancap.png' }
        };

        const config = obstacles[type] || obstacles[1];
        this.width = config.width;
        this.height = config.height;
        // Turunkan sedikit ke dalam rumput supaya tidak mengambang
        this.y = GROUND_Y - this.height + 18;
        this.image = loadImage(ASSETS_PATH + 'Rintangan/' + config.image);
        this.damage = true;
    }

    draw(ctx) {
        if (this.image && this.image.complete) {
            drawTrimmedImage(ctx, this.image, this.x, this.y, this.width, this.height);
        } else {
            // Fallback warna jika image belum load
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.strokeStyle = '#654321';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x, this.y, this.width, this.height);
        }
    }
}

// ========== CHECKPOINT CLASS ==========

class Checkpoint {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 220;
        this.height = 160;
        // Turunkan sedikit ke dalam rumput supaya tidak mengambang
        this.y = GROUND_Y - this.height + 22;
        this.image = loadImage(ASSETS_PATH + 'Save_Checkpoint/Ceckpoint.png');
        this.activated = false;
    }

    draw(ctx) {
        if (this.image && this.image.complete) {
            drawTrimmedImage(ctx, this.image, this.x, this.y, this.width, this.height);
        } else {
            // Fallback: draw checkpoint indicator
            ctx.fillStyle = this.activated ? '#00FF00' : '#FFD700';
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.strokeStyle = '#FF6B35';
            ctx.lineWidth = 3;
            ctx.strokeRect(this.x, this.y, this.width, this.height);
            
            // Draw "C" for checkpoint
            ctx.fillStyle = '#000';
            ctx.font = 'bold 20px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('C', this.x + this.width / 2, this.y + this.height / 2);
        }
    }

    checkCollision(player) {
        if (!this.activated && 
            player.x < this.x + this.width &&
            player.x + player.width > this.x &&
            player.y < this.y + this.height &&
            player.y + player.height > this.y) {
            this.activated = true;
            player.setCheckpoint(player.x, player.y);
            playSound('checkpointSound');
            return true;
        }
        return false;
    }
}

// ========== COLLECTIBLE CLASS ==========

class Collectible {
    constructor(x, y) {
        this.x = x;
        this.y = GROUND_Y - 130; // Float just above ground/obstacles
        this.width = 50;
        this.height = 50;
        this.image = loadImage(ASSETS_PATH + 'Point/Point_bintang.png');
        this.collected = false;
        this.floatTimer = 0;
    }

    update() {
        this.floatTimer++;
    }

    draw(ctx) {
        if (!this.collected) {
            ctx.save();
            ctx.globalAlpha = 0.8 + Math.sin(this.floatTimer * 0.05) * 0.2;
            
            if (this.image && this.image.complete) {
                drawTrimmedImage(ctx, this.image, this.x, this.y, this.width, this.height);
            } else {
                // Fallback: draw star shape
                ctx.fillStyle = '#FFD700';
                ctx.beginPath();
                const cx = this.x + this.width / 2;
                const cy = this.y + this.height / 2;
                const rad = this.width / 2;
                for (let i = 0; i < 5; i++) {
                    const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
                    const px = cx + rad * Math.cos(angle);
                    const py = cy + rad * Math.sin(angle);
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.fill();
            }
            
            ctx.restore();
        }
    }
}


// ========== PROJECTILE CLASS ==========

class Projectile {
    constructor(x, y, direction) {
        this.x = x;
        this.y = y;
        this.width = 22;
        this.height = 14;
        this.direction = direction;
        this.speed = 12;
        this.life = 70;
    }

    update() {
        this.x += this.speed * this.direction;
        this.life--;
    }

    isCollidingWith(object) {
        return this.x < object.x + object.width &&
               this.x + this.width > object.x &&
               this.y < object.y + object.height &&
               this.y + this.height > object.y;
    }

    draw(ctx) {
        ctx.save();
        ctx.fillStyle = '#6b4a2b';
        ctx.strokeStyle = '#2b1b10';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(this.x + this.width / 2, this.y + this.height / 2, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }
}

// ========== BACKGROUND CLASS ==========

class Background {
    constructor(level) {
        this.level = level;
        this.image = loadImage(ASSETS_PATH + 'Background/Bg_' + level + '.png');
        this.x = 0;
        this.y = 0;
        this.width = 1280;
        this.height = 720;
        this.parallaxOffset = 0;
    }

    updateParallax(cameraX) {
        this.parallaxOffset = cameraX * 0.3;
    }

    draw(ctx) {
        if (this.image.complete) {
            // Ulangi background supaya saat kamera bergerak tidak terlihat kosong.
            const startX = Math.floor(this.parallaxOffset / this.width) * this.width;
            for (let i = -1; i < 6; i++) {
                ctx.drawImage(this.image, startX + i * this.width - this.parallaxOffset, 0, this.width, this.height);
            }
        }
    }
}

// ========== CAMERA CLASS ==========

class Camera {
    constructor(target) {
        this.target = target;
        this.x = 0;
        this.y = 0;
    }

    update() {
        if (!this.target) return;
        
        this.x = this.target.x - CANVAS_WIDTH / 3;
        this.y = 0;
        
        if (this.x < 0) this.x = 0;
        const maxX = Math.max(0, WORLD_WIDTH - CANVAS_WIDTH);
        if (this.x > maxX) this.x = maxX;
    }
}

// ========== GAME STATE ==========

let canvas = null;
let ctx = null;
let gameLoop = null;
let gameObjects = {
    player: null,
    platform: null,
    background: null,
    camera: null,
    enemies: [],
    obstacles: [],
    collectibles: [],
    checkpoints: [],
    projectiles: []
};

// ========== KEY INPUT ==========

const keys = {};

document.addEventListener('keydown', (e) => {
    keys[e.key] = true;

    if (e.key === 'Escape') {
        if (currentScreen === 'gameScreen' && gameState.gameRunning) {
            if (gameState.isPaused) {
                resumeGame();
            } else {
                gameState.isPaused = true;
                document.getElementById('pauseMenu').classList.remove('hidden');
                playSound('clickSound');
            }
        }
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// ========== GAME INITIALIZATION ==========

function initializeGame() {
    preloadImages();
    
    canvas = document.getElementById('gameCanvas');
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    ctx = canvas.getContext('2d');

    gameObjects.background = new Background(gameState.currentLevel);
    gameObjects.platform = new Platform(gameState.currentLevel);
    WORLD_WIDTH = Math.max(...gameObjects.platform.platforms.map(p => p.x + p.width));
    
    gameObjects.player = new Player(90, GROUND_Y - 100);
    gameObjects.player.health = gameState.playerHealth;
    gameObjects.player.starsCollected = gameState.totalStars;
    
    gameObjects.camera = new Camera(gameObjects.player);
    gameObjects.enemies = [];
    gameObjects.obstacles = [];
    gameObjects.collectibles = [];
    gameObjects.checkpoints = [];
    gameObjects.projectiles = [];

    // Create level objects based on level
    createLevelLayout(gameState.currentLevel);

    gameState.gameRunning = true;
    stopAllSounds();
    playGameMusic();
    updateHUD();
}

function createLevelLayout(level) {
    const groundY = GROUND_Y;
    const layouts = {
        1: {
            // obstacles: 300, 700, 1160, 1700
            // bintang & checkpoint jauh dari rintangan (min 200px jarak)
            enemies: [
                { x: 460, y: groundY - 78, type: 1 },
                { x: 980, y: groundY - 78, type: 2 },
                { x: 1550, y: groundY - 78, type: 1 }
            ],
            obstacles: [
                { x: 300, y: groundY - 42, type: 1 },
                { x: 700, y: groundY - 42, type: 2 },
                { x: 1160, y: groundY - 42, type: 3 },
                { x: 1700, y: groundY - 42, type: 4 }
            ],
            collectibles: [
                { x: 560, y: groundY - 130 },   // antara obs1(300) & obs2(700)
                { x: 950, y: groundY - 130 },    // antara obs2(700) & obs3(1160)
                { x: 1400, y: groundY - 130 },   // antara obs3(1160) & obs4(1700)
                { x: 1950, y: groundY - 130 }    // setelah obs4(1700)
            ],
            checkpoints: [
                { x: 900, y: groundY - 115 }     // tengah level, jauh dari obs3(1160)
            ]
        },
        2: {
            // obstacles: 350, 820, 1330
            enemies: [
                { x: 500, y: groundY - 78, type: 2 },
                { x: 1050, y: groundY - 78, type: 3 },
                { x: 1550, y: groundY - 82, type: 4 }
            ],
            obstacles: [
                { x: 350, y: groundY - 42, type: 2 },
                { x: 820, y: groundY - 42, type: 1 },
                { x: 1330, y: groundY - 42, type: 3 }
            ],
            collectibles: [
                { x: 180, y: groundY - 130 },    // sebelum obs1(350)
                { x: 620, y: groundY - 130 },    // antara obs1(350) & obs2(820)
                { x: 1580, y: groundY - 130 }    // setelah obs3(1330)
            ],
            checkpoints: [
                { x: 1050, y: groundY - 115 }    // antara obs2(820) & obs3(1330), jarak aman
            ]
        },
        3: {
            // obstacles: 260, 640, 1120, 1660
            enemies: [
                { x: 420, y: groundY - 78, type: 1 },
                { x: 900, y: groundY - 82, type: 4 },
                { x: 1450, y: groundY - 78, type: 2 }
            ],
            obstacles: [
                { x: 260, y: groundY - 42, type: 3 },
                { x: 640, y: groundY - 42, type: 1 },
                { x: 1120, y: groundY - 42, type: 2 },
                { x: 1660, y: groundY - 42, type: 4 }
            ],
            collectibles: [
                { x: 470, y: groundY - 130 },    // antara obs1(260) & obs2(640)
                { x: 880, y: groundY - 130 },    // antara obs2(640) & obs3(1120)
                { x: 1880, y: groundY - 130 }    // setelah obs4(1660)
            ],
            checkpoints: [
                { x: 1340, y: groundY - 115 }    // antara obs3(1120) & obs4(1660)
            ]
        },
        4: {
            // obstacles: 380, 850, 1320
            enemies: [
                { x: 520, y: groundY - 78, type: 3 },
                { x: 980, y: groundY - 82, type: 4 },
                { x: 1500, y: groundY - 78, type: 1 }
            ],
            obstacles: [
                { x: 380, y: groundY - 42, type: 2 },
                { x: 850, y: groundY - 42, type: 3 },
                { x: 1320, y: groundY - 42, type: 1 }
            ],
            collectibles: [
                { x: 200, y: groundY - 130 },    // sebelum obs1(380)
                { x: 640, y: groundY - 130 },    // antara obs1(380) & obs2(850)
                { x: 1560, y: groundY - 130 }    // setelah obs3(1320)
            ],
            checkpoints: [
                { x: 1070, y: groundY - 115 }    // antara obs2(850) & obs3(1320)
            ]
        },
        5: {
            // obstacles: 300, 760, 1220, 1700
            enemies: [
                { x: 450, y: groundY - 78, type: 2 },
                { x: 820, y: groundY - 82, type: 4 },
                { x: 1350, y: groundY - 78, type: 3 },
                { x: 1800, y: groundY - 78, type: 5 }
            ],
            obstacles: [
                { x: 300, y: groundY - 42, type: 1 },
                { x: 760, y: groundY - 42, type: 2 },
                { x: 1220, y: groundY - 42, type: 3 },
                { x: 1700, y: groundY - 42, type: 4 }
            ],
            collectibles: [
                { x: 150, y: groundY - 130 },    // sebelum obs1(300)
                { x: 560, y: groundY - 130 },    // antara obs1(300) & obs2(760)
                { x: 1000, y: groundY - 130 },   // antara obs2(760) & obs3(1220)
                { x: 1950, y: groundY - 130 }    // setelah obs4(1700)
            ],
            checkpoints: [
                { x: 1440, y: groundY - 115 }    // antara obs3(1220) & obs4(1700)
            ]
        }
    };

    const layout = layouts[level] || layouts[1];

    layout.enemies.forEach(enemy => {
        gameObjects.enemies.push(new Enemy(enemy.x, enemy.y, enemy.type));
    });

    layout.obstacles.forEach(obstacle => {
        gameObjects.obstacles.push(new Obstacle(obstacle.x, obstacle.y, obstacle.type));
    });

    layout.collectibles.forEach(collectible => {
        gameObjects.collectibles.push(new Collectible(collectible.x, collectible.y));
    });

    layout.checkpoints.forEach(checkpoint => {
        gameObjects.checkpoints.push(new Checkpoint(checkpoint.x, checkpoint.y));
    });
}

// ========== GAME LOOP ==========

function gameLoopFunction() {
    if (!gameState.gameRunning) return;

    if (!gameState.isPaused) {
        // Update
        gameObjects.player.update(keys, gameObjects.platform, gameObjects.enemies, gameObjects.obstacles, gameObjects.collectibles);
        
        gameObjects.camera.update();
        gameObjects.background.updateParallax(gameObjects.camera.x);

        gameObjects.enemies.forEach(enemy => {
            enemy.update(gameObjects.player, gameObjects.obstacles, gameObjects.platform);
        });

        // Update projectile dan cek hit ke enemy
        gameObjects.projectiles.forEach(projectile => projectile.update());
        gameObjects.projectiles.forEach(projectile => {
            gameObjects.enemies.forEach(enemy => {
                if (enemy.state !== 'dead' && projectile.isCollidingWith(enemy)) {
                    enemy.takeDamage();
                    projectile.life = 0;
                }
            });
        });
        gameObjects.projectiles = gameObjects.projectiles.filter(p => p.life > 0 && p.x > 0 && p.x < WORLD_WIDTH);
        gameObjects.enemies = gameObjects.enemies.filter(enemy => enemy.state !== 'dead' || enemy.deadTimer > 0);

        gameObjects.collectibles.forEach(collectible => {
            if (!collectible.collected) {
                collectible.update();
            }
        });

        gameObjects.checkpoints.forEach(checkpoint => {
            checkpoint.checkCollision(gameObjects.player);
        });

        // Check level completion
        if (gameObjects.player.x > WORLD_WIDTH - gameObjects.player.width - 20) {
            levelComplete();
            return;
        }

        // Check game over - tunggu animasi mati selesai (90 frame ≈ 1.5 detik)
        if (gameObjects.player.state === 'dead') {
            if ((gameObjects.player.deadTimer || 0) >= 90) {
                gameState.gameRunning = false;
                gameState.playerHealth = gameObjects.player.health;
                gameState.totalStars = gameObjects.player.starsCollected;
                setTimeout(() => { gameOver(); }, 300);
                return;
            }
        }
    }

    // Draw
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Save canvas state
    ctx.save();
    ctx.translate(-gameObjects.camera.x, -gameObjects.camera.y);

    gameObjects.background.draw(ctx);
    gameObjects.platform.draw(ctx);

    gameObjects.collectibles.forEach(collectible => {
        if (!collectible.collected) {
            collectible.draw(ctx);
        }
    });

    gameObjects.checkpoints.forEach(checkpoint => {
        checkpoint.draw(ctx);
    });

    gameObjects.obstacles.forEach(obstacle => {
        obstacle.draw(ctx);
    });

    gameObjects.enemies.forEach(enemy => {
        enemy.draw(ctx);
    });

    gameObjects.projectiles.forEach(projectile => {
        projectile.draw(ctx);
    });

    gameObjects.player.draw(ctx);

    ctx.restore();

    updateHUD();
}

function startGameLoop() {
    if (gameLoop) clearInterval(gameLoop);
    gameLoop = setInterval(gameLoopFunction, 1000 / 60);
}

function stopGameLoop() {
    if (gameLoop) {
        clearInterval(gameLoop);
        gameLoop = null;
    }
}

// ========== HUD UPDATE ==========

function updateHUD() {
    const healthText = '❤️ '.repeat(Math.max(0, gameObjects.player.health));
    document.getElementById('healthDisplay').textContent = healthText || '💀';
    
    document.getElementById('starDisplay').textContent = '⭐ ' + gameObjects.player.starsCollected;
    document.getElementById('levelDisplay').textContent = gameState.currentLevel + '/5';
}

// ========== GAME END SCREENS ==========

function levelComplete() {
    stopGameLoop();
    gameState.gameRunning = false;
    playSound('victorySound');
    
    document.getElementById('levelStars').textContent = gameObjects.player.starsCollected;
    document.getElementById('levelNumber').textContent = gameState.currentLevel + '/5';
    
    gameState.totalStars = gameObjects.player.starsCollected;
    gameState.playerHealth = gameObjects.player.health;
    
    setTimeout(() => {
        showScreen('levelCompleteScreen');
    }, 500);
}

function gameOver() {
    showScreen('gameOverScreen');
    document.getElementById('finalStars').textContent = gameState.totalStars;
    document.getElementById('finalLevel').textContent = gameState.currentLevel;
}

// ========== INITIALIZATION ==========

document.addEventListener('DOMContentLoaded', () => {
    initializeAudio();

    // Splash screen auto-advance
    const splashScreenHandler = () => {
        if (currentScreen === 'splashScreen') {
            playSound('clickSound');
            showScreen('mainMenu');
            playMenuMusic();
        }
    };
    document.addEventListener('click', splashScreenHandler);
    document.addEventListener('keydown', splashScreenHandler);

    // Options listeners
    const musicVolume = document.getElementById('musicVolume');
    const sfxVolume = document.getElementById('sfxVolume');
    const muteToggle = document.getElementById('muteToggle');
    const fullscreenBtn = document.getElementById('fullscreenBtn');

    if (musicVolume) musicVolume.addEventListener('input', updateVolume);
    if (sfxVolume) sfxVolume.addEventListener('input', updateVolume);

    if (muteToggle) {
        muteToggle.addEventListener('change', (e) => {
            gameState.isMuted = e.target.checked;
            if (gameState.isMuted) {
                stopAllSounds();
            } else if (currentScreen === 'mainMenu') {
                playMenuMusic();
            } else if (currentScreen === 'gameScreen' && gameState.gameRunning) {
                playGameMusic();
            }
        });
    }

    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', () => {
            playSound('clickSound');
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(err => {
                    console.log('Fullscreen error:', err);
                });
            } else {
                document.exitFullscreen();
            }
        });
    }

    // Start with splash screen
    showScreen('splashScreen');
    
    // Auto-advance splash after 5 seconds
    setTimeout(() => {
        if (currentScreen === 'splashScreen') {
            showScreen('mainMenu');
            playMenuMusic();
        }
    }, 5000);
    
    // ========= RESPONSIVE CANVAS SCALING =========
    function updateCanvasScale() {
        const canvas = document.getElementById('gameCanvas');
        if (!canvas) return;

        const isMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        // On mobile reserve space for touch controls at bottom
        const controlsHeight = isMobile ? Math.min(90, window.innerHeight * 0.16) : 0;

        const maxWidth = window.innerWidth;
        const maxHeight = window.innerHeight - controlsHeight;
        const aspectRatio = CANVAS_WIDTH / CANVAS_HEIGHT;

        let newWidth = maxWidth;
        let newHeight = maxWidth / aspectRatio;

        if (newHeight > maxHeight) {
            newHeight = maxHeight;
            newWidth = newHeight * aspectRatio;
        }

        canvas.style.width = newWidth + 'px';
        canvas.style.height = newHeight + 'px';
        gameState.screenScale = newWidth / CANVAS_WIDTH;
    }

    window.addEventListener('resize', updateCanvasScale);
    window.addEventListener('orientationchange', () => setTimeout(updateCanvasScale, 200));
    updateCanvasScale();

    // ========= MOBILE TOUCH CONTROLS =========
    function setupMobileControls() {
        const btnLeft   = document.getElementById('btnLeft');
        const btnRight  = document.getElementById('btnRight');
        const btnJump   = document.getElementById('btnJump');
        const btnRun    = document.getElementById('btnRun');
        const btnAttack = document.getElementById('btnAttack');

        function press(key, btn)   { keys[key] = true;  if (btn) btn.classList.add('pressed'); }
        function release(key, btn) { keys[key] = false; if (btn) btn.classList.remove('pressed'); }

        // Helper to bind both touch and mouse for reliability
        function bindBtn(el, key) {
            if (!el) return;
            el.addEventListener('touchstart', e => { e.preventDefault(); press(key, el); }, { passive: false });
            el.addEventListener('touchend',   e => { e.preventDefault(); release(key, el); }, { passive: false });
            el.addEventListener('touchcancel',e => { e.preventDefault(); release(key, el); }, { passive: false });
            el.addEventListener('mousedown',  e => press(key, el));
            el.addEventListener('mouseup',    e => release(key, el));
            el.addEventListener('mouseleave', e => release(key, el));
        }

        bindBtn(btnLeft,   'a');
        bindBtn(btnRight,  'd');
        bindBtn(btnJump,   ' ');
        bindBtn(btnRun,    'Shift');
        bindBtn(btnAttack, 'f');

        // Prevent scroll on touch inside controls
        document.getElementById('mobileControls')?.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
    }
    setupMobileControls();
});
