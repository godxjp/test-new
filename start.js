(() => {

    let isGameWon = false;
    let gameOverDisplayed = false;

    function random(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function createDucks() {
        return [...Array(5)].map(() => {
            return {
                x: random(0, window.innerWidth ),
                y: window.innerHeight,
                speedX: random(-50, 50),
                speedY: random(5, 10)
            };
        });
    }

    function setupDuckElement(duck) {
        const duckElem = document.createElement('div');
        duckElem.className = 'duck';
        duckElem.style.left = `${duck.x}px`;
        duckElem.style.top = `${duck.y}px`;
        duckElem.style.backgroundImage = 'url(1-left.png)';
        document.body.appendChild(duckElem);

        return { duck, duckElem }
    }
    
    function getDuckBackgroundImage(duck, duckElem) {
        const direction = duck.speedX > 0 ?'right' : 'left'; //shortform of if-else
        return duckElem.style.backgroundImage.indexOf('1') !== -1 ? 
        `url(2-${direction}.png)` : 
        `url(1-${direction}.png)`;
    }

    function moveDuck(duckElem, duck) {
        const { left, top } = duckElem.getBoundingClientRect();
        const outOfBoundX = duck.x < 0 || duck.x > window.innerWidth;
        const outOfBoundY = duck.y < 0 || duck.y > window.innerHeight;

        if (outOfBoundX) {
            duck.speedX *= -1;
        }
        if (outOfBoundY) {
            duck.speedY *= -1;
        }

        duck.x = left + duck.speedX;
        duck.y = top - duck.speedY;
        duckElem.style.left = `${duck.x}px`;
        duckElem.style.top = `${duck.y}px`;

        duckElem.style.backgroundImage = getDuckBackgroundImage(duck, duckElem);
    }

    function shootDuck(event) {
        if (isGameWon || gameOverDisplayed) return; // ถ้าเกมชนะแล้วจะไม่ให้ยิง

        const duckElem = event.target;
        duckElem.style.transition = 'top 2s';
        duckElem.style.top = `${window.innerHeight}px`
        const direction = window.getComputedStyle(duckElem).backgroundImage.replace(/^url\(["']?([^"']+)["']?\)$/, '$1');
        if (direction.includes('right')) {
            duckElem.style.backgroundImage = 'url(dead-right.png)';
        } else {
            duckElem.style.backgroundImage = 'url(dead-left.png)';
        }

        clearInterval(duckElem.interval);
        setTimeout(() => {
            document.body.removeChild(duckElem);
            const duck = document.querySelector('.duck');

            if (!duck) {
                const winning = document.createElement('h1');
                winning.className = 'winning';
                winning.innerText = 'You Win!';
                document.body.appendChild(winning);
                isGameWon = true;
            }
        }, 2000);
    }

    function start(ammoLeft) {
        const ducks = createDucks();
        const duckElems = ducks.map(setupDuckElement);

        document.addEventListener('click', () => {
            if (ammoLeft > 0 && !isGameWon) {
                ammoLeft -= 1;
                document.querySelector('.ammo').innerText = 'Ammo Left: ' + ammoLeft;
            }
            if (ammoLeft <= 0 && !gameOverDisplayed && !isGameWon) {
                gameOverDisplayed = true;
                setTimeout(() => {
                    const duck = document.querySelector('.duck');
                    if (duck) {
                        const gameOver = document.createElement('h1');
                        gameOver.className = 'winning';
                        gameOver.innerText = 'Game Over';
                        document.body.appendChild(gameOver);
                    }
                }, 2001)
            }
        });

        duckElems.forEach(({ duck, duckElem }) => {
            duckElem.interval = setInterval(() => moveDuck(duckElem, duck), 100);
            duckElem.addEventListener('click', shootDuck); 
            });
        }

    function run() {
        const mode = {'easy': 21, 'normal': 11, 'hard': 6};
        let ammoLeft;

        const buttons = document.querySelectorAll('button');
        buttons.forEach((button) => {
            button.addEventListener('click',() => {
                ammoLeft = mode[button.id];
                const ammoDisplay = document.createElement('div');
                ammoDisplay.className = 'ammo';
                ammoDisplay.innerHTML = 'Ammo Left : ' + ammoLeft;
                document.body.appendChild(ammoDisplay);

                buttons.forEach((btn) => btn.remove());
                start(ammoLeft);
            })
        });
    }
    run();

    })();