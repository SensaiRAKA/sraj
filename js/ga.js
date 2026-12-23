"use strict";
/* General awareness bank. One question per line:
   topic ~ question ~ right answer ~ wrong ~ wrong ~ wrong ~ why it is right
   Ids come from the text, so lines can be moved but a changed question gets a new id. */
var GA_TOPICS = { hist: "History", polity: "Polity", geo: "Geography", sci: "Science", eco: "Economy and schemes", cult: "Art, culture and static GK", comp: "Computers", env: "Environment", cur: "Current affairs 2026" };
var GA_TEXT = `
hist~Which law was called the 'Black Act' by Indians in 1919?~Rowlatt Act~Regulating Act~Ilbert Bill~Vernacular Press Act~The Rowlatt Act let the government jail people without trial. The protest against it led to Jallianwala Bagh.
hist~The Prayag Prashasti praises which ruler?~Samudragupta~Ashoka~Harsha~Chandragupta Maurya~It was composed by his court poet Harishena and is carved on the Allahabad pillar.
hist~Who won the Battle of Kannauj (Bilgram) in 1540?~Sher Shah Suri~Humayun~Bairam Khan~Hemu~Sher Shah defeated Humayun, who then went into exile.
hist~In which language was the Sutta Pitaka written?~Pali~Sanskrit~Prakrit~Tamil~The Tripitaka (Sutta, Vinaya, Abhidhamma) is in Pali. The Sutta Pitaka holds the Buddha's sermons.
hist~Who led the Mahad Satyagraha of 1927?~B. R. Ambedkar~Jyotirao Phule~Mahatma Gandhi~E. V. Ramasamy~It claimed the right of Dalits to draw water from the public tank at Mahad.
hist~Which Act set up the Supreme Court at Calcutta in 1774?~Regulating Act, 1773~Pitt's India Act, 1784~Charter Act, 1813~Government of India Act, 1858~The Regulating Act of 1773 also created the post of Governor-General of Bengal.
hist~Who founded the Indian National Association in 1876?~Surendranath Banerjee and Ananda Mohan Bose~Dadabhai Naoroji and G. K. Gokhale~Tilak and Bipin Chandra Pal~A. O. Hume and W. C. Bonnerjee~It was formed in Calcutta and later merged into the Congress.
hist~Who was the first president of the Congress-Khilafat Swaraj Party (1923)?~Chittaranjan Das~Motilal Nehru~Hakim Ajmal Khan~Lala Lajpat Rai~C. R. Das was president and Motilal Nehru was a secretary. They wanted to contest the council elections.
hist~Sidhu and Kanhu led which uprising of 1855-56?~Santhal revolt~Munda revolt~Kol revolt~Bhil revolt~The Santhals rose in the Rajmahal hills against moneylenders, zamindars and the Company.
hist~Who led the Khasi resistance against the British from 1829?~Tirot Sing~Birsa Munda~Rani Gaidinliu~Alluri Sitarama Raju~The Khasi hills are in Meghalaya. Gaidinliu led the Nagas and Birsa Munda the Mundas.
hist~In Akbar's administration, what did the word 'mansab' mean?~Rank~Land tax~Royal seal~Province~A mansabdar's rank fixed his pay and the cavalry he had to keep.
hist~What were the officers appointed by Ashoka to spread Dhamma called?~Dhamma Mahamattas~Amatyas~Gramikas~Nagarakas~They are mentioned in his rock edicts.
hist~Where was the first session of the Indian National Congress held in 1885?~Bombay~Calcutta~Madras~Poona~W. C. Bonnerjee presided over 72 delegates.
hist~In which year did Gandhi begin the Dandi March?~1930~1920~1927~1942~He left Sabarmati on 12 March 1930 and broke the salt law on 6 April.
hist~Where was Gandhi's first satyagraha in India?~Champaran~Kheda~Ahmedabad~Bardoli~Champaran (Bihar, 1917) was over forced indigo growing.
hist~The Quit India Movement was launched in which month of 1942?~August~March~January~December~The resolution was passed in Bombay on 8 August 1942, with the call 'Do or Die'.
hist~Who was the Viceroy when Bengal was partitioned in 1905?~Lord Curzon~Lord Minto~Lord Hardinge~Lord Ripon~The partition was cancelled in 1911 under Lord Hardinge.
hist~Which Haryanka king first made Magadha a strong power?~Bimbisara~Ashoka~Mahapadma Nanda~Pushyamitra~Bimbisara and his son Ajatashatru made Magadha strong.
hist~Which Harappan site had a dockyard?~Lothal~Kalibangan~Harappa~Banawali~Lothal is in Gujarat, near the Gulf of Khambhat.
hist~The First Battle of Panipat (1526) was fought between Babur and whom?~Ibrahim Lodi~Rana Sanga~Hemu~Sikandar Lodi~Babur's win ended the Lodi dynasty and began Mughal rule.
hist~Who gave the slogan 'Swaraj is my birthright and I shall have it'?~Bal Gangadhar Tilak~Bipin Chandra Pal~Lala Lajpat Rai~Subhas Chandra Bose~Tilak published the newspapers Kesari and Mahratta.
hist~Who wrote the Tamil epic Silappatikaram?~Ilango Adigal~Thiruvalluvar~Kamban~Sattanar~It tells the story of Kannagi. Manimekalai was written by Sattanar.
hist~Who was the first Finance Minister of independent India?~R. K. Shanmukham Chetty~John Mathai~C. D. Deshmukh~Morarji Desai~He presented the first Budget on 26 November 1947.
hist~Flake tools and the Levallois technique belong mainly to which period?~Middle Palaeolithic~Mesolithic~Neolithic~Chalcolithic~Hand axes mark the Lower Palaeolithic, blades the Upper, and tiny microliths the Mesolithic.
polity~Which Article lists the Fundamental Duties?~Article 51A~Article 21A~Article 32~Article 44~They are in Part IVA, added by the 42nd Amendment in 1976. There are now 11.
polity~Fundamental Rights are in which Part of the Constitution?~Part III~Part II~Part IV~Part IVA~Articles 12 to 35. Part IV holds the Directive Principles.
polity~Which Article abolishes untouchability?~Article 17~Article 14~Article 16~Article 18~14 is equality before law, 16 is equal chance in public jobs, 18 ends titles.
polity~Which Article guarantees free education to children aged 6 to 14?~Article 21A~Article 45~Article 19~Article 51A~It was added by the 86th Amendment, 2002.
polity~Which amendment added 'Socialist', 'Secular' and 'Integrity' to the Preamble?~42nd~44th~24th~52nd~It was passed in 1976, during the Emergency.
polity~The right to property is now a legal right under which Article?~Article 300A~Article 31~Article 19~Article 32~The 44th Amendment (1978) moved it out of Part III into Part XII.
polity~Which Article is called the 'heart and soul' of the Constitution by Ambedkar?~Article 32~Article 21~Article 14~Article 19~It gives the right to move the Supreme Court to enforce Fundamental Rights.
polity~How many members does the President nominate to the Rajya Sabha?~12~2~10~14~Under Article 80, from literature, science, art and social service.
polity~Which Schedule allocates Rajya Sabha seats to States and UTs?~Fourth~First~Seventh~Tenth~First lists States and UTs, Seventh divides powers, Tenth covers defection.
polity~The 69th Amendment (1991) is about what?~National Capital Territory of Delhi~Panchayats~Anti-defection~GST~It added Articles 239AA and 239AB.
polity~The 73rd Amendment gave constitutional status to which bodies?~Panchayati Raj institutions~Municipalities~Co-operative societies~Tribunals~It added Part IX. The 74th did the same for municipalities.
polity~GST was introduced through which Constitutional Amendment?~101st~100th~103rd~105th~100th was the land swap with Bangladesh, and 103rd the 10% EWS quota.
polity~Which Article lets Parliament limit Fundamental Rights of the armed forces?~Article 33~Article 35~Article 45~Article 42~Article 34 covers martial law.
polity~Just and humane work conditions and maternity relief come under which Article?~Article 42~Article 41~Article 44~Article 48~44 is the uniform civil code and 48 is agriculture and animal husbandry.
polity~Official language provisions are in which Part?~Part XVII~Part XV~Part XVI~Part XX~Articles 343 to 351. Part XV is elections and Part XX is amendment.
polity~Which language is NOT in the Eighth Schedule?~English~Sanskrit~Urdu~Nepali~The Schedule has 22 languages.
polity~A Money Bill can be introduced only in which House?~Lok Sabha~Rajya Sabha~Either House~Joint sitting~The Speaker certifies it. The Rajya Sabha can delay it for only 14 days.
polity~The Central Information Commission is what type of body?~Statutory~Constitutional~Judicial~Private~It was created by the RTI Act, 2005, not by the Constitution.
polity~Who appoints the Chief Election Commissioner?~President~Prime Minister~Chief Justice of India~Parliament~The Election Commission works under Article 324.
polity~What is the minimum age to become a member of the Rajya Sabha?~30 years~25 years~35 years~21 years~25 for the Lok Sabha and 35 for President.
polity~National Emergency is declared under which Article?~Article 352~Article 356~Article 360~Article 368~356 is President's Rule, 360 financial emergency, 368 amendment.
polity~An Indian who voluntarily takes foreign citizenship:~stops being an Indian citizen~keeps both citizenships~is suspended for three years~needs court approval~Section 9 of the Citizenship Act and Article 9. India does not allow dual citizenship.
geo~What is the highest peak of the Andaman and Nicobar Islands?~Saddle Peak~Mount Thullier~Mount Harriet~Barren Island~It is on North Andaman, at about 730 m.
geo~Which two big peninsular rivers flow west?~Narmada and Tapi~Godavari and Krishna~Kaveri and Mahanadi~Krishna and Kaveri~They flow through rift valleys into the Arabian Sea.
geo~Which is the longest river of peninsular India?~Godavari~Krishna~Kaveri~Narmada~It is about 1,465 km long and is called Dakshin Ganga.
geo~The west coast between Mumbai and Goa is called what?~Konkan Coast~Malabar Coast~Coromandel Coast~Northern Circars~Malabar is Kerala's coast. Coromandel is on the east.
geo~Karst landforms such as caves are made mainly by what?~Chemical weathering~Frost action~Wind~Lava~Rainwater with carbon dioxide dissolves limestone.
geo~Which soil is best known for growing cotton?~Black soil~Laterite soil~Alluvial soil~Arid soil~Also called regur. It holds water and comes from Deccan lava.
geo~Which strait separates India and Sri Lanka?~Palk Strait~Malacca Strait~Bass Strait~Hormuz Strait~Adam's Bridge lies near it.
geo~The Tropic of Cancer passes through how many Indian States?~8~6~7~9~Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.
geo~Which is the largest saltwater lagoon in India?~Chilika Lake~Pulicat Lake~Vembanad Lake~Sambhar Lake~Chilika is in Odisha.
geo~Kandla (Deendayal) Port is in which State?~Gujarat~Maharashtra~Odisha~Kerala~Paradip is in Odisha and Kochi in Kerala.
geo~The Bhakra Dam is on which river?~Sutlej~Beas~Ravi~Chenab~Hirakud is on the Mahanadi and Tehri on the Bhagirathi.
geo~Compared with the Terai, the Bhabar belt is:~porous, so streams vanish underground~marshy~made of black soil~below sea level~The streams come back to the surface in the Terai, which is wet and marshy.
geo~Which pass joins Srinagar with Leh?~Zoji La~Nathu La~Shipki La~Bom Di La~Nathu La is in Sikkim, Shipki La in Himachal.
geo~The southwest monsoon season in India is usually:~June to September~March to May~October to December~July to December~It brings most of India's yearly rain.
geo~Which State has the longest coastline of mainland India?~Gujarat~Andhra Pradesh~Tamil Nadu~Maharashtra~The Golden Quadrilateral, a different favourite, links Delhi, Mumbai, Chennai and Kolkata.
geo~Which is the largest ocean?~Pacific~Atlantic~Indian~Arctic~Its deepest point is the Mariana Trench.
geo~In Census 2011, which State had the highest literacy rate?~Kerala~Mizoram~Goa~Tripura~Kerala was about 94%. Bihar was the lowest at about 61.8%.
geo~In Census 2011, what was India's sex ratio?~943~933~927~963~943 females for every 1,000 males. It was 933 in 2001.
sci~A mirage is caused by what?~Total internal reflection~Dispersion~Diffraction~Scattering~Light bends through hot air near the ground until it is totally reflected.
sci~Which of these reproduces by fragmentation?~Spirogyra~Amoeba~Paramecium~Hydra~Amoeba and Paramecium split by fission, and Hydra buds.
sci~CaO + H2O \u2192 Ca(OH)2 is which type of reaction?~Combination~Decomposition~Displacement~Double displacement~Two substances join into one. It also gives out a lot of heat.
sci~Which compound has ionic bonds?~Sodium chloride~Methane~Water~Carbon dioxide~Sodium gives an electron to chlorine. The other three share electrons.
sci~What is the atomicity of oxygen gas?~2~1~3~4~O2 is diatomic. Ozone, O3, is triatomic.
sci~Energy is stored in the liver and muscles as what?~Glycogen~Starch~Cellulose~Sucrose~Starch is the plant version.
sci~Which plant tissue is NOT a simple tissue?~Xylem~Parenchyma~Collenchyma~Sclerenchyma~Xylem and phloem are complex tissues with several cell types.
sci~In photosynthesis, carbon dioxide is fixed into sugar in the:~Calvin cycle~Krebs cycle~Light reaction~Glycolysis~It takes place in the stroma of the chloroplast.
sci~Bread rises because of which process?~Fermentation~Oxidation~Neutralisation~Evaporation~Yeast turns sugar into carbon dioxide and alcohol.
sci~In interference of light, energy is:~redistributed~destroyed~created~doubled everywhere~Bright bands gain what dark bands lose, so the total stays the same.
sci~What is the SI unit of force?~Newton~Joule~Pascal~Watt~Joule is work, pascal pressure, watt power.
sci~Which vitamin deficiency causes scurvy?~Vitamin C~Vitamin A~Vitamin D~Vitamin B1~A gives night blindness, D rickets, B1 beriberi.
sci~Which gland makes insulin?~Pancreas~Thyroid~Liver~Pituitary~The beta cells of the islets of Langerhans make it.
sci~What is the pH of pure water at 25\u00B0C?~7~0~1~14~Below 7 is acidic and above 7 is basic.
sci~Which metal is liquid at room temperature?~Mercury~Sodium~Lead~Zinc~Bromine is the liquid non-metal.
sci~The powerhouse of the cell is the:~Mitochondria~Ribosome~Nucleus~Golgi body~It makes ATP. Ribosomes make proteins.
sci~Which blood group is the universal donor?~O negative~AB positive~A positive~B negative~AB positive is the universal recipient.
sci~Sound cannot travel through:~Vacuum~Water~Steel~Air~Sound needs a medium, and is fastest in solids.
sci~Which lens corrects short-sightedness (myopia)?~Concave~Convex~Cylindrical~Bifocal~Convex lenses correct long-sightedness.
sci~Baking soda is which compound?~Sodium bicarbonate~Sodium carbonate~Sodium hydroxide~Calcium carbonate~Sodium carbonate is washing soda.
sci~What type of receptor detects taste?~Gustatory~Olfactory~Auditory~Thermal~Olfactory is for smell.
sci~Which class has cold-blooded animals with dry scaly skin?~Reptilia~Amphibia~Aves~Mammalia~Amphibians have moist skin without scales.
eco~How many members does the Monetary Policy Committee have?~6~5~7~4~Three are from the RBI and three are named by the government. The RBI Governor chairs it.
eco~What inflation target is the MPC asked to keep?~4%, with a band of 2% either side~2%, with a band of 1%~6%, with a band of 2%~5%, with a band of 3%~The target uses consumer price inflation (CPI).
eco~The main aim of monetary policy in India is:~price stability while supporting growth~collecting taxes~balancing the Budget~controlling imports~Tax and spending decisions are fiscal policy.
eco~The rate at which the RBI lends short-term to banks against securities is the:~Repo rate~Reverse repo rate~Bank deposit rate~CRR~CRR is the share of deposits banks must keep with the RBI in cash.
eco~Under PM Fasal Bima Yojana, what premium do farmers pay for kharif food crops?~2%~1.5%~5%~7%~2% kharif, 1.5% rabi, 5% for annual commercial and horticultural crops.
eco~When was the Stand-Up India scheme launched?~2016~2014~2015~2019~It gives bank loans to SC, ST and women entrepreneurs. Start-up India also began in 2016.
eco~Which scheme promotes organic farming in clusters?~Paramparagat Krishi Vikas Yojana~PM Fasal Bima Yojana~PM Kisan Maandhan Yojana~e-NAM~Organic farming is the word that points to PKVY.
eco~DDU-GKY aims to do what?~Skill rural youth for wage jobs~Give free food~Insure crops~Build rural roads~It is run by the Ministry of Rural Development.
eco~Who is a 'Lakhpati Didi'?~A self-help group woman earning at least \u20B91 lakh a year~A woman with a \u20B91 lakh loan~A bank manager~A village head~The scheme works through women's self-help groups.
eco~The Second Five Year Plan (1956-61) stressed what?~Heavy industries~Agriculture~Tourism~Defence~It followed the Mahalanobis model. The First Plan stressed agriculture.
eco~Which body replaced the Planning Commission in 2015?~NITI Aayog~Finance Commission~GST Council~National Development Council~The Prime Minister chairs it.
eco~The Rangarajan Committee (2014) dealt with what?~Measuring poverty~Banking reform~Railway fares~Electoral reform~The Tendulkar Committee reported on the same subject in 2009.
eco~GST replaced which kind of taxes?~Indirect taxes~Direct taxes~Wealth taxes~Corporate taxes~GST began on 1 July 2017.
eco~MGNREGA was passed in which year?~2005~2000~2010~2014~It promised 100 days of wage work a year to rural households.
cult~The Odia Jagamohana Ramayana (Dandi Ramayana) was written by whom?~Balarama Das~Sarala Das~Jayadeva~Tulsidas~Sarala Das wrote the Odia Mahabharata.
cult~Birju Maharaj is linked with which dance?~Kathak~Odissi~Kuchipudi~Bharatanatyam~He founded Kalashram in Delhi. Kathak is the classical dance of Uttar Pradesh.
cult~Kuchipudi comes from which State?~Andhra Pradesh~Kerala~Odisha~Tamil Nadu~Kathakali is from Kerala and Bharatanatyam from Tamil Nadu.
cult~Dollu Kunitha is a drum dance of which State?~Karnataka~Gujarat~Assam~Punjab~It honours Beereshwara, a form of Shiva.
cult~Koli dance belongs to the fishing community of which State?~Maharashtra~Bihar~Odisha~Rajasthan~Lavani is also from Maharashtra.
cult~Bihu is the main festival and dance of which State?~Assam~Manipur~Tripura~Sikkim~It marks the farming seasons.
cult~N. Rajam plays which instrument?~Violin~Sitar~Flute~Sarod~N. Rajam was awarded the Padma Vibhushan in 2026.
cult~Pandit Ravi Shankar was famous for which instrument?~Sitar~Tabla~Santoor~Shehnai~Zakir Hussain is tabla, Shivkumar Sharma santoor, Bismillah Khan shehnai.
cult~The Thousand Pillar Temple at Hanamkonda (Warangal) was built by which dynasty?~Kakatiya~Hoysala~Chola~Pallava~It dates from the 12th century, under Rudra Deva.
cult~Who built Fatehpur Sikri?~Akbar~Shah Jahan~Babur~Aurangzeb~Its Buland Darwaza marks his Gujarat victory.
cult~The Brihadeeswara Temple at Thanjavur was built by whom?~Rajaraja Chola I~Krishnadevaraya~Narasimhavarman~Rajendra Chola II~It is a UNESCO World Heritage Site.
cult~Who wrote 'Anandamath', which contains Vande Mataram?~Bankim Chandra Chatterjee~Rabindranath Tagore~Sarat Chandra Chatterjee~Premchand~Tagore wrote Jana Gana Mana. Sarat Chandra wrote Devdas.
cult~Who wrote 'Discovery of India'?~Jawaharlal Nehru~Mahatma Gandhi~B. R. Ambedkar~S. Radhakrishnan~He wrote it in Ahmednagar Fort jail.
cult~Which languages became classical in 2008?~Telugu and Kannada~Tamil and Sanskrit~Malayalam and Odia~Marathi and Pali~Tamil 2004, Sanskrit 2005, Malayalam 2013, Odia 2014.
cult~The first passenger train in India (1853) ran between Bombay and where?~Thane~Poona~Surat~Kalyan~It ran on 16 April 1853 over about 34 km.
cult~Where is the headquarters of Indian Railways' Southern zone?~Chennai~Secunderabad~Hubballi~Bengaluru~Secunderabad is South Central and Hubballi is South Western.
cult~National Sports Day (29 August) marks whose birthday?~Dhyan Chand~Milkha Singh~P. T. Usha~Kapil Dev~National Science Day is 28 February, for the Raman effect.
cult~When is World Mental Health Day?~10 October~24 October~7 April~5 June~7 April is World Health Day, 24 October UN Day, 5 June World Environment Day.
comp~Which file type is a program you can run in Windows?~.exe~.jpg~.mp3~.txt~The others are image, sound and text files.
comp~What does Alt + Tab do in Windows?~Switches between open windows~Closes a window~Opens Task Manager~Locks the PC~Alt + F4 closes a window. Ctrl + Shift + Esc opens Task Manager.
comp~Which shortcut undoes the last action?~Ctrl + Z~Ctrl + Y~Ctrl + X~Ctrl + U~Y redoes, X cuts and U underlines.
comp~Which memory loses its data when power goes off?~RAM~ROM~Hard disk~Pen drive~RAM is volatile.
comp~Compared with DRAM, SRAM is:~faster and costlier~slower and cheaper~non-volatile~refreshed constantly~So SRAM is used for CPU cache and DRAM for main memory.
comp~What does LAN stand for?~Local Area Network~Large Area Network~Linked Access Node~Long Access Network~WAN is Wide Area Network.
comp~An operating system is which kind of software?~System software~Application software~Utility hardware~Firmware only~Word processors and games are application software.
comp~How many bytes are in one kilobyte (binary)?~1024~1000~512~2048~1 byte is 8 bits.
comp~What does HTTP stand for?~HyperText Transfer Protocol~High Transfer Text Program~HyperText Transmission Program~Host Text Transfer Protocol~The S in HTTPS means secure.
comp~Which spreadsheet feature is missing from a basic word processor?~Automatic calculation with cell formulas~Changing fonts~Bold text~Printing~Formulas in Excel start with =.
comp~A computer working for hours without tiring shows which trait?~Diligence~Versatility~Speed~Storage~Versatility is doing many kinds of jobs.
comp~Which part of the CPU does calculations and comparisons?~ALU~Control unit~Register~Cache~ALU means Arithmetic Logic Unit.
env~Which gases are the main greenhouse gases raised by human activity?~Carbon dioxide, methane, nitrous oxide~Oxygen, nitrogen, argon~Helium, neon, argon~Hydrogen, oxygen, ozone~They trap heat leaving the Earth.
env~Which layer of the atmosphere has most of the ozone?~Stratosphere~Troposphere~Mesosphere~Thermosphere~Ozone absorbs harmful ultraviolet rays.
env~Environment (Protection) Act was passed in which year?~1986~1972~1980~1974~1972 Wildlife Act, 1974 Water Act, 1980 Forest Act.
env~Which irrigation method sends water drop by drop to roots?~Drip~Flood~Sprinkler~Furrow~It wastes the least water.
env~Project Tiger began in which year?~1973~1992~1985~2006~It began at Jim Corbett. Project Elephant began in 1992.
env~Kaziranga National Park is best known for which animal?~One-horned rhinoceros~Asiatic lion~Snow leopard~Blackbuck~It is in Assam. The Asiatic lion lives in Gir, Gujarat.
env~The Ramsar Convention protects what?~Wetlands~Deserts~Forests~Glaciers~It was signed in Ramsar, Iran, in 1971.
env~The pollutant PM2.5 means particles that are:~2.5 micrometres or smaller~2.5 millimetres wide~2.5 grams each~25 micrometres wide~They reach deep into the lungs.
`;
