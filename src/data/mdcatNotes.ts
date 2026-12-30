/**
 * Original MDCAT revision notes written for DeepStudy.
 *
 * These are original, high-yield chapter notes aligned with the PMDC MDCAT
 * syllabus areas (Biology, Chemistry, Physics, English & Logical Reasoning).
 * They are revision notes, not a reproduction of any textbook or past paper.
 */

export interface MDCATNoteChapter {
  title: string;
  overview: string;
  keyPoints: string[];
  examTrap: string;
}

export const mdcatNotesBySubject: Record<string, MDCATNoteChapter[]> = {
  'mdcat-bio': [
    {
      title: 'Cell Structure & Function',
      overview: 'The cell is the smallest unit that can carry out all life processes. MDCAT questions test organelle functions, membrane transport and the difference between prokaryotic and eukaryotic cells.',
      keyPoints: [
        'Mitochondria produce most ATP by aerobic respiration; the inner membrane folds (cristae) increase surface area for the electron transport chain.',
        'Rough endoplasmic reticulum has ribosomes and makes proteins for export; smooth ER makes lipids and detoxifies drugs.',
        'Golgi apparatus modifies, packages and ships proteins in vesicles; lysosomes contain digestive enzymes for intracellular digestion.',
        'The plasma membrane is a phospholipid bilayer with embedded proteins — the fluid mosaic model. Small non-polar molecules diffuse freely; ions and large polar molecules need channels or carriers.',
        'Osmosis is water movement from higher water potential to lower water potential across a partially permeable membrane. Animal cells burst in hypotonic solution; plant cells become turgid because of the cell wall.',
        'Prokaryotes have no membrane-bound nucleus or organelles, 70S ribosomes and a single circular DNA molecule; eukaryotes have 80S ribosomes in the cytoplasm.',
      ],
      examTrap: 'Ribosomes are not membrane-bound organelles, and chloroplasts/mitochondria have their own DNA and 70S ribosomes — a favourite MDCAT distinction.',
    },
    {
      title: 'Biological Molecules & Enzymes',
      overview: 'Carbohydrates, lipids, proteins and nucleic acids are built from monomers joined by condensation and broken by hydrolysis. Enzymes are protein catalysts whose activity depends on shape.',
      keyPoints: [
        'Monosaccharides (glucose, fructose, galactose) join by glycosidic bonds; starch and glycogen are glucose stores, cellulose is structural and cannot be digested by human enzymes.',
        'Triglycerides form from glycerol plus three fatty acids joined by ester bonds; they are energy stores and thermal insulators.',
        'Proteins are amino-acid chains joined by peptide bonds. Primary structure is the sequence; secondary structure is alpha-helices and beta-sheets held by hydrogen bonds; tertiary structure is the final 3D fold.',
        'Enzymes lower activation energy without being used up. The active site is complementary to the substrate (induced fit).',
        'Competitive inhibitors resemble the substrate and bind the active site; non-competitive inhibitors bind elsewhere and change the enzyme shape, so adding more substrate does not overcome them.',
        'Rate rises with temperature until the enzyme denatures; each enzyme has an optimum pH. A lower Km means higher affinity for the substrate.',
      ],
      examTrap: 'Denaturation destroys tertiary structure and activity but not the primary sequence of amino acids.',
    },
    {
      title: 'Bioenergetics: Respiration & Photosynthesis',
      overview: 'Respiration releases energy from glucose as ATP; photosynthesis stores light energy in glucose. Know where each stage happens and the net yields.',
      keyPoints: [
        'Glycolysis occurs in the cytoplasm, needs no oxygen, and gives a net gain of 2 ATP plus 2 NADH per glucose, producing 2 pyruvate.',
        'The link reaction and Krebs cycle occur in the mitochondrial matrix and release CO2, NADH and FADH2.',
        'The electron transport chain on the inner mitochondrial membrane pumps protons; ATP synthase uses the proton gradient (chemiosmosis). Oxygen is the final electron acceptor, forming water.',
        'Complete aerobic respiration of one glucose yields about 30–32 ATP in eukaryotes; anaerobic respiration in muscle gives lactate and only 2 ATP.',
        'Photosynthesis: light-dependent reactions on thylakoid membranes split water, release O2 and make ATP + NADPH; the Calvin cycle in the stroma fixes CO2 into carbohydrate using that ATP and NADPH.',
        'Limiting factors for photosynthesis are light intensity, CO2 concentration and temperature — the slowest one controls the rate.',
      ],
      examTrap: 'The oxygen released in photosynthesis comes from water, not from CO2.',
    },
    {
      title: 'Human Physiology: Circulation & Gas Exchange',
      overview: 'The double circulation keeps oxygenated and deoxygenated blood separate, maintaining high pressure to the body. Gas exchange surfaces are thin, moist and well supplied with blood.',
      keyPoints: [
        'Right side of the heart pumps deoxygenated blood to the lungs (pulmonary circulation); the left side pumps oxygenated blood to the body (systemic circulation). The left ventricle wall is thickest.',
        'Cardiac output = stroke volume × heart rate. The SAN is the pacemaker; the AVN delays the impulse so atria contract before ventricles.',
        'Arteries carry blood away from the heart under high pressure with thick elastic walls; veins have valves and wider lumens; capillaries are one cell thick for exchange.',
        'Haemoglobin loads oxygen where partial pressure is high (lungs) and unloads where it is low (respiring tissues) — the oxygen dissociation curve is sigmoid.',
        'Most CO2 is transported as hydrogencarbonate ions in plasma; a small part binds haemoglobin (carbaminohaemoglobin) or dissolves.',
        'Breathing in: diaphragm contracts and flattens, external intercostals raise ribs, thoracic volume rises and pressure falls. Ventilation is controlled by CO2 levels detected in the medulla.',
      ],
      examTrap: 'The pulmonary artery carries deoxygenated blood and the pulmonary vein carries oxygenated blood — arteries/veins are defined by direction, not oxygen content.',
    },
    {
      title: 'Nervous, Endocrine & Homeostasis',
      overview: 'Nerves give fast, short-lived responses; hormones give slower, longer-lasting ones. Homeostasis keeps internal conditions stable by negative feedback.',
      keyPoints: [
        'A resting neuron is about −70 mV inside. Depolarisation (Na+ in) triggers an action potential; repolarisation follows as K+ leaves. The refractory period ensures one-way travel.',
        'Saltatory conduction jumps between nodes of Ranvier in myelinated neurons, greatly increasing speed.',
        'At a synapse, neurotransmitter is released into the cleft, binds receptors and may excite or inhibit the next cell; it is then removed by enzymes or reuptake.',
        'Insulin (beta cells) lowers blood glucose by promoting uptake and glycogenesis; glucagon (alpha cells) raises it by glycogenolysis. Diabetes type 1 is insulin deficiency; type 2 is insulin resistance.',
        'ADH from the posterior pituitary increases water reabsorption in the collecting duct when blood water potential falls.',
        'The kidney filters blood at the glomerulus (ultrafiltration), reabsorbs glucose and most water/salts in the proximal tubule, and concentrates urine using the loop of Henle countercurrent multiplier.',
      ],
      examTrap: 'Glucose is normally completely reabsorbed, so its presence in urine points to high blood glucose or tubule damage.',
    },
    {
      title: 'Genetics, DNA & Biotechnology',
      overview: 'DNA stores instructions; replication copies them, transcription and translation express them. MDCAT tests crosses, mutations and basic genetic engineering.',
      keyPoints: [
        'DNA is a double helix of nucleotides (sugar, phosphate, base). A pairs with T (2 hydrogen bonds), C pairs with G (3). Strands are antiparallel.',
        'Replication is semi-conservative: helicase unwinds, DNA polymerase builds the new strand 5′ to 3′, using an RNA primer. Proofreading keeps errors low.',
        'Transcription makes mRNA from a DNA template in the nucleus; translation at the ribosome reads codons, with tRNA bringing amino acids. AUG is the start codon (methionine); UAA, UAG, UGA are stop codons.',
        'Monohybrid cross of two heterozygotes gives a 3:1 phenotype ratio; a test cross with a homozygous recessive reveals the unknown genotype.',
        'Codominance shows both alleles (AB blood group); multiple alleles means more than two versions exist in the population (A, B, O). Sex-linked recessive conditions (haemophilia, colour blindness) affect males more.',
        'PCR amplifies DNA using cycles of denaturing, annealing primers and extension by Taq polymerase. Restriction enzymes cut DNA at specific sequences; ligase joins fragments; plasmids act as vectors.',
      ],
      examTrap: 'A mutation in a somatic cell is not inherited; only gamete mutations pass to offspring.',
    },
  ],
  'mdcat-chem': [
    {
      title: 'Stoichiometry & the Mole Concept',
      overview: 'The mole links mass, particles and gas volume. Most numerical MDCAT chemistry questions reduce to balanced equations and mole ratios.',
      keyPoints: [
        'One mole contains 6.022 × 10^23 particles (Avogadro constant). Moles = mass / molar mass.',
        'Empirical formula is the simplest whole-number ratio; molecular formula is a whole-number multiple of it, found from the molar mass.',
        'Percentage yield = (actual yield / theoretical yield) × 100. The limiting reagent is the reactant used up first and caps the product amount.',
        'At RTP one mole of gas occupies about 24 dm3; at STP about 22.4 dm3. Use PV = nRT with T in kelvin.',
        'Concentration (mol/dm3) = moles / volume in dm3. Dilution: C1V1 = C2V2.',
        'Oxidation state rules: free element 0, oxygen usually −2 (peroxides −1), hydrogen +1 (metal hydrides −1), sum equals the overall charge.',
      ],
      examTrap: 'Convert cm3 to dm3 (divide by 1000) before using concentration or gas-volume formulas.',
    },
    {
      title: 'Atomic Structure & Periodicity',
      overview: 'Electron arrangement explains periodic trends. Know quantum numbers, ionisation energy patterns and why trends reverse in places.',
      keyPoints: [
        'Protons define the element; neutrons affect mass (isotopes); electrons determine chemical behaviour. Relative atomic mass is the weighted average of isotopes.',
        'Orbitals fill in order of energy: 1s 2s 2p 3s 3p 4s 3d... Chromium and copper are exceptions with half/full 3d subshells.',
        'Ionisation energy generally increases across a period (more protons, same shell) and decreases down a group (more shells, more shielding).',
        'Atomic radius decreases across a period and increases down a group; ionic radius: cations are smaller, anions larger than the parent atom.',
        'Electronegativity increases across a period and decreases down a group; fluorine is the most electronegative element.',
        'Successive ionisation energies jump sharply when an electron is removed from a new inner shell, revealing the group number.',
      ],
      examTrap: 'The first ionisation energy dips at Group 3 and Group 6 because of subshell stability and paired-electron repulsion.',
    },
    {
      title: 'Chemical Bonding & Structure',
      overview: 'Bond type and molecular shape decide melting point, conductivity and solubility. VSEPR predicts shapes from electron-pair repulsion.',
      keyPoints: [
        'Ionic compounds form giant lattices, conduct only when molten or dissolved (ions free to move), and have high melting points.',
        'Covalent molecules have low melting points because weak intermolecular forces break, not the covalent bonds. Giant covalent structures (diamond, graphite, SiO2) have very high melting points.',
        'Graphite conducts electricity because each carbon has a delocalised electron; diamond does not and is very hard because of its tetrahedral network.',
        'Shapes: 2 pairs linear (180°), 3 trigonal planar (120°), 4 tetrahedral (109.5°), with lone pairs reducing the angle (NH3 107°, H2O 104.5°).',
        'Intermolecular forces increase in strength: London dispersion < dipole–dipole < hydrogen bonding. Hydrogen bonds need H attached to N, O or F.',
        'Metallic bonding is attraction between positive ions and a sea of delocalised electrons — explains conductivity and malleability.',
      ],
      examTrap: 'Boiling water breaks hydrogen bonds between molecules, not the covalent O–H bonds inside molecules.',
    },
    {
      title: 'Equilibrium, Acids, Bases & Buffers',
      overview: 'Reversible reactions reach dynamic equilibrium. pH, Ka and buffers are high-yield numerical topics.',
      keyPoints: [
        'At equilibrium forward and reverse rates are equal; concentrations stay constant but reactions continue. Kc uses equilibrium concentrations raised to stoichiometric powers.',
        'Le Chatelier: increasing pressure favours the side with fewer gas moles; increasing temperature favours the endothermic direction; a catalyst speeds reaching equilibrium without shifting it.',
        'pH = −log[H+]. Strong acids fully dissociate; weak acids partially, described by Ka. Kw = [H+][OH−] = 1.0 × 10^−14 at 25 °C.',
        'Buffers resist pH change: a weak acid plus its salt (acidic buffer) or weak base plus its salt (basic buffer). Henderson–Hasselbalch: pH = pKa + log([salt]/[acid]).',
        'Indicators change colour over a pH range; choose one whose range lies on the steep part of the titration curve.',
        'Common-ion effect: adding a salt of a weak acid suppresses its dissociation, lowering [H+].',
      ],
      examTrap: 'A catalyst does not change Kc or the equilibrium position — only how fast equilibrium is reached.',
    },
    {
      title: 'Electrochemistry & Energetics',
      overview: 'Redox reactions transfer electrons. Enthalpy changes are calculated from bond energies, Hess cycles and calorimetry.',
      keyPoints: [
        'Oxidation is loss of electrons (oxidation state rises); reduction is gain. The oxidising agent is itself reduced.',
        'In electrolysis, positive ions go to the cathode (reduction) and negative ions to the anode (oxidation). In a galvanic cell the anode is negative; in electrolysis the cathode is negative.',
        'Standard electrode potentials predict feasibility: the more positive half-cell is reduced. E°cell = E°(reduction) − E°(oxidation) using standard values.',
        'Enthalpy change ΔH is negative for exothermic, positive for endothermic. Bond breaking takes in energy; bond forming releases it.',
        'Hess law: total enthalpy change is independent of route, so ΔH can be found from combustion or formation data.',
        'Rate of reaction increases with concentration, temperature (more particles exceed activation energy), surface area and catalysts, which provide a lower-energy pathway.',
      ],
      examTrap: 'In electrolysis of aqueous solutions, water may be discharged instead of the ions present — check electrode potentials and concentration.',
    },
    {
      title: 'Organic Chemistry Essentials',
      overview: 'Functional groups decide reactions. MDCAT focuses on alkanes, alkenes, alcohols, carboxylic acids and isomerism.',
      keyPoints: [
        'Alkanes undergo free-radical substitution with halogens in UV light (initiation, propagation, termination). Alkenes undergo electrophilic addition; bromine water decolourises with a C=C bond.',
        'Markovnikov rule: in addition of HX to an unsymmetrical alkene, H adds to the carbon already bearing more hydrogens.',
        'Alcohols: primary alcohols oxidise to aldehydes then carboxylic acids; secondary to ketones; tertiary alcohols resist oxidation. Dehydration gives alkenes.',
        'Carboxylic acids react with carbonates (CO2 effervescence), bases and alcohols (esterification with acid catalyst).',
        'Isomers: structural (chain, position, functional group) and stereoisomers (cis/trans around C=C, optical isomers with a chiral carbon bearing four different groups).',
        'SN1 is two-step via a carbocation (tertiary halogenoalkanes, racemic mixture); SN2 is one-step backside attack (primary, inversion of configuration).',
      ],
      examTrap: 'Bromine water test distinguishes alkenes from alkanes, but phenols also decolourise bromine water giving a white precipitate.',
    },
  ],
  'mdcat-phys': [
    {
      title: 'Mechanics: Motion, Forces & Energy',
      overview: 'Kinematics equations, Newton laws and energy conservation solve most mechanics MCQs. Always resolve vectors and check units.',
      keyPoints: [
        'Equations of motion for constant acceleration: v = u + at, s = ut + ½at², v² = u² + 2as. Gradient of a velocity–time graph is acceleration; area is displacement.',
        'Projectile motion: horizontal velocity stays constant; vertical motion has acceleration g. Time of flight depends only on the vertical component.',
        'Newton second law F = ma; weight = mg. Friction opposes motion and is at most μR. Momentum p = mv is conserved in collisions when no external impulse acts.',
        'Work = force × distance in the force direction. Kinetic energy = ½mv², gravitational potential = mgh. Power = work/time = Fv.',
        'In elastic collisions both momentum and kinetic energy are conserved; in inelastic collisions only momentum is conserved.',
        'Circular motion needs centripetal force mv²/r toward the centre; it changes direction, not speed, so it does no work.',
      ],
      examTrap: 'Doubling speed quadruples kinetic energy and braking distance — a classic ratio question.',
    },
    {
      title: 'Gravitation, Oscillations & Waves',
      overview: 'Gravitational fields, SHM and wave properties link many topics: energy transfer without matter transfer.',
      keyPoints: [
        'Newton gravitation F = GMm/r². Gravitational field strength g = GM/r²; near Earth g ≈ 9.8 m/s² and falls with altitude.',
        'Orbital speed v = √(GM/r); satellites in geostationary orbit have a 24-hour period above the equator.',
        'Simple harmonic motion: acceleration is proportional to displacement and directed toward equilibrium, a = −ω²x. Period of a pendulum T = 2π√(L/g); mass–spring T = 2π√(m/k).',
        'Wave equation v = fλ. Transverse waves vibrate perpendicular to travel; longitudinal waves vibrate parallel (sound).',
        'Superposition: constructive interference when waves are in phase (path difference = whole wavelengths), destructive at half-wavelength differences.',
        'Doppler effect: approaching source raises observed frequency, receding lowers it. Sound needs a medium; light does not.',
      ],
      examTrap: 'In SHM, speed is maximum at equilibrium where acceleration is zero; acceleration is maximum at the extremes.',
    },
    {
      title: 'Thermodynamics & Thermal Physics',
      overview: 'Heat, temperature and gas laws describe energy transfer. Distinguish internal energy, heat and work carefully.',
      keyPoints: [
        'Temperature measures average kinetic energy of particles; internal energy is total kinetic plus potential energy of all particles.',
        'Specific heat capacity: Q = mcΔT. Latent heat: Q = mL for change of state at constant temperature.',
        'Ideal gas: PV = nRT. Boyle law (constant T), Charles law (constant P), pressure law (constant V) are special cases. T must be in kelvin.',
        'Kinetic theory: gas pressure comes from molecular collisions with walls; average kinetic energy is proportional to absolute temperature.',
        'First law: ΔU = Q + W (sign conventions vary — check whether work is done on or by the gas).',
        'Heat transfer: conduction through solids (free electrons in metals), convection in fluids, radiation by electromagnetic waves needing no medium.',
      ],
      examTrap: 'During melting or boiling, temperature stays constant because energy breaks bonds (potential energy rises), not because heating stops.',
    },
    {
      title: 'Electrostatics & Current Electricity',
      overview: 'Charges, fields and circuits: apply Ohm law, Kirchhoff rules and power formulas methodically.',
      keyPoints: [
        'Coulomb law F = kq1q2/r². Electric field strength E = F/q; potential V = W/q. Field lines point from positive to negative.',
        'Capacitance C = Q/V. Capacitors in parallel add; in series reciprocals add. Stored energy = ½CV².',
        'Current I = Q/t; Ohm law V = IR for ohmic conductors at constant temperature. Resistance rises with temperature in metals, falls in semiconductors.',
        'Series resistors add; parallel reciprocals add. Kirchhoff: currents at a junction sum to zero; voltages around a loop sum to zero.',
        'Electrical power P = VI = I²R = V²/R. EMF is energy supplied per unit charge; terminal voltage falls by Ir due to internal resistance.',
        'Drift velocity: I = nAvq — more charge carriers or larger area means slower drift for the same current.',
      ],
      examTrap: 'In parallel circuits voltage is the same across branches; in series, current is the same through components.',
    },
    {
      title: 'Electromagnetism & Electromagnetic Induction',
      overview: 'Moving charges create magnetic fields; changing magnetic flux induces EMF. Direction rules are heavily tested.',
      keyPoints: [
        'Force on a current-carrying conductor F = BIL sinθ; force on a moving charge F = Bqv sinθ, always perpendicular to velocity, so it changes direction not speed.',
        'Fleming left-hand rule gives motor effect direction; right-hand rule gives induced current (generator) direction.',
        'Faraday law: induced EMF equals rate of change of magnetic flux linkage. Lenz law: induced effects oppose the change causing them (energy conservation).',
        'Transformers work only with AC: Vs/Vp = Ns/Np. Step-up transformers reduce current and thus I²R losses in transmission lines.',
        'AC: rms values give equivalent DC heating; Vrms = Vpeak/√2. Mains frequency in Pakistan is 50 Hz.',
        'Electromagnetic spectrum order by wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. All travel at c in vacuum.',
      ],
      examTrap: 'A transformer cannot work on steady DC because there is no changing flux after switch-on.',
    },
    {
      title: 'Optics, Modern Physics & Atomic Physics',
      overview: 'Lenses, interference, photoelectric effect and radioactivity complete the syllabus — mostly formula and concept MCQs.',
      keyPoints: [
        'Refraction: n = sin i / sin r = c/v. Total internal reflection occurs going to a less dense medium beyond the critical angle, sin c = 1/n.',
        'Lens formula 1/f = 1/v + 1/u (sign convention matters); magnification = image height/object height = v/u. Converging lenses can form real or virtual images.',
        'Young double slit: fringe spacing x = λD/d. Diffraction grating: d sinθ = nλ.',
        'Photoelectric effect: hf = φ + KEmax. Increasing intensity increases electron number, not their maximum energy; below threshold frequency no emission occurs.',
        'Photon energy E = hf = hc/λ. De Broglie wavelength λ = h/p for particles.',
        'Radioactive decay is random and exponential: activity halves every half-life. Alpha is most ionising, least penetrating; gamma is the opposite.',
      ],
      examTrap: 'Half-life is unaffected by temperature, pressure or chemical state of the sample.',
    },
  ],
  'mdcat-eng': [
    {
      title: 'Grammar: Agreement, Tenses & Modifiers',
      overview: 'English MCQs test error spotting and sentence completion. Find the subject first, then check the verb.',
      keyPoints: [
        'The verb agrees with the subject, not with words in between: "The list of items is on the table."',
        'Collective nouns take singular verbs when acting as one unit (the team is winning) and plural when members act separately.',
        'Present perfect (has/have + past participle) connects past to present and is used with since/for; simple past is used with finished time markers like yesterday.',
        'Past perfect (had + participle) marks the earlier of two past actions: "The train had left before we arrived."',
        'Modifiers must sit next to what they describe: "Walking to school, the rain soaked Ali" is wrong because the rain was not walking.',
        'Parallel structure: items in a list share the same form — "reading, writing and speaking", not "reading, writing and to speak".',
      ],
      examTrap: '"Each", "every", "either" and "neither" as subjects take singular verbs.',
    },
    {
      title: 'Vocabulary, Synonyms & Sentence Completion',
      overview: 'Context decides meaning. Learn word roots and read the whole sentence before choosing.',
      keyPoints: [
        'Use context clues: contrast words (however, although) signal opposite meaning; example words (such as) signal similar meaning.',
        'Common roots: bene- (good), mal- (bad), chron- (time), dict- (say), port- (carry), spect- (look).',
        'Watch for words with similar spellings but different meanings: affect/effect, principal/principle, stationary/stationery.',
        'Prepositions are fixed with many verbs: depend on, consist of, result in, suffer from, good at.',
        'In sentence completion, predict your own word first, then match it to the options; eliminate options with the wrong tone.',
        'Idioms are tested literally sometimes: "break the ice" means start a conversation, not crack frozen water.',
      ],
      examTrap: 'The most familiar-looking option is often a trap if it does not fit the grammar of the blank.',
    },
    {
      title: 'Logical Reasoning: Syllogisms & Deductions',
      overview: 'Logical reasoning questions reward treating statements as rules and testing every option against them.',
      keyPoints: [
        'Modus ponens: if P then Q, and P is true, then Q must be true. Modus tollens: if P then Q, and Q is false, then P is false.',
        'Affirming the consequent ("Q is true, so P must be true") and denying the antecedent are invalid arguments.',
        'In syllogisms, draw Venn diagrams: "All A are B" puts circle A inside B; "Some A are B" overlaps them.',
        '"Some" in logic means at least one, possibly all — do not assume it means "not all".',
        'For "must be true" questions, eliminate any option that could be false in some allowed arrangement.',
        'Negation flips quantifiers: "All are" negates to "Some are not"; "Some are" negates to "None are".',
      ],
      examTrap: 'Real-world knowledge is irrelevant — if the statements say all doctors are singers, argue from that world only.',
    },
    {
      title: 'Critical Reasoning & Analytical Puzzles',
      overview: 'Assumption, strengthen/weaken and ordering puzzles follow repeatable patterns. Identify the conclusion first.',
      keyPoints: [
        'Find the conclusion (therefore, thus, hence) and the evidence; the assumption is the unstated link between them.',
        'To weaken an argument, attack the link: show an alternative cause, an unrepresentative sample, or that the evidence does not guarantee the conclusion.',
        'Correlation does not prove causation — a favourite flaw in MDCAT-style reasoning questions.',
        'In ordering/seating puzzles, fix definite positions first, then apply relative clues (before/after, next to, opposite).',
        'For blood-relation questions, draw a family tree generation by generation instead of reasoning in your head.',
        'In coding questions, compare repeated words across examples to isolate each code symbol.',
      ],
      examTrap: 'An option that is true but does not affect the conclusion neither strengthens nor weakens the argument.',
    },
  ],
};

