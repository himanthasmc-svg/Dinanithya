import { MantraItem } from "./mantrasData";
import { YOGINI_64_STANZAS, YOGINI_64_KANNADA_TEXT } from "./yogini64Data";

const SHAKTIPEETHA_52_PHALA: Record<number, { kn: string; en: string }> = {
  1: {
    kn: "ಬ್ರಹ್ಮರಂಧ್ರ ಜಾಗೃತಿ, ತಲೆ-ಮಾನಸಿಕ ವ್ಯಾಧಿ ಶಮನ, ಪೂರ್ವಜನ್ಮದ ದುರಿತ ನಿವಾರಣೆ ಮತ್ತು ನಿರ್ಭಯ ರಕ್ಷಣೆ ಲಭಿಸುತ್ತದೆ.",
    en: "Awakens higher crown consciousness, relieves mental distress, dissolves past karmic stains, and grants fearless protection.",
  },
  2: {
    kn: "ದಿವ್ಯದೃಷ್ಟಿ, ನೇತ್ರಾರೋಗ್ಯ, ಶತ್ರುಬಾಧೆ ನಿವಾರಣೆ ಮತ್ತು ಅಸತ್ಯ-ಅನ್ಯಾಯದ ಮೇಲೆ ನಿಶ್ಚಿತ ವಿಜಯ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Blesses eyesight and inner discernment, removes adversity, and grants decisive triumph over negative forces.",
  },
  3: {
    kn: "ಪ್ರಾಣಶಕ್ತಿ ವೃದ್ಧಿ, ಶ್ವಾಸಕೋಶ-ಆರೋಗ್ಯ ಬಲ, ಜೀವನದಲ್ಲಿ ಸುಗಂಧದಂತಹ ಕೀರ್ತಿ ಮತ್ತು ಅಖಂಡ ಸೌಭಾಗ್ಯ ಲಭಿಸುತ್ತದೆ.",
    en: "Strengthens vital breath and respiratory wellbeing while attracting good reputation and enduring fortune.",
  },
  4: {
    kn: "ವಾಕ್ಶುದ್ಧಿ, ಕಂಠಾರೋಗ್ಯ, ಮೋಹ-ಮಾಯಾ ನಿವಾರಣೆ ಮತ್ತು ಶಿವ-ಶಕ್ತಿ ಐಕ್ಯದ ಪರಮ ಮೋಕ್ಷ ಅನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
    en: "Purifies speech and throat vitality, lifts worldly illusions, and guides the devotee toward supreme liberation.",
  },
  5: {
    kn: "ವಾಕ್ಸಿದ್ಧಿ, ಅಸಾಧ್ಯ ಕಾರ್ಯಗಳ ಸಿದ್ಧಿ, ಪಾಪದಹನ ಮತ್ತು ಅಗ್ನಿಜ್ವಾಲೆಯಂತಹ ದಿವ್ಯ ತೇಜಸ್ಸು ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Confers potent truthful speech (Vak-Siddhi), fulfillment of cherished vows, purification, and radiant energy.",
  },
  6: {
    kn: "ಮಾತೃವಾತ್ಸಲ್ಯ, ಕುಟುಂಬ ಪೋಷಣೆ, ಸಂತಾನ ಕ್ಷೇಮ ಮತ್ತು ಭಯಮುಕ್ತ ಶಾಂತಿ-ಸಮೃದ್ಧಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Bestows nurturing maternal grace, family wellbeing, protection of children, and steady household prosperity.",
  },
  7: {
    kn: "ಹೃದಯಾರೋಗ್ಯ, ದೀರ್ಘಕಾಲದ ವ್ಯಾಧಿ ನಿವಾರಣೆ, ಭಾವನಾತ್ಮಕ ಶುದ್ಧತೆ ಮತ್ತು ಜೀವನ ಸಂಗ್ರಾಮದಲ್ಲಿ ವಿಜಯ ಲಭಿಸುತ್ತದೆ.",
    en: "Promotes heart health, recovery from stubborn ailments, emotional purity, and victory over hardship.",
  },
  8: {
    kn: "ಸಾಧನಾ ಸ್ಥಿರತೆ, ಯೋಗಸಿದ್ಧಿ, ಚಲನಶಕ್ತಿ-ಆರೋಗ್ಯ ಬಲ ಮತ್ತು ಕಠಿಣ ಅಡ್ಡಿಗಳನ್ನು ದಾಟುವ ಆತ್ಮಬಲ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Grants steady yogic progress, strong physical mobility, and deep spiritual resilience through life's trials.",
  },
  9: {
    kn: "ಸಕಲ ಕರ್ಮಸಿದ್ಧಿ, ಉದ್ಯೋಗ-ಕೌಶಲ್ಯ ವೃದ್ಧಿ, ಚಿತ್ತಶುದ್ಧಿ ಮತ್ತು ಶಿವ-ಶಕ್ತಿ ಸಾಯುಜ್ಯ ಅನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
    en: "Blesses righteous work and skilled action with success, mental purity, and serene closeness to the Divine.",
  },
  10: {
    kn: "ಪಿತೃದೋಷ ನಿವಾರಣೆ, ಪಿತೃಮೋಕ್ಷ, ಉದರ-ನಾಭಿ ಪ್ರಾಣಬಲ ಮತ್ತು ಕುಟುಂಬದಲ್ಲಿ ನಿರ್ಮಲ ಕಲ್ಯಾಣ ನೆಲೆಸುತ್ತದೆ.",
    en: "Pacifies ancestral karmic debts, strengthens core pranic vitality, and brings spotless wellbeing to the lineage.",
  },
  11: {
    kn: "ದುಷ್ಟಭಯ ನಿವಾರಣೆ, ಗೃಹಶಾಂತಿ, ವೈಷ್ಣವ-ಶಕ್ತಿ ಕೃಪೆ ಮತ್ತು ಸಂಸಾರ ಬಂಧನದಿಂದ ಮುಕ್ತಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Dispels fear and hostility, harmonizes the home, and opens the path of devotion and liberation.",
  },
  12: {
    kn: "ಬಾಹುಬಲ, ಕಾರ್ಯದಕ್ಷತೆ, ಆರ್ಥಿಕ ಸಮೃದ್ಧಿ ಮತ್ತು ಭಯರಹಿತ ಆತ್ಮವಿಶ್ವಾಸ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Bestows strength in action, material abundance, steady resourcefulness, and fearless self-confidence.",
  },
  13: {
    kn: "ವಿವಾಹ, ಗೃಹಪ್ರವೇಶ ಮೊದಲಾದ ಸಕಲ ಮಂಗಳಕಾರ್ಯಗಳ ಸಿದ್ಧಿ ಮತ್ತು ಕುಟುಂಬದಲ್ಲಿ ಸುಮಂಗಲ್ಯ ಶ್ರೇಯಸ್ಸು ಲಭಿಸುತ್ತದೆ.",
    en: "Removes delays in auspicious ceremonies such as marriage and bestows lasting household harmony and fortune.",
  },
  14: {
    kn: "ಶ್ರೀವಿದ್ಯಾ ಅನುಗ್ರಹ, ರಾಜಸೌಭಾಗ್ಯ, ಸೌಂದರ್ಯ, ಕೀರ್ತಿ ಮತ್ತು ಅಷ್ಟೈಶ್ವರ್ಯ ಸಿದ್ಧಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Awakens Sri Vidya grace, inner beauty, royal fortune, acclaim, and all-round spiritual and material abundance.",
  },
  15: {
    kn: "ಕಲಿಯುಗದ ದೋಷ ನಿವಾರಣೆ, ಧೈರ್ಯ-ಪರಾಕ್ರಮ, ಶತ್ರುಜಯ ಮತ್ತು ಅಚಲ ಭಕ್ತಿ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Protects from Kali Yuga negativities, infuses valor and determination, and deepens unshakable devotion.",
  },
  16: {
    kn: "ಮಾನಸಿಕ ಉದ್ವೇಗ-ಶೋಕ ನಿವಾರಣೆ, ದೈಹಿಕ ಚೈತನ್ಯ, ಪ್ರಯಾಣ ಕ್ಷೇಮ ಮತ್ತು ಅಂತರಂಗ ಶಾಂತಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Relieves grief and mental restlessness, restores physical energy, safeguards journeys, and grants calm strength.",
  },
  17: {
    kn: "ಸೃಷ್ಟಿಶಕ್ತಿ ಜಾಗೃತಿ, ಸಂತಾನ ಭಾಗ್ಯ, ಸಕಲ ಸತ್ಸಂಕಲ್ಪ ಪೂರ್ಣತೆ ಮತ್ತು ಅಪಾರ ತಂತ್ರ-ಶಕ್ತಿ ಅನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
    en: "Awakens creative vitality, blesses family continuity, fulfills noble vows, and ignites inner Shakti.",
  },
  18: {
    kn: "ಅನ್ನ-ಧಾನ್ಯ ಸಮೃದ್ಧಿ, ಜೀವನದಲ್ಲಿ ದೃಢ ಆಧಾರ, ಭೂಮಿ-ಸಂಪತ್ತು ರಕ್ಷಣೆ ಮತ್ತು ಸಕಲ ಜೀವರ ಪೋಷಣೆ ಲಭಿಸುತ್ತದೆ.",
    en: "Ensures steady sustenance, firm grounding in life, protection of livelihood, and nourishing abundance.",
  },
  19: {
    kn: "ಕಾಲಭಯ, ಅಕಾಲಿಕ ಆಪತ್ತು, ಶತ್ರುಬಾಧೆ ಮತ್ತು ಕರ್ಮಬಂಧನ ನಾಶವಾಗಿ ಪರಮ ಅಭಯ ರಕ್ಷಣೆ ಲಭಿಸುತ್ತದೆ.",
    en: "Destroys fear of misfortune, hostility, and karmic bondage, surrounding the devotee with supreme protection.",
  },
  20: {
    kn: "ಸಕಲ ಪಾಪಕ್ಷಯ, ಬುದ್ಧಿ-ಕೌಶಲ್ಯ ವೃದ್ಧಿ, ಧರ್ಮಜ್ಞಾನ ಮತ್ತು ತ್ರಿವೇಣಿ ಸಂಗಮದ ಪುಣ್ಯಫಲ ಲಭಿಸುತ್ತದೆ.",
    en: "Washes away accumulated karmic stains, sharpens skill and wisdom, and bestows sacred spiritual merit.",
  },
  21: {
    kn: "ನ್ಯಾಯಯುತ ಸ್ಪರ್ಧೆ, ಉದ್ಯೋಗ ಮತ್ತು ಜೀವನ ಹೋರಾಟಗಳಲ್ಲಿ ಅಚಲ ದೃಢತೆ ಹಾಗೂ ನಿಶ್ಚಿತ ವಿಜಯ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Confers steadfast resolve and assured victory in righteous competitions, career goals, and life challenges.",
  },
  22: {
    kn: "ಉನ್ನತ ಪದವಿ, ರಾಜಯೋಗ, ಸಮಾಜದಲ್ಲಿ ಗೌರವ-ಕೀರ್ತಿ ಮತ್ತು ನಿರ್ಮಲ ವಿವೇಕ ಬುದ್ಧಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Bestows honor, leadership recognition, clarity of judgment, and sovereign grace in endeavors.",
  },
  23: {
    kn: "ಕರುಣಾ ಕಟಾಕ್ಷ, ಅನ್ನ-ವಿದ್ಯಾ ಸಮೃದ್ಧಿ, ಪಾಪವಿಮೋಚನೆ ಮತ್ತು ಅಂತ್ಯದಲ್ಲಿ ಕಾಶೀ ಮೋಕ್ಷ ಅನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
    en: "Invokes boundless maternal compassion, abundance, karmic purification, and the liberating grace of Kashi.",
  },
  24: {
    kn: "ತಪೋಬಲ, ಏಕಾಗ್ರತೆ, ದೃಢ ಬೆಂಬಲ, ನಿರ್ಮಲ ಭಕ್ತಿ ಮತ್ತು ಸಕಲ ಆಪತ್ತುಗಳಿಂದ ದೈವಿಕ ರಕ್ಷಣೆ ಲಭಿಸುತ್ತದೆ.",
    en: "Strengthens spiritual austerity, steadfast inner support, pure devotion, and protection against adversity.",
  },
  25: {
    kn: "ಧರ್ಮವಿಜಯ, ವಿವಾದ-ಸಂಕಷ್ಟ ನಿವಾರಣೆ, ದಾಂಪತ್ಯ ಸೌಭಾಗ್ಯ ಮತ್ತು ಸತ್ಯಮಾರ್ಗದಲ್ಲಿ ಅಚಲ ಸ್ಥೈರ್ಯ ಲಭಿಸುತ್ತದೆ.",
    en: "Grants triumph of Dharma, resolution of conflicts, auspicious family fortune, and unshakable courage.",
  },
  26: {
    kn: "ವೇದಜ್ಞಾನ, ಬುದ್ಧಿಪ್ರಕಾಶ, ವಿದ್ಯಾಭ್ಯಾಸದಲ್ಲಿ ಉನ್ನತಿ ಮತ್ತು ಹೃದಯದಲ್ಲಿ ನಿತ್ಯ ಆನಂದ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Illuminates the intellect with Vedic wisdom, academic clarity, creative mastery, and serene joy.",
  },
  27: {
    kn: "ಅಷ್ಟೈಶ್ವರ್ಯ, ಧನ-ಧಾನ್ಯ ವೃದ್ಧಿ, ದಾರಿದ್ರ್ಯ ನಿವಾರಣೆ ಮತ್ತು ಭಯಮುಕ್ತ ಸೌಭಾಗ್ಯ ಲಭಿಸುತ್ತದೆ.",
    en: "Dispels financial hardship and attracts eightfold prosperity, auspicious fortune, and peaceful abundance.",
  },
  28: {
    kn: "ದೇಹ-ಅಸ್ಥಿ ದೃಢತೆ, ಅಂತಃಶಕ್ತಿ ಜಾಗೃತಿ, ಪಾಪಶಮನ ಮತ್ತು ಜಗನ್ಮಾತೆಯ ಅಪಾರ ಕರುಣೆ ಲಭಿಸುತ್ತದೆ.",
    en: "Fortifies physical structure and inner resilience, purifies karma, and awakens compassionate spiritual strength.",
  },
  29: {
    kn: "ದಾರಿದ್ರ್ಯ, ದುಃಖ ಮತ್ತು ದೀರ್ಘಕಾಲದ ಅಡೆತಡೆಗಳು ದೂರವಾಗಿ ಅಚಲ ಧೈರ್ಯ ಹಾಗೂ ಆರ್ಥಿಕ ಚೇತರಿಕೆ ಲಭಿಸುತ್ತದೆ.",
    en: "Removes chronic sorrow, scarcity, and persistent obstacles while restoring courage and steady recovery.",
  },
  30: {
    kn: "ಮನಸ್ಸಿನ ಪಾವಿತ್ರ್ಯ, ನಿರಂತರ ಶುಭಪ್ರವಾಹ, ಕೃಷಿ-ವ್ಯಾಪಾರ ವೃದ್ಧಿ ಮತ್ತು ಗೃಹದಲ್ಲಿ ಸಮೃದ್ಧಿ ನೆಲೆಸುತ್ತದೆ.",
    en: "Blesses the mind with river-like purity and attracts a steady flow of prosperity in work and home.",
  },
  31: {
    kn: "ವಿದ್ಯೆ, ಸಂಗೀತ, ಕಲೆ, ವಾಕ್ಚಾತುರ್ಯ ಮತ್ತು ಶರಣಾಗತ ಭಕ್ತರಿಗೆ ತಕ್ಷಣ ದೈವಿಕ ರಕ್ಷಣೆ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Grants excellence in education, music, arts, and eloquence alongside swift refuge for the devoted.",
  },
  32: {
    kn: "ವಿವಾಹ ವಿಘ್ನ ನಿವಾರಣೆ, ದಾಂಪತ್ಯ ಪ್ರೇಮ, ಅಖಂಡ ಸೌಭಾಗ್ಯ ಮತ್ತು ಕೃಷ್ಣ-ಶಕ್ತಿ ಪ್ರೇಮಭಕ್ತಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Removes obstacles to auspicious marriage, deepens marital harmony, and awakens pure loving devotion.",
  },
  33: {
    kn: "ತ್ರಿಮೂರ್ತಿ ಐಕ್ಯ ಕೃಪೆಯಿಂದ ಪಾಪಶುದ್ಧಿ, ಆರೋಗ್ಯ, ದೋಷನಿವಾರಣೆ ಮತ್ತು ಪರಮ ಮನಃಶಾಂತಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Invokes unified grace to wash away karmic blemishes, restore health, and establish profound peace.",
  },
  34: {
    kn: "ದುಷ್ಟಶಕ್ತಿ, ದೃಷ್ಟಿದೋಷ ಮತ್ತು ಋಣಬಾಧೆ ನಿವಾರಣೆಯಾಗಿ ಭೂಸಂಪತ್ತು ಹಾಗೂ ಅಪಾರ ಅಭಯ ಲಭಿಸುತ್ತದೆ.",
    en: "Wards off negativity, evil eye, and debt while protecting property and granting fearless strength.",
  },
  35: {
    kn: "ತಪಸ್ಸಿದ್ಧಿ, ಧ್ಯಾನದಲ್ಲಿ ಸ್ಥಿರತೆ, ಅಪೂರ್ಣ ಕಾರ್ಯಗಳ ಪೂರ್ಣತೆ ಮತ್ತು ಅಂತರಂಗ ಶಾಂತಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Deepens steadfast devotion and meditation, bringing spiritual aspiration and pending efforts to fulfillment.",
  },
  36: {
    kn: "ಜ್ಯೋತಿರ್ಲಿಂಗ-ಶಕ್ತಿಪೀಠ ಸಂಗಮದ ಕೃಪೆಯಿಂದ ಸಕಲ ಗ್ರಹದೋಷ ಶಾಂತಿ, ದಾಂಪತ್ಯ ಶ್ರೇಯಸ್ಸು ಮತ್ತು ಮೋಕ್ಷಾನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
    en: "Conveys the combined blessing of Jyotirlinga and Shakti Peetha for planetary peace, harmony, and liberation.",
  },
  37: {
    kn: "ತೀವ್ರ ಭಯ-ಆಪತ್ತುಗಳಿಂದ ರಕ್ಷಣೆ, ಆಂತರಿಕ ಶಕ್ತಿ ಜಾಗೃತಿ ಮತ್ತು ಜೀವನದಲ್ಲಿ ಸಕಲ ಸಿದ್ಧಿ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Shields devotees from sudden danger and fear while awakening potent inner strength and accomplishment.",
  },
  38: {
    kn: "ಉದರಾರೋಗ್ಯ, ಪೋಷಣೆ, ಚಂದ್ರಬಲ, ಮನಃಪ್ರಸನ್ನತೆ ಮತ್ತು ಕುಟುಂಬದಲ್ಲಿ ಸುಖ-ಸಮೃದ್ಧಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Blesses digestive health, nourishment, lunar calmness, and serene material wellbeing.",
  },
  39: {
    kn: "ಸಕಲ ಕಾರ್ಯಸಿದ್ಧಿ, ರಾಜಗೌರವ, ಧೈರ್ಯ-ಪರಾಕ್ರಮ ಮತ್ತು ಮಹಾಕಾಳೀ-ಹರಸಿದ್ಧಿ ಮಾತೆಯ ನಿತ್ಯ ಅನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
    en: "Bestows assured success in noble undertakings, valor, honor, and the swift grace of Harsiddhi Mata.",
  },
  40: {
    kn: "ಸಂಕಷ್ಟ ನಿವಾರಣೆ, ದುಷ್ಟಬಾಧೆ ಮುಕ್ತಿ, ಕುಟುಂಬ ಸುರಕ್ಷತೆ ಮತ್ತು ಅಚಲ ಆತ್ಮಬಲ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Removes severe troubles and negative influences, granting strong family protection and steady resilience.",
  },
  41: {
    kn: "ಗೃಹದಲ್ಲಿ ಐಶ್ವರ್ಯ, ಸೌಂದರ್ಯ, ಸೌಹಾರ್ದ ಮತ್ತು ಗೋದಾವರಿ ತೀರದ ಪವಿತ್ರ ಶಾಂತಿ-ಪುಣ್ಯ ಲಭಿಸುತ್ತದೆ.",
    en: "Attracts abundance, grace, harmonious relationships, and deep inner serenity.",
  },
  42: {
    kn: "ದೀರ್ಘಾಯುಷ್ಯ, ಕಠಿಣ ಕಾಲದಲ್ಲಿ ಸುರಕ್ಷಿತ ಆಶ್ರಯ, ಧೈರ್ಯ ಮತ್ತು ಶತ್ರುಗಳಿಂದ ರಕ್ಷಣೆ ಲಭಿಸುತ್ತದೆ.",
    en: "Confers longevity, safe refuge during difficult phases, quiet courage, and protection from harm.",
  },
  43: {
    kn: "ಚಿರಯೌವನೋತ್ಸಾಹ, ಸದ್ಬುದ್ಧಿ, ವಿದ್ಯಾವೃದ್ಧಿ ಮತ್ತು ಹೃದಯದಲ್ಲಿ ನಿರಂತರ ಆನಂದ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.",
    en: "Renews youthful energy, clear wisdom, joyful spirit, and steady progress in learning.",
  },
  44: {
    kn: "ಪಾತಿವ್ರತ್ಯ-ದಾಂಪತ್ಯ ಧರ್ಮ, ಕುಟುಂಬ ಸೌಹಾರ್ದ, ಭಕ್ತಿ ಮತ್ತು ಪರಮ ಆತ್ಮಜ್ಞಾನ ಲಭಿಸುತ್ತದೆ.",
    en: "Blesses family unity, faithful relationships, serene devotion, and higher spiritual wisdom.",
  },
  45: {
    kn: "ವಾಕ್ಶುದ್ಧಿ, ಕಂಠ-ಶ್ವಾಸ ಆರೋಗ್ಯ, ಸಂಗೀತ-ಮಂತ್ರ ಸಿದ್ಧಿ ಮತ್ತು ಯೋಗಾನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
    en: "Purifies voice and vocal health, enriches chanting and eloquence, and awakens yogic grace.",
  },
  46: {
    kn: "ಮಹಿಷಾಸುರಮರ್ದಿನೀ ಕೃಪೆಯಿಂದ ದುಷ್ಟಶಕ್ತಿ ನಾಶ, ರೋಗ-ಭಯ ಮುಕ್ತಿ, ಶ್ರವಣಜ್ಞಾನ ಮತ್ತು ಸಕಲ ವಿಜಯ ಲಭಿಸುತ್ತದೆ.",
    en: "Grants triumph over negativity and fear, receptive wisdom, protection, and victorious grace of Chamundeshwari.",
  },
  47: {
    kn: "ಆಜ್ಞಾಚಕ್ರ ಜಾಗೃತಿ, ಏಕಾಗ್ರತೆ, ಮನೋನಿಯಂತ್ರಣ ಮತ್ತು ಆಂತರಿಕ ಅರಿಷಡ್ವರ್ಗಗಳ ಮೇಲೆ ವಿಜಯ ಲಭಿಸುತ್ತದೆ.",
    en: "Awakens the Ajna brow center, granting mental mastery, deep concentration, and victory over inner restlessness.",
  },
  48: {
    kn: "ಹಸ್ತಕೌಶಲ್ಯ, ಉದ್ಯೋಗದಲ್ಲಿ ಯಶಸ್ಸು, ಸಮಾಜದಲ್ಲಿ ಕೀರ್ತಿ ಮತ್ತು ಸರ್ವದಿಕ್ಕುಗಳಿಂದ ರಕ್ಷಣೆ ಲಭಿಸುತ್ತದೆ.",
    en: "Blesses one's work and actions with renown, career success, and all-round divine protection.",
  },
  49: {
    kn: "ಹೃದಯವಿಕಾಸ, ಕರುಣೆ, ಮಧುರ ವಾಣಿ, ಸಂತೋಷ ಮತ್ತು ಸಕಲ ಸತ್ಸಂಕಲ್ಪಗಳ ಪೂರ್ಣತೆ ಲಭಿಸುತ್ತದೆ.",
    en: "Opens the heart to blossoming joy, gracious speech, compassion, and fulfillment of righteous wishes.",
  },
  50: {
    kn: "ಗೃಹದಲ್ಲಿ ನಿತ್ಯ ಸಂತೋಷ, ಶುಭಸಮಾಚಾರ, ಶಿವ-ಶಕ್ತಿ ಭಕ್ತಿ ಮತ್ತು ಸೌಭಾಗ್ಯ ವೃದ್ಧಿ ಲಭಿಸುತ್ತದೆ.",
    en: "Fills life with delight, auspicious tidings, heartfelt Shiva-Shakti devotion, and lasting good fortune.",
  },
  51: {
    kn: "ಸಕಲ ರೋಗನಿವಾರಣೆ, ದೃಷ್ಟಿದೋಷ ಪರಿಹಾರ, ಗ್ರಹಶಾಂತಿ ಮತ್ತು ಇಂದ್ರಾಕ್ಷೀ ದೇವಿಯ ದಿವ್ಯ ರಕ್ಷಾಕವಚ ಲಭಿಸುತ್ತದೆ.",
    en: "Promotes rapid healing from illness, neutralizes evil eye and planetary afflictions, and grants divine armor.",
  },
  52: {
    kn: "ಶ್ರೀ ವೀಸಾ ಯಂತ್ರದ ಮಹಾಶಕ್ತಿಯಿಂದ ಹೃದಯಶುದ್ಧಿ, ಅಖಂಡ ಸಮೃದ್ಧಿ, ಸಕಲ ಕಾರ್ಯಸಿದ್ಧಿ ಮತ್ತು ಪರಮ ಮೋಕ್ಷಾನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
    en: "Invokes the sacred Sri Visa Yantra's supreme grace for heart purity, enduring prosperity, accomplishment, and liberation.",
  },
};

