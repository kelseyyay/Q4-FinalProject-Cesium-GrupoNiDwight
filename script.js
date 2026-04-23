var time = null;
var frame = 0;
var score = 0;
var phase = "greeting";
var introIndex = 0;
var followUpType = null;
var followUpIndex = 0;
var characterIndex = 0;
var currentMood = "neutral";
isFading = false;
var username;
var day2SceneIndex = 0;
var currentDay = 1;
const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);
const day2SceneLines = [
  "DAY 2",
  "You return to the counseling center the next morning.\nThe halls feel quieter than they should.",
  "The lights flicker.\nSomeone is already sitting in your office before you even open the door.",
  "It is Sir Kyle.\nBut something is wrong.\nHe wears a pale mask that hides his face.",
  "He does not greet you.\nHe only tilts his head and waits."
];

function getGreetingDialogues() {
  const STOREDUSERNAME = localStorage.getItem("oldUsername");
  if (username === STOREDUSERNAME){
    return [
      `Welcome back Dr. ${username}.`,
      'Had a good rest I hope?',
      'Well enough chit-chat, time to get back to work.',
      'Plenty of patients are still waiting for you.',
    ];
  }
  else{
    return [
      `Welcome Dr. ${username} to your first day at work.`,
      'You just moved in to this city and got a job at this small counseling center.',
      'You are excited to start your career as a therapist and help people with their problems.',
      'However, you soon will uncover that this place hides more than meets the eye...',
    ];
  }
}

