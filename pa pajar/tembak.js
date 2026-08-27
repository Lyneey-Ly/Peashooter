   const player = document.getElementById("player");
        const gameArea = document.getElementById("gameArea");
        const scoreDisplay = document.getElementById("score");
        const musik = document.getElementById("musik");

        let playerX = 185;
        let score = 0;
        let enemySpeed = 3;
        let spawnRate = 1200;
        let gameActive = true;
       
        let highscore = localStorage.getItem("highscore") || 0;
        document.getElementById("highscore").textContent = highscore;

        document.addEventListener("keydown", function(e) {
            if (!gameActive) return;

            if ((e.key === "ArrowLeft" || e.key === "a") && playerX > 10) {
                playerX -= 25;
            }
            if ((e.key === "ArrowRight" || e.key === "d") && playerX < 360) {
                playerX += 25;
            }
            if (e.code === "Space") {
                menembak();
            }
            
            if (musik.paused) musik.play();
            
            player.style.left = playerX + "px";
        });

        function menembak() {
           
            let shotSound = new Audio('tembak.mp3');
            shotSound.volume = 0.5;
            shotSound.play();

            player.style.transform = "scale(1.2)";
            setTimeout(() => player.style.transform = "scale(1)", 100);

            let bullet = document.createElement("div");
            bullet.classList.add("bullet");

            let bulletX = playerX + 20; 
            let bulletY = 500;

            bullet.style.left = bulletX + "px";
            bullet.style.top = bulletY + "px";
            gameArea.appendChild(bullet);

            let bulletInterval = setInterval(() => {
                bulletY -= 12; 
                bullet.style.top = bulletY + "px";

                
                let enemies = document.querySelectorAll(".enemy");
                enemies.forEach(enemy => {
                    let bRect = bullet.getBoundingClientRect();
                    let eRect = enemy.getBoundingClientRect();

                   
                    if (
                        bRect.left < eRect.right &&
                        bRect.right > eRect.left &&
                        bRect.top < eRect.bottom &&
                        bRect.bottom > eRect.top
                    ) {
                        
                        new Audio('suara.mp3').play(); 
                        
                        clearInterval(enemy.dataset.intervalId);
                        enemy.remove();
                        
                        if(bullet.parentNode) bullet.remove();
                        clearInterval(bulletInterval);

                        score++;
                        scoreDisplay.textContent = score;
                        scoreDisplay.style.color = "#4CAF50";
                        setTimeout(() => scoreDisplay.style.color = "white", 300);
                        if (score > highscore) {
                        highscore = score;
                        localStorage.setItem("highscore", highscore);
                        document.getElementById("highscore").textContent = highscore;
}
                    }
                });

                
                if (bulletY < -50) {
                    if(bullet.parentNode) bullet.remove();
                    clearInterval(bulletInterval);
                }
            }, 20);
        }

        function buatMusuh() {
            if (!gameActive) return;

            let enemy = document.createElement("div");
            enemy.classList.add("enemy");
            
            let enemyX = Math.random() * (gameArea.offsetWidth - 80);
            let enemyY = -100;

            enemy.style.left = enemyX + "px";
            enemy.style.top = enemyY + "px";
            gameArea.appendChild(enemy);

            let enemyInterval = setInterval(() => {
                enemyY += enemySpeed;
                enemy.style.top = enemyY + "px";

                
                if (enemyY > 580) {
                    gameActive = false;
                    clearInterval(enemyInterval);
                    alert("GAME OVER!\nSkor Akhir: " + score);
                    location.reload();
                }
            }, 30);

            enemy.dataset.intervalId = enemyInterval;
        }

       
        function gameLoop() {
            if (!gameActive) return;

            buatMusuh();

           
            if (score > 0 && score % 10 === 0) {
                enemySpeed = 3 + (score * 0.15); 
                spawnRate = Math.max(300, 1200 - (score * 20)); 
            }

            setTimeout(gameLoop, spawnRate);
        }

       
        gameLoop();