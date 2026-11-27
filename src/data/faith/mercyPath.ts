/**
 * Sakinah v3.3 — "Return to Mercy" content.
 * Source: Qaf AI diagnostic (two readings), shared by Nabil 2026-11-26.
 * Arabic, hadith and grading copied from that diagnostic, not generated. ⚠ = verify before relying on it.
 */
export interface Evidence { arabic?: string; text: string; source: string }

/* ── Thought traps (Thought Check, FR2) ────────────────────────────── */
export interface ThoughtTrap { id: string; thought: string; trap: string; error: string; correction: string; evidence: Evidence; script: string; tool?: { to: string; label: string } }
export const THOUGHT_TRAPS: ThoughtTrap[] = [
  {
    id: 'bad-muslim', thought: '“I feel like a bad Muslim, so I must be one.”', trap: 'Emotional reasoning',
    error: 'Equating mental exhaustion and distressing thoughts with hypocrisy or divine rejection.',
    correction: 'The Companions came to the Prophet ﷺ expressing distress over involuntary dark thoughts, and he declared their very hatred of those thoughts to be clear proof of firm faith (Ṣarīḥ al-Īmān).',
    evidence: { text: 'Their hatred of those thoughts is clear proof of faith.', source: 'Sahih Muslim 132 — Authentic (Ṣaḥīḥ)' },
    script: 'My brain is currently exhausted and generating a despair loop. This is a symptom of fatigue, not a decree from Allah.',
  },
  {
    id: 'intrusive', thought: '“If I thought that, I must be evil.”', trap: 'Intrusive thoughts (Waswās al-Qahrī)',
    error: 'Any random passing thought, momentary frustration, or fleeting doubt is flagged by the brain as an existential emergency.',
    correction: 'Intrusive thoughts and involuntary internal chatter (Ḥadīth al-Nafs) are not sins and carry zero legal or spiritual accountability.',
    evidence: { arabic: 'إِنَّ اللَّهَ تَجَاوَزَ لِأُمَّتِي مَا حَدَّثَتْ بِهِ أَنْفُسَهَا مَا لَمْ تَتَكَلَّمْ أَوْ تَعْمَلْ بِهِ', text: 'Indeed, Allah has overlooked for my Ummah whatever their inner selves whisper to them, as long as they do not speak of it or act upon it.', source: 'Sahih al-Bukhari 5269; Sahih Muslim 127 — Authentic (Ṣaḥīḥ)' },
    script: 'آمَنْتُ بِاللَّهِ وَرُسُلِهِ — “I believe in Allah and His Messengers.” Then seek refuge in Allah from Satan.',
  },
  {
    id: 'hell', thought: '“I am destined for Hell.”', trap: 'Catastrophizing your fate',
    error: 'Deciding your own final judgment, which borders on despairing of Allah’s mercy.',
    correction: 'Allah treats you in accordance with your positive expectations of Him (Husn al-Dhann).',
    evidence: { arabic: 'أَنَا عِنْدَ ظَنِّ عَبْدِي بِي', text: 'I am as My servant expects Me to be.', source: 'Sahih al-Bukhari 7405; Sahih Muslim 2675' },
    script: 'My brain is currently exhausted and generating a despair loop. This is a symptom of fatigue, not a decree from Allah.',
    tool: { to: '/faith/mercies', label: 'Show me a mercy' },
  },
  {
    id: 'hypocrite', thought: '“Feeling distant makes me a hypocrite.”', trap: 'Fear of hypocrisy ≠ hypocrisy',
    error: 'You feel that questioning or feeling distant makes you a hypocrite (Munāfiq).',
    correction: 'A true hypocrite feels completely comfortable, righteous, and unbothered by their sins. The only people who fear hypocrisy and weep over their spiritual state are the most sincere believers. Al-Hasan al-Basri: “No one fears it except a true believer, and no one feels secure from it except a hypocrite.”',
    evidence: { arabic: 'أَدْرَكْتُ ثَلَاثِينَ مِنْ أَصْحَابِ النَّبِيِّ ﷺ كُلُّهُمْ يَخَافُ النِّفَاقَ عَلَى نَفْسِهِ', text: 'I met thirty of the Companions of the Prophet ﷺ, and every single one of them feared hypocrisy for himself. (Ibn Abi Mulaykah)', source: 'Sahih al-Bukhari, Kitab al-Iman (ta‘liq); Sifat al-Munafiqin 1:20' },
    script: 'This fear is a sign of a living heart, not a dead one.',
  },
  {
    id: 'resume', thought: '“My deeds aren’t good enough to get me in.”', trap: 'The transactional résumé',
    error: 'Thinking you earn Jannah by presenting a flawless list of deeds, leading to despair because you know your deeds are imperfect.',
    correction: 'Paradise is entered through Allah’s mercy and favor; deeds are simply the sincere vehicle (Sabab) showing that you chose Allah.',
    evidence: { arabic: 'لَنْ يُدْخِلَ أَحَدًا مِنْكُمْ عَمَلُهُ الْجَنَّةَ', text: 'No one’s deeds will ever admit them into Paradise [by themselves].', source: 'Sahih al-Bukhari 6467; Sahih Muslim 2818' },
    script: 'I am not buying Jannah. I am showing Allah that I chose Him.',
    tool: { to: '/faith/tawbah', label: 'Tawbah reset' },
  },
  {
    id: 'ruined', thought: '“I snapped / lost focus, so today is ruined.”', trap: 'All-or-nothing thinking',
    error: 'Believing that if you can’t pray with 100% focus or if you snap at an exhausted child, the entire day is ruined.',
    correction: 'Partial obedience is far better than total abandonment.',
    evidence: { arabic: 'سَدِّدُوا وَقَارِبُوا', text: 'Aim for what is right, and come as close as you can.', source: 'Sahih al-Bukhari 39 — Authentic (Ṣaḥīḥ)' },
    script: 'Come as close as you can. The next prayer is a fresh start.',
  },
  {
    id: 'crying', thought: '“Crying or feeling weak means I have no sabr.”', trap: 'Sorrow mistaken for discontent (Sakhat)',
    error: 'Thinking crying or feeling weak means you lack patience (Sabr).',
    correction: 'When the Prophet’s ﷺ infant son Ibrahim passed away, his eyes wept.',
    evidence: { arabic: 'إِنَّ الْعَيْنَ تَدْمَعُ وَالْقَلْبَ يَحْزَنُ وَلَا نَقُولُ إِلَّا مَا يَرْضَى رَبُّنَا', text: 'The eye weeps and the heart grieves, but we say nothing except what pleases our Lord.', source: 'Sahih al-Bukhari 1303' },
    script: 'Tears are allowed. I only guard my tongue.',
  },
  {
    id: 'why', thought: '“Why did Allah let this happen to me?”', trap: 'Demanding every reason',
    error: 'The human perspective is trapped in the immediate present, whereas divine wisdom (Ḥikmah) encompasses the eternal trajectory.',
    correction: 'Musa and al-Khidr: the damaged ship was saved from a pirate king; the unpaid wall preserved an orphans’ inheritance. You are reading page 20 of a 500-page book and trying to judge the entire ending.',
    evidence: { text: 'The account of Musa and al-Khidr.', source: 'Qur’an 18:65–82' },
    script: 'I do not understand why this happened, but I trust the Author.',
  },
  {
    id: 'humble', thought: '“I’m not worthy to even try.”', trap: 'The voice of despair (Waswas al-Qunut)',
    error: 'Believing that feelings of spiritual inadequacy come from humility, when they are actually the whisper of Satan trying to paralyze you.',
    correction: 'True humility drives you to worship; demonic despair paralyzes you into giving up.',
    evidence: { arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَى أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ', text: 'Say, “O My servants who have transgressed against themselves, do not despair of the mercy of Allah.”', source: 'Qur’an 39:53' },
    script: 'If it stops me from worshipping, it isn’t humility.',
  },
];

/* ── Foundations (FR4) ─────────────────────────────────────────────── */
export interface Foundation { title: string; body: string; evidence: Evidence }
export const FOUNDATIONS: Foundation[] = [
  { title: 'Allah’s mercy overcomes everything', body: 'Despair is explicitly forbidden in Islam. No matter your past or internal turmoil, Allah forgives completely upon turning to Him.', evidence: { arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَى أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ', text: 'Say, “O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.”', source: 'Qur’an 39:53' } },
  { title: 'The believer’s life is a constant win-win', body: 'Hardship purifies and elevates; ease multiplies through gratitude. You never lose in any state.', evidence: { arabic: 'عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ، إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ', text: 'How wonderful is the affair of the believer, for his affair is entirely good for him… If prosperity reaches him, he shows gratitude, and that is good for him; and if adversity befalls him, he shows patience, and that is good for him.', source: 'Sahih Muslim 2999 — Authentic (Ṣaḥīḥ)' } },
  { title: 'Ease and moderation, not perfection', body: 'Over-burdening yourself leads to burnout. Aim for steady, consistent moderation.', evidence: { arabic: 'إِنَّ الدِّينَ يُسْرٌ، وَلَنْ يُشَادَّ الدِّينَ أَحَدٌ إِلَّا غَلَبَهُ، فَسَدِّدُوا وَقَارِبُوا وَأَبْشِرُوا', text: 'Indeed, the religion is easy, and no one overburdens themselves in the religion except that it overcomes them. So adhere to the right path, aim for moderation, and receive good tidings.', source: 'Sahih al-Bukhari 39 — Authentic (Ṣaḥīḥ)' } },
  { title: 'Every strain carries expiation', body: 'Daily parenting, earning a halal living, and dealing with physical fatigue actively clear away your sins.', evidence: { arabic: 'مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حُزْنٍ وَلَا أَذًى وَلَا غَمٍّ حَتَّى الشَّوْكَةِ يُشَاكُهَا إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ', text: 'No fatigue, illness, anxiety, sorrow, harm, or distress befalls a Muslim—even the prick of a thorn—except that Allah expiates some of their sins through it.', source: 'Sahih al-Bukhari 5641, 5642 — Authentic (Ṣaḥīḥ)' } },
  { title: 'Allah is not a flawed human authority', body: 'If past experiences taught you that love is conditional, you may treat Allah as a harsh overseer. He is Al-Barr, Al-Wadūd and Al-Ḥalīm. He has no desire to torment a striving heart.', evidence: { arabic: 'مَا يَفْعَلُ اللَّهُ بِعَذَابِكُمْ إِنْ شَكَرْتُمْ وَآمَنْتُمْ وَكَانَ اللَّهُ شَاكِرًا عَلِيمًا', text: 'What would Allah do with your punishment if you are grateful and believe? And Allah is ever Appreciative and Knowing.', source: 'Qur’an 4:147' } },
  { title: 'Your body has a right over you', body: 'Sleep loss raises cortisol and drops dopamine; in that state you cannot physically generate warm feelings of peace. Physical exhaustion directly impairs spiritual perception.', evidence: { arabic: 'إِنَّ لِرَبِّكَ عَلَيْكَ حَقًّا، وَلِنَفْسِكَ عَلَيْكَ حَقًّا، وَلِأَهْلِكَ عَلَيْكَ حَقًّا، فَأَعْطِ كُلَّ ذِي حَقٍّ حَقَّهُ', text: 'Your Lord has a right over you, your own self has a right over you, and your family has a right over you; so give each their due. The Prophet ﷺ said: “Salman has spoken the truth.”', source: 'Sahih al-Bukhari 1968, 6139 — Authentic (Ṣaḥīḥ)' } },
];
export const RE_ANCHOR = 'You are not fighting Allah; you are fighting your own exhaustion, old psychological conditioning, and demonic whispers trying to convince you to abandon the race. Your only job is to stay in the ring, take the next breath, and keep walking toward Him one small step at a time.';

/* ── In-the-moment practices (FR2) ─────────────────────────────────── */
export const PRACTICES: { title: string; text: string; source: string }[] = [
  { title: 'Five-second rule', text: 'Stay silent for 5 seconds before speaking, unclench your jaw, and remind yourself: “Patience is at the first strike; Allah is with the patient.”', source: 'Patience at the first strike: Sahih al-Bukhari 1283 · Qur’an 2:153' },
  { title: 'Rest as obedience', text: 'When you rest, nap, or set boundaries at work, intend: “I am fulfilling the right of my body as commanded by the Messenger ﷺ.”', source: 'Sahih al-Bukhari 1968' },
  { title: 'Chores as worship', text: '“O Allah, I do this to care for what You entrusted to me, seeking Your pleasure.”', source: 'Actions are by intentions: Sahih al-Bukhari 1 · composed intention' },
  { title: 'Micro-deeds over mega-deeds', text: 'The 5 prayers on time, guard your tongue, and one small daily habit (e.g. 2 minutes of morning remembrance).', source: 'Sahih al-Bukhari 6464 (most beloved deeds are the consistent ones)' },
];
