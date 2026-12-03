```javascript
/* ==========================================
   THAILAND DISASTER SIMULATOR
   Complete JavaScript
========================================== */

const websiteTranslations = {
    th: {
        navHome: "หน้าแรก",
        navKnowledge: "ความรู้ภัยพิบัติ",
        navThailand: "ภัยพิบัติในประเทศไทย",
        navWorld: "ภัยพิบัติทั่วโลก",
        navSimulation: "จำลองสถานการณ์",
        navSafety: "วิธีรับมือ",
        tag: "DISASTER KNOWLEDGE & SIMULATION",
        heading: "เรียนรู้ภัยพิบัติ<br>เตรียมพร้อมรับมือ",
        description: "ศึกษาภัยพิบัติที่เกิดขึ้นในประเทศไทยและทั่วโลก พร้อมฝึกการตัดสินใจผ่านสถานการณ์จำลอง",
        start: "เริ่มเรียนรู้และจำลองสถานการณ์",
        introTitle: "เกี่ยวกับเว็บไซต์",
        introText: "เว็บไซต์นี้จัดทำขึ้นเพื่อให้ความรู้เกี่ยวกับภัยพิบัติ ผลกระทบที่อาจเกิดขึ้น และแนวทางการรับมืออย่างเหมาะสม ผ่านข้อมูลความรู้และสถานการณ์จำลอง",
        feature1Title: "ความรู้ภัยพิบัติ",
        feature1Text: "เรียนรู้ประเภทและสาเหตุของภัยพิบัติ",
        feature2Title: "เหตุการณ์ทั่วโลก",
        feature2Text: "ศึกษาตัวอย่างภัยพิบัติจากประเทศต่าง ๆ",
        feature3Title: "สถานการณ์จำลอง",
        feature3Text: "ฝึกตัดสินใจผ่านสถานการณ์จำลอง",
        feature4Title: "วิธีรับมือ",
        feature4Text: "เรียนรู้วิธีเตรียมตัวและปฏิบัติตน",
        knowledgeTitle: "ความรู้เกี่ยวกับภัยพิบัติ",
        knowledgeIntro: "ภัยพิบัติคือเหตุการณ์ที่ส่งผลกระทบต่อชีวิต ทรัพย์สิน สังคม และสิ่งแวดล้อม",
        floodKnowledgeTitle: "น้ำท่วม (Flood)",
        floodKnowledgeText: "การที่น้ำมีปริมาณมากจนเอ่อล้นเข้าท่วมพื้นที่ ซึ่งอาจเกิดจากฝนตกหนัก น้ำป่า หรือแม่น้ำล้นตลิ่ง",
        earthquakeTitle: "แผ่นดินไหว (Earthquake)",
        earthquakeText: "การสั่นสะเทือนของพื้นดินจากการเคลื่อนตัวของเปลือกโลกหรือรอยเลื่อน",
        stormTitle: "พายุ (Storm)",
        stormText: "ปรากฏการณ์ลมฟ้าอากาศรุนแรง ซึ่งอาจมีฝนตกหนัก ลมแรง และคลื่นสูง",
        wildfireTitle: "ไฟป่า (Wildfire)",
        wildfireText: "ไฟที่เกิดขึ้นและลุกลามในพื้นที่ป่า ส่งผลกระทบต่อระบบนิเวศและคุณภาพอากาศ",
        landslideTitle: "ดินถล่ม (Landslide)",
        landslideText: "การเคลื่อนตัวของดินหรือหินลงจากพื้นที่ลาดชัน ซึ่งอาจเกิดหลังฝนตกหนัก",
        tsunamiTitle: "สึนามิ (Tsunami)",
        tsunamiText: "คลื่นทะเลขนาดใหญ่ที่อาจเกิดจากแผ่นดินไหวหรือการเคลื่อนตัวใต้ทะเล",
        thailandTitle: "ภัยพิบัติที่เคยเกิดขึ้นในประเทศไทย",
        thailandIntro: "ตัวอย่างเหตุการณ์ภัยพิบัติที่ส่งผลกระทบต่อประเทศไทย",
        thaiEvent1Title: "มหาอุทกภัยประเทศไทย พ.ศ. 2554",
        thaiEvent1Text: "เหตุการณ์น้ำท่วมครั้งใหญ่ที่ส่งผลกระทบต่อหลายจังหวัด รวมถึงพื้นที่ภาคกลางและกรุงเทพมหานคร",
        thaiEvent2Title: "แผ่นดินไหวและอาคารสั่นสะเทือน",
        thaiEvent2Text: "ประเทศไทยได้รับผลกระทบจากแผ่นดินไหวทั้งจากภายในและบริเวณประเทศใกล้เคียง",
        thaiEvent3Title: "สึนามิ พ.ศ. 2547",
        thaiEvent3Text: "คลื่นสึนามิส่งผลกระทบต่อชายฝั่งทะเลอันดามันของประเทศไทย",
        worldTitle: "ตัวอย่างภัยพิบัติทั่วโลก",
        worldIntro: "ศึกษาเหตุการณ์ภัยพิบัติสำคัญที่เกิดขึ้นในประเทศต่าง ๆ",
        worldEvent1Title: "แผ่นดินไหวและสึนามิ ประเทศญี่ปุ่น พ.ศ. 2554",
        worldEvent1Text: "แผ่นดินไหวขนาดใหญ่บริเวณชายฝั่งญี่ปุ่น ทำให้เกิดคลื่นสึนามิและสร้างความเสียหายอย่างมาก",
        worldEvent2Title: "พายุเฮอริเคนแคทรีนา สหรัฐอเมริกา พ.ศ. 2548",
        worldEvent2Text: "พายุรุนแรงที่สร้างความเสียหายต่อเมืองนิวออร์ลีนส์และพื้นที่ใกล้เคียง",
        worldEvent3Title: "ไฟป่าออสเตรเลีย พ.ศ. 2562–2563",
        worldEvent3Text: "ไฟป่าครั้งใหญ่ส่งผลกระทบต่อพื้นที่ธรรมชาติ สัตว์ป่า และชุมชนหลายแห่ง",
        safetyTitle: "แนวทางการเตรียมตัวและรับมือภัยพิบัติ",
        safetyIntro: "การเตรียมความพร้อมล่วงหน้าช่วยลดความเสี่ยงและเพิ่มความปลอดภัยเมื่อเกิดภัยพิบัติ",
        safetyFloodTitle: "🌊 เมื่อน้ำท่วม",
        safetyFloodList: [
            "ติดตามประกาศเตือนภัยจากหน่วยงานทางการ",
            "เตรียมเอกสารสำคัญ ยา และสิ่งของจำเป็น",
            "หลีกเลี่ยงบริเวณที่มีน้ำท่วมและกระแสน้ำไหล",
            "หากมีประกาศอพยพ ให้ปฏิบัติตามคำแนะนำของเจ้าหน้าที่"
        ],
        safetyEarthquakeTitle: "🌍 เมื่อเกิดแผ่นดินไหว",
        safetyEarthquakeList: [
            "หมอบลงและหลบใต้โต๊ะที่แข็งแรง",
            "ป้องกันศีรษะและอยู่ห่างจากกระจก",
            "เมื่อหยุดสั่น ให้ตรวจสอบความปลอดภัยก่อนออกจากอาคาร",
            "ติดตามคำแนะนำจากหน่วยงานทางการ"
        ],
        safetyStormTitle: "🌪️ เมื่อเกิดพายุ",
        safetyStormList: [
            "อยู่ภายในอาคารที่มั่นคง",
            "หลีกเลี่ยงต้นไม้ใหญ่และสิ่งปลูกสร้างที่ไม่มั่นคง",
            "ติดตามประกาศเตือนภัยและคำแนะนำจากทางการ"
        ],
        safetyNote: "หมายเหตุ: ควรปฏิบัติตามประกาศและคำแนะนำของหน่วยงานที่รับผิดชอบในพื้นที่เสมอ",
        footerTitle: "จำลองภัยพิบัติในประเทศไทย",
        footerDescription: "โครงการเว็บไซต์ให้ความรู้และจำลองสถานการณ์ภัยพิบัติ"
    },

    en: {
        navHome: "Home",
        navKnowledge: "Disaster Knowledge",
        navThailand: "Disasters in Thailand",
        navWorld: "Disasters Worldwide",
        navSimulation: "Simulation",
        navSafety: "Safety Guide",
        tag: "DISASTER KNOWLEDGE & SIMULATION",
        heading: "Learn About Disasters<br>Be Prepared",
        description: "Explore disasters in Thailand and around the world, and practice decision-making through simulations.",
        start: "Explore and Start Simulation",
        introTitle: "About This Website",
        introText: "This website provides knowledge about disasters, their potential impacts, and appropriate safety measures through educational content and interactive simulations.",
        feature1Title: "Disaster Knowledge",
        feature1Text: "Learn about disaster types and causes",
        feature2Title: "Worldwide Events",
        feature2Text: "Explore disaster examples from different countries",
        feature3Title: "Disaster Simulation",
        feature3Text: "Practice decision-making through simulations",
        feature4Title: "Safety Guide",
        feature4Text: "Learn how to prepare and respond",
        knowledgeTitle: "Understanding Disasters",
        knowledgeIntro: "Disasters are events that can affect lives, property, communities, and the environment.",
        floodKnowledgeTitle: "Flood",
        floodKnowledgeText: "Flooding occurs when water overflows onto normally dry land, often due to heavy rainfall, flash floods, or overflowing rivers.",
        earthquakeTitle: "Earthquake",
        earthquakeText: "Ground shaking caused by movement in the Earth's crust or along faults.",
        stormTitle: "Storm",
        stormText: "Severe weather that may bring heavy rain, strong winds, and high waves.",
        wildfireTitle: "Wildfire",
        wildfireText: "An uncontrolled fire that spreads through natural areas and affects ecosystems and air quality.",
        landslideTitle: "Landslide",
        landslideText: "The movement of soil or rock down a slope, sometimes following heavy rainfall.",
        tsunamiTitle: "Tsunami",
        tsunamiText: "A series of large ocean waves that may be caused by undersea earthquakes or other underwater disturbances.",
        thailandTitle: "Disasters in Thailand",
        thailandIntro: "Examples of major disaster events that have affected Thailand.",
        thaiEvent1Title: "Thailand Floods, 2011",
        thaiEvent1Text: "Major flooding affected many provinces, including central Thailand and areas around Bangkok.",
        thaiEvent2Title: "Earthquakes and Building Shaking",
        thaiEvent2Text: "Thailand can be affected by earthquakes originating within the country and in neighboring regions.",
        thaiEvent3Title: "Indian Ocean Tsunami, 2004",
        thaiEvent3Text: "The tsunami affected Thailand's Andaman Sea coastline.",
        worldTitle: "Disasters Around the World",
        worldIntro: "Explore major disaster events that have occurred in different countries.",
        worldEvent1Title: "Japan Earthquake and Tsunami, 2011",
        worldEvent1Text: "A major earthquake off the coast of Japan triggered a tsunami and caused widespread damage.",
        worldEvent2Title: "Hurricane Katrina, USA, 2005",
        worldEvent2Text: "A powerful hurricane caused severe damage in New Orleans and surrounding areas.",
        worldEvent3Title: "Australian Bushfires, 2019–2020",
        worldEvent3Text: "Major bushfires affected natural habitats, wildlife, and many communities.",
        safetyTitle: "Disaster Preparedness and Safety",
        safetyIntro: "Preparing in advance can reduce risks and improve safety during disasters.",
        safetyFloodTitle: "🌊 During a Flood",
        safetyFloodList: [
            "Follow official emergency warnings.",
            "Prepare important documents, medication, and essential supplies.",
            "Stay away from flooded areas and moving water.",
            "Follow official evacuation instructions when issued."
        ],
        safetyEarthquakeTitle: "🌍 During an Earthquake",
        safetyEarthquakeList: [
            "Drop down and take cover under a sturdy table.",
            "Protect your head and stay away from windows.",
            "After shaking stops, check for safety before leaving the building.",
            "Follow instructions from official authorities."
        ],
        safetyStormTitle: "🌪️ During a Storm",
        safetyStormList: [
            "Stay inside a sturdy building.",
            "Keep away from large trees and unstable structures.",
            "Follow official weather warnings and instructions."
        ],
        safetyNote: "Note: Always follow instructions and announcements from the responsible local authorities.",
        footerTitle: "Thailand Disaster Simulator",
        footerDescription: "Educational Disaster Knowledge & Simulation Project"
    }
};


/* ==========================================
   2. SIMULATION TRANSLATIONS
========================================== */

const translations = {
    th: {
        language: "English",
        scenario: "จำลองสถานการณ์น้ำท่วม",
        chooseLevel: "เลือกระดับสถานการณ์ที่ต้องการจำลอง",
        levels: [
            "ระดับ 1: น้ำท่วมเล็กน้อย",
            "ระดับ 2: น้ำท่วมปานกลาง",
            "ระดับ 3: น้ำท่วมรุนแรง"
        ],
        descriptions: [
            "ฝนตกต่อเนื่องและเริ่มมีน้ำขังในบางพื้นที่",
            "น้ำเริ่มสูงขึ้นและบางเส้นทางเริ่มใช้การไม่ได้",
            "ระดับน้ำเพิ่มสูงขึ้นอย่างต่อเนื่อง หน่วยงานประกาศเตือนภัยระดับรุนแรงและแจ้งให้อพยพประชาชนในพื้นที่เสี่ยง"
        ],
        waterLabel: "ระดับความรุนแรงของสถานการณ์",
        water: "ระดับจำลอง",
        question: "คุณจะเลือกทำอย่างไร?",
        good: "เหมาะสม! คุณได้รับ 10 คะแนน",
        bad: "ควรปรับปรุง! คุณได้รับ 0 คะแนน",
        restart: "เริ่มระดับนี้ใหม่",
        reportButton: "ดูผลสรุปการจำลอง",
        reportTitle: "รายงานผลการจำลอง",
        scoreLabel: "คะแนนรวม",
        levelScore: "คะแนน",
        historyTitle: "ประวัติการตัดสินใจ",
        answerLabel: "คำตอบที่เลือก: ",
        scoreHistoryLabel: "คะแนนที่ได้รับ: ",
        finalTry: "ยังไม่มีข้อมูลคะแนน กรุณาเริ่มจำลองสถานการณ์ก่อน",
        playAgain: "เล่นอีกครั้ง",
        evaluationExcellent: "ยอดเยี่ยม! คุณมีความเข้าใจในการรับมือภัยพิบัติเป็นอย่างดี",
        evaluationGood: "ทำได้ดี! คุณสามารถฝึกฝนการตัดสินใจเพิ่มเติมได้",
        evaluationTry: "ควรปรับปรุง คุณควรเรียนรู้วิธีรับมือเมื่อเกิดภัยพิบัติเพิ่มเติม",
        adviceTitle: "คำแนะนำเพิ่มเติม",
        adviceGood: "คุณเลือกแนวทางที่เหมาะสมแล้ว ควรติดตามประกาศจากหน่วยงานทางการอย่างต่อเนื่อง",
        adviceBad: "ควรทบทวนแนวทางการรับมือและเลือกปฏิบัติตามคำแนะนำของเจ้าหน้าที่",
        percentageLabel: "คะแนนคิดเป็น ",
        choices: [
            [
                "ติดตามประกาศเตือนภัยและเตรียมสิ่งของจำเป็น",
                "ออกไปสำรวจบริเวณที่มีน้ำท่วม",
                "เพิกเฉยต่อประกาศเตือนภัย"
            ],
            [
                "หลีกเลี่ยงเส้นทางที่มีน้ำท่วมและติดตามประกาศจากทางการ",
                "ลองขับรถผ่านถนนที่มีน้ำท่วม",
                "รอจนระดับน้ำสูงขึ้นก่อนจึงค่อยเตรียมตัว"
            ],
            [
                "ปฏิบัติตามประกาศอพยพและไปยังศูนย์พักพิงตามเส้นทางที่เจ้าหน้าที่กำหนด",
                "อยู่ในพื้นที่เสี่ยงต่อเพื่อเก็บสิ่งของเพิ่มเติม",
                "พยายามเดินทางข้ามบริเวณที่มีกระแสน้ำท่วมถนนด้วยตนเอง"
            ]
        ]
    },

    en: {
        language: "ภาษาไทย",
        scenario: "Flood Simulation",
        chooseLevel: "Choose a simulation level",
        levels: [
            "Level 1: Minor Flood",
            "Level 2: Moderate Flood",
            "Level 3: Severe Flood"
        ],
        descriptions: [
            "Continuous rain has caused water to collect in some areas.",
            "Water levels are rising and some roads are becoming inaccessible.",
            "Severe flooding has occurred and an evacuation warning has been issued."
        ],
        waterLabel: "Scenario Severity Level",
        water: "Simulation level",
        question: "What will you do?",
        good: "Good decision! You received 10 points.",
        bad: "Try again! You received 0 points.",
        restart: "Restart This Level",
        reportButton: "View Simulation Report",
        reportTitle: "Simulation Report",
        scoreLabel: "Total Score",
        levelScore: "Points",
        historyTitle: "Decision History",
        answerLabel: "Your answer: ",
        scoreHistoryLabel: "Score received: ",
        finalTry: "No score data yet. Please complete a simulation first.",
        playAgain: "Play Again",
        evaluationExcellent: "Excellent! You understand how to respond to disasters very well.",
        evaluationGood: "Good job! Keep practicing your decision-making.",
        evaluationTry: "Needs improvement. Learn more about how to respond to disasters.",
        adviceTitle: "Additional Advice",
        adviceGood: "You made a suitable decision. Continue following official announcements.",
        adviceBad: "Review disaster safety guidance and follow instructions from authorities.",
        percentageLabel: "Your score is ",
        choices: [
            [
                "Follow warnings and prepare essential supplies",
                "Go outside to inspect the flooded area",
                "Ignore the warnings"
            ],
            [
                "Avoid flooded routes and follow official updates",
                "Try driving through a flooded road",
                "Wait until the water rises before preparing"
            ],
            [
                "Follow evacuation instructions and go to a shelter using an official route",
                "Stay in the risky area to collect more belongings",
                "Try to cross a flooded road with moving water"
            ]
        ]
    }
};


/* ==========================================
   3. SIMULATION DATA
========================================== */

let currentLanguage = "th";
let currentLevel = 1;
let answered = false;
let selectedAnswer = null;

let levelScores = {};
let decisionHistory = {};

const floodLevels = {
    1: { water: 25 },
    2: { water: 60 },
    3: { water: 90 }
};


/* ==========================================
   4. HELPER FUNCTIONS
========================================== */

function getElement(id) {
    return document.getElementById(id);
}

function setText(id, text) {
    const element = getElement(id);

    if (element) {
        element.textContent = text;
    }
}

function scrollToSection(id) {
    const element = getElement(id);

    if (element) {
        element.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


/* ==========================================
   5. UPDATE WEBSITE LANGUAGE
========================================== */

function updateWebsiteContent() {
    const t = websiteTranslations[currentLanguage];

    Object.keys(t).forEach(function(id) {
        const element = getElement(id);

        if (!element) return;

        if (Array.isArray(t[id])) {
            element.innerHTML = "";

            t[id].forEach(function(line) {
                const li = document.createElement("li");
                li.textContent = line;
                element.appendChild(li);
            });

        } else if (id === "heading") {
            element.innerHTML = t[id];

        } else {
            element.textContent = t[id];
        }
    });

    document.title = currentLanguage === "th"
        ? "จำลองภัยพิบัติในประเทศไทย"
        : "Thailand Disaster Simulator";
}


/* ==========================================
   6. UPDATE SIMULATION LANGUAGE
========================================== */

function updateLanguage() {
    const t = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;

    updateWebsiteContent();

    setText("languageBtn", t.language);
    setText("scenarioTitle", t.scenario);
    setText("waterLabel", t.waterLabel);
    setText("questionTitle", t.question);
    setText("restartBtn", t.restart);
    setText("reportBtn", t.reportButton);
    setText("reportTitle", t.reportTitle);
    setText("scoreLabel", t.scoreLabel);
    setText("historyTitle", t.historyTitle);
    setText("playAgainBtn", t.playAgain);

    setText("level1", t.levels[0]);
    setText("level2", t.levels[1]);
    setText("level3", t.levels[2]);

    const simulationArea = getElement("simulationArea");

    if (simulationArea && !simulationArea.hidden) {
        setText("levelTitle", t.levels[currentLevel - 1]);
        setText("scenarioText", t.descriptions[currentLevel - 1]);

        setText(
            "waterText",
            t.water + " " + floodLevels[currentLevel].water + "%"
        );

        renderChoices();

        if (answered) {
            showResult();
        }
    } else {
        setText("scenarioText", t.chooseLevel);
    }

    const reportArea = getElement("reportArea");

    if (reportArea && !reportArea.hidden) {
        renderReport();
    }
}


/* ==========================================
   7. LANGUAGE BUTTON
========================================== */

getElement("languageBtn").addEventListener("click", function() {
    currentLanguage = currentLanguage === "th" ? "en" : "th";
    updateLanguage();
});


/* ==========================================
   8. NAVIGATION AND START BUTTON
========================================== */

getElement("startBtn").addEventListener("click", function() {
    const simulation = getElement("simulation");

    if (simulation) {
        simulation.style.display = "block";
        scrollToSection("simulation");
    }
});

const navigationLinks = {
    navHome: "home",
    navKnowledge: "knowledge",
    navThailand: "thailand",
    navWorld: "world",
    navSimulation: "simulation",
    navSafety: "safety"
};

Object.keys(navigationLinks).forEach(function(id) {
    const button = getElement(id);

    if (button) {
        button.addEventListener("click", function() {
            if (id === "navSimulation") {
                const simulation = getElement("simulation");

                if (simulation) {
                    simulation.style.display = "block";
                }
            }

            scrollToSection(navigationLinks[id]);
        });
    }
});


/* ==========================================
   9. SELECT FLOOD LEVEL
========================================== */

getElement("level1").addEventListener("click", function() {
    selectLevel(1);
});

getElement("level2").addEventListener("click", function() {
    selectLevel(2);
});

getElement("level3").addEventListener("click", function() {
    selectLevel(3);
});

function selectLevel(level) {
    currentLevel = level;

    answered = false;
    selectedAnswer = null;

    const t = translations[currentLanguage];
    const data = floodLevels[level];

    getElement("simulationArea").hidden = false;
    getElement("reportArea").hidden = true;

    setText("levelTitle", t.levels[level - 1]);
    setText("scenarioText", t.descriptions[level - 1]);

    getElement("waterLevel").style.width = data.water + "%";

    setText(
        "waterText",
        t.water + " " + data.water + "%"
    );

    setText("result", "");

    getElement("restartBtn").hidden = true;

    const nextButton = getElement("nextLevelBtn");

    if (nextButton) {
        nextButton.hidden = true;
    }

    renderChoices();

    scrollToSection("simulationArea");
}


/* ==========================================
   10. RENDER ANSWER CHOICES
========================================== */

function renderChoices() {
    const choicesArea = getElement("choices");

    const options =
        translations[currentLanguage].choices[currentLevel - 1];

    choicesArea.innerHTML = "";

    options.forEach(function(choice, index) {
        const button = document.createElement("button");

        button.className = "choice-btn";

        button.textContent =
            String.fromCharCode(65 + index) + ". " + choice;

        button.disabled = answered;

        button.addEventListener("click", function() {
            if (answered) return;

            answered = true;
            selectedAnswer = index;

            // ตัวเลือก A ได้ 10 คะแนน
            // ตัวเลือก B และ C ได้ 0 คะแนน
            levelScores[currentLevel] = index === 0 ? 10 : 0;

            decisionHistory[currentLevel] = {
                answerIndex: index,
                score: levelScores[currentLevel]
            };

            showResult();
            checkReportButton();
        });

        choicesArea.appendChild(button);
    });
}


/* ==========================================
   11. CONSEQUENCES
========================================== */

const consequences = {
    th: {
        1: [
            "",
            "คุณออกไปสำรวจพื้นที่น้ำท่วม ทำให้ไม่สามารถติดตามประกาศเตือนภัยได้อย่างต่อเนื่อง\n\nเหตุการณ์ต่อไป:\nฝนยังคงตกต่อเนื่อง ระดับน้ำเริ่มสูงขึ้น และหน่วยงานในพื้นที่ประกาศเตือนภัยเพิ่มเติม",
            "คุณเพิกเฉยต่อประกาศเตือนภัย ทำให้ไม่ได้เตรียมสิ่งของจำเป็นไว้ล่วงหน้า\n\nเหตุการณ์ต่อไป:\nฝนตกหนักขึ้น น้ำเริ่มสะสมในพื้นที่ และมีการแจ้งเตือนให้ประชาชนเตรียมพร้อม"
        ],
        2: [
            "",
            "การพยายามเดินทางผ่านถนนที่มีน้ำท่วมอาจทำให้เกิดอันตรายได้\n\nเหตุการณ์ต่อไป:\nระดับน้ำเพิ่มสูงขึ้น ถนนบางเส้นทางถูกปิด และมีประกาศให้หลีกเลี่ยงพื้นที่เสี่ยง",
            "คุณรอจนระดับน้ำสูงขึ้นจึงเริ่มเตรียมตัว ทำให้มีเวลาเตรียมความพร้อมน้อยลง\n\nเหตุการณ์ต่อไป:\nสถานการณ์น้ำท่วมขยายวงกว้างขึ้น หน่วยงานเริ่มประกาศเส้นทางและพื้นที่ปลอดภัย"
        ],
        3: [
            "",
            "คุณยังคงอยู่ในพื้นที่เสี่ยงเพื่อเก็บสิ่งของ ทำให้การอพยพล่าช้า\n\nเหตุการณ์ต่อไป:\nระดับน้ำเพิ่มสูงขึ้น เจ้าหน้าที่แจ้งให้ประชาชนอพยพตามเส้นทางที่กำหนด",
            "การเดินผ่านกระแสน้ำที่ท่วมถนนมีความเสี่ยงสูง ไม่ควรพยายามข้ามด้วยตนเอง\n\nเหตุการณ์ต่อไป:\nเจ้าหน้าที่ประกาศปิดเส้นทางเสี่ยง และแนะนำให้ประชาชนอยู่ในพื้นที่ปลอดภัยตามคำแนะนำของทางการ"
        ]
    },

    en: {
        1: [
            "",
            "You went outside to inspect the flooded area and could not continuously follow official warnings.\n\nNEXT EVENT:\nRain continues, water levels begin to rise, and local authorities issue additional warnings.",
            "You ignored the warnings and did not prepare essential supplies.\n\nNEXT EVENT:\nHeavy rain continues, water accumulates, and authorities ask residents to prepare."
        ],
        2: [
            "",
            "Trying to travel through a flooded road can be dangerous.\n\nNEXT EVENT:\nWater levels rise, some roads are closed, and people are warned to avoid risky areas.",
            "You waited too long to prepare, leaving less time to get ready.\n\nNEXT EVENT:\nFlooding spreads and authorities announce safe routes and locations."
        ],
        3: [
            "",
            "Staying in a risky area to collect belongings delays evacuation.\n\nNEXT EVENT:\nWater levels rise and officials ask residents to evacuate using designated routes.",
            "Walking through moving floodwater is dangerous. Do not attempt to cross it.\n\nNEXT EVENT:\nAuthorities close risky routes and advise residents to follow official safety instructions."
        ]
    }
};


/* ==========================================
   12. SHOW RESULT
========================================== */

function showResult() {
    const t = translations[currentLanguage];
    const isCorrect = selectedAnswer === 0;
    const result = getElement("result");

    if (isCorrect) {
        result.textContent = t.good;
        result.style.color = "#48d597";
    } else {
        const message =
            consequences[currentLanguage][currentLevel][selectedAnswer];

        const warningTitle =
            currentLanguage === "th"
                ? "⚠ แจ้งเตือนสถานการณ์!"
                : "⚠ Situation Alert!";

        result.textContent =
            t.bad + "\n\n" +
            warningTitle + "\n\n" +
            message;

        result.style.color = "#ff7777";
    }

    document.querySelectorAll("#choices button").forEach(function(button) {
        button.disabled = true;
    });

    getElement("restartBtn").hidden = false;
    getElement("reportBtn").hidden = false;

    let nextButton = getElement("nextLevelBtn");

    if (!nextButton) {
        nextButton = document.createElement("button");
        nextButton.id = "nextLevelBtn";
        nextButton.className = "secondary-btn";

        result.insertAdjacentElement("afterend", nextButton);
    }

    if (currentLevel < 3) {
        nextButton.textContent =
            currentLanguage === "th"
                ? "ไปยังสถานการณ์ถัดไป ➜"
                : "Next Scenario ➜";

        nextButton.hidden = false;

        nextButton.onclick = function() {
            selectLevel(currentLevel + 1);
        };

    } else {
        nextButton.textContent =
            currentLanguage === "th"
                ? "จบสถานการณ์และดูรายงาน ➜"
                : "Finish and View Report ➜";

        nextButton.hidden = false;

        nextButton.onclick = function() {
            nextButton.hidden = true;
            getElement("reportBtn").click();
        };
    }
}


/* ==========================================
   13. RESTART CURRENT LEVEL
========================================== */

getElement("restartBtn").addEventListener("click", function() {
    answered = false;
    selectedAnswer = null;

    // ล้างคะแนนและประวัติเดิมของระดับนี้ก่อนเริ่มใหม่
    delete levelScores[currentLevel];
    delete decisionHistory[currentLevel];

    setText("result", "");

    getElement("restartBtn").hidden = true;

    const nextButton = getElement("nextLevelBtn");

    if (nextButton) {
        nextButton.hidden = true;
    }

    renderChoices();
});


/* ==========================================
   14. REPORT BUTTON
========================================== */

getElement("reportBtn").addEventListener("click", function() {
    renderReport();

    getElement("reportArea").hidden = false;

    scrollToSection("reportArea");
});


/* ==========================================
   15. DECISION HISTORY
========================================== */

function renderDecisionHistory() {
    const historyArea = getElement("decisionHistory");
    const t = translations[currentLanguage];

    if (!historyArea) return;

    historyArea.innerHTML = "";

    for (let level = 1; level <= 3; level++) {
        if (decisionHistory[level]) {
            const item = document.createElement("div");
            item.className = "history-item";

            const title = document.createElement("h4");
            title.textContent = t.levels[level - 1];

            const answer = document.createElement("p");
            answer.textContent =
                t.answerLabel +
                t.choices[level - 1][decisionHistory[level].answerIndex];

            const score = document.createElement("p");
            score.textContent =
                t.scoreHistoryLabel +
                decisionHistory[level].score + " / 10";

            item.appendChild(title);
            item.appendChild(answer);
            item.appendChild(score);

            historyArea.appendChild(item);
        }
    }

    if (Object.keys(decisionHistory).length === 0) {
        historyArea.textContent =
            currentLanguage === "th"
                ? "ยังไม่มีประวัติการตัดสินใจ"
                : "No decision history yet.";
    }
}


/* ==========================================
   16. SCORE REPORT AND GRAPH
========================================== */

function renderReport() {
    const t = translations[currentLanguage];
    const results = getElement("levelResults");

    if (!results) return;

    results.innerHTML = "";

    renderDecisionHistory();

    let totalScore = 0;
    let completedCount = 0;

    // สร้างกราฟคะแนนแต่ละระดับ
    for (let level = 1; level <= 3; level++) {
        if (levelScores[level] !== undefined) {
            const score = levelScores[level];

            totalScore += score;
            completedCount++;

            const item = document.createElement("div");
            item.className = "level-result";

            const levelName = document.createElement("p");
            levelName.textContent =
                t.levels[level - 1] + " : " +
                score + " / 10 " + t.levelScore;

            const barBackground = document.createElement("div");
            barBackground.className = "score-bar-background";

            const bar = document.createElement("div");
            bar.className = "score-bar";
            bar.style.width = (score * 10) + "%";

            barBackground.appendChild(bar);

            item.appendChild(levelName);
            item.appendChild(barBackground);

            results.appendChild(item);
        }
    }

    // คำนวณคะแนนรวม
    const maxScore = completedCount * 10;

    setText(
        "totalScoreText",
        totalScore + " / " + maxScore
    );

    // คำนวณเปอร์เซ็นต์
    let percentage = 0;

    if (maxScore > 0) {
        percentage = Math.round(
            (totalScore / maxScore) * 100
        );
    }

    // วิเคราะห์ผลคะแนน
    let evaluation = "";

    if (completedCount === 0) {
        evaluation = t.finalTry;
    } else if (percentage === 100) {
        evaluation = t.evaluationExcellent;
    } else if (percentage >= 50) {
        evaluation = t.evaluationGood;
    } else {
        evaluation = t.evaluationTry;
    }

    // วิเคราะห์คำตอบที่ผิด
    let wrongCount = 0;

    for (let level = 1; level <= 3; level++) {
        if (
            levelScores[level] !== undefined &&
            levelScores[level] === 0
        ) {
            wrongCount++;
        }
    }

    let advice = "";

    if (completedCount > 0) {
        advice = wrongCount === 0
            ? t.adviceGood
            : t.adviceBad;
    }

    // แสดงรายงาน
    const message = getElement("finalMessage");

    if (!message) return;

    message.textContent = "";

    if (completedCount > 0) {
        const percentageText = document.createElement("p");
        percentageText.textContent =
            t.percentageLabel + percentage + "%";

        const evaluationText = document.createElement("p");
        evaluationText.textContent = evaluation;

        const wrongText = document.createElement("p");
        wrongText.textContent =
            currentLanguage === "th"
                ? "จำนวนระดับที่ควรปรับปรุง: " + wrongCount + " ระดับ"
                : "Levels to improve: " + wrongCount;

        const adviceHeading = document.createElement("h3");
        adviceHeading.textContent = t.adviceTitle;

        const adviceText = document.createElement("p");
        adviceText.textContent = advice;

        message.appendChild(percentageText);
        message.appendChild(evaluationText);
        message.appendChild(wrongText);
        message.appendChild(adviceHeading);
        message.appendChild(adviceText);

    } else {
        message.textContent = t.finalTry;
    }
}


/* ==========================================
   17. CHECK COMPLETED LEVELS
========================================== */

function checkReportButton() {
    const completed = [1, 2, 3].every(function(level) {
        return levelScores[level] !== undefined;
    });

    if (completed) {
        getElement("reportBtn").hidden = false;
    }
}


/* ==========================================
   18. PLAY AGAIN
========================================== */

getElement("playAgainBtn").addEventListener("click", function() {
    // ล้างคะแนน
    levelScores = {};

    // ล้างประวัติ
    decisionHistory = {};

    // ตั้งค่ากลับไปเริ่มต้น
    currentLevel = 1;
    answered = false;
    selectedAnswer = null;

    // ซ่อนส่วนรายงานและการจำลอง
    getElement("reportArea").hidden = true;
    getElement("reportBtn").hidden = true;
    getElement("simulationArea").hidden = true;
    getElement("restartBtn").hidden = true;

    // ล้างข้อมูลเก่า
    setText("result", "");
    setText("totalScoreText", "0 / 30");

    getElement("levelResults").innerHTML = "";

    getElement("decisionHistory").innerHTML =
        "<p>ยังไม่มีประวัติการตัดสินใจ</p>";

    getElement("finalMessage").textContent = "";

    // ซ่อนปุ่มสถานการณ์ถัดไป
    const nextButton = getElement("nextLevelBtn");

    if (nextButton) {
        nextButton.hidden = true;
    }

    // กลับไปเลือกระดับใหม่
    setText(
        "scenarioText",
        translations[currentLanguage].chooseLevel
    );

    scrollToSection("simulation");
});


/* ==========================================
   19. INITIALIZE WEBSITE
========================================== */

updateLanguage();