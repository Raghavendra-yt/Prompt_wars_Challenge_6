// Scientific Indoor Air Quality (IAQ) Hacks & Low-Cost Interventions for Winter Smog
export const INDOOR_HACKS = [
  {
    id: 'corsi-rosenthal',
    category: 'DIY Purifier',
    title: 'The Corsi-Rosenthal Box (DIY HEPA Equivalent)',
    badge: 'Gold Standard DIY',
    difficulty: 'Moderate (20 mins)',
    estCost: '$25 - $35 (vs $300 commercial)',
    cadRating: '250 - 450 CFM (Clean Air Delivery Rate)',
    efficiency: 'Removes 90%+ of PM2.5 within 30 minutes in a 400 sq.ft room',
    description: 'Developed by environmental engineers Dr. Richard Corsi and Jim Rosenthal, this DIY air cleaner outperforms many $400 commercial HEPA units by using four MERV-13 furnace filters taped into a cube with a 20-inch box fan pulling air through them.',
    materials: [
      '1x 20-inch Box Fan ($18-22)',
      '4x MERV-13 Furnace Filters 20x20x1 or 20x20x2 ($20-30 bundle)',
      '1x Cardboard bottom shroud (cut from fan box)',
      'Duct tape or painter\'s tape',
      'Cardboard shroud on top fan face to reduce backflow'
    ],
    instructions: [
      'Tape 4 MERV-13 filters together into an open cube, arrows pointing INWARD toward the center.',
      'Tape the bottom cardboard square securely to prevent unfiltered air leakage.',
      'Place the 20-inch box fan on top, blowing upward (away from the box).',
      'Add a circular cardboard shroud around the fan corners: this boosts efficiency by 15-20% by eliminating recirculation vortexes.',
      'Run on medium speed for continuous quiet filtration with low power draw (~45W).'
    ],
    scienceNote: 'MERV-13 filters have an electrostatic charge that captures sub-micron aerosol particles (PM0.3 to PM2.5) with minimal static pressure drop.'
  },
  {
    id: 'inversion-ventilation',
    category: 'Ventilation Hack',
    title: 'Thermal Inversion Lift Timing (Micro-Airing Window)',
    badge: 'Zero Cost',
    difficulty: 'Easy (Daily Habit)',
    estCost: '$0',
    cadRating: 'Natural Air Exchange',
    efficiency: 'Prevents 85% indoor VOC/CO2 buildup without flooding room with night smog',
    description: 'During severe winter smog, ground temperatures drop rapidly overnight, creating a cold boundary layer capped by warmer air above (thermal inversion). Trapped smog peaks between 4:00 AM and 9:00 AM. Opening windows then is disastrous.',
    materials: [
      'Window latch / draft stopper',
      'Exhaust fan with backdraft damper'
    ],
    instructions: [
      'NEVER air out rooms between 10:00 PM and 10:00 AM during winter months.',
      'Open windows for exactly 15-25 minutes between 1:30 PM and 3:30 PM when surface solar warming breaks the inversion lid and winds disperse ground particles.',
      'Use cross-breeze during this 20-minute slot, then immediately seal windows and run your DIY/HEPA purifier on maximum boost for 15 minutes.'
    ],
    scienceNote: 'Atmospheric boundary layer height expands from ~100m at dawn to >1200m in mid-afternoon, diluting surface pollutant concentration by up to 4x.'
  },
  {
    id: 'wet-mopping-protocol',
    category: 'Cleaning Science',
    title: 'Static Microfiber Wet-Mopping vs Vacuum Resuspension',
    badge: 'Immediate Action',
    difficulty: 'Easy',
    estCost: '$5',
    cadRating: 'Prevents Aerosol Resuspension',
    efficiency: 'Reduces indoor airborne settled PM2.5 by 60%',
    description: 'Dry brooms and traditional vacuum cleaners without true sealed HEPA exhausts act as particle catapults, taking settled toxic heavy metals and soot and blasting them back into your breathing zone.',
    materials: [
      'Microfiber mop pad (dampened with warm water)',
      'Microfiber cloths for dusting surfaces',
      'Water with 2 drops of eco-friendly surfactant or vinegar'
    ],
    instructions: [
      'Ban dry sweeping and feather dusting inside living areas during AQI > 150.',
      'Use a dampened electrostatic microfiber mop in an "S-pattern" across floors twice daily.',
      'Wipe electronics and window sills with damp microfiber to lock in particulate matter rather than dispersing it.'
    ],
    scienceNote: 'Particles <2.5 microns remain airborne for 8-12 hours once resuspended by dry sweeping.'
  },
  {
    id: 'bio-phytoremediation',
    category: 'Phytoremediation',
    title: 'NASA Clean Air Plant Bio-Filter Density Protocol',
    badge: 'Long-term IAQ',
    difficulty: 'Low Maintenance',
    estCost: '$15 - $30',
    cadRating: 'Continuous VOC Adsorption',
    efficiency: 'Reduces indoor Formaldehyde, Benzene & absorbs coarse dust',
    description: 'Derived from NASA\'s Clean Air Study and Dr. B.C. Wolverton\'s research, specific hardy indoor plants absorb airborne toxins through leaf stomata and root rhizosphere microbes while releasing oxygen.',
    materials: [
      'Sansevieria trifasciata (Snake Plant / Mother-in-Law\'s Tongue)',
      'Chrysalidocarpus lutescens (Areca Palm)',
      'Epipremnum aureum (Money Plant / Golden Pothos)'
    ],
    instructions: [
      'Place 3 to 4 waist-height Snake Plants in each bedroom (they perform CAM photosynthesis, absorbing CO2 and emitting O2 at night).',
      'Wipe plant leaves with a damp cloth every Sunday—dust coating on leaves decreases their transpiration and absorption efficiency by 50%.',
      'Aim for 1 medium plant per 100 square feet of living space.'
    ],
    scienceNote: 'While plants do not replace mechanical PM2.5 filters, they regulate humidity and remove secondary organic gaseous pollutants that exacerbate winter airway inflammation.'
  },
  {
    id: 'thermal-cooking-exhaust',
    category: 'Kitchen Protocol',
    title: 'High-Temperature Cooking Smog Shield & Induction Shift',
    badge: 'Essential for Families',
    difficulty: 'Moderate',
    estCost: '$0 - $40',
    cadRating: 'Prevents 1000+ µg/m³ Spikes',
    efficiency: 'Eliminates 75% of indoor ultrafine particle spikes caused by cooking oils',
    description: 'Deep frying, tarka (tempering spices), and gas flame combustion create indoor PM2.5 spikes exceeding 800-1500 µg/m³—worse than the smoggiest intersection outside.',
    materials: [
      'Kitchen exhaust fan / range hood',
      'Splatter screen or lid',
      'Portable Induction cooktop (alternative to unvented gas burners)'
    ],
    instructions: [
      'Turn on exhaust fan 2 minutes BEFORE heating oil or striking a gas flame to establish negative draft.',
      'Close kitchen door to seal living/sleeping rooms from culinary aerosol migration.',
      'Keep pans covered with lids and switch from deep frying to steaming, baking, or pressure cooking during severe smog alerts.',
      'Let exhaust fan run for 8 minutes AFTER cooking ends.'
    ],
    scienceNote: 'Unvented gas stoves emit Nitrogen Dioxide (NO2) and Carbon Monoxide (CO), which react with volatile cooking oils to form toxic indoor secondary organic aerosols.'
  },
  {
    id: 'window-sealing-hack',
    category: 'Thermal Sealing',
    title: 'DIY Foam Weatherstripping & Threshold Snake Barrier',
    badge: 'Cost-Effective Shield',
    difficulty: 'Easy (15 mins)',
    estCost: '$6',
    cadRating: 'Stops 70% Infiltration',
    efficiency: 'Cuts draft infiltration of exterior ambient PM2.5 by 50-70%',
    description: 'Most urban apartments leak substantial outside smog through loose window tracks and door under-gaps due to the "stack effect" (warm indoor air rises, sucking in cold smog from exterior cracks).',
    materials: [
      'Self-adhesive rubber/foam weatherstrip tape ($4)',
      'Rolled towel or DIY fabric draft snake filled with rice/beans for door thresholds',
      'Painter\'s tape for sliding window joints'
    ],
    instructions: [
      'Inspect window frames with a lit candle or stick of dried herb: if flame wavers, outside air is leaking in.',
      'Apply foam weatherstripping along window jambs and contact points.',
      'Place draft snakes at the base of balcony doors and entry portals.'
    ],
    scienceNote: 'Sealing infiltration cracks doubles the effective clean air delivery rate (CADR) of any indoor purifier by reducing incoming particulate load.'
  }
];

