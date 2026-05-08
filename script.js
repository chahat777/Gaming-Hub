// Tailwind CSS configuration (moved from <style> in HTML for clarity)
// This part is crucial for Tailwind to recognize custom colors.
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#00ffcc',
                secondary: '#8a2be2',
                dark: '#0f172a',
            }
        }
    }
}

const gameDetails = {
    "cyberstrike": {
        title: "CyberStrike 2077",
        desc: "Experience the ultimate futuristic FPS with groundbreaking AI and physics.",
        img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/44cc588a-63a0-4fa9-8d6b-92bfc02853a6.png"
    },
    "dragons-legacy": {
        title: "Dragon's Legacy",
        desc: "Embark on an epic fantasy adventure with unprecedented character customization.",
        img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/05ec0de8-3c76-4720-99bf-3f0de8021156.png"
    },
    "neon-velocity": {
        title: "Neon Velocity",
        desc: "Augmented reality racing at breakneck speeds with full VR support.",
        img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/dc18ac63-1c08-484c-ad39-a052dce52970.png"
    },
    "apocalypse-arena": {
        title: "Apocalypse Arena",
        desc: "Battle in a harsh post-apocalyptic world. Build, loot, and survive till the end!",
        img: "https://cdn.pixabay.com/photo/2022/11/02/17/27/apocalypse-7564109_1280.jpg"
    }
};

function showGameDetails(gameId) {
    const modal = document.getElementById("gameModal");
    const title = document.getElementById("modalGameTitle");
    const desc = document.getElementById("modalGameDescription");
    const img = document.getElementById("modalGameImage");

    const data = gameDetails[gameId];
    if (data) {
        title.textContent = data.title;
        desc.textContent = data.desc;
        img.src = data.img;

        modal.classList.remove("hidden");
        modal.classList.add("flex");
    }
}

function closeGameModal() {
    const modal = document.getElementById("gameModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

// Typewriter effect for hero section
const heroTitle = document.querySelector('.typewriter');
let typed = false;

window.addEventListener('scroll', () => {
    if (!typed && isElementInViewport(heroTitle)) {
        // Animation already done via CSS
        typed = true;
    }
});

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Interactive functions
function exploreGames() {
    document.getElementById('games').scrollIntoView({
        behavior: 'smooth'
    });
}

function showFullNews(newsId) {
    alert(`Full news article for ${newsId} would be displayed here.`);
    // In a full implementation, this would open a modal or redirect to full news page
}

function playGame(gameId) {
    const gameContainer = document.createElement('div');
    gameContainer.className = 'fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center';
    gameContainer.innerHTML = `
        <div class="relative w-full max-w-4xl h-3/4 bg-gray-900 rounded-xl overflow-hidden">
            <div class="absolute top-4 right-4">
                <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-primary text-2xl">&times;</button>
            </div>
            <div class="h-full flex items-center justify-center">
                <div class="text-center px-8">
                    <div class="text-primary text-4xl mb-4">Loading ${gameId.replace('-', ' ')}...</div>
                    <div class="w-full bg-gray-700 rounded-full h-2.5 mb-6">
                        <div class="bg-primary h-2.5 rounded-full animate-pulse" style="width: 45%"></div>
                    </div>
                    <p class="text-gray-300">Game is loading in full interactive mode...</p>
                    <p class="text-sm text-gray-500 mt-4">(This would show real game content in production)</p>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(gameContainer);

    // Simulate game loading
    setTimeout(() => {
        const loader = gameContainer.querySelector('.animate-pulse');
        loader.style.width = '100%';
        setTimeout(() => {
            if(gameId === 'apocalypse-arena') {
                gameContainer.innerHTML = `
                    <div class="relative w-full max-w-4xl h-full bg-gray-900 rounded-xl overflow-hidden">
                        <div class="absolute top-4 right-4">
                            <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-primary text-2xl">&times;</button>
                        </div>
                        <div class="h-full flex flex-col">
                            <img src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/apocalyptic-cityscape.jpg" alt="Apocalypse Arena full screen gameplay" class="w-full h-full object-cover">
                            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                                <h3 class="text-3xl font-bold text-white">APOCALYPSE ARENA</h3>
                                <div class="flex justify-between items-center mt-2">
                                    <span class="text-yellow-400">★★★★★</span>
                                    <button class="bg-primary text-black px-6 py-2 rounded-lg font-bold">Join Match</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                gameContainer.innerHTML = `
                    <div class="relative w-full max-w-4xl h-3/4 bg-gray-900 rounded-xl overflow-hidden">
                        <div class="absolute top-4 right-4">
                            <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-primary text-2xl">&times;</button>
                        </div>
                        <div class="h-full flex items-center justify-center">
                            <div class="text-center px-8">
                                <div class="text-primary text-4xl mb-4">Game Launched!</div>
                                <p class="text-gray-300">Enjoy playing ${gameId.replace('-', ' ')}!</p>
                            </div>
                        </div>
                    </div>
                `;
            }
        }, 1500); // Simulate completion after 1.5 seconds
    }, 1000); // Simulate initial loading after 1 second
}