export function getMDCATNotes(subjectId: string): MDCATNoteChapter[] {
  return mdcatNotesBySubject[subjectId] ?? [];
}

const extraMDCATNotes: Record<string, MDCATNoteChapter[]> = {
  'mdcat-bio': [
    {
      title: 'Immunity & Disease',
      overview: 'The immune system distinguishes self from non-self. Vaccination exploits immunological memory.',
      keyPoints: [
        'Phagocytes engulf pathogens by phagocytosis; inflammation increases blood flow and brings more white cells to infected tissue.',
        'B lymphocytes produce antibodies (humoral immunity); T lymphocytes kill infected cells and coordinate the response (cell-mediated immunity).',
        'Antibodies are Y-shaped proteins that agglutinate pathogens and mark them for phagocytosis; each fits one specific antigen.',
        'Primary response is slow with low antibody levels; secondary response is fast and strong because memory cells remain.',
        'Active immunity follows infection or vaccination and is long-lasting; passive immunity is borrowed antibodies (mother to baby, antiserum) and is short-lived.',
        'Antibiotics kill bacteria by targeting cell walls, ribosomes or enzymes; they do not work on viruses. Overuse selects resistant strains.',
      ],
      examTrap: 'Vaccines contain antigens, not antibodies — the body must make its own antibodies and memory cells.',
    },
    {
      title: 'Reproduction, Growth & Development',
      overview: 'Meiosis creates genetic variation in gametes; fertilisation restores the diploid number and starts development.',
      keyPoints: [
        'Mitosis produces two genetically identical diploid cells for growth and repair; meiosis produces four haploid, genetically different cells.',
        'Variation in meiosis comes from crossing over in prophase I and independent assortment of chromosomes.',
        'In males, FSH and LH from the pituitary control sperm production and testosterone release; spermatogenesis is continuous after puberty.',
        'In females, FSH matures a follicle, oestrogen rebuilds the uterus lining, an LH surge triggers ovulation, and progesterone from the corpus luteum maintains the lining.',
        'Fertilisation usually occurs in the oviduct; the zygote divides by mitosis, implants in the uterus, and the placenta exchanges materials without mixing maternal and fetal blood.',
        'Plant reproduction: pollen carries the male gamete to the stigma; double fertilisation in flowering plants forms the zygote and endosperm.',
      ],
      examTrap: 'Meiosis halves chromosome number once, but DNA replicates once and the cell divides twice — sister chromatids separate in meiosis II.',
    },
  ],
  'mdcat-chem': [
    {
      title: 'Chemical Kinetics',
      overview: 'Kinetics measures how fast reactions go and what controls the rate — collision theory plus activation energy.',
      keyPoints: [
        'Rate is change in concentration per unit time. Rate equations are found experimentally: rate = k[A]^m[B]^n, where m and n are orders.',
        'Overall order is the sum of individual orders; units of k depend on overall order.',
        'The rate-determining step is the slowest step; species in it appear in the rate equation.',
        'Increasing temperature increases rate because more particles have energy above activation energy — roughly doubling per 10 °C for many reactions.',
        'Arrhenius equation k = Ae^(−Ea/RT): larger activation energy means stronger temperature dependence.',
        'Catalysts lower activation energy by providing an alternative pathway and are regenerated; enzymes are biological catalysts with specific active sites.',
      ],
      examTrap: 'Order of reaction cannot be read from the balanced equation — it must be determined by experiment.',
    },
    {
      title: 'Periodic Table: Groups & Transition Metals',
      overview: 'Group trends predict reactivity. Transition metals show variable oxidation states, coloured compounds and catalytic activity.',
      keyPoints: [
        'Group 2 metals become more reactive down the group; their hydroxides become more soluble, sulfates less soluble.',
        'Group 17 halogens become less reactive down the group; a more reactive halogen displaces a less reactive one from its salt solution.',
        'Group 18 noble gases are unreactive because of full outer shells; xenon forms compounds only with very electronegative elements.',
        'Transition metals form coloured ions because d-electron transitions absorb visible light; colour depends on oxidation state and ligands.',
        'Complex ions have a central metal ion bonded to ligands by dative covalent bonds; coordination number counts the bonds (often 4 or 6).',
        'Iron catalyses the Haber process, vanadium(V) oxide the Contact process, nickel hydrogenation of alkenes.',
      ],
      examTrap: 'Scandium and zinc are not counted as transition metals in the strict sense because their ions have empty/full d subshells.',
    },
  ],
  'mdcat-phys': [
    {
      title: 'Measurements, Vectors & Uncertainty',
      overview: 'Every MDCAT numerical answer depends on units, significant figures and resolving vectors correctly.',
      keyPoints: [
        'SI base units: metre, kilogram, second, ampere, kelvin, mole, candela. Derived units combine these, e.g. newton = kg m/s².',
        'Scalars have magnitude only (speed, energy); vectors have direction too (velocity, force, momentum).',
        'Resolve a vector into perpendicular components: Fx = F cosθ, Fy = F sinθ. Resultant magnitude by Pythagoras when components are perpendicular.',
        'Random errors scatter readings and are reduced by averaging; systematic errors shift all readings and need recalibration.',
        'Percentage uncertainty = (absolute uncertainty / measured value) × 100; uncertainties add in percentage terms for multiplication/division.',
        'Precision is closeness of repeated readings; accuracy is closeness to the true value. A result can be precise but inaccurate.',
      ],
      examTrap: 'Adding vectors tip-to-tail is required — magnitudes only add directly when vectors are parallel.',
    },
    {
      title: 'Electronics & Semiconductors',
      overview: 'Diodes, transistors and logic gates form the basis of modern electronics and appear as concept MCQs.',
      keyPoints: [
        'In n-type semiconductors electrons are majority carriers; in p-type, holes are. Doping adds impurities to increase conductivity.',
        'A p–n junction diode conducts in forward bias and blocks in reverse bias, so it rectifies AC to DC.',
        'A transistor can amplify: small base current controls larger collector current. It also works as a switch in logic circuits.',
        'Logic gates: AND gives 1 only if all inputs are 1; OR gives 1 if any input is 1; NOT inverts; NAND and NOR are universal gates.',
        'Operational amplifiers: inverting amplifier gain = −Rf/Rin; comparators switch output based on which input is larger.',
        'Light-dependent resistors decrease resistance in bright light; thermistors (NTC) decrease resistance as temperature rises — both used in sensor circuits.',
      ],
      examTrap: 'A diode in reverse bias is not a perfect insulator at very high voltage — breakdown occurs.',
    },
  ],
  'mdcat-eng': [
    {
      title: 'Reading Comprehension Strategy',
      overview: 'Comprehension MCQs test finding evidence in the passage, not outside knowledge.',
      keyPoints: [
        'Skim the passage first for the main idea, then read questions and scan for the relevant lines.',
        'Main-idea answers cover the whole passage; options mentioning only one detail are usually too narrow.',
        'Inference questions ask what the passage implies — the answer must be supported by the text, not merely plausible.',
        'Vocabulary-in-context: substitute each option into the sentence and keep the one preserving meaning.',
        'Author tone words: objective, critical, appreciative, sarcastic. Look for loaded adjectives as clues.',
        'Eliminate options that contradict the passage or introduce information never mentioned.',
      ],
      examTrap: 'A true statement from general knowledge can still be wrong if the passage does not say it.',
    },
    {
      title: 'Analytical Reasoning: Arrangements & Series',
      overview: 'Number series, letter series and arrangement puzzles follow discoverable rules.',
      keyPoints: [
        'Number series: check differences, ratios, squares/cubes and alternating patterns in that order.',
        'Letter series: convert letters to positions (A=1...Z=26) and look for arithmetic patterns.',
        'In ranking questions, total people = position from top + position from bottom − 1.',
        'Direction questions: draw axes, mark turns (left/right relative to facing direction), and track net displacement.',
        'Calendar problems use odd days: a normal year has 1 odd day, a leap year 2.',
        'For blood relations and seating, always sketch — memory alone causes most errors.',
      ],
      examTrap: 'In series questions, test your rule on every given term before choosing; a rule fitting only the first three is a trap.',
    },
  ],
};

for (const [subjectId, chapters] of Object.entries(extraMDCATNotes)) {
  mdcatNotesBySubject[subjectId] = [...(mdcatNotesBySubject[subjectId] ?? []), ...chapters];
}