var greetingIndex = 0;
const day1Characters = [
  {
    name: "Sir Kyle",
    moodFrames: {
      neutral: [
        "images/sirkyle-neutral-not-talking.webp",
        "images/sirkyle-neutral-talking.webp",
      ],
      good: [
        "images/sirkyle-happy-not-talking.webp",
        "images/sirkyle-happy-talking.webp",
      ],
      bad: [
        "images/sirkyle-sad-not-talking.webp",
        "images/sirkyle-sad-talking.webp",
      ],
    },
    introDialogues: [
      "Oh yes, I saw this woman earlier today.",
      "For a brief moment, it felt as though the entire world had slowed down.",
      "She carried herself with quiet confidence, as if she did not need to announce her presence.",
      "There was something about the way she walked, steady, graceful, and composed.",
      "She did not demand attention, yet attention seemed to find her naturally.",
      "I noticed the subtle details: the calmness in her expression and the warmth in her demeanor.",
      "She has beautiful eyes that appear thoughtful, as though she sees more than she says.",
      "Her voice, though simple in tone, felt steady and reassuring.",
      "I found myself listening more carefully than I had intended.",
      "There was intelligence in her silence and kindness in her presence.",
      "I realized, almost reluctantly, that I was captivated.",
      "I left that moment appearing unchanged, but inwardly, I was undeniably moved.",
      "She possesses qualities that cannot be reduced to appearance alone.",
      "It is her composure, authenticity, and quiet strength that continue to linger in my thoughts.",
      "I cannot help but replay that encounter in my mind.",
      "It was brief, yet it felt significant.",
      "Oh dear... I wonder if such a woman would ever see me the way I saw her.",
      "Would she notice the sincerity in my gaze?",
      "Would she perceive even a fraction of the admiration I felt for her?",
      "Or am I merely another passing figure in her story?",
      "Still, I am grateful to have witnessed that moment.",
      "Even if it is never returned, the feeling was genuine.",
      "Perhaps that alone is enough.",
      "Is it wrong to feel this strongly about someone I barely know?",
    ],
    advice: {
      good: "No, it is not wrong to feel strongly. Feelings are natural. Acknowledge the emotion, and allow it time before making any major decisions. Let the connection develop naturally instead of rushing it.",
      bad: "Yes, this feeling is dangerous, and you should suppress it completely. Ignore it, deny it, and force yourself to stop thinking about it altogether.",
    },
    followUpDialogues: {
      good: [
        "Sir Kyle exhales slowly, allowing his thoughts to settle.",
        "Perhaps the feeling itself is not wrong, but rather how I choose to respond to it.",
        "I can acknowledge this emotion without allowing it to control my actions.",
        "Maybe I should give it time and remain grounded in reality.",
        "Yes I will not rush this. I will let things unfold naturally.",
      ],
      bad: [
        "Sir Kyle becomes tense as he attempts to suppress the feeling entirely.",
        "I must stop this immediately; it should not exist.",
        "I will pretend it never happened and bury it deep within myself.",
        "If I ignore it long enough, it will disappear.",
      ],
    },
    scoreChange: {
      good: 2,
      bad: -1,
    },
  },
  {
    name: "Lady Karen",
    bottomOffset: "-11vh",
    moodFrames: {
      neutral: [
        "images/karen-angry-not-talking.webp",
        "images/karen-angry-talking.webp",
      ],
      good: [
        "images/karen-less-angry-not-talking.webp",
        "images/karen-less-angry-talking.webp",
      ],
      bad: [
        "images/karen-angrier-not-talking.webp",
        "images/karen-angrier-talking.webp",
      ],
    },
    introDialogues: [
      "Well I have just received the worst @!$%&*&$@#!* service even at that @!$*%@#!@@#!* across the street and now I am apparently being called Karen.",
      "MY NAME IS KARYN, NOT THIS MYSTERY KAREN PERSON",
      "It all started when I ordered my drink that I get. EVERY. SINGLE. DAY",
      "A simple triple-shot, half-caf, quarter-decaf, single-origin, ethically sourced espresso from the Netherlands in a venti cup with oat milk steamed to exactly 143 degrees, two pumps of vanilla, half a sugar dissolved counterclockwise, light cinnamon only on the left side, and no foam bubbles bigger than a millimeter",
      "Honestly even a baby could make it, BUT THIS WORKER HAD THE AUDACITY *%@#!@ @#&%!! MY ORDER!",
      "WHAT SORT OF @#&%!!@#&%!* IS THAT, HAVENT THEY HEARD THAT THE CUSTOMER IS ALWAYS RIGHT?!?!?",
      "So naturally I called the manager in a calm manner obviously",
      "Then that sorry excuse for a barista then started to coerce me to not escalate it",
      "Which was funny because if @#&%!!@#&%!* job, I wouldve @#&%!!@# by now",
      "Naturally, I managed to get the manager, NO THANKS TO THAT WAGE SLAVE",
      "I explained everything that happened, how I was @#&%!!@#&%!* my perfectly reasonable order, and how I was put to shame because of that @#$!@###! barista",
      "Of course I also asked for a@#&%!!@#&%!*, a free @#&%!!@#&%!*, and a @#&%!!@#&%!* for all the emotional damage done to me.",
      "BUT OF COURSE POOR LITTLE OLD ME JUST NEEDED MORE PROBLEMS TO DEAL WITH",
      "THE MANAGER TOLD ME TO @#&%!!@#&%!*@#&%!!@#&%!*",
      "ONCE AGAIN IS THIS HOW @#&%!!@#&%!*, WHAT A @#&%!!@#&%!* JOKE",
      "SO I OBVIOUSLY NEEDED TO TEACH THEM A LESSON",
      "AND I @#&!!@ &%!*% !!@#&%!* AT SOMEONE",
      "by then, everyone was recording me and blaming me",
      "CLEARLY THEY DONT HAVE THE RIGHT TO DO THAT BECAUSE THEY @#&%!@ #&%! *@#&% !!@#%! *@#!@#&%!* STORY",
      "Oh yeah, so I just want to ask who do you think was in the wrong and what should I do about it?",
      "People are turning me into what they call a me-me?! And I dont if I should take offense",
    ],
    advice: {
      good: "Clearly you need to reflect on what you did and apologize to those people",
      bad: "You have to stick up for what is right you obviously know what is right and wrong",
    },
    followUpDialogues: {
      good: [
        "...",
        "I @#&%&%! IT, ALL YOU CORPORATE DRONES ARE ALL THE SAME!",
        "JUST KNOW YOU WILL BE BLASTED ON FACEBOOK",
        "UGH YOU @#&%%#!@*&&%& %!@#&%%#!&%&%!%&%!@ #&%%#! @*&&%&%! @#&%%#!@*& %@#&%&%!%&%! ARGGHHHH",
      ],
      bad: [
        "I KNEW I WAS RIGHT",
        "ALL THOSE FREAKS BETTER REALIZE HOW @#&%% THEY ARE",
        "I WILL BE SUING ALL THEIR %%#!@*&",
      ],
    },
    scoreChange: {
      good: 3,
      bad: -1,
    },
  },
  {
    name: "Myiesh",
    bottomOffset: "-11vh",
    moodFrames: {
      neutral: [
        "images/myiesh-sad-not-talking.webp",
        "images/myiesh-sad-talking.webp",
      ],
      good: [
        "images/myiesh-happy-not-talking.webp",
        "images/myiesh-happy-talking.webp",
      ],
      bad: [
        "images/myiesh-angry-not-talking.webp",
        "images/myiesh-angry-talking.webp",
      ],
    },
    introDialogues: [
      "Sir Kyle give code again.",
      "Me no understand code.",
      "Code look like scary spaghetti.",
      "Head feel like spaghetti too.",
      "Letters jump jump.",
      "Numbers fight me.",
      "Me stare at screen.",
      "Screen stare back.",
      "Me brain say bye bye.",
      "Other students type fast fast.",
      "Me still on line one.",
      "Me feel small small.",
      "Me feel dumb dumb.",
      "Sir Kyle talk big words.",
      "Me hear blah blah code code.",
      "Me want cry but no cry in class.",
      "Me sad. Very sad.",
    ],
    advice: {
      good: "Is okay not understand yet. Ask question when stuck stuck. Slow brain still good brain.",
      bad: "If code hard, get mad. Say code stupid. Blame Sir Kyle. Throw paper if need. Angry make you strong.",
    },

    followUpDialogues: {
      good: [
        "Myiesh sniffs and wipes her eye.",
        "Okay! Me try one small line only.",
        "Me ask if confused.",
        "Maybe me not bad.",
        "Maybe me just new.",
      ],
      bad: [
        "Myiesh stomps her foot.",
        "Code stupid!",
        "Sir Kyle give too much!",
        "Me hate this class!",
        "Me not do this anymore!",
        "Me angry now!",
      ],
    },
    scoreChange: {
      good: 3,
      bad: -1,
    },
  },
  {
    name: "Trump",
    moodFrames: {
      neutral: [
        "images/trump-panic-not-talking.webp",
        "images/trump-panic-talking.webp",
      ],
      good: [
        "images/trump-happy-not-talking.webp",
        "images/trump-happy-talking.webp",
      ],
      bad: [
        "images/trump-angry-not-talking.webp",
        "images/trump-angry-talking.webp",
      ],
    },
    introDialogues: [
      "Give me a sec",
      "hello, grah..",
      "THOSE #!@*&%@#, I KNEW I COULDNT TRUST THEM",
      "Ahem, hello agent Walter, lets make this short, in this briefcase lies all the Pentagons plans for the upcoming placement for the new naval fleets Before I come back to the motherland, let me stay here for a while",
      "Though I still cant trust you, you clearly have a nice double life right now",
      "And I really hope I can trust you or else...",
      "Anywho, Ive heard there was a mole amidst this mission",
      "Wonder if you know...",
      "ANYONE?!",
      "AHAHAHHAHAHAHAHHAHAHAHAHAH",
      "im just ruffling ya feathers!",
      "Hmm... who could that be-",
      "Police*",
      "@$#%, its the police",
      "AHHHHHHHHHH! THERES NO HOPE FOR US, GET OUT WHILE YOU STILL CAN!",
      "sigh*",
      "Do you have a bunker?",
      "You probably have a bunker..",
      "Can I hide there?",
    ],
    advice: {
      good: "FIGHT MEEEEEE RAAAAAAGH",
      bad: "take his gun*",
      third: "eh, sure whatever..",
    },
    choiceMood: {
      good: "bad",
      bad: "bad",
      third: "good",
    },
    followUpDialogues: {
      good: [
        "I KNEW IT, YOU WERE THE MOLE",
        "WELL YOU BETTER HOPE YOU CAN DODGE AHAHAHAHAH!",
        "SHOOTS*",
        "We could have been partners but I guess you underestimated me too much",
        "Flees*",
      ],
      bad: [
        "WHAT ARE YOU DOING",
        "DO YOU HAVE A DEATH WISH?!",
        "LET GO OF ME",
        "WAIT WAIT WE CAN TALK ABOUT THIS RIGHT",
        "I WA-WASNT TRYING TO K-KILL YOU, IT WAS JUST A-",
        "He lunges towards you*",
        "Shoot*",
        "A-HAH AHAHAHAHAHAAHA hahaha... ",
        "I deserved it anyway",
      ],
      third: [
        "Thanks for letting me stay here",
        " Your one of the few people that actually helped me",
        "I will let you in a little secret",
        "I heard that something is roaming this place",
       " Something thats keeping a close eye on you", 
        "A little word of advice, you should get out of here soon",
        "It's evil and will not hesitate to kill you",
        "Thats all I can say",
        "Stay safe",
        "hides in bunker*",
      ],
    },
    scoreChange: {
      good: 0,
      bad: 0,
      third: 0,
    },
  },
];

