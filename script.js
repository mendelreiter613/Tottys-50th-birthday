// --- Data & Content ---

const pillarData = {
    advice: {
        title: "Age of Advice (Ben Chamishim L'Eitzah)",
        content: "In Pirkei Avot (5:21), the roadmap of life states: 'At forty for understanding, at fifty for advice.'<br><br>The Rebbe explains that in one's younger years, the intellect is often colored by the 'heat of the blood'—emotional bias and the drive for personal achievement. By fifty, the turmoil settles. One acquires a clarity of vision that allows them to offer counsel that is truly objective and aligned with reality. It is the shift from being a 'receiver' of life's lessons to a 'giver' of guidance.",
        quote: "Advice comes from a place of settled strength."
    },
    jubilee: {
        title: "The Jubilee Year (Yovel)",
        content: "The number 50 corresponds to the Yovel (Jubilee) cycle in the Holy Temple era. Every 50th year, three things happened: Slaves were freed, ancestral lands returned to their original owners, and the shofar was sounded.<br><br>Spiritually, turning 50 is a personal Jubilee. It is a time to break free from self-imposed limitations (spiritual slavery) and return to one's true essence—the soul as it is rooted in G-d. It represents a total reset and a return to your core self.",
        quote: "Yovel is the return of all things to their source."
    },
    gates: {
        title: "The 50th Gate of Understanding",
        content: "Kabbalah speaks of 50 Gates of Understanding ('Nun Sha'arei Binah'). Moses achieved the 49th gate through his own efforts, but the 50th gate was given to him by G-d as a gift upon his passing.<br><br>The Rebbe teaches that we can access a taste of this 50th gate through 'Teshuvah' (return/repentance). While the number 49 represents the perfection of the natural human cycle (7 emotions x 7), 50 represents the Infinite Light that transcends logic entirely. At 50, you have the potential to access powers beyond your natural capabilities.",
        quote: "The 50th gate is where the finite meets the infinite."
    }
};

const checklistItems = [
    {
        id: 1,
        title: "Give Extra Charity (Tzedakah)",
        desc: "Increase your giving on this day, specifically before morning and afternoon prayers. The Rebbe suggests giving corresponding to the number of years (e.g., $50)."
    },
    {
        id: 2,
        title: "Recite Your New Psalm",
        desc: "Read Psalm 51 (corresponding to your new year). It speaks of creating a 'pure heart' and a 'steadfast spirit'—fitting for the age of Advice."
    },
    {
        id: 3,
        title: "Spend Time in Seclusion",
        desc: "Take time to reflect on the past 50 years. Recall memories, evaluate achievements, and make concrete resolutions for the coming year."
    },
    {
        id: 4,
        title: "Study a Chassidic Discourse",
        desc: "Learn a Ma'amar (discourse) related to the day, or recite verses of Torah by heart."
    },
    {
        id: 5,
        title: "Hold a Farbrengen",
        desc: "Gather family and friends for a joyous gathering. Share words of Torah and gratitude. Positive resolutions made publicly have more power."
    },
    {
        id: 6,
        title: "Make a 'Shehecheyanu'",
        desc: "Buy a new fruit or wear a new garment to recite the blessing of Shehecheyanu, having it cover the occasion of the birthday itself."
    }
];

// --- Logic & Interactions ---

// 1. Tab Switching Logic
function switchPillar(key) {
    // Update Tab UI
    const navButtons = document.querySelectorAll('#pillars-nav button');
    navButtons.forEach(btn => {
        btn.className = "px-6 py-4 text-lg text-stone-500 hover:text-stone-700 focus:outline-none transition-colors";
    });
    
    const activeBtn = document.getElementById(`tab-${key}`);
    if(activeBtn) {
        activeBtn.className = "active-tab px-6 py-4 text-lg focus:outline-none transition-colors";
    }

    // Update Content UI with Fade
    const contentDiv = document.getElementById('pillar-content');
    contentDiv.style.opacity = '0';
    
    setTimeout(() => {
        const data = pillarData[key];
        contentDiv.innerHTML = `
            <div class="w-full">
                <h3 class="text-2xl font-bold text-stone-800 mb-4 serif-font border-l-4 border-amber-500 pl-4">${data.title}</h3>
                <p class="text-stone-700 text-lg leading-relaxed mb-6">${data.content}</p>
                <div class="bg-amber-100 p-4 rounded text-amber-900 italic text-center font-medium">
                    "${data.quote}"
                </div>
            </div>
        `;
        contentDiv.style.opacity = '1';
    }, 300);
}