function showLeaderboard() {
    alert("The full leaderboard would be displayed here!");
}

document.getElementById('loadMoreGames').addEventListener('click', () => {
    alert('Loading more games...');
    // In a real application, you would fetch more game data and append it to the DOM.
});
function playGame(gameId) {
    const links = {
        "cyberstrike": "https://games.cdn.famobi.com/html5games/c/cyber-chaser/v010/",
        "dragons-legacy": "https://www.crazygames.com/game/magic-rpg",
        "neon-velocity": "https://games.cdn.famobi.com/html5games/r/rocket-roads/v030/",
    };

    if (links[gameId]) {
        window.open(links[gameId], "_blank");
    } else {
        alert("Game not available yet!");
    }
}

// ✅ Play Game Function – Open Game URL in new tab
function playGame(gameId) {
    const gameLinks = {
        "cyberstrike": "https://games.cdn.famobi.com/html5games/c/cyber-chaser/v010/",
        "dragons-legacy": "https://html5.gamedistribution.com/rvvASMiH/e64efb6341a14f02bd013e801d79e97e/index.html",
        "neon-velocity": "https://games.cdn.famobi.com/html5games/r/rocket-roads/v030/",
    };

    if (gameLinks[gameId]) {
        window.open(gameLinks[gameId], "_blank");
    } else {
        alert("Game not available yet!");
    }
}

// ✅ Show Game Details in Modal
function showGameDetails(gameId) {
    const gameData = {
        "apocalypse-arena": {
            image: "image.jpg.jpg",
            title: "Apocalypse Arena",
            description: "Battle in a harsh post-apocalyptic world. Build, loot, and survive till the end!"
        },
        "desert-wasteland": {
            image: "39adf451-bcdf-4234-92c5-1e8a12d6e9c1.jpg",
            title: "Desert Wasteland",
            description: "Survive the scorching desert in a post-apocalyptic battleground!"
        },
        "neon-city-fight": {
            image: "75c1c3dd-8f56-4b63-97d5-34d59e895733.jpg",
            title: "Neon City Fight",
            description: "Battle through a neon-lit cyberpunk city ruins!"
        },
        "forest-apocalypse": {
            image: "e8047452-124f-4bbd-a1dd-4305711ee2aa.jpg",
            title: "Forest Apocalypse",
            description: "Survive and fight in a dense, overgrown post-apocalyptic forest!"
        }
    };

    const game = gameData[gameId];
    if (game) {
        document.getElementById("modalGameImage").src = game.image;
        document.getElementById("modalGameTitle").textContent = game.title;
        document.getElementById("modalGameDescription").textContent = game.description;
        document.getElementById("gameModal").classList.remove("hidden");
    } else {
        alert("Details not available!");
    }
}

// ✅ Close Modal
function closeGameModal() {
    document.getElementById("gameModal").classList.add("hidden");
}

// ✅ Optional: Load More Games Button (future use)
document.getElementById("loadMoreGames")?.addEventListener("click", () => {
    alert("More games coming soon!");
});