const day2Characters = [
  {
    name: "Corrupted Sir Kyle",
    bottomOffset: "-10vh",
    introMoodChanges: {
      10: "good",
    },
    moodFrames: {
      neutral: [
        "images/corrupted-sir-kyle-mask.webp",
        "images/corrupted-sir-kyle-mask.webp",
      ],
      good: [
        "images/corrupted-sir-kyle-not-talking.webp",
        "images/corrupted-sir-kyle-talking.webp",
      ],
      bad: [
        "images/corrupted-sir-kyle-not-talking.webp",
        "images/corrupted-sir-kyle-talking.webp",
      ],
    },
    introDialogues: [
      "Hey can I come in?",
      "I want to talk to you about what happened.",
      "That advice you gave.",
      "It really did something to me.",
      "I did it.",
      "I couldn't hold myself any longer.",
      "I confessed my love for her.",
      "Although...",
      "It didn't go so well.",
      "She ran away from me and called me a weirdo.",
      "Corrupted Sir Kyle slowly reaches for the mask.",
      "He takes it off.",
      "SHE RAN ONTO ONCOMING TRAFFIC AND DIED.",
      "THIS IS ALL YOUR DOING.",
      "IF I HAD JUST STAYED QUIET SHE WOULD HAVE LIVED.",
      "YOU ARE A TERRIBLE THERAPIST.",
      "WAS MINE JUST ONE OF MANY?",
      "HOW MANY LIVES HAVE YOU RUINED?",
      "However, I am a man with sense.",
      `So tell me,`,
      "Whose fault is this?",
    ],
    advice: {
      good: "me",
      bad: "you",
    },
    followUpDialogues: {
      good: [
        "You swallow yourself in pity.",
        "You are no therapist.",
        "But at least you admit your wrongdoings.",
        "Soon, all will be revealed.",
      ],
      bad: [
        "What kind of a therapist holds their pride up so high?",
        "You are no therapist.",
        "You will regret this.",
        "Just wait and see all will be revealed.",
      ],
    },
    scoreChange: {
      good: 1,
      bad: -2,
    },
  },
  {
    name: "KARYN",
    bottomOffset: "-11vh",
    moodFrames: {
      neutral: [
        "images/karen-angry-not-talking.webp",
        "images/karen-angry-talking.webp",
      ],
      good: [
        "images/karen-less-angry-not-talking.webp",
        "images/karen-less-angry-talking.webp",
      ],
      bad: [
        "images/karen-angrier-not-talking.webp",
        "images/karen-angrier-talking.webp",
      ],
    },
    introDialogues: [
      "UHGHH!!",
      "YOU BETTER LISTEN UP.",
      "I DIDN'T COME THIS WAY IF I DIDN'T HAVE A REASON TO.",
      "I was walking by the salon to get my hair done.",
      "Because it was Bethany's birthday next week.",
      "And I so totally forgot about her.",
      "But anyways enough about her.",
      "Right when I was about to go in the salon.",
      "Something started pulling on my purse.",
      "I didn't know what was doing it but the wind also started to act weird.",
      "I screamed for help but it almost seemed like no one heard me at all.",
      "At that point, I was getting strangled by the neck and I could barely breathe.",
      "Right when I was about to pass out, I saw something.",
      "I couldn't make out what it was so I assumed it was just an employee.",
      "I suddenly snapped out of it and I was initially confused.",
      "Naturally, I screamed at the employees.",
      "BECAUSE WHY WOULD THEY NOT HELP THEIR MOST VALUABLE CUSTOMER.",
      "THESE YOUNGER GENERATIONS AND THEIR ENTITLEMENT.",
      "THE CUSTOMER IS ALWAYS RIGHT GOSH.",
      "Do you think I should sue them for all they're worth?",
    ],
    advice: {
      good: "Maybe you should reconsider, an employee might have been the one that saved your life",
      bad: "What?! There was a ghost that seems scary",
    },
    choiceMood: {
      good: "good",
      bad: "bad",
    },
    followUpDialogues: {
      good: [
        "Hmph.",
        "I highly doubt that.",
        "But you're the professional ig.",
        "Also, you should really leave this dump.",
      ],
      bad: [
        "EXCUSE YOU.",
        "ARE YOU EVEN LISTENING?",
        "I ALMOST DIED AND I WANT MY MONEY.",
        "ONCE I'M DONE SUING, YOU'RE NEXT.",
      ],
    },
    scoreChange: {
      good: 2,
      bad: -2,
    },
  },
  {
    name: "Grieving Brother",
    bottomOffset: "-10vh",
    moodFrames: {
      neutral: [
        "images/brother-neutral-not-talking.png",
        "images/brother-neutral-talking.png",
      ],
      good: [
        "images/brother-sad-not-talking.png",
        "images/brother-sad-talking.png",
      ],
      bad: [
        "images/brother-psycho.png",
        "images/brother-psycho.png",
      ],
    },
    introDialogues: [
      "...",
      "oh.",
      "Uh hi there..",
      "This is the therapist right?",
      "I came to discuss something.",
      "As you can see I'm not really doing the best right now.",
      "Every single waking moment of my life has nothing but insufferable pain.",
      "Every step, every word, every blink. It all feels too heavy.",
      "I never always felt like this.",
      "There was a time when I felt complete.",
      "When she was around...",
      "My sister I mean.",
      "I came here because this is where the incident happened.",
      "Where it all happened, her death.",
      "I never did know who killed her.",
      "All I know is they left town and never even bothered to look back.",
      "What should I do? I can't keep living like this.",
    ],
    advice: {
      good: "you should keep your head up high and take it slowly. That's what she would want.",
      bad: "Did you ever consider that the driver just made a mistake and didn't mean it",
    },
    choiceMood: {
      good: "good",
      bad: "bad",
    },
    followUpDialogues: {
      good: [
        "Um...?",
        "Sure.",
        "Not really what I was expecting but thanks anyway.",
      ],
      bad: [
        "...",
        "And what makes you say that?",
        "DO YOU HAVE ANY IDEA ALL THE PAIN I'VE FELT?",
        "You are dead.",
        "YOU'RE NEXT. YOU'RE NEXT. YOU'RE NEXT.",
        "YOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXT",
        "YOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXTYOU'RENEXT"
      ],
    },
    scoreChange: {
      good: 2,
      bad: -3,
    },
  },
];
var activeCharacters = day1Characters;

