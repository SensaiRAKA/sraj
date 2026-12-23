"use strict";
/* General awareness bank. One question per line:
   topic ~ question ~ right answer ~ wrong ~ wrong ~ wrong ~ why it is right
   Ids come from the text, so lines can be moved but a changed question gets a new id. */
var GA_TOPICS = { hist: "History", polity: "Polity", geo: "Geography", sci: "Science", eco: "Economy and schemes", cult: "Art, culture and static GK", comp: "Computers", env: "Environment", cur: "Current affairs 2026" };
var GA_TEXT = `
hist~Which law was called the 'Black Act' by Indians in 1919?~Rowlatt Act~Regulating Act~Ilbert Bill~Vernacular Press Act~The Rowlatt Act let the government jail people without trial. The protest against it led to Jallianwala Bagh.
hist~The Prayag Prashasti praises which ruler?~Samudragupta~Ashoka~Harsha~Chandragupta Maurya~It was composed by Harishena, a poet and minister, and is carved on the Allahabad pillar.
hist~Who won the Battle of Kannauj (Bilgram) in 1540?~Sher Shah Suri~Humayun~Bairam Khan~Hemu~Sher Shah defeated Humayun, who then went into exile.
hist~In which language was the Sutta Pitaka written?~Pali~Sanskrit~Prakrit~Tamil~The Tripitaka (Sutta, Vinaya, Abhidhamma) is in Pali. The Sutta Pitaka holds the Buddha's sermons.
hist~Which Act set up the Supreme Court at Calcutta in 1774?~Regulating Act, 1773~Pitt's India Act, 1784~Charter Act, 1813~Government of India Act, 1858~The Regulating Act of 1773 also created the post of Governor-General of Bengal.
hist~Who founded the Indian National Association in 1876?~Surendranath Banerjee and Ananda Mohan Bose~Dadabhai Naoroji and G. K. Gokhale~Tilak and Bipin Chandra Pal~A. O. Hume and W. C. Bonnerjee~It later merged with the Congress.
hist~Who was the first president of the Congress-Khilafat Swaraj Party (1923)?~Chittaranjan Das~Motilal Nehru~Hakim Ajmal Khan~Lala Lajpat Rai~C. R. Das was president and Motilal Nehru was a secretary. They wanted to contest the council elections.
hist~Sidhu and Kanhu led which uprising of 1855-56?~Santhal revolt~Munda revolt~Kol revolt~Bhil revolt~The Santhals rose against moneylenders, zamindars and the Company.
hist~Who led the Khasi resistance against the British from 1829?~Tirot Sing~Birsa Munda~Rani Gaidinliu~Alluri Sitarama Raju~The Khasi hills are in Meghalaya.
hist~In Akbar's administration, what did the word 'mansab' mean?~Rank~Land tax~Royal seal~Province~A mansabdar's rank fixed his pay and the cavalry he had to keep.
hist~In which year did Gandhi begin the Dandi March?~1930~1920~1927~1942~He left Sabarmati on 12 March 1930 and broke the salt law on 6 April.
hist~Where was Gandhi's first satyagraha in India?~Champaran~Kheda~Ahmedabad~Bardoli~Champaran (Bihar, 1917) was over forced indigo growing.
hist~The Quit India Movement was launched in which month of 1942?~August~March~January~December~The resolution was passed in Bombay on 8 August 1942, with the call 'Do or Die'.
hist~Who was the Viceroy when Bengal was partitioned in 1905?~Lord Curzon~Lord Minto~Lord Hardinge~Lord Ripon~The partition was reversed in 1911.
hist~Who is considered the founder of the Haryanka dynasty of Magadha?~Bimbisara~Ashoka~Mahapadma Nanda~Pushyamitra~The dynasty reached its largest extent under his son Ajatashatru.
hist~Which Harappan site had a dockyard?~Lothal~Kalibangan~Harappa~Banawali~Lothal is in Gujarat, near the Gulf of Khambhat.
geo~What is the highest peak of the Andaman and Nicobar Islands?~Saddle Peak~Mount Thullier~Mount Harriet~Barren Island~It is on North Andaman, at about 730 m.
geo~Which two big peninsular rivers flow west?~Narmada and Tapi~Godavari and Krishna~Kaveri and Mahanadi~Krishna and Kaveri~They flow through rift valleys into the Arabian Sea.
geo~Which is the longest river of peninsular India?~Godavari~Krishna~Kaveri~Narmada~It is about 1,465 km long and is called Dakshin Ganga.
geo~The west coast between Mumbai and Goa is called what?~Konkan Coast~Malabar Coast~Coromandel Coast~Northern Circars~Malabar is Kerala's coast. Coromandel is on the east.
geo~Karst landforms such as caves are made mainly by what?~Water dissolving the rock~Frost action~Wind~Lava~Rainwater with carbon dioxide dissolves limestone.
geo~Which strait separates India and Sri Lanka?~Palk Strait~Malacca Strait~Bass Strait~Hormuz Strait~Adam's Bridge lies near it.
geo~The Tropic of Cancer passes through how many Indian States?~8~6~7~9~Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.
geo~Chilika Lake, a large brackish water lagoon, is in which State?~Odisha~Tamil Nadu~Kerala~Andhra Pradesh~It lies along the east coast, in the Puri, Khordha and Ganjam districts.
geo~Kandla (Deendayal) Port is in which State?~Gujarat~Maharashtra~Odisha~Kerala~It is in the Kutch district.
geo~The Bhakra Dam is on which river?~Sutlej~Beas~Ravi~Chenab~Hirakud is on the Mahanadi and Tehri on the Bhagirathi.
geo~Compared with the Terai, the Bhabar belt is:~porous, so streams vanish underground~marshy~made of black soil~below sea level~The streams come back to the surface in the Terai, which is wet and marshy.
geo~Which pass joins Srinagar with Leh?~Zoji La~Nathu La~Shipki La~Bom Di La~Nathu La is on the Sikkim-Tibet border.
geo~The southwest monsoon season in India is usually:~June to September~March to May~October to December~July to December~It is the country's main supply of fresh water.
sci~Which of these reproduces by fragmentation?~Spirogyra~Amoeba~Paramecium~Hydra~Fragmentation is how it reproduces vegetatively.
sci~CaO + H2O \u2192 Ca(OH)2 is which type of reaction?~Combination~Decomposition~Displacement~Double displacement~Two substances join into one. This one is called slaking of lime.
sci~Which compound has ionic bonds?~Sodium chloride~Methane~Water~Carbon dioxide~Sodium gives an electron to chlorine.
sci~What is the atomicity of oxygen gas?~2~1~3~4~O2 is diatomic. Ozone, O3, is triatomic.
sci~Energy is stored in the liver and muscles as what?~Glycogen~Starch~Cellulose~Sucrose~Starch is the plant version.
sci~Which plant tissue is NOT a simple tissue?~Xylem~Parenchyma~Collenchyma~Sclerenchyma~Xylem and phloem are complex tissues with several cell types.
sci~In photosynthesis, carbon dioxide is fixed into sugar in the:~Calvin cycle~Krebs cycle~Light reaction~Glycolysis~It takes place in the stroma of the chloroplast.
sci~Bread rises because of which process?~Fermentation~Oxidation~Neutralisation~Evaporation~Yeast gives off carbon dioxide, which makes the dough rise.
sci~In interference of light, energy is:~redistributed~destroyed~created~doubled everywhere~Bright bands gain what dark bands lose, so the total stays the same.
sci~What is the SI unit of force?~Newton~Joule~Pascal~Watt~Joule is for energy and pascal for pressure.
sci~Which vitamin deficiency causes scurvy?~Vitamin C~Vitamin A~Vitamin D~Vitamin B1~A gives night blindness, D rickets, B1 beriberi.
sci~Which gland makes insulin?~Pancreas~Thyroid~Liver~Pituitary~The beta cells of the islets of Langerhans make it.
sci~What is the pH of pure water at 25\u00B0C?~7~0~1~14~Below 7 is acidic and above 7 is basic.
sci~Which metal is liquid at room temperature?~Mercury~Sodium~Lead~Zinc~Bromine is the liquid non-metal.
sci~The powerhouse of the cell is the:~Mitochondria~Ribosome~Nucleus~Golgi body~It makes ATP, which the cell uses for energy.
sci~Which lens corrects short-sightedness (myopia)?~Concave~Convex~Cylindrical~Bifocal~It is a diverging lens, so it moves the point of focus further back.
eco~How many members does the Monetary Policy Committee have?~6~5~7~4~Three are from the RBI and three are named by the government. The RBI Governor chairs it.
eco~The main aim of monetary policy in India is:~price stability while supporting growth~collecting taxes~balancing the Budget~controlling imports~The RBI gives price stability as the primary objective.
eco~The rate at which the RBI lends short-term to banks against securities is the:~Repo rate~Reverse repo rate~Bank deposit rate~CRR~CRR is the share of deposits banks must keep with the RBI in cash.
eco~When was the Stand-Up India scheme launched?~2016~2014~2015~2019~It gives bank loans to SC, ST and women entrepreneurs. Start-up India also began in 2016.
eco~DDU-GKY aims to do what?~Skill rural youth for wage jobs~Give free food~Insure crops~Build rural roads~It is run by the Ministry of Rural Development.
eco~The Second Five Year Plan (1956-61) stressed what?~Heavy industries~Agriculture~Tourism~Defence~It followed the Mahalanobis model. The First Plan stressed agriculture.
eco~Which body replaced the Planning Commission in 2015?~NITI Aayog~Finance Commission~GST Council~National Development Council~The Prime Minister chairs it.
eco~The Rangarajan Committee (2014) dealt with what?~Measuring poverty~Banking reform~Railway fares~Electoral reform~The Tendulkar Committee reported on the same subject in 2009.
eco~GST replaced which kind of taxes?~Indirect taxes~Direct taxes~Wealth taxes~Corporate taxes~GST began on 1 July 2017.
eco~MGNREGA was passed in which year?~2005~2000~2010~2014~It promised 100 days of wage work a year to rural households. The Act was repealed in 2025.
cult~The Odia Jagamohana Ramayana (Dandi Ramayana) was written by whom?~Balarama Das~Sarala Das~Jayadeva~Tulsidas~Sarala Das wrote the Odia Mahabharata.
cult~Birju Maharaj is linked with which dance?~Kathak~Odissi~Kuchipudi~Bharatanatyam~He founded Kalashram in Delhi. Kathak is the classical dance of Uttar Pradesh.
cult~Kuchipudi comes from which State?~Andhra Pradesh~Kerala~Odisha~Tamil Nadu~Kathakali is from Kerala and Bharatanatyam from Tamil Nadu.
cult~Dollu Kunitha is a drum dance of which State?~Karnataka~Gujarat~Assam~Punjab~The drum is played at Beereshwara temples.
cult~Bihu is the main festival and dance of which State?~Assam~Manipur~Tripura~Sikkim~The dance celebrates the season.
cult~The Brihadeeswara Temple at Thanjavur was built by whom?~Rajaraja Chola I~Krishnadevaraya~Narasimhavarman~Rajendra Chola II~It is a UNESCO World Heritage Site.
polity~Which Article lists the Fundamental Duties?~Article 51A~Article 21A~Article 32~Article 44~They are in Part IVA, added by the 42nd Amendment in 1976.
polity~Fundamental Rights are in which Part of the Constitution?~Part III~Part II~Part IV~Part IVA~Articles 12 to 35. Part IV holds the Directive Principles.
polity~Which Article abolishes untouchability?~Article 17~Article 14~Article 16~Article 18~14 is equality before law, 16 is equal chance in public jobs, 18 ends titles.
polity~Which Article guarantees free education to children aged 6 to 14?~Article 21A~Article 45~Article 19~Article 51A~It was added by the 86th Amendment, 2002.
polity~Which amendment added 'Socialist', 'Secular' and 'Integrity' to the Preamble?~42nd~44th~24th~52nd~It was passed in 1976.
polity~The right to property is now a legal right under which Article?~Article 300A~Article 31~Article 19~Article 32~The 44th Amendment (1978) took it out of the Fundamental Rights.
polity~Which Schedule allocates Rajya Sabha seats to States and UTs?~Fourth~First~Seventh~Tenth~Seventh divides powers, Tenth covers defection.
polity~The 73rd Amendment gave constitutional status to which bodies?~Panchayati Raj institutions~Municipalities~Co-operative societies~Tribunals~It added Part IX. The 74th did the same for municipalities.
polity~GST was introduced through which Constitutional Amendment?~101st~100th~103rd~105th~The 103rd gave the 10% EWS quota.
polity~Which Article lets Parliament limit Fundamental Rights of the armed forces?~Article 33~Article 35~Article 45~Article 42~Article 34 covers martial law.
polity~Just and humane work conditions and maternity relief come under which Article?~Article 42~Article 41~Article 44~Article 48~44 is the uniform civil code and 48 is agriculture and animal husbandry.
polity~Official language provisions are in which Part?~Part XVII~Part XV~Part XVI~Part XX~Articles 343 to 351. Part XV is elections and Part XX is amendment.
polity~National Emergency is declared under which Article?~Article 352~Article 356~Article 360~Article 368~356 is President's Rule, 360 financial emergency, 368 amendment.
polity~An Indian who voluntarily takes foreign citizenship:~stops being an Indian citizen~keeps both citizenships~is suspended for three years~needs court approval~This follows from Article 9.
comp~What does Alt + Tab do in Windows?~Switches between open windows~Closes a window~Opens Task Manager~Locks the PC~Alt + F4 closes a window. Ctrl + Shift + Esc opens Task Manager.
comp~Which shortcut undoes the last action?~Ctrl + Z~Ctrl + Y~Ctrl + X~Ctrl + U~Ctrl + Y redoes and Ctrl + X cuts.
comp~Which memory loses its data when power goes off?~RAM~ROM~Hard disk~Pen drive~RAM is only a temporary workspace.
comp~An operating system is which kind of software?~System software~Application software~Utility hardware~Firmware only~Drivers are system software too. Excel is application software.
comp~How many bytes are in one kilobyte (binary)?~1024~1000~512~2048~1 byte is 8 bits.
hist~Who led the Mahad Satyagraha of 1927?~B. R. Ambedkar~Jyotirao Phule~Mahatma Gandhi~E. V. Ramasamy~It claimed the right of Dalits to draw water from the public tank at Mahad.
hist~Where was the first session of the Indian National Congress held in 1885?~Bombay~Calcutta~Madras~Poona~W. C. Bonnerjee presided over 72 delegates.
hist~The First Battle of Panipat (1526) was fought between Babur and whom?~Ibrahim Lodi~Rana Sanga~Hemu~Sikandar Lodi~It marked the start of Mughal rule in India.
hist~Who is known for the slogan 'Swaraj is my birthright and I shall have it'?~Bal Gangadhar Tilak~Bipin Chandra Pal~Lala Lajpat Rai~Subhas Chandra Bose~Tilak published the newspapers Kesari and Mahratta.
hist~Who wrote the Tamil epic Silappatikaram?~Ilango Adigal~Thiruvalluvar~Kamban~Sattanar~He is traditionally described as a prince who became a Jain monk.
hist~Who was the first Finance Minister of independent India?~R. K. Shanmukham Chetty~John Mathai~C. D. Deshmukh~Morarji Desai~He held the post from 1947 to 1948.
polity~How many members does the President nominate to the Rajya Sabha?~12~2~10~14~They come from literature, science, art and social service.
polity~The 69th Amendment is about what?~National Capital Territory of Delhi~Panchayats~Anti-defection~GST~It added Articles 239AA and 239AB.
polity~Which language is NOT in the Eighth Schedule?~English~Sanskrit~Urdu~Nepali~The Schedule has 22 languages.
polity~A Money Bill can be introduced only in which House?~Lok Sabha~Rajya Sabha~Either House~Joint sitting~The Speaker certifies it. The Rajya Sabha can delay it for only 14 days.
polity~The Central Information Commission is what type of body?~Statutory~Constitutional~Judicial~Private~It was created by the RTI Act, 2005.
polity~Who appoints the Chief Election Commissioner?~President~Prime Minister~Chief Justice of India~Parliament~The Election Commission works under Article 324.
polity~What is the minimum age to become a member of the Rajya Sabha?~30 years~25 years~35 years~21 years~Article 84 sets it.
geo~Which soil is best known for growing cotton?~Black soil~Laterite soil~Alluvial soil~Arid soil~It is often called black cotton soil and forms on the basalt of the Deccan.
geo~In Census 2011, which State had the highest literacy rate?~Kerala~Mizoram~Goa~Tripura~Kerala was about 94%. Bihar was the lowest at about 61.8%.
geo~In Census 2011, what was India's sex ratio?~943~933~927~963~943 females for every 1,000 males.
sci~Which blood group is the universal donor?~O negative~AB positive~A positive~B negative~It can be given to most people in an emergency.
sci~Baking soda is which compound?~Sodium bicarbonate~Sodium carbonate~Sodium hydroxide~Calcium carbonate~It is used as a raising agent in baking.
cult~N. Rajam plays which instrument?~Violin~Sitar~Flute~Sarod~N. Rajam was awarded the Padma Vibhushan in 2026.
cult~Pandit Ravi Shankar was famous for which instrument?~Sitar~Tabla~Santoor~Shehnai~He was one of the best known sitar players in the world.
cult~The Thousand Pillar Temple at Hanamkonda (Warangal) was built by which dynasty?~Kakatiya~Hoysala~Chola~Pallava~It was built on the order of the Kakatiya king Rudra Deva.
cult~Who built Fatehpur Sikri?~Akbar~Shah Jahan~Babur~Aurangzeb~Its Buland Darwaza marks his Gujarat victory.
cult~Who wrote 'Anandamath', which contains Vande Mataram?~Bankim Chandra Chatterjee~Rabindranath Tagore~Sarat Chandra Chatterjee~Premchand~It was published in 1882. His name is also spelt Chattopadhyay.
cult~Who wrote 'Discovery of India'?~Jawaharlal Nehru~Mahatma Gandhi~B. R. Ambedkar~S. Radhakrishnan~He wrote it in Ahmednagar Fort jail.
cult~Which languages became classical in 2008?~Telugu and Kannada~Tamil and Sanskrit~Malayalam and Odia~Marathi and Pali~Tamil 2004, Sanskrit 2005, Malayalam 2013, Odia 2014.
cult~The first passenger train in India (1853) ran between Bombay and where?~Thane~Poona~Surat~Kalyan~It ran for about 34 km.
cult~Where is the headquarters of Indian Railways' Southern zone?~Chennai~Secunderabad~Hubballi~Bengaluru~Railway zones and their headquarters are worth learning as a list.
cult~National Sports Day (29 August) marks whose birthday?~Dhyan Chand~Milkha Singh~P. T. Usha~Kapil Dev~He was a hockey player.
cult~When is World Mental Health Day?~10 October~24 October~7 April~5 June~It was first observed in 1992.
comp~What does HTTP stand for?~HyperText Transfer Protocol~High Transfer Text Program~HyperText Transmission Program~Host Text Transfer Protocol~It is the protocol web pages use.
comp~Which part of the CPU does calculations and comparisons?~ALU~Control unit~Register~Cache~ALU means Arithmetic Logic Unit.
env~Which gases are the main greenhouse gases raised by human activity?~Carbon dioxide, methane, nitrous oxide~Oxygen, nitrogen, argon~Helium, neon, argon~Hydrogen, oxygen, ozone~They trap heat leaving the Earth.
env~Which layer of the atmosphere has most of the ozone?~Stratosphere~Troposphere~Mesosphere~Thermosphere~Ozone absorbs harmful ultraviolet rays.
env~Which irrigation method sends water drop by drop to roots?~Drip~Flood~Sprinkler~Furrow~Little water is lost, so it is very efficient.
env~Project Tiger began in which year?~1973~1992~1985~2006~It was launched on 1 April 1973.
env~Kaziranga National Park is best known for which animal?~One-horned rhinoceros~Asiatic lion~Snow leopard~Blackbuck~It is in Assam. It has the world's largest population of the Indian rhinoceros.
env~The Ramsar Convention protects what?~Wetlands~Deserts~Forests~Glaciers~It was signed in Ramsar, Iran, in 1971.
env~The pollutant PM2.5 means particles that are:~2.5 micrometres or smaller~2.5 millimetres wide~2.5 grams each~25 micrometres wide~They reach deep into the lungs.
hist~Flake tools and the Levallois technique belong mainly to which period?~Middle Palaeolithic~Mesolithic~Neolithic~Chalcolithic~Flakes were struck from a prepared core and used as scrapers and knives.
geo~Which is the largest ocean?~Pacific~Atlantic~Indian~Arctic~Its deepest point is the Mariana Trench.
sci~Sound cannot travel through:~Vacuum~Water~Steel~Air~Sound needs a medium. It travels far faster in steel than in air.
sci~What type of receptor detects taste?~Gustatory~Olfactory~Auditory~Thermal~Taste buds hold the taste receptor cells.
comp~Which file type is a program you can run in Windows?~.exe~.jpg~.mp3~.txt~Files ending in .exe are executable programs.
comp~Compared with DRAM, SRAM is:~faster and costlier~slower and cheaper~non-volatile~refreshed constantly~So SRAM is used for CPU cache and DRAM for main memory.
comp~What does LAN stand for?~Local Area Network~Large Area Network~Linked Access Node~Long Access Network~WAN is Wide Area Network.
comp~Which spreadsheet feature is missing from a basic word processor?~Automatic calculation with cell formulas~Changing fonts~Bold text~Printing~Formulas in Excel start with =.
env~Environment (Protection) Act was passed in which year?~1986~1972~1980~1974~It was enacted in May 1986 and came into force that November.
polity~Who chaired the Drafting Committee of the Constitution?~B. R. Ambedkar~Rajendra Prasad~Jawaharlal Nehru~B. N. Rau~Rajendra Prasad was President of the Constituent Assembly. B. N. Rau was its constitutional adviser.
polity~When was the Constitution of India adopted by the Constituent Assembly?~26 November 1949~26 January 1950~15 August 1947~9 December 1946~It came into force on 26 January 1950. 26 November is kept as Constitution Day.
polity~Who was the permanent President of the Constituent Assembly?~Rajendra Prasad~B. R. Ambedkar~Sachchidananda Sinha~Vallabhbhai Patel~Sachchidananda Sinha was only the temporary chairman at the start.
polity~When did the Constituent Assembly first meet?~9 December 1946~26 November 1949~15 August 1947~26 January 1950~It met in New Delhi.
polity~Who moved the Objectives Resolution in the Constituent Assembly?~Jawaharlal Nehru~B. R. Ambedkar~Rajendra Prasad~K. M. Munshi~It was moved on 13 December 1946 and shaped the Preamble.
polity~India's Directive Principles were borrowed from which country's constitution?~Ireland~USA~Canada~Australia~Judicial review follows the USA.
polity~The idea of the Concurrent List was borrowed from which country?~Australia~Canada~Ireland~South Africa~A federation with a strong centre came from Canada.
polity~The parliamentary form of government was borrowed from which country?~United Kingdom~USA~France~Germany~Liberty, equality and fraternity follow the French model.
polity~What is the minimum age to be elected President of India?~35 years~30 years~25 years~40 years~The President must also be qualified to be elected to the Lok Sabha.
polity~Who gives the oath of office to the President of India?~Chief Justice of India~Vice President~Speaker of the Lok Sabha~Prime Minister~In the Chief Justice's absence, the seniormost Supreme Court judge does it.
polity~Who is the ex-officio Chairman of the Rajya Sabha?~Vice President~President~Speaker~Prime Minister~The Vice President is elected by members of both Houses of Parliament.
polity~Which officer has the right to speak in Parliament but not to vote?~Attorney General~Chief Election Commissioner~Comptroller and Auditor General~Chief Justice of India~The Attorney General is the government's chief legal adviser, under Article 76.
polity~The Comptroller and Auditor General is appointed under which Article?~Article 148~Article 76~Article 280~Article 324~The CAG audits the accounts of the Union and the States.
polity~The Finance Commission is set up under which Article?~Article 280~Article 148~Article 324~Article 315~It recommends how taxes are shared between the Centre and the States.
polity~The Finance Commission is normally set up every how many years?~5~3~6~10~The President appoints it.
polity~UPSC and State Public Service Commissions come under which Article?~Article 315~Article 280~Article 148~Article 343~The UPSC recruits for the central civil services.
polity~What is the retirement age of a Supreme Court judge?~65 years~62 years~60 years~70 years~The Court sits in New Delhi.
polity~When did the Supreme Court of India come into being?~1950~1935~1947~1956~It was inaugurated on 28 January 1950 and replaced the Federal Court.
polity~The Lok Sabha can have at most how many members under the present Constitution?~550~545~552~500~It was 552 until the two nominated Anglo-Indian seats were ended in 2020.
polity~What is the normal term of the Lok Sabha?~5 years~6 years~4 years~3 years~It can be dissolved earlier.
polity~Who presides over a joint sitting of Parliament?~Speaker of the Lok Sabha~Vice President~President~Prime Minister~The President calls the joint sitting under Article 108.
polity~Which writ orders that a detained person be brought before the court?~Habeas corpus~Mandamus~Certiorari~Quo warranto~'Corpus' is Latin for body. The writ guards against unlawful detention.
polity~Which writ commands a public authority to do its duty?~Mandamus~Habeas corpus~Prohibition~Quo warranto~It means 'we command'.
polity~Which writ asks by what authority a person holds a public office?~Quo warranto~Certiorari~Mandamus~Prohibition~It is Latin for 'by what warrant'.
polity~The Anti-Defection Law was added by which amendment?~52nd~42nd~61st~73rd~It was passed in 1985 and added the Tenth Schedule.
polity~Which amendment lowered the voting age from 21 to 18?~61st~44th~52nd~86th~It was passed in 1988 and came into force in 1989.
polity~The 106th Amendment (2023) reserves one-third of seats for women in which bodies?~Lok Sabha and State assemblies~Rajya Sabha only~Panchayats only~High Courts~It waits on the next census and redrawing of seats before it takes effect. It is also called the Nari Shakti Vandan Adhiniyam.
polity~The 'basic structure' doctrine came from which case?~Kesavananda Bharati case~Golaknath case~Minerva Mills case~Maneka Gandhi case~The Supreme Court decided it in 1973.
polity~When was the National Human Rights Commission set up?~1993~1986~2005~1950~It is a statutory body under the Protection of Human Rights Act.
polity~When is National Voters' Day celebrated?~25 January~26 January~26 November~24 April~The Election Commission was set up on 25 January 1950.
polity~Which committee first recommended the three-tier Panchayati Raj system?~Balwant Rai Mehta Committee~Ashok Mehta Committee~Sarkaria Commission~L. M. Singhvi Committee~The committee reported in 1957. Rajasthan started the system in 1959.
polity~Which State first started Panchayati Raj in 1959?~Rajasthan~Andhra Pradesh~Gujarat~Kerala~It began at Nagaur on 2 October 1959.
polity~The State Emblem of India is taken from which monument?~Lion Capital of Ashoka, Sarnath~Sanchi Stupa~Konark Sun Temple~Allahabad pillar~The motto Satyameva Jayate comes from the Mundaka Upanishad.
polity~How many spokes are in the Ashoka Chakra on the national flag?~24~22~28~32~Pingali Venkayya is linked with the design of the flag.
polity~What is the ratio of width to length of the Indian national flag?~2:3~3:5~1:2~3:4~The flag was adopted on 22 July 1947.
polity~When was Jana Gana Mana adopted as the national anthem?~24 January 1950~26 January 1950~15 August 1947~22 July 1947~A full version takes about 52 seconds.
polity~Who appoints the Governor of a State?~President~Prime Minister~Chief Minister~Chief Justice of the High Court~The Governor holds office during the President's pleasure.
polity~In which year was the Right to Information Act passed?~2005~2002~2009~2013~It came fully into force on 12 October 2005.
hist~The Great Bath was found at which Indus Valley site?~Mohenjo-daro~Harappa~Lothal~Dholavira~Mohenjo-daro is in Sindh, Pakistan.
hist~Which is the oldest of the four Vedas?~Rigveda~Samaveda~Yajurveda~Atharvaveda~It is a collection of hymns, arranged in ten books called mandalas.
hist~Where did the Buddha give his first sermon?~Sarnath~Bodh Gaya~Kushinagar~Lumbini~He taught in the deer park there, after his enlightenment at Bodh Gaya.
hist~Who was the 24th Tirthankara of Jainism?~Mahavira~Parshvanatha~Rishabhanatha~Neminatha~He is the last of the 24 Tirthankaras.
hist~Who founded the Maurya Empire?~Chandragupta Maurya~Ashoka~Bindusara~Brihadratha~He was guided by Chanakya. Bindusara was his son and Ashoka his grandson.
hist~Who wrote the 'Indica'?~Megasthenes~Fa-Hien~Hiuen Tsang~Al-Biruni~Megasthenes was a Greek envoy at the court of Chandragupta Maurya.
hist~After which war did Ashoka give up conquest and turn to ahimsa (non-violence)?~Kalinga War~Battle of Hydaspes~Battle of Kannauj~Battle of Tarain~Kalinga covers much of today's Odisha.
hist~Which Chinese pilgrim visited India in the time of Chandragupta II?~Fa-Hien (Faxian)~Hiuen Tsang~I-Tsing~Ibn Battuta~He was a Buddhist monk.
hist~The Shaka era begins in which year?~78 CE~57 BCE~320 CE~606 CE~India's national calendar uses it.
hist~Which Chola king sent a naval expedition to Southeast Asia?~Rajendra Chola I~Rajaraja Chola I~Karikala~Parantaka I~He was the son of Rajaraja I and built Gangaikonda Cholapuram.
hist~Who won the Second Battle of Tarain in 1192?~Muhammad of Ghor~Prithviraj Chauhan~Mahmud of Ghazni~Qutb-ud-din Aibak~Prithviraj had won the first battle in 1191.
hist~Which Sultan introduced market price control in Delhi?~Alauddin Khalji~Muhammad bin Tughlaq~Balban~Firoz Shah Tughlaq~The controls helped him keep a very large army.
hist~Which Sultan moved his capital from Delhi to Daulatabad?~Muhammad bin Tughlaq~Alauddin Khalji~Iltutmish~Ibrahim Lodi~He also tried token currency in brass and copper.
hist~Who founded the Vijayanagara Empire in 1336?~Harihara and Bukka~Krishnadevaraya~Rama Raya~Hasan Gangu~Its ruins are at Hampi in Karnataka.
hist~The Second Battle of Panipat (1556) was won by whose forces?~Akbar~Hemu~Babur~Ahmad Shah Abdali~Hemu was defeated. Bairam Khan was Akbar's guardian.
hist~The Third Battle of Panipat (1761) was fought between the Marathas and whom?~Ahmad Shah Abdali~Nadir Shah~The British~Hyder Ali~The Marathas lost.
hist~In which year was the Battle of Haldighati fought?~1576~1526~1556~1605~Maharana Pratap of Mewar faced Akbar's army led by Man Singh I.
hist~Who wrote the 'Akbarnama'?~Abul Fazl~Birbal~Faizi~Badauni~The Ain-i-Akbari is its third part.
hist~Where was Shivaji crowned in 1674?~Raigad~Pune~Shivneri~Satara~He was born at Shivneri fort.
hist~In which year was the Battle of Plassey fought?~1757~1764~1761~1857~Robert Clive's force defeated Siraj-ud-Daulah, Nawab of Bengal.
hist~The Battle of Buxar was fought in which year?~1764~1757~1761~1773~The Company defeated Mir Qasim, Shuja-ud-Daula and Shah Alam II.
hist~Who introduced the Subsidiary Alliance system?~Lord Wellesley~Lord Dalhousie~Lord Cornwallis~Lord Curzon~The Nizam of Hyderabad was the first to accept it in 1798.
hist~The Doctrine of Lapse is linked with which Governor-General?~Lord Dalhousie~Lord Wellesley~Lord Canning~Warren Hastings~Satara was annexed under it in 1848.
hist~Who introduced the Permanent Settlement of Bengal in 1793?~Lord Cornwallis~Lord Wellesley~Warren Hastings~Thomas Munro~It fixed the land revenue to be paid by the zamindars.
hist~Sati was banned in 1829 under which Governor-General?~Lord William Bentinck~Lord Dalhousie~Lord Cornwallis~Lord Ripon~Raja Ram Mohan Roy campaigned against the practice.
hist~Where did the Revolt of 1857 begin on 10 May?~Meerut~Delhi~Kanpur~Jhansi~Mangal Pandey had acted earlier, at Barrackpore.
hist~Who founded the Brahmo Sabha in 1828?~Raja Ram Mohan Roy~Dayananda Saraswati~Swami Vivekananda~Jyotirao Phule~It became the Brahmo Samaj. Dwarkanath Tagore helped start it in Calcutta.
hist~Who founded the Arya Samaj in 1875?~Dayananda Saraswati~Raja Ram Mohan Roy~Swami Vivekananda~Keshub Chandra Sen~It was founded in Bombay.
hist~Who founded the Satyashodhak Samaj in 1873?~Jyotirao Phule~B. R. Ambedkar~M. G. Ranade~Dayananda Saraswati~It stood for the rights of women, peasants and Dalits.
hist~The Jallianwala Bagh massacre took place on which date?~13 April 1919~10 May 1857~5 February 1922~12 March 1930~General Dyer ordered the firing in Amritsar.
hist~Which incident led Gandhi to call off the Non-Cooperation Movement?~Chauri Chaura~Jallianwala Bagh~Kakori~Lahore Conspiracy~A crowd burned a police station there in February 1922.
hist~At which session did the Congress declare Purna Swaraj as its goal?~Lahore, 1929~Karachi, 1931~Lucknow, 1916~Nagpur, 1920~The Congress then observed 26 January as Independence Day.
hist~The Poona Pact of 1932 was signed between Gandhi's side and whom?~B. R. Ambedkar~Muhammad Ali Jinnah~Lord Irwin~Ramsay MacDonald~It gave reserved seats to the depressed classes in place of separate electorates.
hist~The Gandhi-Irwin Pact was signed in which year?~1931~1929~1932~1935~Gandhi then went to the Second Round Table Conference.
hist~The Ghadar movement was founded in 1913 by Indians living in which country?~USA~Japan~Germany~South Africa~Sohan Singh Bhakna was its president and Lala Har Dayal its general secretary. Ghadar means mutiny.
hist~Who formed the Forward Bloc in 1939?~Subhas Chandra Bose~Jayaprakash Narayan~M. N. Roy~Bhagat Singh~Bose had resigned as Congress president that year.
hist~Who was the first Governor-General of independent India?~Lord Mountbatten~C. Rajagopalachari~Lord Wavell~Rajendra Prasad~C. Rajagopalachari was the only Indian and the last to hold the post.
hist~Who was the first woman President of the Indian National Congress?~Annie Besant~Sarojini Naidu~Nellie Sengupta~Vijaya Lakshmi Pandit~She presided in 1917. Sarojini Naidu was the first Indian woman to hold the post, in 1925.
hist~In whose reign did building of the Qutb Minar begin?~Qutb-ud-din Aibak~Alauddin Khalji~Balban~Firoz Shah Tughlaq~It stands in Delhi.
eco~When was the Reserve Bank of India set up?~1 April 1935~1 January 1949~15 August 1947~1 April 1950~It was nationalised on 1 January 1949.
eco~Where is the headquarters of the RBI?~Mumbai~New Delhi~Kolkata~Chennai~It moved there from Calcutta in 1937.
eco~Who was the first Indian Governor of the RBI?~C. D. Deshmukh~Osborne Smith~Manmohan Singh~John Mathai~He took the post in 1943.
eco~How many banks were nationalised in July 1969?~14~6~20~12~Six more followed in 1980.
eco~Who signs the one-rupee note?~Finance Secretary~RBI Governor~Finance Minister~President~The Government of India issues it. The RBI issues the other notes.
eco~When was NABARD set up?~1982~1969~1990~1975~It supports farm and rural credit.
eco~What does SEBI regulate?~Securities market~Banks~Insurance~Telecom~It got statutory powers in 1992.
eco~How many companies make up the Sensex?~30~50~100~500~It is the main index of the Bombay Stock Exchange.
eco~Pradhan Mantri Jan Dhan Yojana was launched in which year?~2014~2016~2015~2018~It opens basic bank accounts for people without one.
eco~PM-KISAN gives eligible farmer families how much a year?~\u20B96,000~\u20B912,000~\u20B94,000~\u20B910,000~It is paid in three instalments of \u20B92,000.
eco~Ayushman Bharat PM-JAY gives a family health cover of how much a year?~\u20B95 lakh~\u20B91 lakh~\u20B92 lakh~\u20B910 lakh~It covers hospital treatment.
eco~Where was Beti Bachao Beti Padhao launched in 2015?~Panipat~Varanasi~Jaipur~Delhi~It was launched on 22 January to address the falling child sex ratio.
eco~Pradhan Mantri Ujjwala Yojana provides what?~LPG connections to poor households~Free electricity~Crop insurance~Housing loans~It was launched at Ballia, Uttar Pradesh, in 2016.
eco~Loans under the MUDRA scheme (2015) are meant for what?~Non-agricultural activities~Growing crops~Study abroad~State government projects~Its loan categories include Shishu, Kishor and Tarun.
eco~When was Make in India launched?~2014~2016~2012~2019~It was launched on 25 September 2014.
eco~Atal Pension Yojana is mainly for workers in which sector?~Unorganised sector~Central government~Armed forces~Banking~It guarantees a monthly pension of \u20B91,000 to \u20B95,000 after age 60.
eco~When was the Swachh Bharat Mission launched?~2 October 2014~15 August 2014~26 January 2015~2 October 2019~The date is Gandhi's birthday.
eco~Who is called the father of the White Revolution in India?~Verghese Kurien~M. S. Swaminathan~Norman Borlaug~C. Subramaniam~He led the dairy co-operatives behind Operation Flood.
eco~Who was Finance Minister when the economic reforms of 1991 began?~Manmohan Singh~Yashwant Sinha~P. Chidambaram~Pranab Mukherjee~P. V. Narasimha Rao was Prime Minister.
eco~The First Five-Year Plan started in which year?~1951~1947~1956~1950~The Planning Commission was set up in 1950.
eco~When did India's demonetisation of \u20B9500 and \u20B91,000 notes take place?~8 November 2016~1 July 2017~8 November 2015~1 April 2016~New \u20B9500 and \u20B92,000 notes were issued.
eco~Which organisation runs UPI?~NPCI~SEBI~NABARD~IRDAI~NPCI is the National Payments Corporation of India. UPI was launched in 2016.
eco~Where is the World Trade Organization's headquarters?~Geneva~New York~Washington, D.C.~Paris~It began in 1995 and replaced GATT.
eco~Where is the headquarters of the World Bank?~Washington, D.C.~Geneva~New York~London~The IMF is also based there. Both came out of the 1944 Bretton Woods Conference.
eco~The Asian Development Bank has its headquarters in which country?~Philippines~Japan~China~Singapore~It is in Metro Manila. The bank was founded in 1966.
eco~Where is the New Development Bank (BRICS bank) based?~Shanghai~Mumbai~Moscow~Johannesburg~Its first president was K. V. Kamath of India.
geo~Which is the highest mountain peak in the world?~Mount Everest~K2~Kangchenjunga~Lhotse~It is on the border of Nepal and China, at about 8,849 m.
geo~Kangchenjunga lies on the border of Nepal and which Indian State?~Sikkim~Uttarakhand~Himachal Pradesh~Arunachal Pradesh~It is the third highest mountain in the world.
geo~Which is the highest peak of South India?~Anamudi~Doddabetta~Guru Shikhar~Mahendragiri~Anamudi is in Kerala, in the Western Ghats.
geo~Guru Shikhar is the highest peak of which range?~Aravalli~Satpura~Vindhya~Nilgiri~It is near Mount Abu in Rajasthan.
geo~Majuli, a large river island, is in which river?~Brahmaputra~Ganga~Godavari~Mahanadi~Majuli is in Assam.
geo~What is the Brahmaputra called in Tibet?~Yarlung Tsangpo~Jamuna~Padma~Meghna~It is called Jamuna in Bangladesh.
geo~Where does the Godavari rise?~Trimbakeshwar, Nashik~Mahabaleshwar~Amarkantak~Talakaveri~It flows east into the Bay of Bengal.
geo~Where does the Narmada rise?~Amarkantak~Trimbakeshwar~Mahabaleshwar~Multai~Amarkantak is in Madhya Pradesh.
geo~The Nagarjuna Sagar Dam is on which river?~Krishna~Godavari~Kaveri~Tungabhadra~It stands between Telangana and Andhra Pradesh.
geo~The Sardar Sarovar Dam is on which river?~Narmada~Tapi~Sabarmati~Mahi~It is in Gujarat.
geo~Jog Falls is on which river?~Sharavathi~Kaveri~Krishna~Periyar~It is in Karnataka.
geo~Loktak Lake is in which State?~Manipur~Assam~Mizoram~Tripura~It is known for floating masses of plants called phumdis.
geo~Which is the largest State of India by area?~Rajasthan~Madhya Pradesh~Maharashtra~Uttar Pradesh~Goa is the smallest.
geo~Which State has the largest population in India (Census 2011)?~Uttar Pradesh~Maharashtra~Bihar~West Bengal~Sikkim had the smallest.
geo~The Indian Standard Time meridian is at what longitude?~82.5\u00B0E~75\u00B0E~80.5\u00B0E~90\u00B0E~It gives a time 5 hours 30 minutes ahead of UTC.
geo~Which line separates India and China in the eastern sector?~McMahon Line~Radcliffe Line~Durand Line~Line of Control~It was drawn at the Simla Convention of 1914.
geo~The Radcliffe Line became the border between India and whom in 1947?~Pakistan~China~Nepal~Myanmar~It was drawn by Sir Cyril Radcliffe.
geo~The Thar Desert lies mostly in which State?~Rajasthan~Gujarat~Punjab~Haryana~About two-thirds of the desert is in India.
geo~The Ten Degree Channel separates which islands?~Andaman and Nicobar~Lakshadweep and Maldives~India and Sri Lanka~Minicoy and Amindivi~It is named after the 10 degree north latitude.
geo~Barren Island is known for what?~An active volcano~A coral reef~A salt lake~A lighthouse~It is in the Andaman Sea.
geo~Which planet is the largest in the Solar System?~Jupiter~Saturn~Neptune~Earth~Jupiter is a gas giant.
sci~What is the chemical symbol of gold?~Au~Ag~Gd~Go~It comes from the Latin aurum. Ag is silver.
sci~What is the chemical symbol of iron?~Fe~Ir~In~I~It comes from the Latin ferrum.
sci~Which gas is most common in Earth's atmosphere?~Nitrogen~Oxygen~Carbon dioxide~Argon~Nitrogen is about 78% and oxygen about 21%.
sci~What is the SI unit of electric current?~Ampere~Volt~Ohm~Watt~Volt is for potential difference and ohm for resistance.
sci~What is the SI unit of power?~Watt~Joule~Newton~Pascal~One watt is one joule per second.
sci~What does a dioptre measure?~Power of a lens~Loudness of sound~Pressure~Brightness~It is the reciprocal of focal length in metres.
sci~Which is the largest organ of the human body?~Skin~Liver~Lungs~Brain~The liver is the heaviest internal organ.
sci~Which is the largest gland in the human body?~Liver~Pancreas~Thyroid~Pituitary~It makes bile.
sci~How many bones does an adult human have?~206~208~300~196~Babies have more, and some join together with age.
sci~Which is the longest bone in the human body?~Femur~Tibia~Humerus~Fibula~It is the thigh bone.
sci~Who discovered penicillin?~Alexander Fleming~Louis Pasteur~Edward Jenner~Robert Koch~He found it in 1928.
sci~Malaria is spread by which mosquito?~Female Anopheles~Aedes~Culex~Male Anopheles~The parasite is Plasmodium.
sci~Which vitamin does the body make in sunlight?~Vitamin D~Vitamin A~Vitamin C~Vitamin K~It helps the body absorb calcium.
sci~Rust is mainly what?~Iron oxide~Iron sulphide~Iron chloride~Iron carbonate~It needs both water and oxygen to form.
sci~Bronze is an alloy of copper and mainly what?~Tin~Zinc~Nickel~Lead~Brass is copper and zinc.
sci~Which is the hardest natural substance?~Diamond~Quartz~Iron~Graphite~Diamond is a form of carbon.
sci~Which law says every action has an equal and opposite reaction?~Newton's third law~Newton's first law~Newton's second law~Hooke's law~The first law is also called the law of inertia.
sci~Which part of the eye forms the image?~Retina~Cornea~Iris~Pupil~It is the light-sensitive layer at the back of the eye.
sci~Which acid is in the human stomach?~Hydrochloric acid~Sulphuric acid~Nitric acid~Acetic acid~It helps in digesting food.
sci~Which acid is found in vinegar?~Acetic acid~Citric acid~Lactic acid~Formic acid~Vinegar is acetic acid diluted in water.
sci~What is dry ice?~Solid carbon dioxide~Frozen nitrogen~Solid ammonia~Ice without salt~It turns straight from solid to gas.
sci~What carries oxygen in the blood?~Haemoglobin~Plasma~Platelets~White blood cells~Haemoglobin contains iron.
sci~Chandrayaan-3 landed near which part of the Moon in August 2023?~South pole~North pole~Equator~Far side~India was the first to land in that region.
sci~What was India's first satellite, launched in 1975?~Aryabhata~Bhaskara~Rohini~INSAT-1A~It was launched by a Soviet rocket.
cult~Which dance form comes from Kerala?~Kathakali~Kathak~Odissi~Sattriya~It is known for elaborate make-up and costumes.
cult~Sattriya dance comes from which State?~Assam~Manipur~Odisha~Kerala~It began in monasteries called sattras.
cult~Garba is a folk dance of which State?~Gujarat~Rajasthan~Punjab~Maharashtra~It is danced during Navratri.
cult~Ghoomar is a folk dance of which State?~Rajasthan~Gujarat~Haryana~Punjab~Women dance it in flowing dresses called ghaghara.
cult~Madhubani painting comes from which region?~Mithila, Bihar~Kutch, Gujarat~Kangra, Himachal~Tanjore, Tamil Nadu~It is also called Mithila art.
cult~Warli painting comes from which State?~Maharashtra~Odisha~Bihar~Gujarat~It is a tribal art made with simple shapes.
cult~Where is the Konark Sun Temple?~Odisha~Gujarat~Karnataka~Tamil Nadu~Narasimhadeva I built it in the 13th century, in the shape of a chariot.
cult~The Khajuraho temples were built by which dynasty?~Chandela~Chola~Pala~Paramara~They are in Madhya Pradesh.
cult~Which king is credited with the Kailasa temple at Ellora?~Krishna I (Rashtrakuta)~Rajaraja Chola~Harsha~Pulakeshin II~It is cut out of a single rock.
cult~Where is the Hornbill Festival held?~Nagaland~Mizoram~Sikkim~Meghalaya~It is held every December.
cult~Onam is the main festival of which State?~Kerala~Tamil Nadu~Karnataka~Goa~It is linked with King Mahabali.
cult~Who wrote 'Gitanjali'?~Rabindranath Tagore~Bankim Chandra Chatterjee~Sarojini Naidu~Premchand~Tagore won the Nobel Prize in Literature in 1913.
cult~Who wrote 'Godaan'?~Premchand~Jaishankar Prasad~Mahadevi Verma~Harivansh Rai Bachchan~It is about the life of a poor farmer.
cult~Where is the headquarters of South Central Railway?~Secunderabad~Chennai~Hubballi~Bilaspur~It is in Telangana.
cult~Where is the headquarters of South Western Railway?~Hubballi~Bengaluru~Mysuru~Secunderabad~The zone began in 2003.
cult~Where is Integral Coach Factory?~Chennai~Kapurthala~Varanasi~Raebareli~Vande Bharat trains were first built there.
env~Chipko movement was about protecting what?~Trees~Rivers~Tigers~Coral reefs~People hugged trees to stop them being cut, in the 1970s.
env~When is World Environment Day?~5 June~22 April~16 September~22 March~It was first held in 1973.
env~The Montreal Protocol (1987) protects what?~Ozone layer~Wetlands~Whales~Forests~It phases out chemicals such as CFCs.
env~The Kyoto Protocol (1997) deals with what?~Greenhouse gas emissions~Ozone layer~Wildlife trade~Nuclear waste~The Paris Agreement of 2015 is a separate treaty on climate change.
env~Which was India's first national park?~Jim Corbett~Kaziranga~Gir~Kanha~It was set up in 1936 as Hailey National Park.
env~Gir National Park is the home of which animal?~Asiatic lion~One-horned rhinoceros~Snow leopard~Wild ass~It is in Gujarat.
env~Which is the largest mangrove forest in the world?~Sundarbans~Bhitarkanika~Pichavaram~Everglades~It is spread over India and Bangladesh.
cult~Who built the Taj Mahal?~Shah Jahan~Akbar~Jahangir~Humayun~It was built in memory of Mumtaz Mahal, at Agra.
cult~Where is the headquarters of Northern Railway?~New Delhi~Gorakhpur~Jaipur~Prayagraj~Its office is at Baroda House.
cult~In which year did UNESCO list the Darjeeling Himalayan Railway as a World Heritage Site?~1999~2005~2008~1987~Two more lines were added later, and the group is called the Mountain Railways of India.
cult~What is the train protection system developed in India called?~Kavach~Garuda~Suraksha~Rakshak~It can apply the brakes by itself, which lowers the risk of a collision. The word means armour.
comp~What does CPU stand for?~Central Processing Unit~Central Program Unit~Computer Processing Unit~Control Processing Unit~It carries out the instructions of a program.
comp~Who is called the father of the computer?~Charles Babbage~Alan Turing~Bill Gates~John von Neumann~He designed the Analytical Engine.
comp~What does URL stand for?~Uniform Resource Locator~Universal Resource Link~Uniform Register Link~Unified Resource Location~It is a web address.
comp~What does PDF stand for?~Portable Document Format~Printed Document File~Public Data Format~Portable Data File~It was developed by Adobe.
comp~Which number system do computers use?~Binary~Decimal~Octal~Roman~Binary uses only 0 and 1.
comp~Which of these is an input device?~Keyboard~Monitor~Printer~Speaker~A mouse, scanner and microphone are input devices too.
`;