export const PILGRIMAGE_NEW_MANTRAS: Record<string, MantraItem> = {
  "dwipanchashat-shaktipeetha-stotram": {
    id: "dwipanchashat-shaktipeetha-stotram",
    orderNumber: 55,
    pdfPages: "೫೨ ಶಕ್ತಿಪೀಠಗಳು",
    deityCategory: "devi",
    deitySpecificNameKn: "ದ್ವಿಪಂಚಾಶತ್ (೫೨) ಶಕ್ತಿಪೀಠಾಧಿಷ್ಠಾತ್ರೀ ಶ್ರೀ ಆದಿ ಪರಾಶಕ್ತಿ ಸತೀದೇವಿ",
    deitySpecificNameEn: "The 52 Sacred Shakti Peethas of Goddess Adi Parashakti Sati Devi",
    titleKn: "೫೨ ಶಕ್ತಿಪೀಠಗಳ ಸ್ತೋತ್ರ ಮತ್ತು ನಾಮಾವಳಿ ಮಂತ್ರ",
    titleSa: "द्विपञ्चाशत् शक्तिपीठ स्तोत्रम् एवं नामावली",
    titleEn: "52 Shakti Peethas Stotram & Namavali Mantra",
    authorOrSourceKn: "ಪೀಠನಿರ್ಣಯ ತಂತ್ರ ಹಾಗೂ ದಕ್ಷಯಜ್ಞ ಪರಂಪರೆ (೫೨ ಶಕ್ತಿಪೀಠಗಳ ಸಂಪೂರ್ಣ ಮಂತ್ರ, ಸತೀ ಅಂಗ, ಶಕ್ತಿ-ಭೈರವ ವಿವರ, ಪ್ರತಿ ಪೀಠದ ಫಲಶ್ರುತಿ ಮತ್ತು ನಕ್ಷೆ ಸಹಿತ)",
    authorOrSourceEn: "Pithanirnaya Tantra Tradition · Complete 52 Shakti Peethas Mantra with Body Part, Shakti, Bhairava, Per-Peetha Phala & Interactive Map",
    stanzas: [
      {
        headingKn: "ಧ್ಯಾನ ಮತ್ತು ಪ್ರಾರ್ಥನಾ ಶ್ಲೋಕ · Invocation to the 52 Shakti Peethas",
        verseKn: `ಯಾ ದೇವೀ ಸರ್ವಭೂತೇಷು ಶಕ್ತಿರೂಪೇಣ ಸಂಸ್ಥಿತಾ |
ನಮಸ್ತಸ್ಯೈ ನಮಸ್ತಸ್ಯೈ ನಮಸ್ತಸ್ಯೈ ನಮೋ ನಮಃ ||
ಹಿಂಗುಳಾದಿ ಮಹಾಪೀಠೇ ಸತೀ ಅಂಗ ಸಮುದ್ಭವೇ |
ದ್ವಿಪಂಚಾಶತ್ ಸುಪೀಠೇಷು ಶಕ್ತಿರೂಪೇ ನಮೋಽಸ್ತುತೇ || ಧ್ಯಾನಮ್ ||`,
        meaningKn: `ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಶಕ್ತಿಸ್ವರೂಪಿಣಿಯಾಗಿ ನೆಲೆಸಿರುವ ಜಗನ್ಮಾತೆಗೆ ನಮಸ್ಕಾರ. ದಕ್ಷಯಜ್ಞದ ಬಳಿಕ ಸತೀದೇವಿಯ ಪವಿತ್ರ ಅಂಗಗಳು ಹಾಗೂ ಆಭರಣಗಳು ಭೂಮಿಯ ಮೇಲೆ ಬಿದ್ದ ಹಿಂಗುಳಾಜ್‌ನಿಂದ ಹಿಡಿದು ಅಂಬಾಜಿಯವರೆಗಿನ ಎಲ್ಲಾ ೫೨ ಮಹಾ ಶಕ್ತಿಪೀಠಗಳಲ್ಲಿ ಭೈರವ ಸಹಿತಳಾಗಿ ವಿರಾಜಮಾನಳಾಗಿರುವ ಶ್ರೀ ಆದಿ ಪರಾಶಕ್ತಿಗೆ ಭಕ್ತಿಪೂರ್ವಕ ಪ್ರಣಾಮಗಳು.

✦ ಫಲಶ್ರುತಿ (ಧ್ಯಾನ ಫಲ): ಈ ಧ್ಯಾನ ಶ್ಲೋಕವನ್ನು ಪಠಿಸುವುದರಿಂದ ೫೨ ಶಕ್ತಿಪೀಠಗಳ ಮಾನಸಿಕ ತೀರ್ಥಯಾತ್ರೆಯ ಪುಣ್ಯ ಮತ್ತು ಜಗನ್ಮಾತೆಯ ಸಂಯುಕ್ತ ರಕ್ಷಣೆ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ.`,
        meaningEn: `Salutations again and again to the Divine Mother who abides as Shakti in all beings. I bow with devotion to Adi Parashakti manifested across all 52 sacred Shakti Peethas from Hinglaj to Ambaji where the sacred parts of Goddess Sati consecrated the earth.

✦ Phala (Chanting Benefit): Reciting this invocation bestows the spiritual merit of mentally pilgrimaging to all 52 Shakti Peethas and invokes the Mother's unified protection.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧ · ಹಿಂಗುಳಾ — ಶ್ರೀ ಕೊಟ್ಟರೀ ದೇವಿ (ಹಿಂಗುಳಾಜ್ ಮಾತಾ)",
        verseKn: `ಹಿಂಗುಳಾಯಾಂ ಬ್ರಹ್ಮರಂಧ್ರೇ ಕೊಟ್ಟರೀ ಭೀಮಲೋಚನಃ |
ಓಂ ಹಿಂಗುಳಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕೊಟ್ಟರೀ ದೇವ್ಯೈ ನಮಃ || ೧ ||`,
        meaningKn: `೧. ಹಿಂಗುಳಾ ಶಕ್ತಿಪೀಠ (ಹಿಂಗೋಲ್ ಕಣಿವೆ, ಬಲೂಚಿಸ್ತಾನ, ಪಾಕಿಸ್ತಾನ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಬ್ರಹ್ಮರಂಧ್ರ (ತಲೆಯ ನೆತ್ತಿ) ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಕೊಟ್ಟರೀ (ಕೊಟ್ಟವೀ / ಹಿಂಗುಳಾಜ್ ಮಾತಾ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಭೀಮಲೋಚನ. ೫೨ ಶಕ್ತಿಪೀಠಗಳಲ್ಲಿ ಪ್ರಥಮ ಪೀಠವಾದ ಈ ಗುಹಾಕ್ಷೇತ್ರದ ಸ್ಮರಣೆಯಿಂದ ಸಮಸ್ತ ದುರಿತಗಳು ನಾಶವಾಗುತ್ತವೆ.`,
        meaningEn: `1. Hinglaj Shakti Peetha (Hingol Valley, Balochistan, Pakistan): Where Devi Sati's Brahmarandhra (crown of the head) fell. Presiding Goddess: Sri Kottari (Hinglaj Mata); Bhairava: Bhimalochana. Revered as the foremost Peetha granting fearless protection.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨ · ಶರ್ಕರಾರೇ (ಶಿವಹರ್ಕರೈ) — ಶ್ರೀ ಮಹಿಷಮರ್ದಿನೀ ದೇವಿ",
        verseKn: `ಶರ್ಕರೇ ತ್ರಿಣೇತ್ರಪೀಠೇ ಮಹಿಷಮರ್ದಿನೀ ಕ್ರೋಧೀಶಃ |
ಓಂ ಶರ್ಕರಾರೇ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಿಷಮರ್ದಿನೀ ದೇವ್ಯೈ ನಮಃ || ೨ ||`,
        meaningKn: `೨. ಶರ್ಕರಾರೇ / ಶಿವಹರ್ಕರೈ ಶಕ್ತಿಪೀಠ (ಕರಾಚಿ ಸಮೀಪ, ಸಿಂಧ್): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ತ್ರಿನೇತ್ರಗಳು (ಕಣ್ಣುಗಳು) ಬಿದ್ದವು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಮಹಿಷಮರ್ದಿನಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಕ್ರೋಧೀಶ. ದೇವಿಯು ಭಕ್ತರಿಗೆ ದಿವ್ಯದೃಷ್ಟಿ, ಧೈರ್ಯ ಮತ್ತು ಶತ್ರುನಾಶ ಫಲವನ್ನು ಕರುಣಿಸುತ್ತಾಳೆ.`,
        meaningEn: `2. Shivaharkaray / Sharkarare Shakti Peetha (near Karachi, Sindh): Where Devi Sati's three eyes fell. Presiding Goddess: Sri Mahishamardini; Bhairava: Krodhisha. Bestows inner clarity, courage, and victory over negative forces.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩ · ಸುಗಂಧಾ (ಶಿಕಾರಪುರ) — ಶ್ರೀ ಸುನಂದಾ (ಉಗ್ರತಾರಾ) ದೇವಿ",
        verseKn: `ಸುಗಂಧಾಯಾಂ ನಾಸಿಕಾಯಾಂ ಸುನಂದಾ ತ್ರ್ಯಂಬಕಸ್ತಥಾ |
ಓಂ ಸುಗಂಧಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಸುನಂದಾ ದೇವ್ಯೈ ನಮಃ || ೩ ||`,
        meaningKn: `೩. ಸುಗಂಧಾ ಶಕ್ತಿಪೀಠ (ಶಿಕಾರಪುರ, ಬಾರಿಸಾಲ್, ಬಾಂಗ್ಲಾದೇಶ): ಸೊಂಧಾ ನದಿಯ ತೀರದಲ್ಲಿ ಸತೀದೇವಿಯ ನಾಸಿಕ (ಮೂಗು) ಬಿದ್ದ ಪವಿತ್ರ ಪೀಠ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಸುನಂದಾ (ಉಗ್ರತಾರಾ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ತ್ರ್ಯಂಬಕ. ಪ್ರಾಣಶಕ್ತಿ ಮತ್ತು ಸಕಲ ಸೌಭಾಗ್ಯವನ್ನು ಅನುಗ್ರಹಿಸುವ ಕ್ಷೇತ್ರ.`,
        meaningEn: `3. Sugandha Shakti Peetha (Shikarpur, Barisal, Bangladesh): On the banks of the Sondha River where Devi Sati's nose fell. Presiding Goddess: Sri Sunanda (Ugratara); Bhairava: Tryambaka. Bestows vitality and divine grace.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪ · ಕಾಶ್ಮೀರ (ಅಮರನಾಥ) — ಶ್ರೀ ಮಹಾಮಾಯಾ ದೇವಿ",
        verseKn: `ಕಾಶ್ಮೀರೇ ಕಂಠದೇಶೇ ತು ಮಹಾಮಾಯಾ ತ್ರಿಸಂಧ್ಯಕಃ |
ಓಂ ಕಾಶ್ಮೀರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಾಮಾಯಾ ದೇವ್ಯೈ ನಮಃ || ೪ ||`,
        meaningKn: `೪. ಕಾಶ್ಮೀರ / ಅಮರನಾಥ ಶಕ್ತಿಪೀಠ (ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರ): ಹಿಮಾಲಯದ ಪವಿತ್ರ ಅಮರನಾಥ ಗುಹೆಯಲ್ಲಿ ಸತೀದೇವಿಯ ಕಂಠಭಾಗ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಮಹಾಮಾಯಾ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ತ್ರಿಸಂಧ್ಯೇಶ್ವರ. ಇಲ್ಲಿ ಶಿವ-ಶಕ್ತಿ ಐಕ್ಯದ ಪರಮ ಮೋಕ್ಷ ಅನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.`,
        meaningEn: `4. Kashmir / Amarnath Shakti Peetha (Jammu & Kashmir, India): In the sacred Himalayan cave where Devi Sati's throat fell. Presiding Goddess: Sri Mahamaya; Bhairava: Trisandhyeshwara. Grants supreme spiritual awakening and liberation.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೫ · ಜ್ವಾಲಾಮುಖಿ — ಶ್ರೀ ಸಿದ್ಧಿದಾ (ಅಂಬಿಕಾ / ಜ್ವಾಲಾಜೀ) ದೇವಿ",
        verseKn: `ಜ್ವಾಲಾಯಾಂ ಜಿಹ್ವಿಕಾಪೀಠೇ ಸಿದ್ಧಿದಾ ಉನ್ಮತ್ತಭೈರವಃ |
ಓಂ ಜ್ವಾಲಾಮುಖೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಸಿದ್ಧಿದಾ ಅಂಬಿಕಾಯೈ ನಮಃ || ೫ ||`,
        meaningKn: `೫. ಜ್ವಾಲಾಮುಖಿ ಶಕ್ತಿಪೀಠ (ಕಾಂಗ್ರಾ, ಹಿಮಾಚಲ ಪ್ರದೇಶ): ಸತೀದೇವಿಯ ಜಿಹ್ವಾ (ನಾಲಿಗೆ) ಬಿದ್ದ ಅದ್ಭುತ ಕ್ಷೇತ್ರ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಸಿದ್ಧಿದಾ (ಅಂಬಿಕಾ / ಜ್ವಾಲಾಮುಖಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಉನ್ಮತ್ತ. ಬಂಡೆಗಳಿಂದ ನಿರಂತರವಾಗಿ ಹೊಮ್ಮುವ ನವ ದಿವ್ಯ ಜ್ವಾಲೆಗಳೇ ಜಗನ್ಮಾತೆಯ ಸಾಕ್ಷಾತ್ ಸ್ವರೂಪ.`,
        meaningEn: `5. Jwalamukhi Shakti Peetha (Kangra, Himachal Pradesh, India): Where Devi Sati's tongue fell. Presiding Goddess: Sri Siddhida (Ambika / Jwalaji); Bhairava: Unmatta. Worshipped directly as nine eternal natural flames issuing from sacred rock.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೬ · ಜಲಂಧರ — ಶ್ರೀ ತ್ರಿಪುರಮಾಲಿನೀ ದೇವಿ",
        verseKn: `ಜಲಂಧರೇ ವಾಮಸ್ತನೇ ತ್ರಿಪುರಮಾಲಿನೀ ಭೀಷಣಃ |
ಓಂ ಜಲಂಧರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ತ್ರಿಪುರಮಾಲಿನೀ ದೇವ್ಯೈ ನಮಃ || ೬ ||`,
        meaningKn: `೬. ಜಲಂಧರ ಶಕ್ತಿಪೀಠ (ದೇವೀ ತಾಲಾಬ್ ಮಂದಿರ, ಪಂಜಾಬ್): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ಸ್ತನಭಾಗ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ತ್ರಿಪುರಮಾಲಿನಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಭೀಷಣ. ಭಕ್ತರಿಗೆ ಮಾತೃವಾತ್ಸಲ್ಯ, ರಕ್ಷಣೆ ಮತ್ತು ಐಶ್ವರ್ಯ ನೀಡುವ ಪವಿತ್ರ ಕ್ಷೇತ್ರ.`,
        meaningEn: `6. Jalandhar Shakti Peetha (Devi Talab Mandir, Punjab, India): Where Devi Sati's left breast fell. Presiding Goddess: Sri Tripuramalini; Bhairava: Bhishana. Bestows maternal nourishment, protection, and prosperity.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೭ · ವೈದ್ಯನಾಥ ಧಾಮ — ಶ್ರೀ ಜಯದುರ್ಗಾ ದೇವಿ",
        verseKn: `ವೈದ್ಯನಾಥೇ ಹೃದಯಪೀಠೇ ಜಯದುರ್ಗಾ ಚ ವೈದ್ಯಕಃ |
ಓಂ ವೈದ್ಯನಾಥ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಜಯದುರ್ಗಾ ದೇವ್ಯೈ ನಮಃ || ೭ ||`,
        meaningKn: `೭. ವೈದ್ಯನಾಥ ಹಾರ್ದಪೀಠ (ದೇವಘರ್, ಜಾರ್ಖಂಡ್): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಪವಿತ್ರ ಹೃದಯ ಬಿದ್ದಿತು; ಇದೇ ಹಾರ್ದಪೀಠ ಹಾಗೂ ಜ್ಯೋತಿರ್ಲಿಂಗ ಕ್ಷೇತ್ರ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಜಯದುರ್ಗಾ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ವೈದ್ಯನಾಥ. ಹೃದಯಶುದ್ಧಿ, ಆರೋಗ್ಯ ಮತ್ತು ವಿಜಯದಾಯಿನಿ.`,
        meaningEn: `7. Baidyanath Harda Peetha (Deoghar, Jharkhand, India): Where Devi Sati's heart fell alongside Baba Baidyanath Jyotirlinga. Presiding Goddess: Sri Jaya Durga; Bhairava: Vaidyanath. Bestows healing, inner peace, and triumph.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೮ · ನೇಪಾಳ (ಗುಹ್ಯೇಶ್ವರಿ) — ಶ್ರೀ ಮಹಾಶಿರಾ (ಮಹಾಮಾಯಾ) ದೇವಿ",
        verseKn: `ನೇಪಾಳೇ ಜಾನುಯುಗ್ಮೇ ತು ಮಹಾಶಿರಾ ಕಪಾಲಿಕಃ |
ಓಂ ಗುಹ್ಯೇಶ್ವರೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಾಶಿರಾ ದೇವ್ಯೈ ನಮಃ || ೮ ||`,
        meaningKn: `೮. ಗುಹ್ಯೇಶ್ವರಿ ಶಕ್ತಿಪೀಠ (ಬಾಗ್ಮತಿ ತೀರ, ಕಠ್ಮಂಡು, ನೇಪಾಳ): ಪಶುಪತಿನಾಥನ ಸಮೀಪ ಸತೀದೇವಿಯ ಎರಡೂ ಮಂಡಿಗಳು ಬಿದ್ದ ತಂತ್ರಪೀಠ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಮಹಾಶಿರಾ (ಗುಹ್ಯೇಶ್ವರಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಕಪಾಲಿ. ಯೋಗಸಿದ್ಧಿ ಮತ್ತು ಆತ್ಮಬಲವನ್ನು ಕರುಣಿಸುವ ಕ್ಷೇತ್ರ.`,
        meaningEn: `8. Guhyeshwari Shakti Peetha (Kathmandu, Nepal): Along the Bagmati River near Pashupatinath where both knees of Devi Sati fell. Presiding Goddess: Sri Mahashira (Guhyeshwari); Bhairava: Kapali. Grants deep spiritual mastery.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೯ · ಮಾನಸಾ (ಮಾನಸ ಸರೋವರ) — ಶ್ರೀ ದಾಕ್ಷಾಯಣೀ ದೇವಿ",
        verseKn: `ಮಾನಸೇ ದಕ್ಷಹಸ್ತೇ ತು ದಾಕ್ಷಾಯಣೀ ಅಮರಸ್ತಥಾ |
ಓಂ ಮಾನಸ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ದಾಕ್ಷಾಯಣೀ ದೇವ್ಯೈ ನಮಃ || ೯ ||`,
        meaningKn: `೯. ಮಾನಸಾ ಶಕ್ತಿಪೀಠ (ಕೈಲಾಸ ಮಾನಸ ಸರೋವರ, ಟಿಬೆಟ್): ಪವಿತ್ರ ಕೈಲಾಸದ ಬಳಿ ಸತೀದೇವಿಯ ಬಲ ಹಸ್ತ ಬಿದ್ದ ದಿವ್ಯ ಪೀಠ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ದಾಕ್ಷಾಯಣಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಅಮರ. ಸಕಲ ಕರ್ಮಸಿದ್ಧಿ ಮತ್ತು ಶಿವಸಾಯುಜ್ಯವನ್ನು ಅನುಗ್ರಹಿಸುವ ಪರಮಕ್ಷೇತ್ರ.`,
        meaningEn: `9. Manasa Shakti Peetha (Lake Manasarovar, Mount Kailash, Tibet): Where Devi Sati's right hand fell. Presiding Goddess: Sri Dakshayani; Bhairava: Amara. Bestows auspicious action, purity of mind, and divine union.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೦ · ಉತ್ಕಲ (ವಿರಜಾ ಕ್ಷೇತ್ರ) — ಶ್ರೀ ವಿಮಲಾ (ಬಿರಜಾ) ದೇವಿ",
        verseKn: `ಉತ್ಕಲೇ ನಾಭಿಪೀಠೇ ತು ವಿಮಲಾ ಜಗನ್ನಾಥಕಃ |
ಓಂ ಉತ್ಕಲ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಿರಜಾ ವಿಮಲಾ ದೇವ್ಯೈ ನಮಃ || ೧೦ ||`,
        meaningKn: `೧೦. ಉತ್ಕಲ / ವಿರಜಾ ಶಕ್ತಿಪೀಠ (ಜಾಜ್‌ಪುರ, ಒಡಿಶಾ): ವೈತರಣೀ ನದಿ ತೀರದಲ್ಲಿ ಸತೀದೇವಿಯ ನಾಭಿ (ಹೊಕ್ಕಳು) ಬಿದ್ದ ಪುರಾತನ ನಾಭಿಗಯಾ ಕ್ಷೇತ್ರ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ವಿಮಲಾ (ಬಿರಜಾ / ಗಿರಿಜಾ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಜಗನ್ನಾಥ. ಪಿತೃಮೋಕ್ಷ ಮತ್ತು ಸಕಲ ಕಲ್ಯಾಣದಾಯಿನಿ.`,
        meaningEn: `10. Utkala / Viraja Shakti Peetha (Jajpur, Odisha, India): On the Vaitarani River where Devi Sati's navel fell. Presiding Goddess: Sri Vimala (Maa Biraja); Bhairava: Jagannath. Grants ancestral liberation and spiritual purity.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೧ · ಗಂಡಕೀ (ಮುಕ್ತಿನಾಥ) — ಶ್ರೀ ಗಂಡಕೀ ಚಂಡೀ ದೇವಿ",
        verseKn: `ಗಂಡಕ್ಯಾಂ ದಕ್ಷಗಂಡೇ ತು ಗಂಡಕೀ ಚಕ್ರಪಾಣಿಕಃ |
ಓಂ ಗಂಡಕೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಗಂಡಕೀ ಚಂಡೀ ದೇವ್ಯೈ ನಮಃ || ೧೧ ||`,
        meaningKn: `೧೧. ಗಂಡಕೀ ಶಕ್ತಿಪೀಠ (ಮುಕ್ತಿನಾಥ ಧಾಮ, ನೇಪಾಳ): ಸಾಲಿಗ್ರಾಮ ಶಿಲೆಗಳ ಉಗಮಸ್ಥಾನವಾದ ಗಂಡಕೀ ತೀರದಲ್ಲಿ ಸತೀದೇವಿಯ ಬಲ ಕೆನ್ನೆ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಗಂಡಕೀ ಚಂಡಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಚಕ್ರಪಾಣಿ. ಭಕ್ತರಿಗೆ ಮುಕ್ತಿ ಮತ್ತು ದುಷ್ಟಭಯ ನಿವಾರಣೆ ಕರುಣಿಸುತ್ತಾಳೆ.`,
        meaningEn: `11. Gandaki Shakti Peetha (Muktinath, Mustang, Nepal): On the sacred Gandaki River where Devi Sati's right cheek fell. Presiding Goddess: Sri Gandaki Chandi; Bhairava: Chakrapani. Bestows liberation and protection.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೨ · ಬಹುಳಾ (ಕೇತುಗ್ರಾಮ) — ಶ್ರೀ ಬಹುಳಾ ದೇವಿ",
        verseKn: `ಬಹುಳಾಯಾಂ ವಾಮಬಾಹೌ ಬಹುಳಾ ಭೀರುಕಸ್ತಥಾ |
ಓಂ ಬಹುಳಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಬಹುಳಾ ದೇವ್ಯೈ ನಮಃ || ೧೨ ||`,
        meaningKn: `೧೨. ಬಹುಳಾ ಶಕ್ತಿಪೀಠ (ಕೇತುಗ್ರಾಮ, ಅಜಯ್ ನದಿ ತೀರ, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ತೋಳು ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಬಹುಳಾ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಭೀರುಕ. ಅಪಾರ ಸಮೃದ್ಧಿ, ಶಕ್ತಿ ಮತ್ತು ಭಯಮುಕ್ತಿಯನ್ನು ನೀಡುವ ಮಾತೃಪೀಠ.`,
        meaningEn: `12. Bahula Shakti Peetha (Ketugram, West Bengal, India): Along the Ajay River where Devi Sati's left arm fell. Presiding Goddess: Sri Bahula; Bhairava: Bhiruka. Bestows abundance, strength, and fearlessness.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೩ · ಉಜ್ಜನಿ (ಮಂಗಳಕೋಟ್) — ಶ್ರೀ ಮಂಗಳಚಂಡಿಕಾ ದೇವಿ",
        verseKn: `ಉಜ್ಜನ್ಯಾಂ ಕೂರ್ಪರೇ ಪೀಠೇ ಮಂಗಳಚಂಡಿಕಾ ಕಪಿಲಃ |
ಓಂ ಉಜ್ಜನಿ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಂಗಳಚಂಡಿಕಾ ದೇವ್ಯೈ ನಮಃ || ೧೩ ||`,
        meaningKn: `೧೩. ಉಜ್ಜನಿ ಶಕ್ತಿಪೀಠ (ಕೋಗ್ರಾಮ / ಮಂಗಳಕೋಟ್, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಅಜಯ್ ನದಿ ತೀರದಲ್ಲಿ ಸತೀದೇವಿಯ ಬಲ ಮಣಿಕಟ್ಟು ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಮಂಗಳಚಂಡಿಕಾ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಕಪಿಲಾಂಬರ. ಸಕಲ ಮಂಗಳಕಾರ್ಯ ಸಿದ್ಧಿ ಮತ್ತು ಕುಟುಂಬ ಶ್ರೇಯಸ್ಸು ಕರುಣಿಸುತ್ತಾಳೆ.`,
        meaningEn: `13. Ujjani Shakti Peetha (Kogram / Mangalkot, West Bengal, India): Where Devi Sati's right wrist fell. Presiding Goddess: Sri Mangala Chandika; Bhairava: Kapilambara. Bestows auspiciousness and family welfare.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೪ · ತ್ರಿಪುರಾ (ಮಾತಾಬಾರಿ) — ಶ್ರೀ ತ್ರಿಪುರಸುಂದರೀ ದೇವಿ",
        verseKn: `ತ್ರಿಪುರಾಯಾಂ ದಕ್ಷಪಾದೇ ತ್ರಿಪುರಸುಂದರೀ ತ್ರಿಪುರೇಶಃ |
ಓಂ ತ್ರಿಪುರಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ತ್ರಿಪುರಸುಂದರೀ ದೇವ್ಯೈ ನಮಃ || ೧೪ ||`,
        meaningKn: `೧೪. ತ್ರಿಪುರಾ / ಕೂರ್ಮಪೀಠ (ಮಾತಾಬಾರಿ, ಉದಯಪುರ, ತ್ರಿಪುರಾ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಬಲ ಪಾದ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ತ್ರಿಪುರಸುಂದರಿ (ಷೋಡಶೀ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ತ್ರಿಪುರೇಶ. ಶ್ರೀವಿದ್ಯಾ ಉಪಾಸನೆ, ಸೌಂದರ್ಯ, ಐಶ್ವರ್ಯ ಮತ್ತು ಅನುಗ್ರಹದ ಮಹಾಧಾಮ.`,
        meaningEn: `14. Tripura Sundari Shakti Peetha (Matabari, Udaipur, Tripura, India): Kurma-shaped hill shrine where Devi Sati's right foot fell. Presiding Goddess: Sri Tripura Sundari; Bhairava: Tripuresha. Grants Sri Vidya grace and fortune.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೫ · ಚಟ್ಟಲ (ಚಂದ್ರನಾಥ ಬೆಟ್ಟ) — ಶ್ರೀ ಭವಾನೀ ದೇವಿ",
        verseKn: `ಚಟ್ಟಲೇ ದಕ್ಷಬಾಹೌ ತು ಭವಾನೀ ಚಂದ್ರಶೇಖರಃ |
ಓಂ ಚಟ್ಟಲ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಭವಾನೀ ದೇವ್ಯೈ ನಮಃ || ೧೫ ||`,
        meaningKn: `೧೫. ಚಟ್ಟಲ ಶಕ್ತಿಪೀಠ (ಸೀತಾಕುಂಡ, ಚಟ್ಟೋಗ್ರಾಮ, ಬಾಂಗ್ಲಾದೇಶ): ಚಂದ್ರನಾಥ ಪರ್ವತದ ಮೇಲೆ ಸತೀದೇವಿಯ ಬಲ ತೋಳು ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಭವಾನಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಚಂದ್ರಶೇಖರ. ಕಲಿಯುಗದ ದೋಷ ನಿವಾರಣೆ ಮತ್ತು ಅಪಾರ ಅಭಯ ನೀಡುವ ಪೀಠ.`,
        meaningEn: `15. Chattal Shakti Peetha (Chandranath Hill, Sitakunda, Bangladesh): Where Devi Sati's right arm fell. Presiding Goddess: Sri Bhavani; Bhairava: Chandrashekhara. Bestows protection, devotion, and courage.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೬ · ತ್ರಿಸ್ರೋತಾ (ಜಲ್ಪೈಗುರಿ) — ಶ್ರೀ ಭ್ರಾಮರೀ ದೇವಿ",
        verseKn: `ತ್ರಿಸ್ರೋತಾಯಾಂ ವಾಮಪಾದೇ ಭ್ರಾಮರೀ ಈಶ್ವರಸ್ತಥಾ |
ಓಂ ತ್ರಿಸ್ರೋತಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಭ್ರಾಮರೀ ದೇವ್ಯೈ ನಮಃ || ೧೬ ||`,
        meaningKn: `೧೬. ತ್ರಿಸ್ರೋತಾ ಶಕ್ತಿಪೀಠ (ತೀಸ್ತಾ ತೀರ, ಶಾಲ್ಬಾರಿ, ಜಲ್ಪೈಗುರಿ, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ಪಾದ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಭ್ರಾಮರಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಅಂಬರ (ಈಶ್ವರ). ಸಕಲ ರೋಗ-ಶೋಕ ನಿವಾರಣೆ ಮತ್ತು ಶಾಂತಿದಾಯಿನಿ.`,
        meaningEn: `16. Trisrota Shakti Peetha (Jalpaiguri, West Bengal, India): Along the Teesta River where Devi Sati's left leg fell. Presiding Goddess: Sri Bhramari; Bhairava: Ambara (Ishwara). Removes distress and grants serene strength.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೭ · ಕಾಮಗಿರಿ (ನೀಲಾಚಲ) — ಶ್ರೀ ಕಾಮಾಖ್ಯಾ ದೇವಿ",
        verseKn: `ಕಾಮಗಿರೌ ಯೋನಿಪೀಠೇ ಕಾಮಾಖ್ಯಾ ಚ ಉಮಾನಂದಃ |
ಓಂ ಕಾಮಗಿರಿ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕಾಮಾಖ್ಯಾ ದೇವ್ಯೈ ನಮಃ || ೧೭ ||`,
        meaningKn: `೧೭. ಕಾಮಗಿರಿ / ಕಾಮಾಖ್ಯಾ ಮಹಾಶಕ್ತಿಪೀಠ (ನೀಲಾಚಲ ಪರ್ವತ, ಗುವಾಹಟಿ, ಅಸ್ಸಾಂ): ಸತೀದೇವಿಯ ಯೋನಿಭಾಗ ಬಿದ್ದ ಸೃಷ್ಟಿಶಕ್ತಿಯ ಪರಮ ಮೂಲಪೀಠ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಕಾಮಾಖ್ಯಾ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಉಮಾನಂದ. ಸಕಲ ಸತ್ಸಂಕಲ್ಪ ಸಿದ್ಧಿ ಮತ್ತು ಶಕ್ತಿ ಜಾಗೃತಿಯ ಮಹಾಕ್ಷೇತ್ರ.`,
        meaningEn: `17. Kamakhya Maha Shakti Peetha (Nilachal Hill, Guwahati, Assam, India): Foremost seat of cosmic creation where Devi Sati's yoni fell. Presiding Goddess: Maa Kamakhya; Bhairava: Umananda. Fulfills noble aspirations and awakens Shakti.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೮ · ಜುಗಾದ್ಯಾ (ಕ್ಷೀರಗ್ರಾಮ) — ಶ್ರೀ ಭೂತಧಾತ್ರೀ (ಜುಗಾದ್ಯಾ) ದೇವಿ",
        verseKn: `ಕ್ಷೀರಗ್ರಾಮೇ ದಕ್ಷಾಂಗುಷ್ಠೇ ಜುಗಾದ್ಯಾ ಕ್ಷೀರಖಂಡಕಃ |
ಓಂ ಕ್ಷೀರಗ್ರಾಮ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಜುಗಾದ್ಯಾ ದೇವ್ಯೈ ನಮಃ || ೧೮ ||`,
        meaningKn: `೧೮. ಜುಗಾದ್ಯಾ ಶಕ್ತಿಪೀಠ (ಕ್ಷೀರಗ್ರಾಮ, ಪೂರ್ವ ಬರ್ಧಮಾನ್, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಬಲ ಕಾಲಿನ ಹೆಬ್ಬೆರಳು ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಭೂತಧಾತ್ರಿ (ಮಾ ಜೋಗಾದ್ಯಾ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಕ್ಷೀರಖಂಡಕ. ಸಮಸ್ತ ಜೀವರಾಶಿಯನ್ನು ಪೋಷಿಸುವ ಮಾತೃಸ್ವರೂಪಿಣಿ.`,
        meaningEn: `18. Jugadya Shakti Peetha (Kshiragram, West Bengal, India): Where Devi Sati's right big toe fell. Presiding Goddess: Sri Bhutadhatri (Maa Jogadya); Bhairava: Kshirakhandaka. Sustainer of all living beings.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೧೯ · ಕಾಳೀಪೀಠ (ಕಾಳೀಘಾಟ್) — ಶ್ರೀ ದಕ್ಷಿಣಕಾಳಿಕಾ ದೇವಿ",
        verseKn: `ಕಾಳೀಪೀಠೇ ಪಾದಾಂಗುಲ್ಯಾಂ ಕಾಳಿಕಾ ನಕುಲೀಶ್ವರಃ |
ಓಂ ಕಾಳೀಘಾಟ್ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕಾಳಿಕಾ ದೇವ್ಯೈ ನಮಃ || ೧೯ ||`,
        meaningKn: `೧೯. ಕಾಳೀಪೀಠ (ಕಾಳೀಘಾಟ್, ಕೋಲ್ಕತ್ತಾ, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಆದಿಗಂಗಾ ತೀರದಲ್ಲಿ ಸತೀದೇವಿಯ ಬಲ ಪಾದದ ಬೆರಳುಗಳು ಬಿದ್ದ ಜಾಗೃತ ಮಹಾಪೀಠ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಕಾಳಿಕಾ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ನಕುಲೀಶ್ವರ. ಕಾಲಭಯ ನಿವಾರಣೆ ಮತ್ತು ಪರಮ ರಕ್ಷಣೆ ಕರುಣಿಸುವ ಕ್ಷೇತ್ರ.`,
        meaningEn: `19. Kalipeeth / Kalighat Shakti Peetha (Kolkata, West Bengal, India): Where Devi Sati's right toes fell. Presiding Goddess: Sri Kalika; Bhairava: Nakuleshwara. Grants fearless protection and liberation from bondage.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೦ · ಪ್ರಯಾಗ (ತ್ರಿವೇಣಿ ಸಂಗಮ) — ಶ್ರೀ ಲಲಿತಾ (ಅಲೋಪೀ / ಮಾಧವೇಶ್ವರೀ) ದೇವಿ",
        verseKn: `ಪ್ರಯಾಗೇ ಹಸ್ತಾಂಗುಲ್ಯಾಂ ತು ಲಲಿತಾ ಭವಭೈರವಃ |
ಓಂ ಪ್ರಯಾಗ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಲಲಿತಾ ಅಲೋಪೀ ದೇವ್ಯೈ ನಮಃ || ೨೦ ||`,
        meaningKn: `೨೦. ಪ್ರಯಾಗ ಶಕ್ತಿಪೀಠ (ಅಲೋಪೀ ಶಂಕರೀ / ಲಲಿತಾ, ಪ್ರಯಾಗರಾಜ್, ಉತ್ತರ ಪ್ರದೇಶ): ತ್ರಿವೇಣಿ ಸಂಗಮದ ಸಮೀಪ ಸತೀದೇವಿಯ ಕೈಬೆರಳುಗಳು ಬಿದ್ದ ಕ್ಷೇತ್ರ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಲಲಿತಾ (ಮಾಧವೇಶ್ವರಿ / ಅಲೋಪಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಭವ. ಸಕಲ ಪಾಪನಾಶಿನಿ ಮತ್ತು ಜ್ಞಾನಪ್ರದಾಯಿನಿ.`,
        meaningEn: `20. Prayag Shakti Peetha (Alopi Shankari / Lalita, Prayagraj, UP, India): Near Triveni Sangam where Devi Sati's fingers fell. Presiding Goddess: Sri Lalita (Madhaveshwari / Alopi); Bhairava: Bhava. Purifies karma and grants grace.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೧ · ಜಯಂತೀ (ನಾರ್ತಿಯಾಂಗ್) — ಶ್ರೀ ಜಯಂತೀ ದೇವಿ",
        verseKn: `ಜಯಂತ್ಯಾಂ ವಾಮಜಂಘಾಯಾಂ ಜಯಂತೀ ಕ್ರಮದೀಶ್ವರಃ |
ಓಂ ಜಯಂತೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಜಯಂತೀ ದೇವ್ಯೈ ನಮಃ || ೨೧ ||`,
        meaningKn: `೨೧. ಜಯಂತೀ ಶಕ್ತಿಪೀಠ (ನಾರ್ತಿಯಾಂಗ್, ಜಯಂತಿಯಾ ಹಿಲ್ಸ್, ಮೇಘಾಲಯ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ತೊಡೆ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಜಯಂತಿ (ದುರ್ಗಾ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಕ್ರಮದೀಶ್ವರ. ಭಕ್ತರಿಗೆ ಸಕಲ ಕಾರ್ಯಗಳಲ್ಲಿ ವಿಜಯ ಮತ್ತು ದೃಢತೆ ನೀಡುವ ಶಕ್ತಿಪೀಠ.`,
        meaningEn: `21. Jayanti Shakti Peetha (Nartiang, Jaintia Hills, Meghalaya, India): Where Devi Sati's left thigh fell. Presiding Goddess: Sri Jayanti; Bhairava: Kramadishwara. Bestows victory and unshakable resolve.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೨ · ಕಿರೀಟ (ಕಿರೀಟೇಶ್ವರಿ) — ಶ್ರೀ ವಿಮಲಾ (ಭುವನೇಶ್ವರೀ) ದೇವಿ",
        verseKn: `ಕಿರೀಟೇ ಮುಕುಟಪೀಠೇ ತು ವಿಮಲಾ ಸಂವರ್ತಭೈರವಃ |
ಓಂ ಕಿರೀಟ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಿಮಲಾ ಕಿರೀಟೇಶ್ವರ್ಯೈ ನಮಃ || ೨೨ ||`,
        meaningKn: `೨೨. ಕಿರೀಟ ಶಕ್ತಿಪೀಠ (ಕಿರೀಟಕೋಣ, ಮುರ್ಶಿದಾಬಾದ್, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ದಿವ್ಯ ಕಿರೀಟ (ಮುಕುಟ) ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ವಿಮಲಾ (ಭುವನೇಶ್ವರಿ / ಕಿರೀಟೇಶ್ವರಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಸಂವರ್ತ. ರಾಜಯೋಗ, ಕೀರ್ತಿ ಮತ್ತು ಶುದ್ಧ ಬುದ್ಧಿ ಕರುಣಿಸುವ ಪೀಠ.`,
        meaningEn: `22. Kirita Shakti Peetha (Kiriteshwari, Murshidabad, West Bengal, India): Where Devi Sati's sacred crown fell. Presiding Goddess: Sri Vimala (Kiriteshwari); Bhairava: Samvarta. Bestows honor, clarity, and sovereign grace.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೩ · ವಾರಾಣಸಿ (ಮಣಿಕರ್ಣಿಕಾ) — ಶ್ರೀ ವಿಶಾಲಾಕ್ಷೀ ದೇವಿ",
        verseKn: `ವಾರಾಣಸ್ಯಾಂ ಕುಂಡಲೇ ತು ವಿಶಾಲಾಕ್ಷೀ ಕಾಲಭೈರವಃ |
ಓಂ ಕಾಶೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಿಶಾಲಾಕ್ಷೀ ದೇವ್ಯೈ ನಮಃ || ೨೩ ||`,
        meaningKn: `೨೩. ಮಣಿಕರ್ಣಿಕಾ / ಕಾಶೀ ಶಕ್ತಿಪೀಠ (ವಾರಾಣಸಿ, ಉತ್ತರ ಪ್ರದೇಶ): ಗಂಗಾ ತೀರದ ಕಾಶಿಯಲ್ಲಿ ಸತೀದೇವಿಯ ಕರ್ಣಕುಂಡಲ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ವಿಶಾಲಾಕ್ಷಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಕಾಲಭೈರವ. ವಿಶಾಲ ಕರುಣಾನೇತ್ರಗಳಿಂದ ಸಮಸ್ತ ಲೋಕವನ್ನು ರಕ್ಷಿಸಿ ಮೋಕ್ಷ ನೀಡುವ ತಾಯಿ.`,
        meaningEn: `23. Varanasi / Manikarnika Shakti Peetha (Varanasi, UP, India): Where Devi Sati's earrings fell near Kashi Vishwanath. Presiding Goddess: Sri Vishalakshi; Bhairava: Kalabhairava. Bestows boundless compassion and liberation.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೪ · ಕನ್ಯಾಶ್ರಮ (ಕನ್ಯಾಕುಮಾರಿ) — ಶ್ರೀ ಶರ್ವಾಣೀ (ಭಗವತೀ) ದೇವಿ",
        verseKn: `ಕನ್ಯಾಶ್ರಮೇ ಪೃಷ್ಠದೇಶೇ ಶರ್ವಾಣೀ ನಿಮಿಷಸ್ತಥಾ |
ಓಂ ಕನ್ಯಾಕುಮಾರೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಶರ್ವಾಣೀ ದೇವ್ಯೈ ನಮಃ || ೨೪ ||`,
        meaningKn: `೨೪. ಕನ್ಯಾಶ್ರಮ ಶಕ್ತಿಪೀಠ (ಕನ್ಯಾಕುಮಾರಿ, ತಮಿಳುನಾಡು): ತ್ರಿವೇಣಿ ಸಾಗರ ಸಂಗಮದಲ್ಲಿ ಸತೀದೇವಿಯ ಬೆನ್ನಿನ ಭಾಗ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಶರ್ವಾಣಿ (ಭಗವತಿ ಅಮ್ಮನ್); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ನಿಮಿಷ. ತಪಃಶಕ್ತಿ, ನಿರ್ಮಲ ಭಕ್ತಿ ಮತ್ತು ರಕ್ಷಣೆ ನೀಡುವ ದಕ್ಷಿಣತಮ ಪೀಠ.`,
        meaningEn: `24. Kanyashram Shakti Peetha (Kanyakumari, Tamil Nadu, India): At the meeting of three oceans where Devi Sati's back fell. Presiding Goddess: Sri Sarvani (Bhagavathy Amman); Bhairava: Nimisha. Grants austerity and devotion.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೫ · ಕುರುಕ್ಷೇತ್ರ — ಶ್ರೀ ಸಾವಿತ್ರೀ (ಭದ್ರಕಾಳೀ) ದೇವಿ",
        verseKn: `ಕುರುಕ್ಷೇತ್ರೇ ಗುಲ್ಫಪೀಠೇ ಸಾವಿತ್ರೀ ಸ್ಥಾಣುಭೈರವಃ |
ಓಂ ಕುರುಕ್ಷೇತ್ರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಸಾವಿತ್ರೀ ಭದ್ರಕಾಳ್ಯೈ ನಮಃ || ೨೫ ||`,
        meaningKn: `೨೫. ಕುರುಕ್ಷೇತ್ರ ಶಕ್ತಿಪೀಠ (ದೇವೀಕೂಪ ಭದ್ರಕಾಳಿ, ಹರಿಯಾಣ): ಧರ್ಮಕ್ಷೇತ್ರ ಕುರುಕ್ಷೇತ್ರದಲ್ಲಿ ಸತೀದೇವಿಯ ಬಲ ಪಾದದ ಕೀಲು (ಗುಲ್ಫ) ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಸಾವಿತ್ರಿ (ಭದ್ರಕಾಳಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಸ್ಥಾಣು. ಧರ್ಮವಿಜಯ ಮತ್ತು ಸಂಕಷ್ಟ ನಿವಾರಣೆಯ ದಿವ್ಯ ಕ್ಷೇತ್ರ.`,
        meaningEn: `25. Kurukshetra Shakti Peetha (Devikoop Bhadrakali, Haryana, India): Where Devi Sati's right ankle bone fell. Presiding Goddess: Sri Savitri (Bhadrakali); Bhairava: Sthanu. Grants dharmic victory and protection.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೬ · ಮಣಿಬಂಧ (ಪುಷ್ಕರ) — ಶ್ರೀ ಗಾಯತ್ರೀ ದೇವಿ",
        verseKn: `ಮಣಿಬಂಧೇ ಮಣಿಕಂಠೇ ಗಾಯತ್ರೀ ಸರ್ವಾನಂದಕಃ |
ಓಂ ಮಣಿಬಂಧ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಗಾಯತ್ರೀ ದೇವ್ಯೈ ನಮಃ || ೨೬ ||`,
        meaningKn: `೨೬. ಮಣಿಬಂಧ ಶಕ್ತಿಪೀಠ (ಗಾಯತ್ರಿ ಬೆಟ್ಟ, ಪುಷ್ಕರ, ರಾಜಸ್ಥಾನ): ಪವಿತ್ರ ಪುಷ್ಕರ ಕ್ಷೇತ್ರದಲ್ಲಿ ಸತೀದೇವಿಯ ಎರಡು ಮಣಿಕಟ್ಟುಗಳು (ಕಂಕಣ) ಬಿದ್ದವು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಗಾಯತ್ರಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಸರ್ವಾನಂದ. ವೇದಜ್ಞಾನ, ಬುದ್ಧಿಪ್ರಕಾಶ ಮತ್ತು ಆನಂದದಾಯಿನಿ.`,
        meaningEn: `26. Manibandh Shakti Peetha (Pushkar, Rajasthan, India): Where Devi Sati's two wrists/bracelets fell. Presiding Goddess: Sri Gayatri; Bhairava: Sarvananda. Illuminates intellect with Vedic wisdom and joy.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೭ · ಶ್ರೀಶೈಲ (ಸಿಲ್ಹೆಟ್) — ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ದೇವಿ",
        verseKn: `ಶ್ರೀಶೈಲೇ ಗ್ರೀವಪೀಠೇ ತು ಮಹಾಲಕ್ಷ್ಮೀ ಶಂಬರಾನಂದಃ |
ಓಂ ಶ್ರೀಶೈಲ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ದೇವ್ಯೈ ನಮಃ || ೨೭ ||`,
        meaningKn: `೨೭. ಶ್ರೀಶೈಲ / ಜೈನ್‌ಪುರ ಶಕ್ತಿಪೀಠ (ಸಿಲ್ಹೆಟ್, ಬಾಂಗ್ಲಾದೇಶ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಕಂಠ (ಗ್ರೀವಾ) ಭಾಗ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಶಂಬರಾನಂದ. ಅಷ್ಟೈಶ್ವರ್ಯ, ಸೌಭಾಗ್ಯ ಮತ್ತು ಭಯಮುಕ್ತಿಯನ್ನು ಕರುಣಿಸುವ ಪೀಠ.`,
        meaningEn: `27. Sri Shaila Shakti Peetha (Jainpur, Sylhet, Bangladesh): Where Devi Sati's neck fell. Presiding Goddess: Sri Mahalakshmi; Bhairava: Shambarananda. Bestows spiritual and material abundance.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೮ · ಕಾಂಚೀ (ಕಂಕಾಲಿತಲಾ) — ಶ್ರೀ ದೇವಗರ್ಭಾ (ಕಾಮಾಕ್ಷೀ) ದೇವಿ",
        verseKn: `ಕಾಂಚ್ಯಾಂ ಕಂಕಾಲಪೀಠೇ ತು ದೇವಗರ್ಭಾ ಚ ರುರುಭೈರವಃ |
ಓಂ ಕಾಂಚೀ ಕಂಕಾಲಿತಲಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ದೇವಗರ್ಭಾ ದೇವ್ಯೈ ನಮಃ || ೨೮ ||`,
        meaningKn: `೨೮. ಕಾಂಚೀ / ಕಂಕಾಲಿತಲಾ ಶಕ್ತಿಪೀಠ (ಬೀರ್‌ಭೂಮ್, ಪಶ್ಚಿಮ ಬಂಗಾಳ / ಕಾಂಚೀಪುರಂ ಪರಂಪರೆ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಅಸ್ಥಿಪಂಜರ / ಕಟಿಭಾಗ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ದೇವಗರ್ಭಾ (ಕಾಮಾಕ್ಷಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ರುರು. ಅಂತಃಶಕ್ತಿ ಮತ್ತು ಕರುಣೆಯ ಮಹಾಕ್ಷೇತ್ರ.`,
        meaningEn: `28. Kanchi / Kankalitala Shakti Peetha (Birbhum, West Bengal / Kanchi tradition): Where Devi Sati's pelvis/bone fell. Presiding Goddess: Sri Devagarbha; Bhairava: Ruru. Awakens deep spiritual strength and grace.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೨೯ · ಕಾಲಮಾಧವ (ಅಮರಕಂಟಕ) — ಶ್ರೀ ಕಾಳೀ ದೇವಿ",
        verseKn: `ಕಾಲಮಾಧವ ಪೀಠೇ ತು ವಾಮನಿತಂಬೇ ಕಾಳಿಕಾ |
ಅಸಿತಾಂಗ ಭೈರವಯುತಾ ಶ್ರೀ ಕಾಳೀ ದೇವ್ಯೈ ನಮೋ ನಮಃ || ೨೯ ||`,
        meaningKn: `೨೯. ಕಾಲಮಾಧವ ಶಕ್ತಿಪೀಠ (ಅಮರಕಂಟಕ, ಮಧ್ಯಪ್ರದೇಶ): ಮೈಕಲ ಪರ್ವತದ ಅಮರಕಂಟಕದಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ನಿತಂಬ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಕಾಳಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಅಸಿತಾಂಗ. ದುಃಖ-ದಾರಿದ್ರ್ಯ ನಿವಾರಿಸಿ ಧೈರ್ಯ ನೀಡುವ ಪವಿತ್ರ ಕ್ಷೇತ್ರ.`,
        meaningEn: `29. Kalmadhav Shakti Peetha (Amarkantak, Madhya Pradesh, India): Where Devi Sati's left buttock fell. Presiding Goddess: Sri Kali; Bhairava: Asitanga. Removes sorrow and bestows steadfast courage.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೦ · ಶೋಣದೇಶ (ಶೋಣ ಉಗಮ) — ಶ್ರೀ ನರ್ಮದಾ ದೇವಿ",
        verseKn: `ಶೋಣದೇಶೇ ದಕ್ಷನಿತಂಬೇ ನರ್ಮದಾ ಭದ್ರಸೇನಕಃ |
ಓಂ ಶೋಣದೇಶ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ನರ್ಮದಾ ದೇವ್ಯೈ ನಮಃ || ೩೦ ||`,
        meaningKn: `೩೦. ಶೋಣದೇಶ ಶಕ್ತಿಪೀಠ (ಅಮರಕಂಟಕ / ಶೋಣಮುಡಾ, ಮಧ್ಯಪ್ರದೇಶ): ಶೋಣ ಮತ್ತು ನರ್ಮದಾ ನದಿಗಳ ಉಗಮಕ್ಷೇತ್ರದಲ್ಲಿ ಸತೀದೇವಿಯ ಬಲ ನಿತಂಬ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ನರ್ಮದಾ (ಶೋಣಾಕ್ಷಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಭದ್ರಸೇನ. ಪಾವಿತ್ರ್ಯ ಮತ್ತು ಸಮೃದ್ಧಿಯ ಪ್ರವಾಹ ನೀಡುವ ತಾಯಿ.`,
        meaningEn: `30. Shondesh Shakti Peetha (Amarkantak, Madhya Pradesh, India): At the source of the Son and Narmada rivers where Devi Sati's right buttock fell. Presiding Goddess: Sri Narmada; Bhairava: Bhadrasena. Grants purity and flow of grace.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೧ · ರಾಮಗಿರಿ (ಮೈಹಾರ್ / ಚಿತ್ರಕೂಟ) — ಶ್ರೀ ಶಿವಾನೀ (ಶಾರದಾ) ದೇವಿ",
        verseKn: `ರಾಮಗಿರೌ ದಕ್ಷಸ್ತನೇ ಶಿವಾನೀ ಚಂಡಭೈರವಃ |
ಓಂ ರಾಮಗಿರಿ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಶಿವಾನೀ ಶಾರದಾ ದೇವ್ಯೈ ನಮಃ || ೩೧ ||`,
        meaningKn: `೩೧. ರಾಮಗಿರಿ ಶಕ್ತಿಪೀಠ (ತ್ರಿಕೂಟ ಬೆಟ್ಟ, ಮೈಹಾರ್ / ಚಿತ್ರಕೂಟ, ಮಧ್ಯಪ್ರದೇಶ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಬಲ ಸ್ತನ / ಹಾರ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಶಿವಾನಿ (ಮೈಹಾರ್ ಶಾರದಾ ಮಾತಾ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಚಂಡ. ವಿದ್ಯೆ, ಸಂಗೀತ, ವಾಕ್ಸಿದ್ಧಿ ಮತ್ತು ಶರಣಾಗತ ರಕ್ಷಕಿ.`,
        meaningEn: `31. Ramgiri Shakti Peetha (Maihar / Chitrakoot, Madhya Pradesh, India): Where Devi Sati's right breast/necklace fell. Presiding Goddess: Sri Shivani (Maa Sharda); Bhairava: Chanda. Bestows learning, arts, and protection.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೨ · ವೃಂದಾವನ (ಭೂತೇಶ್ವರ) — ಶ್ರೀ ಉಮಾ (ಕಾತ್ಯಾಯನೀ) ದೇವಿ",
        verseKn: `ವೃಂದಾವನೇ ಕೇಶಪಾಶೇ ಉಮಾ ಕಾತ್ಯಾಯನೀ ಭೂತೇಶಃ |
ಓಂ ವೃಂದಾವನ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಉಮಾ ಕಾತ್ಯಾಯನ್ಯೈ ನಮಃ || ೩೨ ||`,
        meaningKn: `೩೨. ವೃಂದಾವನ ಶಕ್ತಿಪೀಠ (ಭೂತೇಶ್ವರ / ಕಾತ್ಯಾಯನಿ ಪೀಠ, ಮಥುರಾ, ಉತ್ತರ ಪ್ರದೇಶ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಕೇಶಪಾಶ (ಚೂಡಾಮಣಿ) ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಉಮಾ (ಕಾತ್ಯಾಯನಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಭೂತೇಶ. ಗೋಪಿಕೆಯರು ಪೂಜಿಸಿದ ಪ್ರೇಮಭಕ್ತಿ ಮತ್ತು ಸೌಭಾಗ್ಯದಾಯಿನಿ.`,
        meaningEn: `32. Vrindavan Shakti Peetha (Vrindavan, Mathura, UP, India): Where ringlets of Devi Sati's hair fell. Presiding Goddess: Sri Uma (Katyayani); Bhairava: Bhutesha. Bestows pure devotion and auspicious marital harmony.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೩ · ಶುಚಿ (ಶುಚೀಂದ್ರಂ) — ಶ್ರೀ ನಾರಾಯಣೀ ದೇವಿ",
        verseKn: `ಶುಚೌ ಊರ್ಧ್ವದಂತಪೀಠೇ ನಾರಾಯಣೀ ಚ ಸಂಹಾರಃ |
ಓಂ ಶುಚೀಂದ್ರಂ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ನಾರಾಯಣೀ ದೇವ್ಯೈ ನಮಃ || ೩೩ ||`,
        meaningKn: `೩೩. ಶುಚಿ ಶಕ್ತಿಪೀಠ (ಶುಚೀಂದ್ರಂ, ಕನ್ಯಾಕುಮಾರಿ ಸಮೀಪ, ತಮಿಳುನಾಡು): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಮೇಲಿನ ದಂತಪಂಕ್ತಿ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ನಾರಾಯಣಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಸಂಹಾರ. ಶಿವ-ವಿಷ್ಣು-ಬ್ರಹ್ಮ ಐಕ್ಯ ಕ್ಷೇತ್ರದಲ್ಲಿ ಪಾಪಶುದ್ಧಿ ಮತ್ತು ಶಾಂತಿ ನೀಡುವ ತಾಯಿ.`,
        meaningEn: `33. Suchi Shakti Peetha (Suchindram, Tamil Nadu, India): Where Devi Sati's upper teeth fell. Presiding Goddess: Sri Narayani; Bhairava: Samhara. Purifies all karmic stains and grants peace.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೪ · ಪಂಚಸಾಗರ — ಶ್ರೀ ವಾರಾಹೀ ದೇವಿ",
        verseKn: `ಪಂಚಸಾಗರೇಽಧೋದಂತೇ ವಾರಾಹೀ ಚ ಮಹಾರುದ್ರಃ |
ಓಂ ಪಂಚಸಾಗರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಾರಾಹೀ ದೇವ್ಯೈ ನಮಃ || ೩೪ ||`,
        meaningKn: `೩೪. ಪಂಚಸಾಗರ ಶಕ್ತಿಪೀಠ (ಪಾತಾಳ ವಾರಾಹಿ, ವಾರಾಣಸಿ ಸಮೀಪ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಕೆಳಗಿನ ದಂತಪಂಕ್ತಿ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ವಾರಾಹಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಮಹಾರುದ್ರ. ದುಷ್ಟಶಕ್ತಿ ನಿವಾರಣೆ, ಭೂಸಂಪತ್ತು ಮತ್ತು ಅಭಯ ನೀಡುವ ಮಹಾಶಕ್ತಿ.`,
        meaningEn: `34. Panchasagar Shakti Peetha (near Varanasi, India): Where Devi Sati's lower teeth fell. Presiding Goddess: Sri Varahi; Bhairava: Maharudra. Wards off negative forces and bestows abundant strength.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೫ · ಕರತೋಯಾ ತಟ (ಭವಾನಿಪುರ) — ಶ್ರೀ ಅಪರ್ಣಾ ದೇವಿ",
        verseKn: `ಕರತೋಯಾಯಾಂ ವಾಮನೂಪುರೇ ಅಪರ್ಣಾ ವಾಮನಸ್ತಥಾ |
ಓಂ ಕರತೋಯಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಅಪರ್ಣಾ ದೇವ್ಯೈ ನಮಃ || ೩೫ ||`,
        meaningKn: `೩೫. ಕರತೋಯಾ ತಟ ಶಕ್ತಿಪೀಠ (ಭವಾನಿಪುರ, ಶೇರ್‌ಪುರ, ಬೋಗುರಾ, ಬಾಂಗ್ಲಾದೇಶ): ಕರತೋಯಾ ನದಿ ತೀರದಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ಕಾಲಿನ ನೂಪುರ (ಗೆಜ್ಜೆ) ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಅಪರ್ಣಾ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ವಾಮನ. ತಪಸ್ಸಿದ್ಧಿ ಮತ್ತು ಶಾಂತಿ ಕರುಣಿಸುವ ಕ್ಷೇತ್ರ.`,
        meaningEn: `35. Karatoya Tata Shakti Peetha (Bhabanipur, Bogura, Bangladesh): Where Devi Sati's left anklet fell. Presiding Goddess: Sri Aparna; Bhairava: Vamana. Bestows steadfast devotion and spiritual fulfillment.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೬ · ಶ್ರೀಪರ್ವತ (ಶ್ರೀಶೈಲಂ) — ಶ್ರೀ ಶ್ರೀಸುಂದರೀ (ಭ್ರಮರಾಂಬಾ) ದೇವಿ",
        verseKn: `ಶ್ರೀಪರ್ವತೇ ದಕ್ಷಗುಲ್ಫೇ ಶ್ರೀಸುಂದರೀ ಸುಂದರಾನಂದಃ |
ಓಂ ಶ್ರೀಪರ್ವತ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಶ್ರೀಸುಂದರೀ ಭ್ರಮರಾಂಬಾಯೈ ನಮಃ || ೩೬ ||`,
        meaningKn: `೩೬. ಶ್ರೀಪರ್ವತ ಶಕ್ತಿಪೀಠ (ಶ್ರೀಶೈಲಂ, ಆಂಧ್ರಪ್ರದೇಶ): ನಲ್ಲಮಲ ಪರ್ವತದ ಮೇಲೆ ಸತೀದೇವಿಯ ಬಲ ಕಾಲಿನ ಗೆಜ್ಜೆ / ಕಂಠಭಾಗ ಬಿದ್ದ ಮಹಾ ಶಕ್ತಿಪೀಠ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಶ್ರೀಸುಂದರಿ (ಭ್ರಮರಾಂಬಾ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಸುಂದರಾನಂದ (ಮಲ್ಲಿಕಾರ್ಜುನ). ಜ್ಯೋತಿರ್ಲಿಂಗ ಮತ್ತು ಶಕ್ತಿಪೀಠಗಳ ದಿವ್ಯ ಸಂಗಮ.`,
        meaningEn: `36. Sri Parvata Shakti Peetha (Srisailam, Andhra Pradesh, India): Where Devi Sati's right anklet/neck fell alongside Mallikarjuna Jyotirlinga. Presiding Goddess: Sri Srisundari (Bhramaramba); Bhairava: Sundarananda.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೭ · ವಿಭಾಷ (ತಾಮ್ಲುಕ್) — ಶ್ರೀ ಕಪಾಲಿನೀ (ಬರ್ಗಭೀಮಾ) ದೇವಿ",
        verseKn: `ವಿಭಾಷೇ ವಾಮಗುಲ್ಫೇ ತು ಕಪಾಲಿನೀ ಸರ್ವಾನಂದಃ |
ಓಂ ವಿಭಾಷ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕಪಾಲಿನೀ ಬರ್ಗಭೀಮಾಯೈ ನಮಃ || ೩೭ ||`,
        meaningKn: `೩೭. ವಿಭಾಷ ಶಕ್ತಿಪೀಠ (ತಾಮ್ಲುಕ್, ಪೂರ್ವ ಮೇದಿನಿಪುರ, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ರೂಪನಾರಾಯಣ ನದಿ ತೀರದಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ಪಾದದ ಕೀಲು ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಕಪಾಲಿನಿ (ಭೀಮರೂಪಾ / ಬರ್ಗಭೀಮಾ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಸರ್ವಾನಂದ. ನಿರ್ಭಯತೆ ಮತ್ತು ಸಕಲ ಸಿದ್ಧಿದಾಯಿನಿ.`,
        meaningEn: `37. Vibhash Shakti Peetha (Bargabhima, Tamluk, West Bengal, India): Where Devi Sati's left ankle fell. Presiding Goddess: Sri Kapalini (Bargabhima); Bhairava: Sarvananda. Grants protection and inner power.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೮ · ಪ್ರಭಾಸ (ಸೋಮನಾಥ ಸಮೀಪ) — ಶ್ರೀ ಚಂದ್ರಭಾಗಾ ದೇವಿ",
        verseKn: `ಪ್ರಭಾಸೇ ಉದರಪೀಠೇ ತು ಚಂದ್ರಭಾಗಾ ವಕ್ರತುಂಡಃ |
ಓಂ ಪ್ರಭಾಸ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಚಂದ್ರಭಾಗಾ ದೇವ್ಯೈ ನಮಃ || ೩೮ ||`,
        meaningKn: `೩೮. ಪ್ರಭಾಸ ಶಕ್ತಿಪೀಠ (ಪ್ರಭಾಸ ಪಟ್ಟಣ, ಸೋಮನಾಥ ಸಮೀಪ, ಗುಜರಾತ್): ಸೌರಾಷ್ಟ್ರದ ಪ್ರಭಾಸ ಕ್ಷೇತ್ರದಲ್ಲಿ ಸತೀದೇವಿಯ ಉದರ (ಹೊಟ್ಟೆ) ಭಾಗ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಚಂದ್ರಭಾಗಾ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ವಕ್ರತುಂಡ. ಸೌಮ್ಯ ಶಾಂತಿ, ಆರೋಗ್ಯ ಮತ್ತು ಸಮೃದ್ಧಿ ನೀಡುವ ಕ್ಷೇತ್ರ.`,
        meaningEn: `38. Prabhas Shakti Peetha (Prabhas Patan near Somnath, Gujarat, India): Where Devi Sati's stomach fell. Presiding Goddess: Sri Chandrabhaga; Bhairava: Vakratunda. Bestows serenity, nourishment, and well-being.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೩೯ · ಭೈರವಪರ್ವತ (ಉಜ್ಜಯಿನಿ) — ಶ್ರೀ ಅವಂತೀ (ಹರಸಿದ್ಧಿ ಮಹಾಕಾಳೀ) ದೇವಿ",
        verseKn: `ಭೈರವಪರ್ವತೇ ಓಷ್ಠೇ ತು ಅವಂತೀ ಲಂಬಕರ್ಣಕಃ |
ಓಂ ಭೈರವಪರ್ವತ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಅವಂತೀ ಹರಸಿದ್ಧಿ ದೇವ್ಯೈ ನಮಃ || ೩೯ ||`,
        meaningKn: `೩೯. ಭೈರವಪರ್ವತ ಶಕ್ತಿಪೀಠ (ಉಜ್ಜಯಿನಿ, ಕ್ಷಿಪ್ರಾ ತೀರ, ಮಧ್ಯಪ್ರದೇಶ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಮೇಲಿನ ತುಟಿ / ಮೊಣಕೈ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಅವಂತಿ (ಹರಸಿದ್ಧಿ ಮಹಾಕಾಳಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಲಂಬಕರ್ಣ. ವಿಕ್ರಮಾದಿತ್ಯನು ಪೂಜಿಸಿದ ಸಕಲ ಕಾರ್ಯಸಿದ್ಧಿ ದಾಯಿನಿ.`,
        meaningEn: `39. Bhairavparvat Shakti Peetha (Harsiddhi Mata, Ujjain, MP, India): On the Shipra River where Devi Sati's upper lip/elbow fell. Presiding Goddess: Sri Avanti (Harsiddhi Mahakali); Bhairava: Lambakarna. Grants success and valor.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೦ · ಜನಸ್ಥಾನ (ನಾಸಿಕ್) — ಶ್ರೀ ಭ್ರಾಮರೀ (ಭದ್ರಕಾಳೀ / ಸಪ್ತಶೃಂಗೀ) ದೇವಿ",
        verseKn: `ಜನಸ್ಥಾನೇ ಚಿಬುಕೇ ತು ಭ್ರಾಮರೀ ವಿಕೃತಾಕ್ಷಕಃ |
ಓಂ ಜನಸ್ಥಾನ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಭ್ರಾಮರೀ ದೇವ್ಯೈ ನಮಃ || ೪೦ ||`,
        meaningKn: `೪೦. ಜನಸ್ಥಾನ ಶಕ್ತಿಪೀಠ (ನಾಸಿಕ್ / ಸಪ್ತಶೃಂಗಿ, ಗೋದಾವರಿ ತೀರ, ಮಹಾರಾಷ್ಟ್ರ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಗಲ್ಲ (ಚಿಬುಕ) ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಭ್ರಾಮರಿ (ಭದ್ರಕಾಳಿ / ಸಪ್ತಶೃಂಗಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ವಿಕೃತಾಕ್ಷ. ಸಂಕಷ್ಟ ನಿವಾರಣೆ ಮತ್ತು ದೈವಿಕ ರಕ್ಷಣೆಯ ಕ್ಷೇತ್ರ.`,
        meaningEn: `40. Janasthan Shakti Peetha (Nashik / Saptashrungi, Maharashtra, India): Where Devi Sati's chin fell. Presiding Goddess: Sri Bhramari (Bhadrakali); Bhairava: Vikritaksha. Bestows protection and strength.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೧ · ಸರ್ವಶೈಲ (ಗೋದಾವರಿ ತೀರ) — ಶ್ರೀ ವಿಶ್ವೇಶ್ವರೀ (ರಾಗಿಣೀ / ಮಾಣಿಕ್ಯಾಂಬಾ) ದೇವಿ",
        verseKn: `ಗೋದಾವರ್ಯಾಂ ಕಪೋಲೇ ತು ವಿಶ್ವೇಶ್ವರೀ ವತ್ಸನಾಭಃ |
ಓಂ ಸರ್ವಶೈಲ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಿಶ್ವೇಶ್ವರೀ ದೇವ್ಯೈ ನಮಃ || ೪೧ ||`,
        meaningKn: `೪೧. ಸರ್ವಶೈಲ / ಗೋದಾವರಿ ತೀರ ಶಕ್ತಿಪೀಠ (ಕೋಟಿಲಿಂಗೇಶ್ವರ, ರಾಜಮಂಡ್ರಿ / ದ್ರಾಕ್ಷಾರಾಮ, ಆಂಧ್ರಪ್ರದೇಶ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಕೆನ್ನೆಗಳು ಬಿದ್ದವು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ವಿಶ್ವೇಶ್ವರಿ (ರಾಗಿಣಿ / ಮಾಣಿಕ್ಯಾಂಬಾ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ವತ್ಸನಾಭ (ದಂಡಪಾಣಿ). ಐಶ್ವರ್ಯ ಮತ್ತು ಶಾಂತಿದಾಯಿನಿ.`,
        meaningEn: `41. Sarvashaila / Godavari Tir Shakti Peetha (Rajahmundry, Andhra Pradesh, India): Where Devi Sati's cheeks fell. Presiding Goddess: Sri Vishweshwari (Rakini); Bhairava: Vatsanabha. Grants abundance and serenity.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೨ · ವಿರಾಟ (ಬೈರಾಟ್) — ಶ್ರೀ ಅಂಬಿಕಾ ದೇವಿ",
        verseKn: `ವಿರಾಟೇ ವಾಮಪಾದಾಂಗುಲ್ಯಾಂ ಅಂಬಿಕಾ ಅಮೃತಸ್ತಥಾ |
ಓಂ ವಿರಾಟ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಅಂಬಿಕಾ ದೇವ್ಯೈ ನಮಃ || ೪೨ ||`,
        meaningKn: `೪೨. ವಿರಾಟ ಶಕ್ತಿಪೀಠ (ವಿರಾಟನಗರ / ಬೈರಾಟ್, ಜೈಪುರ ಸಮೀಪ, ರಾಜಸ್ಥಾನ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ಪಾದದ ಬೆರಳುಗಳು ಬಿದ್ದವು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಅಂಬಿಕಾ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಅಮೃತ. ಪಾಂಡವರ ಅಜ್ಞಾತವಾಸದ ಪವಿತ್ರ ಭೂಮಿಯಲ್ಲಿ ರಕ್ಷಣೆ ನೀಡುವ ತಾಯಿ.`,
        meaningEn: `42. Birat Shakti Peetha (Viratnagar, near Jaipur, Rajasthan, India): Where Devi Sati's left foot toes fell. Presiding Goddess: Sri Ambika; Bhairava: Amrita. Bestows longevity, courage, and shelter.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೩ · ರತ್ನಾವಳಿ (ಖಾನಾಕುಲ್) — ಶ್ರೀ ಕುಮಾರೀ (ಆನಂದಮಯೀ) ದೇವಿ",
        verseKn: `ರತ್ನಾವಲ್ಯಾಂ ದಕ್ಷಸ್ಕಂಧೇ ಕುಮಾರೀ ಶಿವಭೈರವಃ |
ಓಂ ರತ್ನಾವಳೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕುಮಾರೀ ದೇವ್ಯೈ ನಮಃ || ೪೩ ||`,
        meaningKn: `೪೩. ರತ್ನಾವಳಿ ಶಕ್ತಿಪೀಠ (ಖಾನಾಕುಲ್, ಹೂಗ್ಲಿ, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ರತ್ನಾಕರ ನದಿಯ ತೀರದಲ್ಲಿ ಸತೀದೇವಿಯ ಬಲ ಭುಜ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಕುಮಾರಿ (ಆನಂದಮಯಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಶಿವ. ಚಿರಯೌವನ, ಸದ್ಬುದ್ಧಿ ಮತ್ತು ಆನಂದ ನೀಡುವ ಕ್ಷೇತ್ರ.`,
        meaningEn: `43. Ratnavali Shakti Peetha (Khanakul, Hooghly, West Bengal, India): Along the Ratnakara River where Devi Sati's right shoulder fell. Presiding Goddess: Sri Kumari (Anandamayi); Bhairava: Shiva. Bestows joy and wisdom.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೪ · ಮಿಥಿಲಾ (ಜನಕಪುರ) — ಶ್ರೀ ಉಮಾ (ಮಹಾದೇವೀ) ದೇವಿ",
        verseKn: `ಮಿಥಿಲಾಯಾಂ ವಾಮಸ್ಕಂಧೇ ಉಮಾ ಮಹೋದರಸ್ತಥಾ |
ಓಂ ಮಿಥಿಲಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಉಮಾ ಮಹಾದೇವ್ಯೈ ನಮಃ || ೪೪ ||`,
        meaningKn: `೪೪. ಮಿಥಿಲಾ ಶಕ್ತಿಪೀಠ (ಜನಕಪುರ ಧಾಮ, ನೇಪಾಳ / ಬಿಹಾರ ಗಡಿ): ಸೀತಾಮಾತೆಯ ಜನ್ಮಭೂಮಿಯಾದ ಮಿಥಿಲೆಯಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ಭುಜ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಉಮಾ (ಮಹಾದೇವಿ / ರಾಜದೇವಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಮಹೋದರ. ಪಾತಿವ್ರತ್ಯ, ಭಕ್ತಿ ಮತ್ತು ಜ್ಞಾನದಾಯಿನಿ.`,
        meaningEn: `44. Mithila Shakti Peetha (Janakpur, Nepal / Bihar Border): Where Devi Sati's left shoulder fell. Presiding Goddess: Sri Uma (Mahadevi); Bhairava: Mahodara. Grants wisdom, devotion, and familial harmony.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೫ · ನಲಹಾಟಿ (ನಲಟೇಶ್ವರಿ) — ಶ್ರೀ ಕಾಳಿಕಾ (ನಲಟೇಶ್ವರೀ) ದೇವಿ",
        verseKn: `ನಲಹಾಟೇ ನಳಾಸ್ಥಿಪೀಠೇ ಕಾಳಿಕಾ ಯೋಗೀಶಸ್ತಥಾ |
ಓಂ ನಲಹಾಟಿ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕಾಳಿಕಾ ನಲಟೇಶ್ವರ್ಯೈ ನಮಃ || ೪೫ ||`,
        meaningKn: `೪೫. ನಲಹಾಟಿ ಶಕ್ತಿಪೀಠ (ಬೀರ್‌ಭೂಮ್, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಪ್ರಶಾಂತ ಬೆಟ್ಟದ ಮೇಲೆ ಸತೀದೇವಿಯ ನಳಾಸ್ಥಿ (ಗಂಟಲಿನ ನಾಳ) ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಕಾಳಿಕಾ (ಮಾ ನಲಟೇಶ್ವರಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಯೋಗೀಶ. ವಾಕ್ಶುದ್ಧಿ ಮತ್ತು ಯೋಗಸಿದ್ಧಿ ಕರುಣಿಸುವ ತಾಯಿ.`,
        meaningEn: `45. Nalhati Shakti Peetha (Birbhum, West Bengal, India): Where Devi Sati's vocal pipe (nala) fell. Presiding Goddess: Sri Kalika (Maa Nalateshwari); Bhairava: Yogisha. Bestows eloquence and yogic grace.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೬ · ಕರ್ಣಾಟ (ಚಾಮುಂಡಿ ಬೆಟ್ಟ, ಮೈಸೂರು) — ಶ್ರೀ ಜಯದುರ್ಗಾ (ಚಾಮುಂಡೇಶ್ವರೀ) ದೇವಿ",
        verseKn: `ಕರ್ಣಾಟೇ ಶ್ರವಣಪೀಠೇ ತು ಜಯದುರ್ಗಾ ಅಭಿರುಸ್ತಥಾ |
ಓಂ ಕರ್ಣಾಟ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರೀ ದೇವ್ಯೈ ನಮಃ || ೪೬ ||`,
        meaningKn: `೪೬. ಕರ್ಣಾಟ ಶಕ್ತಿಪೀಠ (ಚಾಮುಂಡಿ ಬೆಟ್ಟ, ಮೈಸೂರು, ಕರ್ನಾಟಕ): ಸತೀದೇವಿಯ ಎರಡೂ ಕಿವಿಗಳು / ಕೇಶರಾಶಿ ಬಿದ್ದ ಕರ್ನಾಟಕದ ಹೆಮ್ಮೆಯ ಮಹಾ ಶಕ್ತಿಪೀಠ. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಜಯದುರ್ಗಾ (ಚಾಮುಂಡೇಶ್ವರಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಅಭಿರು. ಮಹಿಷಾಸುರಮರ್ದಿನಿಯಾಗಿ ಭಕ್ತರನ್ನು ನಿರಂತರವಾಗಿ ಕಾಯುವ ನಾಡದೇವತೆ.`,
        meaningEn: `46. Karnat Shakti Peetha (Chamundi Hill, Mysuru, Karnataka, India): Where Devi Sati's ears/hair fell. Presiding Goddess: Sri Jayadurga (Chamundeshwari); Bhairava: Abhiru. Guardian Mother of Karnataka granting victory over evil.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೭ · ವಕ್ರೇಶ್ವರ (ಬಕ್ರೇಶ್ವರ) — ಶ್ರೀ ಮಹಿಷಮರ್ದಿನೀ ದೇವಿ",
        verseKn: `ವಕ್ರೇಶ್ವರೇ ಭ್ರೂಮಧ್ಯೇ ತು ಮಹಿಷಮರ್ದಿನೀ ವಕ್ರನಾಥಃ |
ಓಂ ವಕ್ರೇಶ್ವರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಿಷಮರ್ದಿನೀ ದೇವ್ಯೈ ನಮಃ || ೪೭ ||`,
        meaningKn: `೪೭. ವಕ್ರೇಶ್ವರ ಶಕ್ತಿಪೀಠ (ಬೀರ್‌ಭೂಮ್, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಪವಿತ್ರ ಬಿಸಿ ನೀರಿನ ಕುಂಡಗಳ ಕ್ಷೇತ್ರದಲ್ಲಿ ಸತೀದೇವಿಯ ಭ್ರೂಮಧ್ಯ (ಮನಸ್ಸು) ಭಾಗ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಮಹಿಷಮರ್ದಿನಿ; ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ವಕ್ರನಾಥ. ಮನಃಶಾಂತಿ, ಏಕಾಗ್ರತೆ ಮತ್ತು ದುಷ್ಟಸಂಹಾರ ಶಕ್ತಿ ನೀಡುವ ಪೀಠ.`,
        meaningEn: `47. Vakreshwar / Bakreshwar Shakti Peetha (Birbhum, West Bengal, India): Famed for sacred hot springs where the portion between Devi Sati's eyebrows fell. Presiding Goddess: Sri Mahishamardini; Bhairava: Vakranatha. Grants mental mastery.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೮ · ಯಶೋರ (ಈಶ್ವರೀಪುರ) — ಶ್ರೀ ಯಶೋರೇಶ್ವರೀ ದೇವಿ",
        verseKn: `ಯಶೋರೇ ಪಾಣಿಪಾದೇ ತು ಯಶೋರೇಶ್ವರೀ ಚಂಡಕಃ |
ಓಂ ಯಶೋರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಯಶೋರೇಶ್ವರೀ ದೇವ್ಯೈ ನಮಃ || ೪೮ ||`,
        meaningKn: `೪೮. ಯಶೋರ ಶಕ್ತಿಪೀಠ (ಈಶ್ವರೀಪುರ, ಸತ್ಖೀರಾ, ಬಾಂಗ್ಲಾದೇಶ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಅಂಗೈ ಮತ್ತು ಪಾದತಳಗಳು ಬಿದ್ದವು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಯಶೋರೇಶ್ವರಿ (ಜೆಶೋರೇಶ್ವರಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ಚಂಡ. ಭಕ್ತರಿಗೆ ಯಶಸ್ಸು, ಕೀರ್ತಿ ಮತ್ತು ಸರ್ವರಕ್ಷಣೆ ನೀಡುವ ಪೀಠ.`,
        meaningEn: `48. Jeshoreshwari Shakti Peetha (Ishwaripur, Satkhira, Bangladesh): Where Devi Sati's palms and soles fell. Presiding Goddess: Maa Jeshoreshwari; Bhairava: Chanda. Bestows success, renown, and protection.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೪೯ · ಅಟ್ಟಹಾಸ (ಲಾಭ್‌ಪುರ) — ಶ್ರೀ ಫುಲ್ಲರಾ ದೇವಿ",
        verseKn: `ಅಟ್ಟಹಾಸೇಽಧರೋಷ್ಠೇ ತು ಫುಲ್ಲರಾ ವಿಶ್ವೇಶಸ್ತಥಾ |
ಓಂ ಅಟ್ಟಹಾಸ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಫುಲ್ಲರಾ ದೇವ್ಯೈ ನಮಃ || ೪೯ ||`,
        meaningKn: `೪೯. ಅಟ್ಟಹಾಸ ಶಕ್ತಿಪೀಠ (ಲಾಭ್‌ಪುರ, ಬೀರ್‌ಭೂಮ್, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಕೆಳಗಿನ ತುಟಿ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಫುಲ್ಲರಾ (ಅರಳಿದ ಕಮಲದಂತೆ ಪ್ರಸನ್ನೆ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ವಿಶ್ವೇಶ. ಹೃದಯವಿಕಾಸ, ಕರುಣೆ ಮತ್ತು ಆನಂದದಾಯಿನಿ.`,
        meaningEn: `49. Attahas Shakti Peetha (Labhpur, Birbhum, West Bengal, India): Where Devi Sati's lower lip fell. Presiding Goddess: Maa Phullara; Bhairava: Vishwesha. Bestows blossoming joy, grace, and fulfillment.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೫೦ · ನಂದೀಪುರ (ಸೈಂಥಿಯಾ) — ಶ್ರೀ ನಂದಿನೀ (ನಂದಿಕೇಶ್ವರೀ) ದೇವಿ",
        verseKn: `ನಂದೀಪುರೇ ಕಂಠಹಾರೇ ನಂದಿನೀ ನಂದಿಕೇಶ್ವರಃ |
ಓಂ ನಂದೀಪುರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ನಂದಿನೀ ದೇವ್ಯೈ ನಮಃ || ೫೦ ||`,
        meaningKn: `೫೦. ನಂದೀಪುರ ಶಕ್ತಿಪೀಠ (ಸೈಂಥಿಯಾ, ಬೀರ್‌ಭೂಮ್, ಪಶ್ಚಿಮ ಬಂಗಾಳ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಪವಿತ್ರ ಕಂಠಹಾರ ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ನಂದಿನಿ (ನಂದಿಕೇಶ್ವರಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ನಂದಿಕೇಶ್ವರ. ಭಕ್ತರಿಗೆ ಸಂತೋಷ, ಶುಭ ಮತ್ತು ಶಿವಭಕ್ತಿ ಕರುಣಿಸುವ ಕ್ಷೇತ್ರ.`,
        meaningEn: `50. Nandipur Shakti Peetha (Sainthia, Birbhum, West Bengal, India): Where Devi Sati's necklace fell. Presiding Goddess: Sri Nandini (Nandikeshwari); Bhairava: Nandikeshwara. Bestows delight and devotion.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೫೧ · ಲಂಕಾ (ನೈನತೀವು / ತ್ರಿಕೋಣಮಲೈ) — ಶ್ರೀ ಇಂದ್ರಾಕ್ಷೀ (ಶಂಕರೀ / ನಾಗಪೂಷಣಿ) ದೇವಿ",
        verseKn: `ಲಂಕಾಯಾಂ ಪಾದನೂಪುರೇ ಇಂದ್ರಾಕ್ಷೀ ರಾಕ್ಷಸೇಶ್ವರಃ |
ಓಂ ಲಂಕಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಇಂದ್ರಾಕ್ಷೀ ಶಂಕರೀ ದೇವ್ಯೈ ನಮಃ || ೫೧ ||`,
        meaningKn: `೫೧. ಲಂಕಾ ಶಕ್ತಿಪೀಠ (ನೈನತೀವು / ತ್ರಿಕೋಣಮಲೈ, ಶ್ರೀಲಂಕಾ): ಇಲ್ಲಿ ಸತೀದೇವಿಯ ಕಾಲಿನ ನೂಪುರ (ಗೆಜ್ಜೆ) ಬಿದ್ದಿತು. ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ: ಶ್ರೀ ಇಂದ್ರಾಕ್ಷಿ (ನಾಗಪೂಷಣಿ ಅಮ್ಮನ್ / ಶಂಕರಿ); ಕ್ಷೇತ್ರಪಾಲ ಭೈರವ: ಶ್ರೀ ರಾಕ್ಷಸೇಶ್ವರ. ಸಕಲ ರೋಗನಿವಾರಣೆ, ದೃಷ್ಟಿದೋಷ ಪರಿಹಾರ ಮತ್ತು ದಿವ್ಯ ರಕ್ಷಣೆ ನೀಡುವ ಕ್ಷೇತ್ರ.`,
        meaningEn: `51. Lanka Shakti Peetha (Nainativu / Trincomalee, Sri Lanka): Where Devi Sati's anklet (silambu) fell. Presiding Goddess: Sri Indrakshi (Nagapooshani / Shankari); Bhairava: Rakshaseshwara. Grants healing and divine protection.`,
      },
      {
        headingKn: "ಶಕ್ತಿಪೀಠ ೫೨ · ಆರಾಸುರ (ಅಂಬಾಜಿ, ಗಬ್ಬರ್ ಬೆಟ್ಟ) — ಶ್ರೀ ಅಂಬಾಜೀ ಮಾತಾ",
        verseKn: `ಆರಾಸುರೇ ಹೃದಯಪೀಠೇ ಅಂಬಾಜೀ ವೀಸಾಯಂತ್ರಗಾ |
ಓಂ ಆರಾಸುರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಅಂಬಾಜೀ ದೇವ್ಯೈ ನಮಃ || ೫೨ ||`,
        meaningKn: `೫೨. ಆರಾಸುರ ಅಂಬಾಜಿ ಮಹಾ ಶಕ್ತಿಪೀಠ (ಗಬ್ಬರ್ ಬೆಟ್ಟ, ಬನಾಸ್‌ಕಾಂತಾ, ಗುಜರಾತ್): ೫೨ನೇ ಪವಿತ್ರ ಶಕ್ತಿಪೀಠದಲ್ಲಿ ಸತೀದೇವಿಯ ಹೃದಯ ಭಾಗ ಬಿದ್ದಿತು. ಇಲ್ಲಿ ಯಾವುದೇ ಮೂರ್ತಿಯಿಲ್ಲದೆ ಪವಿತ್ರ ಸುವರ್ಣ 'ಶ್ರೀ ವೀಸಾ ಯಂತ್ರ'ವನ್ನೇ ಜಗನ್ಮಾತೆಯಾಗಿ ಆರಾಧಿಸಲಾಗುತ್ತದೆ. ಭಕ್ತರಿಗೆ ಸಕಲ ಸಿದ್ಧಿ, ಸಮೃದ್ಧಿ ಮತ್ತು ಮೋಕ್ಷದಾಯಿನಿ.`,
        meaningEn: `52. Arasur Ambaji Shakti Peetha (Gabbar Hill, Banaskantha, Gujarat, India): The 52nd sacred Shakti Peetha where Devi Sati's heart fell, uniquely worshipped in the form of the consecrated golden Sri Visa Yantra. Bestows supreme grace and prosperity.`,
      },
      {
        headingKn: "ಫಲಶ್ರುತಿ · Concluding Blessing of the 52 Shakti Peethas",
        verseKn: `ದ್ವಿಪಂಚಾಶತ್ ಮಹಾಪೀಠಂ ಯಃ ಪಠೇದ್ ಭಕ್ತಿಸಂಯುತಃ |
ಸರ್ವಪಾಪ ವಿನಿರ್ಮುಕ್ತಃ ಶಕ್ತಿಲೋಕಂ ಸ ಗಚ್ಛತಿ || ಫಲಶ್ರುತಿಃ ||`,
        meaningKn: `ಯಾರು ಭಕ್ತಿಶ್ರದ್ಧೆಯಿಂದ ಈ ೫೨ ಮಹಾ ಶಕ್ತಿಪೀಠಗಳ ಪ್ರತಿಯೊಂದು ದೇವಿಯ ಪವಿತ್ರ ಸ್ತೋತ್ರ ಮತ್ತು ನಾಮಾವಳಿಯನ್ನು ನಿತ್ಯ ಪಠಿಸುತ್ತಾರೋ, ಅವರು ಸಮಸ್ತ ಪಾಪ, ಭಯ ಮತ್ತು ರೋಗಗಳಿಂದ ಮುಕ್ತರಾಗಿ ಜಗನ್ಮಾತೆಯ ಪರಮ ಕೃಪೆ ಮತ್ತು ಸಕಲ ಸಿದ್ಧಿಗಳನ್ನು ಪಡೆಯುತ್ತಾರೆ.

✦ ಸಮಗ್ರ ಫಲಶ್ರುತಿ: ಈ ೫೨ ಶಕ್ತಿಪೀಠ ಮಂತ್ರಗಳನ್ನು ಶುಕ್ರವಾರ, ಮಂಗಳವಾರ, ಅಷ್ಟಮಿ, ಪೌರ್ಣಮಿ ಅಥವಾ ನವರಾತ್ರಿಗಳಲ್ಲಿ ಪಠಿಸುವುದರಿಂದ ಸಮಸ್ತ ೫೨ ತೀರ್ಥಕ್ಷೇತ್ರಗಳ ದರ್ಶನ ಪುಣ್ಯ, ಕುಟುಂಬ ರಕ್ಷಣೆ, ಆರೋಗ್ಯ, ಐಶ್ವರ್ಯ ಮತ್ತು ಮೋಕ್ಷಫಲ ಲಭಿಸುತ್ತದೆ.`,
        meaningEn: `Whoever recites the individual sacred hymns and names of all 52 Maha Shakti Peethas with devotion is freed from all sins, fear, and affliction, attaining the supreme grace and protection of the Divine Mother.

✦ Combined Phala: Reciting these 52 Shakti Peetha mantras on Fridays, Tuesdays, Ashtami, Purnima, or during Navaratri confers the spiritual merit of visiting all 52 sacred shrines, along with family protection, health, prosperity, and liberation.`,
      },
    ].map((stanza, idx) => {
      const phala = SHAKTIPEETHA_52_PHALA[idx];
      if (!phala) return stanza;
      return {
        ...stanza,
        meaningKn: `${stanza.meaningKn}\n\n✦ ಫಲಶ್ರುತಿ (ಮಂತ್ರ ಜಪ ಫಲ): ${phala.kn}`,
        meaningEn: `${stanza.meaningEn}\n\n✦ Phala (Chanting Benefit): ${phala.en}`,
      };
    }),
    kannadaText: `ಯಾ ದೇವೀ ಸರ್ವಭೂತೇಷು ಶಕ್ತಿರೂಪೇಣ ಸಂಸ್ಥಿತಾ |
ನಮಸ್ತಸ್ಯೈ ನಮಸ್ತಸ್ಯೈ ನಮಸ್ತಸ್ಯೈ ನಮೋ ನಮಃ ||
ಹಿಂಗುಳಾದಿ ಮಹಾಪೀಠೇ ಸತೀ ಅಂಗ ಸಮುದ್ಭವೇ |
ದ್ವಿಪಂಚಾಶತ್ ಸುಪೀಠೇಷು ಶಕ್ತಿರೂಪೇ ನಮೋಽಸ್ತುತೇ || ಧ್ಯಾನಮ್ ||

೧. ಹಿಂಗುಳಾಯಾಂ ಬ್ರಹ್ಮರಂಧ್ರೇ ಕೊಟ್ಟರೀ ಭೀಮಲೋಚನಃ |
ಓಂ ಹಿಂಗುಳಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕೊಟ್ಟರೀ ದೇವ್ಯೈ ನಮಃ || ೧ ||

೨. ಶರ್ಕರೇ ತ್ರಿಣೇತ್ರಪೀಠೇ ಮಹಿಷಮರ್ದಿನೀ ಕ್ರೋಧೀಶಃ |
ಓಂ ಶರ್ಕರಾರೇ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಿಷಮರ್ದಿನೀ ದೇವ್ಯೈ ನಮಃ || ೨ ||

೩. ಸುಗಂಧಾಯಾಂ ನಾಸಿಕಾಯಾಂ ಸುನಂದಾ ತ್ರ್ಯಂಬಕಸ್ತಥಾ |
ಓಂ ಸುಗಂಧಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಸುನಂದಾ ದೇವ್ಯೈ ನಮಃ || ೩ ||

೪. ಕಾಶ್ಮೀರೇ ಕಂಠದೇಶೇ ತು ಮಹಾಮಾಯಾ ತ್ರಿಸಂಧ್ಯಕಃ |
ಓಂ ಕಾಶ್ಮೀರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಾಮಾಯಾ ದೇವ್ಯೈ ನಮಃ || ೪ ||

೫. ಜ್ವಾಲಾಯಾಂ ಜಿಹ್ವಿಕಾಪೀಠೇ ಸಿದ್ಧಿದಾ ಉನ್ಮತ್ತಭೈರವಃ |
ಓಂ ಜ್ವಾಲಾಮುಖೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಸಿದ್ಧಿದಾ ಅಂಬಿಕಾಯೈ ನಮಃ || ೫ ||

೬. ಜಲಂಧರೇ ವಾಮಸ್ತನೇ ತ್ರಿಪುರಮಾಲಿನೀ ಭೀಷಣಃ |
ಓಂ ಜಲಂಧರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ತ್ರಿಪುರಮಾಲಿನೀ ದೇವ್ಯೈ ನಮಃ || ೬ ||

೭. ವೈದ್ಯನಾಥೇ ಹೃದಯಪೀಠೇ ಜಯದುರ್ಗಾ ಚ ವೈದ್ಯಕಃ |
ಓಂ ವೈದ್ಯನಾಥ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಜಯದುರ್ಗಾ ದೇವ್ಯೈ ನಮಃ || ೭ ||

೮. ನೇಪಾಳೇ ಜಾನುಯುಗ್ಮೇ ತು ಮಹಾಶಿರಾ ಕಪಾಲಿಕಃ |
ಓಂ ಗುಹ್ಯೇಶ್ವರೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಾಶಿರಾ ದೇವ್ಯೈ ನಮಃ || ೮ ||

೯. ಮಾನಸೇ ದಕ್ಷಹಸ್ತೇ ತು ದಾಕ್ಷಾಯಣೀ ಅಮರಸ್ತಥಾ |
ಓಂ ಮಾನಸ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ದಾಕ್ಷಾಯಣೀ ದೇವ್ಯೈ ನಮಃ || ೯ ||

೧೦. ಉತ್ಕಲೇ ನಾಭಿಪೀಠೇ ತು ವಿಮಲಾ ಜಗನ್ನಾಥಕಃ |
ಓಂ ಉತ್ಕಲ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಿರಜಾ ವಿಮಲಾ ದೇವ್ಯೈ ನಮಃ || ೧೦ ||

೧೧. ಗಂಡಕ್ಯಾಂ ದಕ್ಷಗಂಡೇ ತು ಗಂಡಕೀ ಚಕ್ರಪಾಣಿಕಃ |
ಓಂ ಗಂಡಕೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಗಂಡಕೀ ಚಂಡೀ ದೇವ್ಯೈ ನಮಃ || ೧೧ ||

೧೨. ಬಹುಳಾಯಾಂ ವಾಮಬಾಹೌ ಬಹುಳಾ ಭೀರುಕಸ್ತಥಾ |
ಓಂ ಬಹುಳಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಬಹುಳಾ ದೇವ್ಯೈ ನಮಃ || ೧೨ ||

೧೩. ಉಜ್ಜನ್ಯಾಂ ಕೂರ್ಪರೇ ಪೀಠೇ ಮಂಗಳಚಂಡಿಕಾ ಕಪಿಲಃ |
ಓಂ ಉಜ್ಜನಿ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಂಗಳಚಂಡಿಕಾ ದೇವ್ಯೈ ನಮಃ || ೧೩ ||

೧೪. ತ್ರಿಪುರಾಯಾಂ ದಕ್ಷಪಾದೇ ತ್ರಿಪುರಸುಂದರೀ ತ್ರಿಪುರೇಶಃ |
ಓಂ ತ್ರಿಪುರಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ತ್ರಿಪುರಸುಂದರೀ ದೇವ್ಯೈ ನಮಃ || ೧೪ ||

೧೫. ಚಟ್ಟಲೇ ದಕ್ಷಬಾಹೌ ತು ಭವಾನೀ ಚಂದ್ರಶೇಖರಃ |
ಓಂ ಚಟ್ಟಲ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಭವಾನೀ ದೇವ್ಯೈ ನಮಃ || ೧೫ ||

೧೬. ತ್ರಿಸ್ರೋತಾಯಾಂ ವಾಮಪಾದೇ ಭ್ರಾಮರೀ ಈಶ್ವರಸ್ತಥಾ |
ಓಂ ತ್ರಿಸ್ರೋತಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಭ್ರಾಮರೀ ದೇವ್ಯೈ ನಮಃ || ೧೬ ||

೧೭. ಕಾಮಗಿರೌ ಯೋನಿಪೀಠೇ ಕಾಮಾಖ್ಯಾ ಚ ಉಮಾನಂದಃ |
ಓಂ ಕಾಮಗಿರಿ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕಾಮಾಖ್ಯಾ ದೇವ್ಯೈ ನಮಃ || ೧೭ ||

೧೮. ಕ್ಷೀರಗ್ರಾಮೇ ದಕ್ಷಾಂಗುಷ್ಠೇ ಜುಗಾದ್ಯಾ ಕ್ಷೀರಖಂಡಕಃ |
ಓಂ ಕ್ಷೀರಗ್ರಾಮ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಜುಗಾದ್ಯಾ ದೇವ್ಯೈ ನಮಃ || ೧೮ ||

೧೯. ಕಾಳೀಪೀಠೇ ಪಾದಾಂಗುಲ್ಯಾಂ ಕಾಳಿಕಾ ನಕುಲೀಶ್ವರಃ |
ಓಂ ಕಾಳೀಘಾಟ್ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕಾಳಿಕಾ ದೇವ್ಯೈ ನಮಃ || ೧೯ ||

೨೦. ಪ್ರಯಾಗೇ ಹಸ್ತಾಂಗುಲ್ಯಾಂ ತು ಲಲಿತಾ ಭವಭೈರವಃ |
ಓಂ ಪ್ರಯಾಗ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಲಲಿತಾ ಅಲೋಪೀ ದೇವ್ಯೈ ನಮಃ || ೨೦ ||

೨೧. ಜಯಂತ್ಯಾಂ ವಾಮಜಂಘಾಯಾಂ ಜಯಂತೀ ಕ್ರಮದೀಶ್ವರಃ |
ಓಂ ಜಯಂತೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಜಯಂತೀ ದೇವ್ಯೈ ನಮಃ || ೨೧ ||

೨೨. ಕಿರೀಟೇ ಮುಕುಟಪೀಠೇ ತು ವಿಮಲಾ ಸಂವರ್ತಭೈರವಃ |
ಓಂ ಕಿರೀಟ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಿಮಲಾ ಕಿರೀಟೇಶ್ವರ್ಯೈ ನಮಃ || ೨೨ ||

೨೩. ವಾರಾಣಸ್ಯಾಂ ಕುಂಡಲೇ ತು ವಿಶಾಲಾಕ್ಷೀ ಕಾಲಭೈರವಃ |
ಓಂ ಕಾಶೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಿಶಾಲಾಕ್ಷೀ ದೇವ್ಯೈ ನಮಃ || ೨೩ ||

೨೪. ಕನ್ಯಾಶ್ರಮೇ ಪೃಷ್ಠದೇಶೇ ಶರ್ವಾಣೀ ನಿಮಿಷಸ್ತಥಾ |
ಓಂ ಕನ್ಯಾಕುಮಾರೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಶರ್ವಾಣೀ ದೇವ್ಯೈ ನಮಃ || ೨೪ ||

೨೫. ಕುರುಕ್ಷೇತ್ರೇ ಗುಲ್ಫಪೀಠೇ ಸಾವಿತ್ರೀ ಸ್ಥಾಣುಭೈರವಃ |
ಓಂ ಕುರುಕ್ಷೇತ್ರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಸಾವಿತ್ರೀ ಭದ್ರಕಾಳ್ಯೈ ನಮಃ || ೨೫ ||

೨೬. ಮಣಿಬಂಧೇ ಮಣಿಕಂಠೇ ಗಾಯತ್ರೀ ಸರ್ವಾನಂದಕಃ |
ಓಂ ಮಣಿಬಂಧ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಗಾಯತ್ರೀ ದೇವ್ಯೈ ನಮಃ || ೨೬ ||

೨೭. ಶ್ರೀಶೈಲೇ ಗ್ರೀವಪೀಠೇ ತು ಮಹಾಲಕ್ಷ್ಮೀ ಶಂಬರಾನಂದಃ |
ಓಂ ಶ್ರೀಶೈಲ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ದೇವ್ಯೈ ನಮಃ || ೨೭ ||

೨೮. ಕಾಂಚ್ಯಾಂ ಕಂಕಾಲಪೀಠೇ ತು ದೇವಗರ್ಭಾ ಚ ರುರುಭೈರವಃ |
ಓಂ ಕಾಂಚೀ ಕಂಕಾಲಿತಲಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ದೇವಗರ್ಭಾ ದೇವ್ಯೈ ನಮಃ || ೨೮ ||

೨೯. ಕಾಲಮಾಧವ ಪೀಠೇ ತು ವಾಮನಿತಂಬೇ ಕಾಳಿಕಾ |
ಅಸಿತಾಂಗ ಭೈರವಯುತಾ ಶ್ರೀ ಕಾಳೀ ದೇವ್ಯೈ ನಮೋ ನಮಃ || ೨೯ ||

೩೦. ಶೋಣದೇಶೇ ದಕ್ಷನಿತಂಬೇ ನರ್ಮದಾ ಭದ್ರಸೇನಕಃ |
ಓಂ ಶೋಣದೇಶ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ನರ್ಮದಾ ದೇವ್ಯೈ ನಮಃ || ೩೦ ||

೩೧. ರಾಮಗಿರೌ ದಕ್ಷಸ್ತನೇ ಶಿವಾನೀ ಚಂಡಭೈರವಃ |
ಓಂ ರಾಮಗಿರಿ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಶಿವಾನೀ ಶಾರದಾ ದೇವ್ಯೈ ನಮಃ || ೩೧ ||

೩೨. ವೃಂದಾವನೇ ಕೇಶಪಾಶೇ ಉಮಾ ಕಾತ್ಯಾಯನೀ ಭೂತೇಶಃ |
ಓಂ ವೃಂದಾವನ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಉಮಾ ಕಾತ್ಯಾಯನ್ಯೈ ನಮಃ || ೩೨ ||

೩೩. ಶುಚೌ ಊರ್ಧ್ವದಂತಪೀಠೇ ನಾರಾಯಣೀ ಚ ಸಂಹಾರಃ |
ಓಂ ಶುಚೀಂದ್ರಂ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ನಾರಾಯಣೀ ದೇವ್ಯೈ ನಮಃ || ೩೩ ||

೩೪. ಪಂಚಸಾಗರೇಽಧೋದಂತೇ ವಾರಾಹೀ ಚ ಮಹಾರುದ್ರಃ |
ಓಂ ಪಂಚಸಾಗರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಾರಾಹೀ ದೇವ್ಯೈ ನಮಃ || ೩೪ ||

೩೫. ಕರತೋಯಾಯಾಂ ವಾಮನೂಪುರೇ ಅಪರ್ಣಾ ವಾಮನಸ್ತಥಾ |
ಓಂ ಕರತೋಯಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಅಪರ್ಣಾ ದೇವ್ಯೈ ನಮಃ || ೩೫ ||

೩೬. ಶ್ರೀಪರ್ವತೇ ದಕ್ಷಗುಲ್ಫೇ ಶ್ರೀಸುಂದರೀ ಸುಂದರಾನಂದಃ |
ಓಂ ಶ್ರೀಪರ್ವತ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಶ್ರೀಸುಂದರೀ ಭ್ರಮರಾಂಬಾಯೈ ನಮಃ || ೩೬ ||

೩೭. ವಿಭಾಷೇ ವಾಮಗುಲ್ಫೇ ತು ಕಪಾಲಿನೀ ಸರ್ವಾನಂದಃ |
ಓಂ ವಿಭಾಷ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕಪಾಲಿನೀ ಬರ್ಗಭೀಮಾಯೈ ನಮಃ || ೩೭ ||

೩೮. ಪ್ರಭಾಸೇ ಉದರಪೀಠೇ ತು ಚಂದ್ರಭಾಗಾ ವಕ್ರತುಂಡಃ |
ಓಂ ಪ್ರಭಾಸ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಚಂದ್ರಭಾಗಾ ದೇವ್ಯೈ ನಮಃ || ೩೮ ||

೩೯. ಭೈರವಪರ್ವತೇ ಓಷ್ಠೇ ತು ಅವಂತೀ ಲಂಬಕರ್ಣಕಃ |
ಓಂ ಭೈರವಪರ್ವತ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಅವಂತೀ ಹರಸಿದ್ಧಿ ದೇವ್ಯೈ ನಮಃ || ೩೯ ||

೪೦. ಜನಸ್ಥಾನೇ ಚಿಬುಕೇ ತು ಭ್ರಾಮರೀ ವಿಕೃತಾಕ್ಷಕಃ |
ಓಂ ಜನಸ್ಥಾನ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಭ್ರಾಮರೀ ದೇವ್ಯೈ ನಮಃ || ೪೦ ||

೪೧. ಗೋದಾವರ್ಯಾಂ ಕಪೋಲೇ ತು ವಿಶ್ವೇಶ್ವರೀ ವತ್ಸನಾಭಃ |
ಓಂ ಸರ್ವಶೈಲ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ವಿಶ್ವೇಶ್ವರೀ ದೇವ್ಯೈ ನಮಃ || ೪೧ ||

೪೨. ವಿರಾಟೇ ವಾಮಪಾದಾಂಗುಲ್ಯಾಂ ಅಂಬಿಕಾ ಅಮೃತಸ್ತಥಾ |
ಓಂ ವಿರಾಟ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಅಂಬಿಕಾ ದೇವ್ಯೈ ನಮಃ || ೪೨ ||

೪೩. ರತ್ನಾವಲ್ಯಾಂ ದಕ್ಷಸ್ಕಂಧೇ ಕುಮಾರೀ ಶಿವಭೈರವಃ |
ಓಂ ರತ್ನಾವಳೀ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕುಮಾರೀ ದೇವ್ಯೈ ನಮಃ || ೪೩ ||

೪೪. ಮಿಥಿಲಾಯಾಂ ವಾಮಸ್ಕಂಧೇ ಉಮಾ ಮಹೋದರಸ್ತಥಾ |
ಓಂ ಮಿಥಿಲಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಉಮಾ ಮಹಾದೇವ್ಯೈ ನಮಃ || ೪೪ ||

೪೫. ನಲಹಾಟೇ ನಳಾಸ್ಥಿಪೀಠೇ ಕಾಳಿಕಾ ಯೋಗೀಶಸ್ತಥಾ |
ಓಂ ನಲಹಾಟಿ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಕಾಳಿಕಾ ನಲಟೇಶ್ವರ್ಯೈ ನಮಃ || ೪೫ ||

೪೬. ಕರ್ಣಾಟೇ ಶ್ರವಣಪೀಠೇ ತು ಜಯದುರ್ಗಾ ಅಭಿರುಸ್ತಥಾ |
ಓಂ ಕರ್ಣಾಟ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರೀ ದೇವ್ಯೈ ನಮಃ || ೪೬ ||

೪೭. ವಕ್ರೇಶ್ವರೇ ಭ್ರೂಮಧ್ಯೇ ತು ಮಹಿಷಮರ್ದಿನೀ ವಕ್ರನಾಥಃ |
ಓಂ ವಕ್ರೇಶ್ವರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಮಹಿಷಮರ್ದಿನೀ ದೇವ್ಯೈ ನಮಃ || ೪೭ ||

೪೮. ಯಶೋರೇ ಪಾಣಿಪಾದೇ ತು ಯಶೋರೇಶ್ವರೀ ಚಂಡಕಃ |
ಓಂ ಯಶೋರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಯಶೋರೇಶ್ವರೀ ದೇವ್ಯೈ ನಮಃ || ೪೮ ||

೪೯. ಅಟ್ಟಹಾಸೇಽಧರೋಷ್ಠೇ ತು ಫುಲ್ಲರಾ ವಿಶ್ವೇಶಸ್ತಥಾ |
ಓಂ ಅಟ್ಟಹಾಸ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಫುಲ್ಲರಾ ದೇವ್ಯೈ ನಮಃ || ೪೯ ||

೫೦. ನಂದೀಪುರೇ ಕಂಠಹಾರೇ ನಂದಿನೀ ನಂದಿಕೇಶ್ವರಃ |
ಓಂ ನಂದೀಪುರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ನಂದಿನೀ ದೇವ್ಯೈ ನಮಃ || ೫೦ ||

೫೧. ಲಂಕಾಯಾಂ ಪಾದನೂಪುರೇ ಇಂದ್ರಾಕ್ಷೀ ರಾಕ್ಷಸೇಶ್ವರಃ |
ಓಂ ಲಂಕಾ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಇಂದ್ರಾಕ್ಷೀ ಶಂಕರೀ ದೇವ್ಯೈ ನಮಃ || ೫೧ ||

೫೨. ಆರಾಸುರೇ ಹೃದಯಪೀಠೇ ಅಂಬಾಜೀ ವೀಸಾಯಂತ್ರಗಾ |
ಓಂ ಆರಾಸುರ ಪೀಠಾಧಿಷ್ಠಾತ್ರ್ಯೈ ಶ್ರೀ ಅಂಬಾಜೀ ದೇವ್ಯೈ ನಮಃ || ೫೨ ||

ದ್ವಿಪಂಚಾಶತ್ ಮಹಾಪೀಠಂ ಯಃ ಪಠೇದ್ ಭಕ್ತಿಸಂಯುತಃ |
ಸರ್ವಪಾಪ ವಿನಿರ್ಮುಕ್ತಃ ಶಕ್ತಿಲೋಕಂ ಸ ಗಚ್ಛತಿ || ಫಲಶ್ರುತಿಃ ||`,
    meaningKn: `ಭಾರತ, ನೇಪಾಳ, ಬಾಂಗ್ಲಾದೇಶ, ಪಾಕಿಸ್ತಾನ, ಶ್ರೀಲಂಕಾ ಮತ್ತು ಟಿಬೆಟ್‌ನಾದ್ಯಂತ ನೆಲೆಸಿರುವ ಪ್ರತಿಯೊಂದು ೫೨ ಶಕ್ತಿಪೀಠದ ಪ್ರತ್ಯೇಕ ಸ್ತೋತ್ರ, ಅಧಿಷ್ಠಾತ್ರೀ ದೇವಿ, ಸತೀ ಅಂಗ, ಭೈರವ ವಿವರ ಮತ್ತು ಕೆಳಗೆ ನೈಜ ಸಂವಾದಾತ್ಮಕ ಭೂಪಟ.`,
    meaningEn: `Complete individual stotras and namavali mantras for each of the 52 sacred Shakti Peethas across the Indian subcontinent with every presiding Goddess, Devi Sati's sacred limb, Bhairava, detailed meaning, and an interactive Google Map below.`,
    meaningHi: `पीठनिर्णय तंत्र परंपरा के अनुसार प्रत्येक ५२ महाशक्तिपीठ का अलग-अलग स्तोत्र, अधिष्ठात्री देवी, सती अंग, भैरव विवरण और नीचे संवादात्मक मानचित्र।`,
    benefitsKn: "ಸಮಸ್ತ ದುಃಖ-ಭಯ ನಿವಾರಣೆ, ಶಕ್ತಿ ಅನುಗ್ರಹ, ಕುಟುಂಬ ರಕ್ಷಣೆ ಮತ್ತು ಸಕಲ ಸಿದ್ಧಿ ಪ್ರಾಪ್ತಿ.",
    benefitsEn: "Invokes the combined grace of all 52 Shakti Peethas for protection, spiritual elevation, and auspicious prosperity.",
    chantCountRecommendation: 1,
  },

  "chausath-yogini-stotra-temples": {
    id: "chausath-yogini-stotra-temples",
    orderNumber: 56,
    pdfPages: "೬೪ ಯೋಗಿನೀ ಕ್ಷೇತ್ರಗಳು",
    deityCategory: "devi",
    deitySpecificNameKn: "ಶ್ರೀ ಚತುಃಷಷ್ಟಿ (೬೪) ಯೋಗಿನೀ ಮಹಾಶಕ್ತಿಗಳು ಮತ್ತು ಭಾರತದ ೬೪ ಯೋಗಿನೀ ದೇವಾಲಯಗಳು",
    deitySpecificNameEn: "The 64 Sacred Yoginis (Chausath Yogini) & India's Historic Circular Yogini Temples",
    titleKn: "೬೪ ಯೋಗಿನೀ ಮಂತ್ರಗಳು ಮತ್ತು ಚೌಸಠ್ ಯೋಗಿನೀ ದೇವಾಲಯಗಳು",
    titleSa: "चतुःषष्टि योगिनी स्तोत्रम् एवं योगिनी मन्दिराणि",
    titleEn: "64 Yogini Temples & Chausath Yogini Mantras",
    authorOrSourceKn: "ಸ್ಕಂದ ಪುರಾಣ (ಕಾಶೀ ಖಂಡ), ಕಾಳಿಕಾ ಪುರಾಣ ಹಾಗೂ ಅಗ್ನಿ ಪುರಾಣ ಪರಂಪರೆ (ಪ್ರತಿ ೬೪ ಯೋಗಿನಿಯ ಪ್ರತ್ಯೇಕ ಮಂತ್ರ, ಚಿತ್ರ, ಅರ್ಥ, ದೇವಾಲಯಗಳ ವಾಸ್ತು-ವಿಜ್ಞಾನ ಮತ್ತು ನಕ್ಷೆ ಸಹಿತ)",
    authorOrSourceEn: "Skanda Purana (Kashi Khanda), Kalika Purana & Agni Purana · All 64 Individual Yogini Mantras, Portraits, Meanings & Temple Map",
    stanzas: YOGINI_64_STANZAS,
    kannadaText: YOGINI_64_KANNADA_TEXT,
    meaningKn: `ಭಾರತದ ಪ್ರಾಚೀನ ಚೌಸಠ್ (೬೪) ಯೋಗಿನೀ ದೇವಾಲಯಗಳ ಸಂಪೂರ್ಣ ಪರಿಚಯ, ೬೪ ಯೋಗಿನೀ ಮೂಲ ಮಂತ್ರ, ಯೋಗಿನೀ ಗಾಯತ್ರಿ, ಪ್ರತಿಯೊಬ್ಬ ೬೪ ಯೋಗಿನಿಯ ಪ್ರತ್ಯೇಕ ಮಂತ್ರ-ಚಿತ್ರ-ಅರ್ಥ ಮತ್ತು ಕೆಳಗೆ ಭಾರತದ ಪ್ರಮುಖ ೬೪ ಯೋಗಿನೀ ಕ್ಷೇತ್ರಗಳ ನೈಜ ಭೂಪಟ.`,
    meaningEn: `Complete guide to India's ancient Chausath (64) Yogini temples, featuring the Yogini Moola Mantra, Yogini Gayatri, all 64 individual Yogini mantras with dedicated portrait paintings and meanings per stanza, architectural significance, and an interactive Google Map below.`,
    meaningHi: `भारत के प्राचीन चौसठ योगिनी मंदिरों का विस्तृत परिचय, ६४ योगिनी मूल मंत्र, गायत्री, प्रत्येक ६४ योगिनी का अलग-अलग मंत्र, चित्र व अर्थ तथा नीचे मंदिरों का संवादात्मक मानचित्र।`,
    benefitsKn: "ಸರ್ವವಿಘ್ನ ನಿವಾರಣೆ, ಯೋಗ-ಶಕ್ತಿ ಜಾಗೃತಿ, ಆತ್ಮರಕ್ಷಣೆ ಮತ್ತು ಸಕಲ ಕಾರ್ಯಸಿದ್ಧಿ.",
    benefitsEn: "Removes obstacles, awakens spiritual energy, and bestows divine protection and inner strength.",
    chantCountRecommendation: 1,
  },
};