function getCurrentCharacter() {
  return activeCharacters[characterIndex];
}

// looks up current character -> checks if chara has frames for the given mood -> if yes: return that frame; if no: return neutral frame
function getFramesForMood(mood) {
  const current = getCurrentCharacter();
  return current.moodFrames[mood] || current.moodFrames.neutral;
}

function applyCharacterPosition() {
  const current = getCurrentCharacter();
  const charImg = document.getElementById("char-img");
  if (!charImg) {
    return;
  }

  charImg.style.bottom = current.bottomOffset || "-10vh";
}

function startTalking() {
  // checks if animation is running
  // if talking anim is already running, dont start it again
  if (time) {
    return;
  }

  time = setInterval(function () {
    const frames = getFramesForMood(currentMood);
    document.getElementById("char-img").src = frames[frame];

    // FIRST INTERVAL
    // frame = (0 + 1) % 2
    // frame = 1 % 2
    // frame = 1

    // SECOND INTERVAL
    // frame = (1 + 1) % 2
    // frame = 2 % 2
    // frame = 0
    frame = (frame + 1) % frames.length;
  }, 300);
}

function stopTalking(keepCurrentImage) {
  if (!time) {
    if (!keepCurrentImage) {
      frame = 0;
      document.getElementById("char-img").src =
        getFramesForMood(currentMood)[0];
    }
    return;
  }

  // stops the repeating setInterval() and startTalking()
  clearInterval(time);
  time = null;

  // index 0 = not talking
  // index 1 = talking
  frame = 0;
  // if false -> forces the chara to show frames[0]
  // if true -> does not change the image
  if (!keepCurrentImage) {
    document.getElementById("char-img").src = getFramesForMood(currentMood)[0];
  }
}

