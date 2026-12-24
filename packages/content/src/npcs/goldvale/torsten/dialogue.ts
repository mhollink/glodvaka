import type { DialogueDefinition } from "@glodvaka/domain";
import { questStartRequirements } from "../../../quests/quest-start-requirements";
import { aShieldForTheRoad } from "../../../quests/tutorials/004-a-shield-for-the-road";

export const torstenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Mind the sparks. If you have come to admire the forge, do it from the other side of the anvil.",
      choices: [
        {
          text: "Eirikr taught me to make tools. Can you teach me to make armour?",
          nextNodeId: "first-armour",
          requirements: questStartRequirements(aShieldForTheRoad),
        },
        { text: "What do you forge here?", nextNodeId: "forge" },
        { text: "Why did you choose Riverbend?", nextNodeId: "riverbend" },
        {
          text: "Could you remind me about the equipment?",
          nextNodeId: "first-armour-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-shield-for-the-road",
              status: "active",
            },
          ],
        },
        {
          text: "I've made the gear and put in some practice.",
          nextNodeId: "first-armour-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-shield-for-the-road" },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    forge: {
      text:
        "Tools, blades and whatever else the village needs. A blade that bends on the first strike is " +
        "worth less than the ore it was made from.",
      choices: [
        { text: "Where do you get your ore?", nextNodeId: "ore" },
        { text: "What makes a good weapon?", nextNodeId: "weapon" },
      ],
    },

    ore: {
      text:
        "There is copper and zinc near Eldenvik and you can find iron in the quarry to the north. " +
        "Goldvale has enough to teach a young smith the basics. However, for the rarer metals, you will" +
        " eventually need to look farther afield.",
      choices: [
        { text: "What about Ironridge?", nextNodeId: "ironridge" },
        { text: "Can I learn smithing here?", nextNodeId: "learning" },
      ],
    },

    ironridge: {
      text:
        "The smiths of Ironridge boast that their mountains hold the finest metals in the world. They " +
        "may be right. I have seen impressive work from Stonehelm, though metal alone never made a " +
        "master.",
      choices: [
        { text: "Can I learn smithing here?", nextNodeId: "learning" },
        { text: "I hope to visit someday.", nextNodeId: "farewell" },
      ],
    },

    learning: {
      text:
        "Start by gathering ore from the Copper Mine. You can use this forge of mine to work it into " +
        "weapons and tools. Learn what each metal asks of you. There is no shame in making simple " +
        "things well before attempting anything grand.",
      choices: [
        { text: "Can you make gathering tools?", nextNodeId: "tools" },
        {
          text: "I have made my own tools. What should I learn next?",
          nextNodeId: "first-armour",
          requirements: questStartRequirements(aShieldForTheRoad),
        },
        { text: "I will practise.", nextNodeId: "farewell" },
      ],
    },

    weapon: {
      text:
        "A weapon must suit the hand that wields it. Heavy steel is no comfort to someone who lacks the" +
        " strength to use it.",
      choices: [
        { text: "What about some simple tools?", nextNodeId: "tools" },
        {
          text: "Eirikr helped me make some tools. Could you teach me to make armour?",
          nextNodeId: "first-armour",
          requirements: questStartRequirements(aShieldForTheRoad),
        },
        {
          text: "I'm glad I learned to make my own gear.",
          nextNodeId: "first-armour-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-shield-for-the-road",
              status: "completed",
            },
          ],
        },
        { text: "I should speak to Ragnar.", nextNodeId: "farewell" },
      ],
    },

    tools: {
      text:
        "Metal is only part of a good tool. For handles and fittings, speak to Eirikr at the workshop in" +
        " Oakridge. He notices faults that even I miss, though you need not tell him I said that.",
      choices: [
        { text: "Where does he get his timber?", nextNodeId: "timber" },
        { text: "I will visit him.", nextNodeId: "farewell" },
      ],
    },

    timber: {
      text:
        "The woods near Oakridge, usually. Sigrid knows which wood is worth working and which belongs " +
        "in the fire. Between the sawmill and workshop in Oakridge, you will learn why a good tool " +
        "takes more than one craft.",
      choices: [{ text: "Thank you.", nextNodeId: "farewell" }],
    },

    riverbend: {
      text:
        "The river brings water, and the roads bring work. The sound of the hammer has been part of " +
        "Riverbend for as long as I remember. I intend to keep it that way.",
      choices: [
        { text: "What do you forge here?", nextNodeId: "forge" },
        { text: "I will leave you to your work.", nextNodeId: "farewell" },
      ],
    },

    "first-armour-bold": {
      text: "Aye, and something that can swing back. Keep your feet on the ground and food in your pack. Make the gear first. I won't have you testing a sword that still lives in an ore vein.",
      choices: [
        {
          text: "I'll start at the forge.",
          nextNodeId: "first-armour-agreed",
          requirements: questStartRequirements(aShieldForTheRoad),
        },
        { text: "I should prepare first.", nextNodeId: "farewell" },
      ],
    },

    "next-ragnar": {
      text:
        "You've learned the foundations of an honest smith's craft. There is still much to discover, " +
        "but knowing how to make a weapon is only half the journey. Speak to Ragnar in Eldenvik. " +
        "He may have better use for that blade than the chickens did.",
      choices: [
        { text: "I'll see what he needs.", nextNodeId: "farewell" },
        { text: "Thanks for everything, Torsten.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Work carefully. You cannot hammer a mistake back into ore.",
      choices: [],
    },

    "first-armour": {
      text:
        "Good. A steady hand on a hammer is a start. But if you're planning to leave the farms, a sword" +
        " alone won't keep your skull intact. I've seen too many young fighters learn that lesson the " +
        "painful way.",
      choices: [
        {
          text: "What would you have me make?",
          nextNodeId: "first-armour-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "first-armour-questions": {
      text:
        "Because they teach you how to swing and defend without leaving me to explain to Astrid why I " +
        "sent another fool to fight a bear. Start small. Ragnar can give you sound advice once you're " +
        "ready for more.",
      choices: [
        {
          text: "All right. I'll start at the forge.",
          nextNodeId: "first-armour-agreed",
          requirements: questStartRequirements(aShieldForTheRoad),
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "first-armour-request": {
      text:
        "Forge a brass sword, an open helm, a mail shirt and a pair of mail leggings here in Riverbend. " +
        "Then make a birch shield at Oakridge's workshop. Once your gear is ready, equip it at a bank " +
        "and try your hand against ten chickens at Sunfield Farm. Better a pecked ankle than a wolf at your throat.",
      choices: [
        {
          text: "I'll make the gear myself.",
          nextNodeId: "first-armour-agreed",
          requirements: questStartRequirements(aShieldForTheRoad),
        },
        {
          text: "Why chickens of all things?",
          nextNodeId: "first-armour-questions",
        },
        {
          text: "Finally, something I can swing at.",
          nextNodeId: "first-armour-bold",
        },
        {
          text: "I should get some more practice at the forge first.",
          nextNodeId: "farewell",
        },
      ],
    },

    "first-armour-agreed": {
      text:
        "That's the spirit. Start at the forge, not the battlefield. Make the sword, helm and mail armour first; " +
        "the shield comes next. Keep enough food with you when you finally leave town.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "a-shield-for-the-road" }],
    },

    "first-armour-advice": {
      text:
        "You'll need eleven brass ingots for your sword, helm, mail shirt and leggings. The shield needs " +
        "three birch planks at Oakridge. When everything is made, equip your gear at a bank before " +
        "going after the chickens. The equipment is yours to keep.",
      choices: [
        {
          text: "Which part should I make first?",
          nextNodeId: "first-armour-forge-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "a-shield-for-the-road",
              stageId: "forge",
            },
          ],
        },
        {
          text: "How should I make the shield?",
          nextNodeId: "first-armour-shield-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "a-shield-for-the-road",
              stageId: "shield",
            },
          ],
        },
        {
          text: "Where should I practise with my equipment?",
          nextNodeId: "first-armour-practice-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "a-shield-for-the-road",
              stageId: "practice",
            },
          ],
        },
        {
          text: "I've made the gear and put in some practice.",
          nextNodeId: "first-armour-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-shield-for-the-road" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "first-armour-settled": {
      text:
        "Good. You know how to make a blade, protect yourself and use the gear in a fight. Keep what " +
        "you make and repair your mistakes in the workshop rather than learning them on the road. A " +
        "weapon you understand is worth more than a fine blade you have never used.",
      choices: [
        {
          text: "What should I do before taking on bigger foes?",
          nextNodeId: "next-ragnar",
        },
        {
          text: "Those chickens won't be telling the tale.",
          nextNodeId: "next-ragnar",
        },
        { text: "Thanks for the lesson.", nextNodeId: "farewell" },
      ],
      onEnter: [{ kind: "complete-quest", questId: "a-shield-for-the-road" }],
    },

    "first-armour-afterwards": {
      text:
        "A smith's first useful armour is something to remember. Not because it is beautiful, but " +
        "because you know every strike that went into it. You'll do better still with the next metal.",
      choices: [
        {
          text: "Where should I put my new equipment to use?",
          nextNodeId: "next-ragnar",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "not-started",
            },
          ],
        },
        { text: "Until next time.", nextNodeId: "farewell" },
      ],
    },

    "first-armour-forge-guidance": {
      text:
        "Come to the Riverbend forge with eleven brass ingots. Make a sword, an open helm, a mail shirt " +
        "and a pair of mail leggings. The work takes patience, but the road is no place to discover " +
        "where you have left yourself unprotected.",
      choices: [
        { text: "I understand.", nextNodeId: "first-armour-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "first-armour-shield-guidance": {
      text:
        "Saw birch logs into three planks, then shape them into a shield at Oakridge's workshop. " +
        "After that, take your gear to a bank and put it on.",
      choices: [
        { text: "I understand.", nextNodeId: "first-armour-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "first-armour-practice-guidance": {
      text:
        "Sunfield Farm. Ten chickens will give you an idea of your first fights. Take food and use only" +
        " the equipment you have the skill to wield.",
      choices: [
        { text: "I understand.", nextNodeId: "first-armour-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
