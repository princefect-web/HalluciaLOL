// script.js

// Array of rounds with questions and categories
const rounds = [
    {
        round: "Prelims Round 1",
        questions: [
            {
                question: "Name a reason for low attendance in med school.",
                options: [
                    "Hallucia/College Fest",
                    "Sleep",
                    "Friend = snake didn’t put proxy / lied about proxy",
                    "Flirting / bunking to go out",
                    "Teacher messed up / professor’s fault",
                    "Goon"
                ]
            },
            {
                question: "Changes you notice in your phone after joining MBBS",
                options: [
                    "New WhatsApp groups",
                    "Storage full (DH pics, apron photoshoot, “Friends” photographs)",
                    "Relatives asking for medical advice / branch of MBBS",
                    "Sparrow / ClinicsWala / StepLadder / JAMS apps",
                    "Unseen texts from non-medico friends",
                    "Changing bio / username to college name / FutureDoc"
                ]
            },
            {
                question: "Common texts you get in your batch WhatsApp group",
                options: [
                    "Rules list from seniors",
                    "Happy Birthday / Festival wishes",
                    "Sparrow / ClinicsWala / StepLadder / JAMS discount links",
                    "Batch photos of events",
                    "Timetable / PPT / academic stuff",
                    "Fights / arguments"
                ]
            },
            {
                question: "The worst she can say is “No.” Name something worse than no.",
                options: [
                    "“I don’t even know who you are.”",
                    "“You’re like a brother / friend / sister / father to me.”",
                    "“I thought you were gay.”",
                    "“Your features… you’re tall, fair, toned abs.”",
                    "“Thank you.” Just walks away after this.",
                    "“I’m already seeing someone else / I have a boyfriend.”"
                ]
            },
            {
                question: "Name a task you procrastinate until life starts falling apart.",
                options: [
                    "Studying / anything productive",
                    "Laundry",
                    "Move on",
                    "Exercise / diet",
                    "Confessing",
                    "Sleeping"
            },
            {
                question: "Why do teens nowadays like to date older?",
                options: [
                    "For the sugar",
                    "“IT”",
                    "Twists and turns",
                    "As a flex / to be cool",
                    "Mature, less drama (hopefully)",
                    "For the EXperience"
                ]
            }
        ]
    },
    {
        round: "Prelims Round 2",
        questions: [
            {
                question: "Name something med students learnt from college.",
                options: [
                    "Ophiology / Recognise snakes (Saap 🐍)",
                    "Lying",
                    "How to cover the entire syllabus in one night",
                    "Cooking",
                    "How to sleep in class",
                    "Medicine"
                ]
            },
            {
                question: "Name a place med students avoid going alone.",
                options: [
                    "Washroom",
                    "History taking",
                    "Talking to HODs (IYKYK)",
                    "Invitation / proposal from senior",
                    "Mess",
                    "PMR Road"
                ]
            },
            {
                question: "Name a reason a fire might break out in a med college / hostel.",
                options: [
                    "Leaving iron box on / appliances",
                    "Revenge / vengeance",
                    "Boeing 787-8",
                    "Burning crackers inside the hostel / burning papers / inflammable items / burnt cigarette left",
                    "Agarbatti / act of God",
                    "Short circuit"
                ]

            },
            {
                question: "Signs which make people assume you are dating.",
                options: [
                    "Touchy / PDA",
                    "They glow up a lot",
                    "Together 24/7",
                    "“We are just friends.”",
                    "Shipping / teasing",
                    "Wallpaper / screensaver/ photo in locket / went public"
                ]
            },
            {
                question: "Name a reason med students are late to class.",
                options: [
                    "Mess / food was late",
                    "Sleep / slept in",
                    "I got wet / rain / weather",
                    "Had to walk / no transport",
                    "Studying",
                    "The teacher / subject sucks"
                ]
            },
            {
                question: "Name a topic med students hate in their first year.",
                options: [
                    "Seniors / rules / the work they give",
                    "Mess food",
                    "Biochemistry in specific / studying in general",
                    "New couples",
                    "Themselves for choosing medicine or this college / regret",
                    "Instagram stories / social media"
                ]
            }
        ]
    },
    {
        round: "Prelims Round 3",
        questions: [
            {
                 question: "Reasons to NOT give your juniors freshers.",
                options: [
                    "Date issues",
                    "Interbatch ego clashes",
                    "Too much 🍆 the juniors are showing",
                    "It’s too late now",
                    "It’s tradition from seniors",
                    "Exams / busy schedule"
                ]
            },
            {
                question: "Reasons for dissolution of a friend group.",
                options: [
                    "Backbiting / backstabbing / backshots",
                    "People getting together / drifting apart / breaking up",
                    "Physical assault / genuine fight",
                    "Love triangle / square / pentagon / polygon",
                    "Ego clashes",
                    "Racism / statism"
                ]
            },
            {
                question: "Why would you contest in college elections?",
                options: [
                    "Fame / rizz up someone",
                    "Gandhiji printed photos",
                    "Seniors made me do it",
                    "CV / resume / USMLE",
                    "Why not? / For the love of the game",
                    "Leadership qualities / Louvre Museum Lesson"
                ]
            },
            {
                question: "Properties of an unapproachable group.",
                options: [
                    "Too charming / posh / pretty",
                    "Dadagiri / loud / mean girls",
                    "Superiority and/or inferiority complex",
                    "Too much 🍆 they are showing",
                    "Ignorant / unfunny / lame sense of humor",
                    "Same-sex reservations"
                ]
            },
            {
                question: "Name a reason to talk to your ex.",
                options: [
                    "Wishing them Happy Birthday / happy religion-appropriate festival",
                    "Ask for “closure” after the relationship (beg)",
                    "Ask them for your money / debts / gifts back with inflation included",
                    "Fake drunk / high text or call them",
                    "“We’re pregnant.”",
                    "Tell them you got an STD and that they should probably get tested"
                ]
            },
            {
                question: "Name a reason to break up with your significant other.",
                options: [
                    "“It’s not you, it’s me / I want to concentrate on blah blah blah / We aren’t working out / I haven’t been me.”",
                    "Infidelity / cheating / not over their ex",
                    "Financial issues (You are broke)",
                    "Sexual incompatibility",
                    "“I’m gay / lesbian / any other sexuality that the partner isn’t.”",
                    "Vacations"
                ]
            }
        ]
    },
    {
        round: "Prelims Round 4",
        questions: [
            {
                question: "How to get people to vote for you in council elections?",
                options: [
                    "“CONTACTs” in upper “positions”",
                    "Make a reel",
                    "Dadagiri",
                    "Honeytrapping",
                    "Bribing / begging with stuff",
                    "Honest campaigning"
                ]
            },
            {
                question: "Why would a junior accept your proposal?",
                options: [
                    "Security / protection",
                    "Free stuff",
                    "Academic guidance",
                    "Fame / popularity",
                    "You begged for acceptance / why not?",
                    "Genuine feelings"
                ]
            },
            {
                question: "Name something you wouldn’t do in ward.",
                options: [
                    "Take / present case",
                    "Laugh / crack jokes",
                    "Flirt with patients / relatives / each other",
                    "Call the teacher",
                    "Dressing the patient (including but not limited to fruits and bee vomit)",
                    "Bunk"
                ]
            },
            {
                question: "Name reasons couples don’t survive internship / final year of MBBS.",
                options: [
                    "I got a better PG rank / different branch",
                    "I have to focus on my studies / It’s not you, it’s NEET PG",
                    "There’s someone else! Most likely an SR / JR",
                    "Abba nahi manenge",
                    "Got too busy / no time for each other",
                    "Felt cute, might delete later"
                ]
            },
            {
                question: "Stuff you want to but shouldn’t tell a teacher during viva.",
                options: [
                    "I like subject Y more",
                    "“You’re wrong, I’ve read this.” / “You’re dumb.”",
                    "It wasn’t taught / not in syllabus",
                    "Abuse / NSFW words",
                    "Laugh / crack jokes",
                    "Please stop"
                ]
            },
            {
                question: "Name a career you would choose after doing MBBS.",
                options: [
                    "MBBS chaiwala / momowala (street food vendor)",
                    "Wannabe influencer (YouTuber / Instagram model, etc.)",
                    "Entrepreneur",
                    "General physician / doctor",
                    "Education / teacher",
                    "First let me complete MBBS / undecided / don’t know"
                ]
            }
        ]
    },
    {
        round: "Finale",
        questions: [
            {
                question: "Name a red flag when you’re first talking to someone.",
                options: [
                    "Only talk, don’t listen (narcissistic)",
                    "High body count / are from PUNE / BLR / DELHI",
                    "They ask your weight / height / salary / other digits",
                    "Are from DU / LPU / AMITY / DPS",
                    "Use Snapchat / maintain streaks / social media obsessed",
                    "Desperate / clingy"
                ]
            },
            {
                question: "Name something people would do if they had 24 hours to live.",
                options: [
                    "Crime (murder / assault / etc.)",
                    "Ask out “that” person",
                    "Spend time with family",
                    "Go to a foreign country / vacation",
                    "Goon",
                    "Get a life insurance"
                ]
            },
            {
                question: "Stuff you can say/do both in the bedroom and wards.",
                options: [
                    "This round was quicker than it was supposed to be",
                    "Does it hurt / bleed when I touch",
                    "Click a picture for future reference / take notes",
                    "Open your mouth wide / switch your positions",
                    "Try to relax / don’t resist",
                    "Bring the curtains / put on your mask"
                ]
            },
            {
                question: "Name something people lie about.",
                options: [
                    "Numbers (age / weight / height / inches / sizes, etc.)",
                    "“Kuch nahi padha” (studying for exams)",
                    "Loving someone / “I love you” / “We are just friends” (feelings)",
                    "Avoid socialising / going out",
                    "Time wasted (spent on phone doom-scrolling)",
                    "“I am fine” / “Everything will work out” / “All is well”"
                ]
            },
            {
                question: "Name something you might do at a wedding.",
                options: [
                    "Get married",
                    "Object to the wedding",
                    "Eat the good food",
                    "Cry that he/she got away",
                    "Find “the one” / socialise / dance / party",
                    "Judge people"
                ]
            },
            {
                question: "Stuff you did in anticipation of the college annual fest (Hallucia).",
                options: [
                    "Got new clothes / shoes / accessories",
                    "Put up Insta stories",
                    "Hit the gym / diet",
                    "Approach the “popular” kids",
                    "Left for home / out of station",
                    "Bunk classes / organise events"
                ]
            },
            {
                question: "Name something people do when they think no one is watching.",
                options: [
                    "Pick their nose",
                    "Unprotected handholding (or other forms of flirting)",
                    "Fix their underwear / clothes",
                    "Dance",
                    "Daydream (imagining if they found love / epic edits)",
                    "Goon"
                ]
            },
            {
                question: "Name something that makes people cry.",
                options: [
                    "Pain / injury / hurt",
                    "Onion / oranges",
                    "Breakup / argument / fight",
                    "Death of a loved one / loss",
                    "Movies / shows / books",
                    "First question in an almost exam / exams / studying"
                ]
            }
        ]
    },
    {
        round: 'Tie Breaker',
        questions: [
            {
                question: "Name something you shouldn't do at a funeral.",
                options: [
                    "Post on Social Media/Make tiktoks or reels",
                    "Flirting with other people",
                    "Ask when is the lunch/when everything ends",
                    "Start a debate or discuss Politics/Cricket/Any other controversial Topics",
                    "Perform a quick General examination on the deceased to note down the vitals",
                    "Ask about the Will"
                ]
            },
            {
                question: "Name a reason to talk to your EX.",
                options: [
                    "Wishing them Happy Birthday/Happy “religion appropriate festival”",
                    "Ask for 'Closure' after the relationship (Basically beg)",
                    "Ask them for your money/debts/gifts back with inflation included",
                    "Fake Drunk/High text or call them",
                    "I'm Pregnant",
                    "Tell them you got an STD and that they should probably get tested"
                ]
            },
            {
                question: "Name the worst things you can hear/do in the bedroom.",
                options: [
                    "Is it in yet/Is it supposed to feel like this",
                    "Someone else's name not in the relationship",
                    "Tears, partner suddenly starts crying",
                    "I like your confidence/Other double handed compliments",
                    "I have Herpes/AIDS/Any other STD",
                    "Does this Count?"
                ]
            },
            {
                question: "Name something you'd hate to find in your drink.",
                options: [
                    "Insects/animals/other living stuff",
                    "Bodily Fluids 👀",
                    "Drugs/Roofies",
                    "Broken glass/metal (something that can hurt you)",
                    "Food particles",
                    "Solutions at the bottom of the bottle 🥲"
                ]
            },
            {
                question: "Name a non-academic question you might hear in VIVA.",
                options: [
                    "Where are you from?",
                    "Are you alright?",
                    "Are you of this class?",
                    "Did you study?/Will you study next time?",
                    "When will you get serious about your life?",
                    "Are you participating in Hallucia?"
                ]
            },
            {
                question: "The worst she can say is No. Name something worse than no.",
                options: [
                    "I don't even know who you are",
                    "You are like a Brother/Friend/Sister/Father? to me",
                    "I thought you were Gay",
                    "You can be my Backup/Let me bench you",
                    "Thank you. Just walks away after this",
                    "I'm already seeing someone else/I have a boyfriend"
                ]
            }
        ]
    }
];


let currentRoundIndex = 0;
let currentQuestionIndex = 0;
let revealedCount = 0;

function populateDropdowns() {
    const roundSelector = document.getElementById("round-selector");
    rounds.forEach((round, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = round.round;
        roundSelector.appendChild(option);
    });
}
populateDropdowns();

function updateQuestionsDropdown() {
    const questionSelector = document.getElementById("question-selector");
    const roundSelector = document.getElementById("round-selector");
    const selectedRound = parseInt(roundSelector.value);

    questionSelector.innerHTML = '<option value="">Select Question</option>'; // Reset questions
    if (!isNaN(selectedRound)) {
        rounds[selectedRound].questions.forEach((_, index) => {
            const option = document.createElement("option");
            option.value = index;
            option.textContent = `Question ${index + 1}`;
            questionSelector.appendChild(option);
        });
        currentRoundIndex = selectedRound; // Set selected round index
    }
}

function jumpToQuestion() {
    const questionSelector = document.getElementById("question-selector");
    const selectedQuestion = parseInt(questionSelector.value);

    if (!isNaN(selectedQuestion)) {
        currentQuestionIndex = selectedQuestion; // Set selected question index
        loadQuestion();
    }
}
// Initialize the question and options for the current round
function loadQuestion() {
    const round = rounds[currentRoundIndex];
    const questionObj = round.questions[currentQuestionIndex];

    document.getElementById("round-name").textContent = round.round;
    document.getElementById("question").textContent = questionObj.question;

    const optionElements = document.querySelectorAll(".option");
    optionElements.forEach((option, index) => {
        option.classList.remove("flipped");
        option.querySelector(".card-back").textContent = "";
        option.querySelector(".card-front").textContent = `Option ${index + 1}`;
    });

    revealedCount = 0;
}

// Reveal the selected option
function revealOption(optionNumber) {
    const round = rounds[currentRoundIndex];
    const questionObj = round.questions[currentQuestionIndex];
    const optionText = questionObj.options[optionNumber - 1];

    const optionElement = document.querySelector(`.option:nth-child(${optionNumber})`);
    const cardBack = optionElement.querySelector(".card-back");

    if (!optionElement.classList.contains("flipped")) {
        optionElement.classList.add("flipped");
        cardBack.textContent = optionText;
        adjustFontSize(cardBack, optionText);

        revealedCount++;

        // If all options are revealed, show the modal
        if (revealedCount === questionObj.options.length) {
            burstConfetti();
            setTimeout(() => {
                showModal();
            }, 2000);
        }
    }
}

function burstConfetti() {
    confetti({
        particleCount: 200,
        startVelocity: 50,
        origin: { x: 0, y: 1 },
        angle: 75,
        spread: 60
    });

    confetti({
        particleCount: 200,
        startVelocity: 50,
        origin: { x: 1, y: 1 },
        angle: 105,
        spread: 60
    });
}

// Function to adjust font size based on text length
function adjustFontSize(element, text) {
    const maxFontSize = 20;
    const minFontSize = 12;
    
    let fontSize = maxFontSize;
    if (text.length > 40) fontSize = minFontSize;
    else if (text.length > 30) fontSize = 16;

    element.style.fontSize = `${fontSize}px`;
}

// Show modal upon completing the question
function showModal() {
    document.getElementById("modal").style.display = "flex";
}

// Replay the same question (reset options)
function replay() {
    loadQuestion();
    document.getElementById("modal").style.display = "none";
}

// Move to the next question
function nextQuestion() {
    const round = rounds[currentRoundIndex];
    currentQuestionIndex = (currentQuestionIndex + 1) % round.questions.length;

    if (currentQuestionIndex === 0) nextRound(); // Go to next round if last question was completed
    else loadQuestion();

    document.getElementById("modal").style.display = "none";
}

// Move to the previous question
function previousQuestion() {
    currentQuestionIndex = (currentQuestionIndex - 1 + rounds[currentRoundIndex].questions.length) % rounds[currentRoundIndex].questions.length;
    loadQuestion();
    document.getElementById("modal").style.display = "none";
}

// Move to the next round
function nextRound() {
    currentRoundIndex = (currentRoundIndex + 1) % rounds.length;
    currentQuestionIndex = 0; // Start from the first question in the new round
    loadQuestion();
}

// Initial load
loadQuestion();