function setMood(mood) {
  currentMood = mood;
  frame = 0;
  document.getElementById("char-img").src = getFramesForMood(mood)[0];
}

function playReactionAnimation(type) {
  const charImg = document.getElementById("char-img");
  if (!charImg) {
    return;
  }

  charImg.classList.remove("react-good", "react-bad");
  void charImg.offsetWidth;

  let animationClass = "";
  if (type === "good") {
    animationClass = "react-good";
  } else if (type === "bad") {
    animationClass = "react-bad";
  }

  if (!animationClass) {
    return;
  }

  charImg.classList.add(animationClass);
  charImg.addEventListener(
    "animationend",
    function handleReactionEnd() {
      charImg.classList.remove(animationClass);
    },
    { once: true }
  );
}

function showChoiceButtons() {
  const current = getCurrentCharacter();
  //
  document.getElementById("good-btn").innerText = current.advice.good;
  document.getElementById("bad-btn").innerText = current.advice.bad;
  const thirdBtn = document.getElementById("third-btn");
  if (current.advice.third) {
    thirdBtn.innerText = current.advice.third;
    thirdBtn.style.display = "block";
  } else {
    thirdBtn.style.display = "none";
  }
  document.getElementById("choice-1").style.display = "block";

  // after user clicks button -> each one calls choose(---, event)
}

function hideChoiceButtons() {
  document.getElementById("choice-1").style.display = "none";
}

function showNextClientButton() {
  document.getElementById("next-client-btn").style.display = "block";
}

function hideNextClientButton() {
  document.getElementById("next-client-btn").style.display = "none";
}

function getOutcomeMessage(totalScore) {
  const normalizedScore = totalScore;

  if (normalizedScore <= 0) {
    return {
      normalizedScore: normalizedScore,
      message:
        "Were you even trying? \n Why did you even take psychological course in the first place...",
    };
  }

  if (normalizedScore <= 4) {
    return {
      normalizedScore: normalizedScore,
      message: "Do better, I mean I guess you tried. \n Try harder next time.",
    };
  }

  if (normalizedScore <= 9) {
    return {
      normalizedScore: normalizedScore,
      message:
        "You earned your place as a therapist whether you died or lived. \n We are glad to have a therapist like you.",
    };
  }

  return {
    normalizedScore: normalizedScore,
    message:
      "For bringing hope into the world, we give you a chance to continue. \n Though you might not remember it, we hope to see you grow",
  };
}