export const SUSTAINABLE_ALTERNATIVES = [
  {
    traditionalAction: 'Open Waste & Leaf Burning in Winter',
    harmfulEffect: 'Emits dense Black Carbon, Dioxins, and ultrafine PM2.5 at ground level breathing zone.',
    sustainableAlternative: 'Community Composting & Organic Mulching Pit',
    co2SavedPerAction: '12.5 kg CO2e / pile',
    pm25Avoided: '340g toxic PM2.5',
    actionSteps: 'Rake leaves into a shaded compost bin or trench; cover with soil to create nutrient-rich fertilizer by spring.'
  },
  {
    traditionalAction: 'Single-Occupancy Petrol/Diesel Car Commute in Smog',
    harmfulEffect: 'Generates intense tailpipe NOx and road tire microplastics while sitting in congested traffic.',
    sustainableAlternative: 'Metro Rail + Electric Shuttle First/Last Mile',
    co2SavedPerAction: '4.8 kg CO2 / trip',
    pm25Avoided: '18g tailpipe emissions',
    actionSteps: 'Shift peak commute to rail transit; use metro stations with filtered air concourses during 8-10 AM inversion peak.'
  },
  {
    traditionalAction: 'Unvented Biomass / Wood Fire Heating for Guards & Outdoors',
    harmfulEffect: 'Generates up to 2500 µg/m³ of cancer-causing polycyclic aromatic hydrocarbons (PAHs).',
    sustainableAlternative: 'Community Electric Infrared Radiant Heater / Heavy Insulated Shelter Booths',
    co2SavedPerAction: '8.2 kg CO2 / shift',
    pm25Avoided: '520g hazardous smoke',
    actionSteps: 'Equip society security posts with electric quartz infrared heaters (costing ~$15) and thermal clothing instead of burning scrap wood/tires.'
  },
  {
    traditionalAction: 'Gas Stoves & Kerosene Heaters indoors during Winter',
    harmfulEffect: 'Produces continuous indoor Nitrogen Dioxide (NO2) and moisture that accelerates mold.',
    sustainableAlternative: 'Energy-Efficient Inverter Heat Pump / Electric Oil-Filled Radiator',
    co2SavedPerAction: '3.1 kg CO2 / day',
    pm25Avoided: 'Zero indoor combustion emissions',
    actionSteps: 'Use closed-loop electric radiators that do not deplete room oxygen or emit combustion gases.'
  },
  {
    traditionalAction: 'Morning Outdoor Aerobic Running in Smog (6:30 AM)',
    harmfulEffect: 'Heavy ventilation forces 15x more PM2.5 deep into lung alveoli and systemic bloodstream during worst inversion.',
    sustainableAlternative: 'Indoor Resistance & Mobility Training in Filtered Room (Move Outdoors to 2:00 PM if AQI improves)',
    co2SavedPerAction: 'Health Preservation',
    pm25Avoided: 'Prevents 180 µg of PM2.5 alveolar lung deposition per workout',
    actionSteps: 'Perform yoga, bodyweight workouts, or indoor treadmill sessions with DIY Corsi-Rosenthal box active.'
  }
];
