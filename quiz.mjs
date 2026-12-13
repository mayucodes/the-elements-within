export const elements = {
  water: {
    nation: "Water Tribe",
    gift: "Reading the room",
    story:
      "You notice who stopped laughing halfway through a joke. Later, when everyone else has gone to bed, you put the kettle on and leave a seat beside you.",
    snag: "When someone you love goes quiet, you can spend hours trying to guess what you did wrong.",
    practice: "Ask what they need before taking on the whole problem.",
    influence:
      "You know when to soften your approach so someone else can speak.",
  },
  earth: {
    nation: "Earth Kingdom",
    gift: "Holding steady",
    story:
      "When the road washes out, you’re already counting bedrolls. People trust you with the unglamorous parts of an adventure because you remember the details that get everyone home.",
    snag: "A last-minute change can feel like a dismissal of all the work you put in.",
    practice: "Pick one part of the plan someone else can change.",
    influence: "You turn good intentions into a promise people can count on.",
  },
  fire: {
    nation: "Fire Nation",
    gift: "Going first",
    story:
      "You’ll be the first to step onto an empty dance floor, especially if a friend is waiting for someone else to look ridiculous first. Courage gets a little easier around you.",
    snag: "Silence after you share a big idea can feel like rejection.",
    practice: "Leave a beat for the quietest person to think before you move.",
    influence:
      "When a decision gets uncomfortable, you’re willing to say it out loud.",
  },
  air: {
    nation: "Air Nomads",
    gift: "Finding another way",
    story:
      "Everyone is arguing over who gets the last seat on the ferry. You’ve wandered down the pier and found a fisherman who could use a few extra hands on the crossing.",
    snag: "When a conversation starts to feel like a trap, even a terrible joke can look like an exit.",
    practice: "Stay for one more question before changing the subject.",
    influence: "You spot choices that other people have already ruled out.",
  },
};

// Each scene offers one choice per element. Keep the order varied.
export const scenes = [
  [
    "Ba Sing Se",
    "A cabbage cart tips over in a crowded market. The merchant looks ready to cry. What do you do first?",
    {
      earth: "Brace the cart and see what broke.",
      water: "Sit beside him and ask how bad the day’s been.",
      air: "Get the kids to race after the runaway cabbages.",
      fire: "Call out to the crowd to clear a path.",
    },
  ],
  [
    "Kyoshi Island",
    "Your closest friend wins the place you both wanted. They turn to you, beaming.",
    {
      fire: "Congratulate them and ask for a rematch next year.",
      air: "Suggest a ridiculous victory lap around the island.",
      water: "Give them the hug you’d have wanted.",
      earth: "Hand them the training notes you promised them.",
    },
  ],
  [
    "Southern Water Tribe",
    "The last boat leaves at dawn. A letter from home asks you to stay another week.",
    {
      water: "Wake the sender and ask what they left out.",
      earth: "Check who’s counting on you at the other end.",
      fire: "Tell your family why this trip matters to you.",
      air: "Find out if anyone at home wants to come along.",
    },
  ],
  [
    "Omashu",
    "A delivery chute sends you a parcel addressed to someone who moved away years ago.",
    {
      air: "Follow the old address. Someone there might know a story.",
      fire: "Take it straight to the head of the mail service.",
      earth: "Check the forwarding records at the depot.",
      water: "Ask the neighbours who still keeps in touch.",
    },
  ],
  [
    "Western Air Temple",
    "Your teacher leaves you a free afternoon. What will you remember about it years later?",
    {
      water: "A conversation with someone who rarely opens up.",
      fire: "Finally landing the move I kept getting wrong.",
      air: "The view from a staircase I wasn’t meant to climb.",
      earth: "The sound of a bell I managed to repair.",
    },
  ],
  [
    "Ember Island",
    "A theatre troupe makes a joke out of a story you told in confidence. Your friends are laughing.",
    {
      earth: "Wait by the stage door for an explanation.",
      air: "Walk out and take the long way back along the beach.",
      fire: "Stand up and tell them whose story it is.",
      water: "Tell the friend beside me why it hurts.",
    },
  ],
  [
    "The Si Wong Desert",
    "Your guide admits you’ve walked in a circle. Everyone looks at you.",
    {
      air: "Ask what landmarks we’d see from higher ground.",
      water: "Give the guide a moment away from the group.",
      earth: "Check our water and mark where we are.",
      fire: "Take charge of getting everyone into shade.",
    },
  ],
  [
    "The Jasmine Dragon",
    "You’re closing up when two old rivals walk in. There’s only one table left.",
    {
      fire: "Offer them the table together and see who blinks.",
      earth: "Bring a second table out from the back.",
      water: "Ask each of them privately if they’d like to stay.",
      air: "Make it a tasting night and seat everyone at the counter.",
    },
  ],
  [
    "Northern Water Tribe",
    "A spirit offers to give you back one thing you’ve lost. What do you ask for?",
    {
      earth: "A place that felt like home.",
      fire: "A chance I was too afraid to take.",
      water: "One more evening with someone I miss.",
      air: "The feeling of going somewhere for the first time.",
    },
  ],
  [
    "The ferry home",
    "Your travelling companions have fallen asleep. What do you write on the last page of your journal?",
    {
      air: "A map of the places we missed.",
      water: "The little things I’ll miss about each of them.",
      fire: "A dare for the person I’ll be next year.",
      earth: "What I’d pack if I did it all again.",
    },
  ],
];

export function rank(answers) {
  const counts = new Map();
  for (const key of answers) {
    if (!Object.hasOwn(elements, key)) throw new RangeError("Unknown element");
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  // A tie favours the most recent choice. Never invent a secondary affinity.
  return Object.keys(elements)
    .map((key) => ({ key, count: counts.get(key) ?? 0 }))
    .sort(
      (a, b) =>
        b.count - a.count ||
        answers.lastIndexOf(b.key) - answers.lastIndexOf(a.key),
    );
}
