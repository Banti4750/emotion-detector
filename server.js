const { category } = require("lang-categoriser")();

const diaryEntries = [
    // Joy
    "Today was unexpectedly beautiful. I finished my tasks early, so I went for a long walk. The weather was perfect, and even small things felt meaningful. I laughed more than usual, talked to a friend I missed, and ended the day feeling light and grateful. It’s rare to feel this calm and joyful, but I hope this mood continues tomorrow.",

    // Sad
    "I tried to keep myself busy today, but the sadness kept coming back in waves. I don’t know why it felt heavier than usual. Even simple tasks drained me. I wanted to talk to someone, but I didn’t want to burden anyone. I hope tomorrow feels a little kinder, because today felt like walking with a weight tied to my chest.",

    // Angry
    "Today tested my patience more than I expected. Every plan I made fell apart, and people kept interrupting or criticizing me. I tried staying calm, but by evening I felt completely burned out. I hate feeling this irritated, but holding everything in made it worse. Maybe tomorrow I’ll find a better way to deal with this frustration.",

    // Anxious
    "I spent most of today feeling nervous for reasons I can’t fully explain. My mind kept jumping to worst-case scenarios, even for small things. I tried deep breathing and distractions, but the anxiety stayed with me like a shadow. I just want one day where I can relax without overthinking everything.",

    // Excited
    "Today felt energizing. I finally made progress on something I’ve been planning for weeks. Everything aligned—the ideas, the time, the motivation. It reminded me that I’m capable of more than I think. I’m excited to continue tomorrow and see how far this momentum takes me.",

    // Lonely
    "Even though I was surrounded by people today, I felt strangely disconnected. Everyone seemed busy with their own lives, and I didn’t want to interrupt them. I kept wishing someone would ask how I was doing. I guess I just miss feeling understood. Hopefully I can reach out to someone tomorrow.",

    // Hopeful
    "Today gave me a small spark of hope. A few things went right, and it reminded me that progress doesn’t have to be huge to matter. I felt more optimistic than I have in weeks. Maybe things are slowly turning around, and I’m trying not to expect too much.",

    // Lost / Confused
    "I spent most of today feeling unsure about everything. My plans, my goals, even my decisions felt blurry. I kept second-guessing myself and wondering if I’m moving in the right direction at all. It’s exhausting to feel this lost, but I’m trying to trust that clarity will come eventually.",

    // Peaceful
    "Today was peaceful and exactly what I needed. I took a slow morning, made my favorite breakfast, and didn’t force myself into anything stressful. I listened to music, cleaned a little, and let my mind rest. Nothing extraordinary happened, but the calmness felt refreshing.",

    // Overwhelmed
    "Today felt like too much. Each task demanded more attention than I had, and the deadlines kept piling up. I tried staying organized, but my mind felt scattered. Even small decisions felt heavy. I hope tomorrow gives me space to breathe and reset."
];

(async () => {
    console.log("Running emotion detection on all diary entries...\n");

    for (let i = 0; i < diaryEntries.length; i++) {
        const entry = diaryEntries[i];
        const result = await category(entry);

        console.log(`Diary Entry ${i + 1}:`);
        console.log("Text:", entry.substring(0, 120) + "..."); // preview
        console.log("Emotion Scores:", result.scores);
        console.log("------------------------------------------------------\n");
    }
})();