function getEndingType(totalScore) {
  if (totalScore <= 4) {
    return "bad";
  }
  return "good";
}

function showEndScreen() {
  const outcome = getOutcomeMessage(score);
  const endingType = getEndingType(score);
  const endScreen = document.getElementById("end-screen");
  const endContent = document.getElementById("end-content");
  const endScore = document.getElementById("end-score");
  const endMessage = document.getElementById("end-message");
  const day2Btn = document.getElementById("day-2-btn");
  const playAgainBtn = document.getElementById("play-again-btn");

  if (!endScreen || !endContent || !endScore || !endMessage) {
    document.getElementById("dialogue").innerText =
      "Total Score: " + outcome.normalizedScore + "\n\n" + outcome.message;
    return;
    processData()
  }

  endScore.innerText = "Total Score: " + outcome.normalizedScore;
  endMessage.innerText = outcome.message;
  if (day2Btn && currentDay === 1) {
    day2Btn.style.display = "inline-block";
  } else if (day2Btn) {
    day2Btn.style.display = "none";
  }
  if (playAgainBtn) {
    playAgainBtn.style.display = "none";
  }

  endContent.classList.remove("show");
  endScreen.classList.add("show");

  setTimeout(function () {
    endContent.classList.add("show");
  }, 750);

  if (currentDay !== 1) {
    saveScoreData();
    setTimeout(function () {
      window.location.href = "jumpscare.html?ending=" + endingType;
    }, 1700);
  }
}

function startDay2Scene(event) {
  if (event) {
    event.stopPropagation();
  }

  const sceneScreen = document.getElementById("scene-screen");
  const sceneTitle = document.getElementById("scene-title");
  const endScreen = document.getElementById("end-screen");
  day2SceneIndex = 0;

  if (!sceneScreen || !sceneTitle || !endScreen) {
    return;
  }

  endScreen.classList.remove("show");
  sceneTitle.innerText = "Day 2";
  sceneScreen.classList.add("show");
  renderSceneLine();
}

function renderSceneLine() {
  const sceneText = document.getElementById("scene-text");
  const sceneNextBtn = document.getElementById("scene-next-btn");

  if (!sceneText || !sceneNextBtn) {
    return;
  }

  sceneText.innerText = day2SceneLines[day2SceneIndex];
  if (day2SceneIndex >= day2SceneLines.length - 1) {
    sceneNextBtn.innerText = "Finish";
  } else {
    sceneNextBtn.innerText = "Next";
  }
}

function advanceScene(event) {
  if (event) {
    event.stopPropagation();
  }

  if (day2SceneIndex < day2SceneLines.length - 1) {
    day2SceneIndex++;
    renderSceneLine();
    return;
  }
  startDay2Gameplay();
}

function startDay2Gameplay() {
  const sceneScreen = document.getElementById("scene-screen");
  const endScreen = document.getElementById("end-screen");
  const endContent = document.getElementById("end-content");
  const day2Btn = document.getElementById("day-2-btn");
  const playAgainBtn = document.getElementById("play-again-btn");

  currentDay = 2;
  activeCharacters = day2Characters;
  characterIndex = 0;
  introIndex = 0;
  followUpType = null;
  followUpIndex = 0;
  currentMood = "neutral";
  phase = "intro";
  hideChoiceButtons();
  hideNextClientButton();
  stopTalking();

  if (sceneScreen) sceneScreen.classList.remove("show");
  if (endContent) endContent.classList.remove("show");
  if (endScreen) endScreen.classList.remove("show");
  if (day2Btn) day2Btn.style.display = "none";
  if (playAgainBtn) playAgainBtn.style.display = "none";

  document.getElementById("dialogue").innerText = "";
  startCharacter();
}