// 2. Checklist Logic
function renderChecklist() {
    const container = document.getElementById('checklist-container');
    container.innerHTML = checklistItems.map(item => `
        <div class="group flex items-start p-5 hover:bg-stone-50 transition cursor-pointer" onclick="toggleCheck(${item.id})">
            <div class="flex-shrink-0 mt-1">
                <div id="check-box-${item.id}" class="w-6 h-6 border-2 border-stone-300 rounded flex items-center justify-center transition-colors">
                    <span class="text-white text-sm font-bold opacity-0 transition-opacity" id="check-icon-${item.id}">✓</span>
                </div>
            </div>
            <div class="ml-4">
                <h4 class="text-lg font-bold text-stone-800 group-hover:text-amber-700 transition-colors">${item.title}</h4>
                <p class="text-stone-600 text-sm mt-1">${item.desc}</p>
            </div>
        </div>
    `).join('');
}

const checkedItems = new Set();

function toggleCheck(id) {
    const box = document.getElementById(`check-box-${id}`);
    const icon = document.getElementById(`check-icon-${id}`);
    
    if (checkedItems.has(id)) {
        checkedItems.delete(id);
        box.classList.remove('bg-amber-600', 'border-amber-600');
        box.classList.add('border-stone-300');
        icon.classList.add('opacity-0');
    } else {
        checkedItems.add(id);
        box.classList.remove('border-stone-300');
        box.classList.add('bg-amber-600', 'border-amber-600');
        icon.classList.remove('opacity-0');
    }
    updateProgress();
}

function updateProgress() {
    const count = checkedItems.size;
    const total = checklistItems.length;
    const percent = (count / total) * 100;
    
    document.getElementById('progress-text').innerText = `${count} of ${total} Completed`;
    document.getElementById('progress-bar').style.width = `${percent}%`;
}

// 3. Chart Initialization
function initCharts() {
    // Chart 1: Life Stages
    const ctx1 = document.getElementById('lifeStagesChart').getContext('2d');
    new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['20 (Pursuit)', '30 (Strength)', '40 (Understanding)', '50 (Advice)', '60 (Elder)', '70 (Seer)'],
            datasets: [{
                label: 'Depth of Perspective',
                data: [30, 50, 70, 95, 85, 80], // Conceptual scale
                backgroundColor: (ctx) => {
                    return ctx.raw === 95 ? '#B45309' : '#D6D3D1'; // Amber for 50, Stone for others
                },
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (context) => {
                            if(context.label.includes('50')) return " The Age of Advice: Maximum Objectivity";
                            return " Developmental Stage";
                        }
                    }
                }
            },
            scales: {
                y: { display: false, beginAtZero: true },
                x: { grid: { display: false } }
            }
        }
    });

    // Chart 2: Transcendence (49 vs 50)
    const ctx2 = document.getElementById('transcendenceChart').getContext('2d');
    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ['Emotional Attributes', 'Intellectual Gates', 'Sefirat HaOmer', 'The 50th Level'],
            datasets: [{
                label: 'Spiritual Level',
                data: [49, 49, 49, 60], // 60 just to show it higher visually
                backgroundColor: ['#44403C', '#44403C', '#44403C', '#F59E0B'], // Dark grey vs Gold
                barPercentage: 0.6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y', // Horizontal bar chart
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => {
                            if(ctx.dataIndex === 3) return " Beyond Nature (Supra-rational)";
                            return " Within Nature (7 x 7)";
                        }
                    }
                }
            },
            scales: {
                x: { display: false, max: 65 },
                y: { 
                    grid: { display: false },
                    ticks: { color: '#D6D3D1' }
                }
            }
        }
    });
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Make functions global so inline onclicks work
    window.switchPillar = switchPillar;
    window.toggleCheck = toggleCheck;

    // Set initial state
    switchPillar('advice');
    renderChecklist();
    initCharts();
});