function restartGame(event) {
  if (event) {
    event.stopPropagation();
  }

  // ✅ Show black screen immediately
  const fadeScreen = document.getElementById("fade-screen");
  if (fadeScreen) {
    fadeScreen.classList.add("fade-out"); // screen goes black
  }

  // Reset game state
  score = 0;
  currentDay = 1;
  phase = "intro";
  introIndex = 0;
  followUpType = null;
  followUpIndex = 0;
  characterIndex = 0;
  currentMood = "neutral";
  activeCharacters = day1Characters;

  document.getElementById("score").innerText = "Score: 0";
  document.getElementById("dialogue").innerText = "";
  hideChoiceButtons();
  hideNextClientButton();

  const endScreen = document.getElementById("end-screen");
  const endContent = document.getElementById("end-content");
  const sceneScreen = document.getElementById("scene-screen");
  const playAgainBtn = document.getElementById("play-again-btn");
  const day2Btn = document.getElementById("day-2-btn");

  if (endContent) endContent.classList.remove("show");
  if (endScreen) endScreen.classList.remove("show");
  if (sceneScreen) sceneScreen.classList.remove("show");
  if (playAgainBtn) playAgainBtn.style.display = "none";
  if (day2Btn) day2Btn.style.display = "inline-block";

  greetingIndex = 0;
  day2SceneIndex = 0;
  phase = "greeting";

  // ✅ Wait 500ms (or whatever matches your fade timing) before starting first character
  setTimeout(() => {
    if (fadeScreen) {
      fadeScreen.classList.remove("fade-out"); // fade black out to reveal game
    }
    startCharacter();
  }, 500);
}

var greetingDialogues = []; // global

function startCharacter() {
  // reset character values
  introIndex = 0;
  followUpIndex = 0;
  followUpType = null;
  currentMood = "neutral";
  stopTalking();
  hideNextClientButton();
  applyCharacterPosition();
  document.getElementById("char-img").src = getFramesForMood("neutral")[0];

  // store greeting dialogues once, only if it's the greeting phase
  if (phase === 'greeting') {
    greetingDialogues = getGreetingDialogues();

    // SAVE username for future sessions
    if (username) {
      localStorage.setItem("oldUsername", username);
    }

    greetingIndex = 0;
  } else {
    phase = 'intro';
  }

  startStep();
}

function moveToNextCharacter() {
  characterIndex++;
  // checks if game is finished
  if (characterIndex >= activeCharacters.length) {
    phase = "complete";
    stopTalking();
    hideChoiceButtons();
    hideNextClientButton();
    showEndScreen();
    return;
  }

  // if not finished
  const current = getCurrentCharacter();
  document.getElementById("dialogue").innerText =
    current.name + " steps forward for counseling.";
  phase = "transition";
  stopTalking();
  applyCharacterPosition();
  document.getElementById("char-img").src = getFramesForMood("neutral")[0];
}

function startStep() {
if (phase === 'greeting') {
  if (isFading) return;

  if (greetingIndex >= greetingDialogues.length) {
    const fade = document.getElementById("fade-screen");
    fade.classList.add("fade-out");

    setTimeout(() => {
      document.getElementById('greetings').innerText = "";
      phase = 'intro';
      greetingIndex = 0;
      startStep(); // continue the game after greeting
    }, 1500);

    return;
  }

  document.getElementById('greetings').innerText = greetingDialogues[greetingIndex];
  greetingIndex++;
}
  if (
    phase === "choice" ||
    phase === "complete" ||
    phase === "awaitNextClient"
  ) {
    return;
  }

  if (phase === "transition") {
    startCharacter();
    return;
  }

  const current = getCurrentCharacter();

  if (phase === "intro") {
    const nextMood =
      current.introMoodChanges &&
      Object.prototype.hasOwnProperty.call(current.introMoodChanges, introIndex)
        ? current.introMoodChanges[introIndex]
        : null;

    if (nextMood) {
      setMood(nextMood);
    }

    startTalking();
    document.getElementById("dialogue").innerText =
      current.introDialogues[introIndex];
    introIndex++;

    if (introIndex >= current.introDialogues.length) {
      // game waits for button input
      stopTalking();
      if (current.autoCompleteAfterIntro) {
        if (characterIndex >= activeCharacters.length - 1) {
          phase = "complete";
          showEndScreen();
        } else {
          phase = "awaitNextClient";
          showNextClientButton();
        }
      } else {
        phase = "choice";
        showChoiceButtons();
      }
    }
    return;
  }

  if (phase === "followUp") {
    // current = the char you are currently talking to
    const lines = current.followUpDialogues[followUpType];

    if (followUpIndex < lines.length) {
      if (followUpIndex === 0) {
        // character reacts to your advice
        stopTalking(true);
      } else {
        startTalking();
      }
      document.getElementById("dialogue").innerText = lines[followUpIndex];
      followUpIndex++;
      return;
    }

    stopTalking();
    // checks if its the last character
    if (characterIndex >= activeCharacters.length - 1) {
      phase = "complete";
      showEndScreen();
    } else {
      phase = "awaitNextClient";
      showNextClientButton();
    }
  }
}

// runs when button is clicked
function choose(type, event) {
  if (event) {
    event.stopPropagation();
  }

  const current = getCurrentCharacter();
  // condition ? value_if_true : value_if_false
  // check if it has score change
  // is value a number
  const scoreDelta =
    current.scoreChange && typeof current.scoreChange[type] === "number"
      ? current.scoreChange[type]
      : 0;
  score += scoreDelta;

  document.getElementById("score").innerText = "Score: " + score;
  hideChoiceButtons();

  followUpType = type;

  // does character have choice mood
  // does it contain a value for this specific choice?
  // trump -> has choice mood
  const mood =
    current.choiceMood && current.choiceMood[type]
      ? current.choiceMood[type]
      : type;
  setMood(mood);
  playReactionAnimation(type);
  followUpIndex = 0;
  phase = "followUp";

  startStep();
}

function good(event) {
  choose("good", event);
}

function bad(event) {
  choose("bad", event);
}

function third(event) {
  choose("third", event);
}

function nextClient(event) {
  if (event) {
    event.stopPropagation();
  }

  // phase becomes await next client => after player makes a choice/follow up dialogue finishes
  if (phase === "awaitNextClient") {
    hideNextClientButton();
    moveToNextCharacter();
    return;
  }

  // need to click "next" button so it transitions to next character
  if (phase !== "transition") {
    return;
  }

  hideNextClientButton();
  startCharacter();
}

function exitToMenu(event) {
  if (event) {
    event.stopPropagation();
  }

  window.location.href = "menu.html";
}

// DOMContentLoaded waits until all html elements exist
document.addEventListener("DOMContentLoaded", function () {
  // makes entire game clickable
  processData();
  document.getElementById("game").addEventListener("click", startStep);
  hideChoiceButtons();
  hideNextClientButton();
  const playAgainBtn = document.getElementById("play-again-btn");
  if (playAgainBtn) {
    playAgainBtn.addEventListener("click", restartGame);
  }
  startCharacter();
});
// whole thing: startCharacter() -> startStep() -> showChoiceButtons() -> choose() ->
// startStep() (follow-up loop) -> awaitNextClient -> moveToNextCharacter() ->
// repeat until all charac are done -> showEndScreen -> restartGame()
var Data = [];


function saveData(){
    const usernameInput = document.forms["therapist-form"]["username"];
    const enteredUsername = usernameInput.value.trim();

    if (!isValidUsername(enteredUsername)) {
        usernameInput.reportValidity();
        return;
    }

    localStorage.setItem("savedUsername", enteredUsername);
    updateHomeGreeting(enteredUsername);
    console.log("Username saved:", enteredUsername);
}

function isValidUsername(value) {
    return /^[A-Za-z0-9_]+$/.test(value);
}

function updateHomeGreeting(savedUsername) {
    const greeting = document.getElementById("home-greeting");
    if (!greeting) {
        return;
    }

    if (savedUsername) {
        greeting.innerText = `Welcome back, Dr. ${savedUsername}.`;
    } else {
        greeting.innerText = "";
    }
}

function initializeHomepage() {
    const usernameInput = document.getElementById("username");
    if (!usernameInput) {
        return;
    }

    const savedUsername = localStorage.getItem("savedUsername");
    if (savedUsername && isValidUsername(savedUsername)) {
        usernameInput.value = savedUsername;
        updateHomeGreeting(savedUsername);
    } else {
        updateHomeGreeting("");
    }
}

function deleteUsername() {
    localStorage.removeItem("savedUsername");
    updateHomeGreeting("");
}


function loadData() {
    let savedData = localStorage.getItem("Data");
    if(savedData) {
        Data = JSON.parse(savedData);
    }
}

function saveScoreData(){
     loadData();
   
    let playerName = username || "Anonymous"; 
    let savedscore = score;


    let Datas = {
        item: playerName,
        score: savedscore
    }

    Data.push(Datas);
   
    Data.sort(function(a, b) {
        return b.score - a.score;
    });
    Data = Data.slice(0, 5);
   
    localStorage.setItem("Data", JSON.stringify(Data));

    let savedData = JSON.parse(localStorage.getItem("Data"));

    console.log("LEADERBOARD:");
    for(let i = 0; i < savedData.length; i++){
        console.log(`${i+1}. ${savedData[i].item}: ${savedData[i].score}`);
    }
    const leaderboard = document.getElementById("leaderboard");
    if (leaderboard) {
        leaderboard.innerText = "LEADERBOARD:\n" + savedData.map((entry, index) => `${index + 1}. ${entry.item}: ${entry.score}`).join("\n");
    }
}



function processData() {
    const trueName = PARAMS.get("username");
    if (trueName) {
        username = trueName;
    } else {
        let savedUsername = localStorage.getItem("savedUsername");
        if(savedUsername) {
            username = savedUsername;
        } else {
            username = "Anonymous";
        }
    }
    console.log("Current username:", username);
}

document.addEventListener("DOMContentLoaded", function () {
    loadData();
    processData();
    initializeHomepage();

});
