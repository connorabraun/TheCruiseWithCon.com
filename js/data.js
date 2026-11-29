/* =========================================================
   CRUISE WITH CON — Data Source
   This is the single place you'll edit to publish a new
   log entry. Home, The Ship Log, and Photographs all read
   from this same array, so adding an entry here updates
   all three pages automatically — nothing else to touch.

   HOW TO ADD A NEW ENTRY:
   1. Add a new object to the array below.
   2. Give it a unique "slug" (used in the URL, no spaces).
   3. Fill in title, date (YYYY-MM-DD), excerpt, body, and photos.
      - "excerpt" is a short 1-2 sentence summary (used on
        the Home page teaser).
      - "body" is the full entry — an array of paragraphs,
        one string per paragraph. This is what appears when
        someone opens the book on the Ship Log page.
      - A body item can also be { heading: "Section Title" }
        for a subsection header, or { inlinePhoto: "images/x.jpg" }
        to place one of this post's own "photos" (matched by src)
        at that exact point in the text. Put two inlinePhoto items
        back to back and they'll group into one side-by-side row.
        Any photo not placed inline just falls to a gallery at
        the bottom of the entry automatically.
   4. Add prayerRequests if you have any for this entry —
      leave the array empty [] if not.
   5. Add a "closing" array if you want a sign-off (a thank you,
      your name) to appear after the prayer requests — optional,
      same shape as "body".
   6. Save the file. That's it — Home, Ship Log, and
      Photographs update automatically.

   NON-NUMBERED WRITINGS:
   For a standalone piece that isn't part of the dated log
   sequence (a manifesto, a reflection, anything you don't
   want counted as "Log N° —"), add numbered: false. It still
   takes its place in the stack by date, still opens and reads
   the same way — it just shows "Writing" on its spine instead
   of a number, and doesn't take a slot in the numbering of
   the entries around it.

   EXAMPLE (copy this shape when you add your first entry):

   {
     slug: "setting-sail",
     title: "Setting Sail",
     date: "2026-08-22",
     excerpt: "Two or three sentences summarizing this entry.",
     body: [
       "First paragraph of the full entry goes here.",
       "Second paragraph goes here — add as many as you like."
     ],
     prayerRequests: ["A safe departure", "Peace for the family left behind"],
     photos: [
       { src: "images/your-photo.jpg", caption: "Caption for the photo" }
     ]
     // numbered: false   <- uncomment for a non-numbered writing
   }
   ========================================================= */

const posts = [
  {
    slug: "the-journey-begins",
    title: "The Journey Begins",
    date: "2026-08-22",
    excerpt: "My journey begins today, August 22nd, as I depart Phoenix this afternoon, and arrive in Ghana late on Sunday night.",
    body: [
      "My journey begins today, August 22nd, as I depart Phoenix this afternoon, and arrive in Ghana late on Sunday night. The work begins at 7 am on Monday morning in preparation for medical operations starting in early September. I am sure there is lots of preparation to be done across all teams, but mine especially needs a lot of immediate upfront work because we are setting up the HOPE (Hospital Out Patient Extension) Center from scratch. I will refrain from adding details about how everything works because I know very little about the specifics at this point. For those who are just tuning in and don't know exactly what this is all about, there is some basic information on the \"About\" page. I will continue to explain in more depth as time goes on, but for now, I am finishing up preparations for the trip.",
      "At the moment, all I feel is excitement. I figured at some point the nerves would come (and they still could) but at least for now I have no fear. That is not something I have been able to say for any other significant season of my life. I believe this is primarily because I truly feel as if God has called me to be here, which gives me a confidence and passion that most of my previous endeavors have not. Secondarily, as I have continued to challenge myself in a variety of ways, I have become comfortable in unfamiliar places. I aspire to become grounded, resilient, unassuming, and loving enough that I can thrive amidst all circumstances. There are many aspects of this coming year that will test that, and for that reason I am excited, passionate, and expectant that great things will come from this. I expect that hardship will come in unforeseeable ways, but I do not care. I am determined to foster and protect my hope through it all, and I believe that will carry me through. I feel blessed to have this opportunity to serve the people of Ghana, to work alongside like-minded people, and to be close to a source of goodness in our world.",
      "I am not sure yet how often I will be posting, but at least for the first week I don't anticipate having the time or energy to update it. The best way to follow along is by signing up for emails. I will let you know when I post an update, since there probably won't be a consistent pattern."
    ],
    prayerRequests: [
      "For the health and sustenance of the people in Ghana who are suffering and are awaiting care until we are set up and able to provide them with what they need.",
      "For safe travels for the 650 volunteers coming from all over the world.",
      "For a productive first week in team building and preparation."
    ],
    closing: [
      "Thanks for following along and supporting me.",
      "&mdash; Connor",
      "If you are inclined to pray, please take a moment now:"
    ],
    photos: [
      { src: "images/global-mercy-rotterdam.jpg", caption: "The MV Global Mercy." }
    ]
  },
  {
    slug: "akwaaba",
    title: "Akwaaba",
    date: "2026-08-30",
    excerpt: "Akwaaba, from Tema, Ghana! These past seven days have been some of the fullest of my life.",
    body: [
      { inlinePhoto: "images/arrival-ghana.jpg" },
      "Akwaaba, from Tema, Ghana!",
      "These past seven days have been some of the fullest of my life. I have a new living space, a new roommate, a new job, a new team, new friends, a new community, and on top of all that, it is my first time in Africa. It is hard to know where to start in explaining it all. I will have to give an overview for now, and hope to expand on each component as time goes on.",
      { heading: "The Transition" },
      "My perception of this week coming in was a battle against extreme transition. Much chaos and uncertainty were introduced, and my primary goal was to control and overcome it. According to that standard, this week was a success. The jet lag didn't bother too much, my bags are unpacked and my room organized, I know my way around this massive ship, I made some good friends already, I handled all of my onboarding and compliance, I was able to find time to work out and work on my passion projects, and I ventured out into Accra and Tema to get a feel for the country I am living in. In the past I have let small aspects of the transitory phase linger for too long to my detriment, so I am excited that I am able to relax today before the next week starts.",
      { heading: "Ghana" },
      "The people of Ghana have been nothing but humble, sincere, and kind to me. Culturally, they are quiet and reserved. I did a lot of cultural awareness training this week, and one concept we kept returning to is that people won't share their thoughts unless asked, and that you don't embarrass them with public correction. Differences get discussed individually instead. I appreciate their demeanor and communication style as I feel it prioritizes intimacy and trust, which I value.",
      "I had a moment in Jamestown (neighborhood in Accra), where I needed to use the restroom (a place with seemingly none available). I asked a woman and she led me to a long alleyway and pointed down the stairs. The bathroom was apparently just a gutter where a man and his son were showering out in the open. When I walked around the corner and saw them, I turned back around to wait, giving them their privacy. The father, Nick, asked me, \"Are you afraid?\" I explained that turning away was out of respect for his son. He replied, \"God bless you, you are welcome here.\" We talked for a few moments after. He was very grateful that I was here to visit and told me that since I am here for the year, I am a fellow Ghanaian. It was a very strange interaction to have considering that they were naked and I was peeing, but it was very human and honest, which is the best way for me to describe how the people are so far.",
      "The ship is located in Tema, which is the port city of Ghana about 20 miles from the capital, Accra. Tema is centered around the port, which is the largest hub in West Africa. It is the closest land to the intersection of the Prime Meridian and the Equator, and is thus \"The Center of the World.\" It is an industrial town and is quite poor and undeveloped as far as I have seen so far. Accra has parts that are Western and wealthy, but was less developed than I had anticipated. Lots of the crew onboard were in Freetown, Sierra Leone for the last three years, which apparently makes this look like luxury. I am not exactly sure what that would look like as this is about the roughest I have seen other than a few parts of Laos and Indonesia. Most of the roads are decently paved and the traffic isn't radical. On my first venture into Accra, my driver blew a tire in the first 10 minutes and we changed it on the side of the road in about 5 minutes, so I am assuming that isn't uncommon. Despite the industrial nature of the area we are in, which seems a bit bleak at first, I feel comfortable and find it to be beautiful in its own way.",
      { inlinePhoto: "images/flat-tire.jpg" },
      { inlinePhoto: "images/jamestown-1.jpg" },
      { inlinePhoto: "images/jamestown-2.jpg" },
      { heading: "The Port" },
      "It is illegal to take photos inside of the port, which is being strictly enforced so far. So for the time being I will just describe it and post photos from the internet.",
      "We are located inside the Port of Tema in a berth that is for ships not carrying containers. There is a long straight off in the distance with the massive gantry cranes that unload the containers from ships that are more transient. The ships around us have been carrying cars from Tokyo and what appear to be fertilizer bags from Panama. Our location is more protected from the ocean than the container ships. The port has 24/7 security, standard for a commercial port. Our dock has additional 24/7 armed security from the Ghanaian government. We have a compound of 40-foot shipping containers stacked two high and 20 long. We have 30 landcruisers sitting there as well as our own security at the gangway. We also have 6 full-time security guards from Nepal that work around the clock.",
      "The Port is bustling constantly, maybe even more so at night. Outside of our compound there are trucks, tractors, and cranes moving containers and cargo constantly. We are surrounded by thousands of stacked containers in all directions. The top deck of the boat is far above them so we can see into the ocean as well as into Tema. At night I have been watching from the top deck, which is quite interesting and strangely beautiful. The low lights of the vehicles tracing the paths between containers, along with the constant ocean breeze, make for a unique combination.",
      { inlinePhoto: "images/tema-harbor-1.jpg" },
      { inlinePhoto: "images/tema-harbor-2.jpg" },
      { heading: "The Ship" },
      "The Global Mercy is 570 feet long and 94 feet wide with 12 decks. It is much nicer than it needs to be and is quite comfortable. Learning to get around took a while this week and I still get confused at times. There are five staircases that do not reach all the levels, and hallways that are not continuous, so you really need to know where things are at and how to get there. The ship has a dining hall, an academy for the children of families, a 600-person meeting hall, a cafe, an outdoor playground, a small gym, a walking track, and even a barber shop. The roles on board cross every category such as maritime, kitchen, academy, medical, hospitality, chaplaincy, engine room, etc. Every department is different and yet equally essential to sustaining the whole community.",
      "The most interesting part so far is how often we see each other and how closely we all impact each other's lives. We all eat in the dining hall three times a day and pass each other in the hallways constantly. It is a large ship, but it's not big enough to separate the captain from the kitchen from the executive leadership and their families from my friends and me. Maybe there is a power dynamic that I am not perceiving yet, but all of the messaging is truly about the equality and integrity of each individual person, and the way we eat together and need each other makes it feel that way so far. Everyone I meet is grateful for what I do, and at the same time, it becomes apparent how important they are for my well-being. I am sure that will create some issues in times of conflict, but it is a cool experience to live in a community that is so dependent on one another and has respect for their work. The fact that everyone on board is working without pay certainly contributes to this culture and is inspiring to see firsthand.",
      { heading: "My Room" },
      "My room is small but has everything I need. A bed, a desk, and a closet in a 7x7 square. I am sharing a room with my new friend, Bright, from Nigeria. He is 31, has been working on the Global Mercy for two years, and works as an engineer in the engine room. We haven't been able to spend a ton of time together outside of the room yet, but we get along well and will be good roommates. He is smart, quiet, and keeps the room clean.",
      { heading: "My Friends" },
      "It did not take long to make good friends. I arrived with about 14 others last Sunday evening and made some good connections while still at the airport. I have met probably around 100 people but have spent most of my time with 5-10 of them. They are from France, the Netherlands, Sweden, South Africa, and the US.",
      { heading: "The HOPE Center" },
      "The HOPE (Hospital Outpatient Extension) Center, where I will work, is under construction and will not be ready until October. I was able to visit this week to tour it. In developing countries that are already limited in medical facilities, it is hard to secure unused/available buildings that are up to the medical standards of Mercy Ships. The building that we are using was previously used for training cocoa tasters. We are renovating it to meet our needs and standards.",
      "In the meantime we will operate directly from the ward on the ship. This will be limiting in many ways, mostly space for patients and activities. As someone who is new, I think it will be helpful because I will get to meet, learn, and work alongside the hospital staff before working off the ship.",
      "My immediate team is: Gerhard (Netherlands) - Manager; Sofia (Sweden) - Operations Lead; Jan Reinier (Netherlands) - Hospitality Lead; Yubi (Togo) - Facilitator; Raoul (Benin) - Facilitator; Jusu (Sierra Leone) - Facilitator; Coniah (Ghana) - Facilitator; Christine (Netherlands) - Facilitator.",
      "We also have 55 Day Crew positions that are filled with local Tema residents. We spent a good portion of the week helping them get onboarded and trained as well. The locals are humble and motivated. I haven't had lots of one-on-one interactions with them yet, but am eager to get to know them and think they will be great teammates.",
      "Although much of my week was consumed by compliance and training for general ship matters, I was able to spend enough time with my team to be comfortable and confident. I look forward to getting into more practical training this week as well as building some chemistry beyond friendliness. We have many different skillsets that will be valuable for the wide range of work that we are doing. Gerhard is a great man and is doing a great job of leading in a difficult context.",
      { inlinePhoto: "images/hope-center-birdseye.jpg" },
      "Overall, life is good. I am safe, healthy, energized, and settled enough to get to work this week. Thank you all for your prayers and continued support."
    ],
    prayerRequests: [
      "For the peace, comfort, and healing of the many patients entering our hospital this week who have never received medical care, as we begin their medical journey.",
      "For the health and safety of the patients who have urgent need but will wait due to our limited capacity.",
      "For the HOPE Center construction to progress according to the plan.",
      "For the continued integration of the 40 countries on our ship as we begin to work together amongst our differences."
    ],
    closing: [
      "If you are inclined to pray, keep these in mind:"
    ],
    photos: [
      { src: "images/arrival-ghana.jpg", caption: "Arriving at the Global Mercy for the first time." },
      { src: "images/flat-tire.jpg", caption: "A flat tire on the road into Accra." },
      { src: "images/jamestown-1.jpg", caption: "Jamestown, a historic neighborhood in Accra." },
      { src: "images/jamestown-2.jpg", caption: "Jamestown, Accra." },
      { src: "images/tema-harbor-1.jpg", caption: "The Port of Tema, the largest hub in West Africa." },
      { src: "images/tema-harbor-2.jpg", caption: "Container operations at the Port of Tema." },
      { src: "images/hope-center-birdseye.jpg", caption: "An aerial view of the HOPE Center, under construction." }
    ]
  },
  {
    slug: "one-body-many-members",
    title: "One Body, Many Members",
    date: "2026-09-08",
    excerpt: "The hospital and the HOPE Center have opened and surgeries have begun. On community, dependence, and what it means for every person aboard to carry real weight in this mission.",
    body: [
      { inlinePhoto: "images/global-mercy-crew.jpg" },
      "Hello everyone!",
      "Thank you all for your continued support and prayers. I appreciate the texts, emails, and the growing number of people subscribing and following along.",
      { heading: "News" },
      { list: [
        "The hospital and the HOPE Center opened last Tuesday, September 1st, and surgery began today, Tuesday, September 8th.",
        "One of our ophthalmologists did not receive accreditation to start operating when scheduled, but the issue was resolved in a way that, thankfully, only delayed our start by one day.",
        "We are currently enforcing a Respiratory Illness Policy, which requires masking and distancing because over 3% of the ship has the flu (and that number is increasing quickly).",
        "The water that we were supposed to receive this weekend (for showers, hospital functions, laundry, kitchen, etc.) did not come, and so we are taking some measures to reduce our water usage (even more so than we already do with our 2-minute daily shower allowance)."
      ] },
      { heading: "Reflection" },
      { quote: "“For the body does not consist of one member but of many... that there may be no division in the body, but that the members may have the same care for one another. If one member suffers, all suffer together; if one member is honored, all rejoice together.”", reference: "1 Corinthians 12:14, 25-26" },
      "An observation I have had thus far worth explaining in light of these events is that every detail, task, and resource we have carries real weight. This is a large, beautifully crafted ship, and so it is easy to feel as if we have an abundance of what we need, like at home. It is a well-oiled machine, with great leadership and hardworking people, and thus feels as if we are in control. But something that is not hard to notice early on is the importance of each person in our effort to complete the mission that we are here for.",
      "At home, when there's a sickness, an issue with a certification, or a delay in goods, the issue rarely becomes serious enough to change your behavior much. Our world (the USA specifically, but more generally the West) is developed enough that we can avoid depending on one another: there's usually alternative care, enough time to sort something out, or an abundance to draw from if one source runs short. The great benefit of this high-level development is security, safety, health, and comfort. The great deficit is the lack of community and a prevailing idea that what people do on a day-to-day basis is not important. I have experienced that myself, and I have witnessed it as my friends have expressed similar sentiments in the wide variety of positions and differing communities that they occupy.",
      "Our mission here is daunting, ambitious, and important, and the group of people trying to carry it out is relatively small. Each person is essential for the mission, and that's not a feel-good statement for the last guy on the bench. It is true. This morning the Hospital Director sent a message to our phones that says, “We are a surgery ship, but surgery only happens because of the work of every person aboard the Global Mercy. Whether you work in the OR, galley, engine room, Academy, deck, housekeeping, or one of the many other teams that keep this ship and our mission moving. You are part of what happens today.” After my first two weeks here, I really believe this to be true, and that the vast majority of people act that way.",
      "This applies across all of our daily responsibilities, but I think this can be especially seen in light of our current Respiratory Illness Policy enforcement. At home people do not want to get sick and they may take some minor precautions, but it is casual, because it can be. If people get sick, they will be out for a few days, but it will sort itself out and we will deal with it as it comes. Here, an illness can spread nearly instantly: friends work across all departments, married couples work on separate teams, all the kids go to school each day, we all touch the same serving spoon when we get our dinner, we all pass each other in the stairwell, and on top of it all we are living in a sealed metal container. Half of the ship interacts with the patients each day, putting them at risk as well.",
      "The spread of an illness is a constantly pressing matter. Therefore, we must be serious in our precautions to prevent it. And if we do not, the hospital will have to close until we are healthy again. This isn't just inconvenient or unfortunate. It directly creates the possibility that someone won't receive the life-changing surgery they need. We are only here for 10 months and then we will be gone, for at least a few years. We are fully booked for that entire duration. So if we lose a week, I'm sure we will try our best to make things up, but at some point we will necessarily run out of time. So when you wear the mask, keep your distance, or sanitize your hands for the 20th time in the day, it isn't so that you aren't inconvenienced by sickness. It is honoring a fellow human being in distress, as if your action might be the one to save them from going home without being healed, even though you will never know.",
      "This morning at 9 am we stopped all over the ship to pray before the first surgery began. I was in the main hospital hallway with hundreds of others. It was a very powerful moment. I was immediately overwhelmed by the presence of God. However, I was conflicted and sad because I was standing next to Abdul-Rahman, who I'd spent time with this week in the HOPE Center. He's our first patient who will be sent home without surgery. He is 11 years old (I thought he was 4 based on his size) and came to receive orthopedic surgery for his misshapen legs. I don't know what medical reason kept him from surgery, but there is no trying again next year. The ship will be gone, and so we will have to pray that he can get help elsewhere. I don't know if he knows that yet, or if he can begin to understand the long-term impact that might have on his life. As I have explored Ghana so far, I have seen people with this condition sitting on ground on the side of the road trying to sell water bottles and I have seen a man in a wheelchair roll up to people at a stoplight to wash their windshield. I cannot imagine the disappointment he'll feel, having hoped his legs might be made new, only to go home without that happening.",
      "We cannot help everyone, unfortunately, but we must try our best, and that requires everyone to do their job, not just with illness prevention, but with our very best work to keep the ship running at the highest level possible. And for those who we cannot heal, we must pray that they can find healing elsewhere, or at least God's peace in times of despair.",
      { inlinePhoto: "images/ortho-legs-example.jpg" },
      { heading: "The HOPE Center Update" },
      "As the HOPE Center has opened (on the ship, as we still await construction to be finished for our inland facility) and I have begun work. I will try to share what we are doing as I learn along the way.",
      "At the HOPE Center, we have 6 facilitators in total, and we split into teams of 3 each day. Each facilitator has a different role for the day and we rotate those roles every 5 shifts. This past week, I was Facilitator #3, which is in charge of hospitality and activities. We have teams of Day Crew, local Ghanaians who don't live on the ship, who come to work with us. The role of the facilitators is to lead them and ensure we properly carry out the tasks relevant to our teams for the day. We are currently operating out of the hospital at about a third of our capacity compared to when we transition to the actual HOPE Center facility. Some of these patients and their caretakers will be with us up to 6 months. Therefore, one of the facilitators has the important role of making sure they are well fed, get the medical care they need, and have activities to do. I will learn more about what we have to offer as we get further along, but for now I know we have a full-time local teacher on our staff (Thelma), we have a “kids and care” director, and lots of others who are committed to making sure we keep the kids growing in more ways than one.",
      "Last Friday was my first day in the HOPE Center with patients. We had 7 little boys and 1 girl who are there for orthopedic surgery. They all have severe leg deformities. Some with bowed legs, others knock-kneed, one with a leg bent far enough back that he walks on the top of his foot. Many of the kids are scared, so something we do to make them more comfortable is to allow them to “play” doctor. I was lucky enough to be the one who needed surgery that day, so I laid on the ground and Solveig, the “kids and care” nurse, helped them perform all of the procedures on me that they will have done to them in the coming days. We had lots of fun together as they gave me shots and IVs as well as ripped off my arm hair with tape. They also had a lot of fun riding the trikes on the back deck. Despite their legs not functioning in a normal way, they run and ride very fast. They are full of joy and have made friends with each other quickly.",
      "This next week will get much busier. On my last day working there, we had 8 people in the HOPE Center, and tomorrow there will be upwards of 50. I also will be receiving training in the largest facilitator role that I have not done yet over the next 5 shifts. I am excited to keep learning more and am enjoying being around my team and the patients.",
      { inlinePhoto: "images/hope-center-team.jpg" },
      { heading: "Life on the GLM" },
      "Last Sunday evening after I posted, we had our first church service since I arrived. We worshipped for a little while and then spent the rest of the evening dividing ourselves across all of the rooms in the hospital to pray. Praying amidst all of these different cultures is beautiful. There is much more chanting, singing, rhythmic speech, and repetition than I am used to, but I find it to be powerful and refreshing.",
      "Monday night there was an event in the hospital that was a sort of interactive open house, where everyone can view the entire hospital and what goes on in each department. Rehab let us use the saw to cut open casts, the nurses pretended to be in agony and let us treat them, and the ICU helped us give shots and put in IVs (on oranges and fake arms). It was fun to see everyone excited to show off what they do and share with others.",
      "One funny thing about our community is that we use Microsoft Teams for both work and community information sharing. So yesterday, while I was working, I came across this message posted by an older woman to the whole ship, “Are you missing your underwear?! Found on stairs, pair of brown, lacy thong knickers. Now in lost property basket in the cafe, to collect discreetly if yours.”",
      "Overall, I am doing well and feel blessed to be here working. I am settled and feel very comfortable here. Time is flying, and yet I feel as if I have been here for much longer than two weeks with all that has happened. I spend a lot of evenings talking with friends after dinner. I am still enjoying much time on the 11th deck at night, listening to the ocean and the busy container yard carry on. I sleep and eat well, have plenty of time to myself, and am inspired by the mission each day. God is good."
    ],
    prayerRequests: [
      "For our crew to stay healthy and continue to hold off the flu so we can operate on schedule.",
      "For the children receiving the leg surgeries this week, and for their pain to be well managed.",
      "For all surgeries to go well.",
      "For us to receive the water we need for basic functionality.",
      "For Abdul-Rahman and all of the others who receive bad news to find healing elsewhere and receive peace in times of despair."
    ],
    closing: [
      "&mdash; Connor",
      "If you are inclined to pray, keep these in mind:"
    ],
    photos: [
      { src: "images/global-mercy-crew.jpg", caption: "The Global Mercy and her Crew." },
      { src: "images/ortho-legs-example.jpg", caption: "An example of the deformity our Pediatric Orthopedic patients experience." },
      { src: "images/hope-center-team.jpg", caption: "The makeup of the HOPE Center Team!" }
    ]
  },
  {
    slug: "building-hope-part-1",
    title: "Building HOPE - Part 1",
    date: "2026-10-03",
    excerpt: "An update on stepping into the Operations Lead role, moving the HOPE Center off the ship, and a few adventures exploring Ghana along the way.",
    body: [
      "Hello everyone, sorry for the hiatus in updates. Life has gotten quite busy and my natural tendency is to want to write in detail about the events taking place and lessons learned, which has led to me ceasing to write because of how much has happened recently. Therefore, I decided to provide an update that is pretty surface level as things have developed quickly with the hope that things stabilize so I can write in depth about some more important reflections as time goes on. With that being said, thank you for the continued support in various ways. I am enjoying my time here, but it is always nice to receive encouragement from home.",
      "Since I last wrote, the crew has returned to sufficient health to remove masking, we have received our water supply, and the surgeries are in full swing. I believe we have completed over 200 at this point.",
      "In the two weeks after that post, I started working/training for the Facilitator position at the HOPE Center that was operating within the hospital ward. I was quickly immersed in the chaos of the daily operations and enjoyed the fast-paced environment. The shifts are 12 hours and are full and engaging which makes them fly by. I learned a lot about hospital operations, which I had nearly no previous knowledge of. Each day when leaving I enjoyed the sense of camaraderie I was building with my immediate team as well as our Day (local) Crew. At this point, we had only about 50 patients at a time, which is less than 20% of what we will have when we are at full capacity. With how busy the days are, it is hard to imagine what it will be like when we are running this off the ship with 300 patients and caregivers.",
      "I was trained by Sofia, who has been the manager for the last 2 years, and was serving as the Operations Lead to help with the transition from Sierra Leone to Ghana, and to help Gerhard, our new manager, learn the ropes. Before she left last weekend we celebrated her faithful commitment to this mission and the great contribution she made to furthering the HOPE Center. I learned a lot from her in a short time, and I am glad we crossed paths. As her time was coming to an end, Gerhard asked me to apply for the Operations Lead position. I knew this would be a possibility when I began to connect with the team this summer, but I was unsure how they were going to fill the position, or if I would have enough time to get the experience/trust needed to be considered for the role. I interviewed for it about a week later and was asked to step into the position.",
      "I am extremely excited to be in this new role, as it is an awesome opportunity to grow, serve, and be a part of the leadership team with Gerhard and Jan Reinier (Hospitality Lead). The Operations Lead is the main point of contact regarding Supply & Inventory, Transport, Infrastructure & Logistics, Facility Standards, and Safety & Compliance. I am quite aware of how large the role is and my lack of expertise in these areas at the moment. However, they told me they were interested in me filling the role because of my potential in it, not the experience or know-how that I currently possess. I am grateful to have people who want to help develop me and believe in who I can become.",
      "With that being said, the last few weeks have been incredibly intense as we lost our biggest experiential asset, Sofia, we were in the process of moving the HOPE Center off of the ship, we were shorthanded while waiting for our newest team member, Cheyenne (USA). So my transition into the new role has required that I continue working as a facilitator while trying to learn keep a boatload of information straight. As you would imagine, it has been hectic (but fun!).",
      "This past Wednesday, we handed over all of our patients to the Low Care Unit, so that we could focus all of our resources on preparing the HOPE Center. We have spent the last few days moving and setting up, and we will begin welcoming new patients tomorrow. The construction on essential parts is done, while we are still waiting for many other things to be finished. The next few weeks will be rocky and a test of our perseverance. I anticipate many unforeseen issues coming up, on top of the fact that we only have 50 beds currently. We are waiting for the remaining 250 that have been anchored on a container ship outside of our port for about two weeks. We are praying that they arrive soon and clear customs quickly so that we can receive the patients we have scheduled. We will be able to make do for about two weeks, but we will then reach our capacity at the HOPE Center and on the ship, which would force us to cancel surgeries. There is some promise that things can change because we had the President of Ghana onboard a few days ago, as he indicated that he was going to help in a variety of ways.",
      { inlinePhoto: "images/ride-to-work.jpg" },
      { inlinePhoto: "images/hope-center-move.jpg" },
      { inlinePhoto: "images/training-day-crew.jpg" },
      "Outside of work, life has been good. A few weekends ago, I went to a botanical garden and waterfall with my friends. It was pleasant to be in nature, and we got poured on for about an hour at the waterfall, which made for a good memory and a wet car ride home.",
      { inlinePhoto: "images/aburi-botanical-gardens.jpg" },
      { inlinePhoto: "images/botanical-gardens-friends.jpg" },
      { inlinePhoto: "images/waterfall-rain.jpg" },
      "I was also able to get off the ship for an overnight with some friends a few hours north of here. We went to a nature preserve, saw some zebras, baboons, some baobab trees, went for a boat ride, and enjoyed a more tropical side of Ghana. The Global Mercy is nice and comfortable, but it can definitely get stifling at times, especially when the surrounding area is so industrial. It is a great privilege to have the opportunity to work at the HOPE Center for this reason. We are off the ship every day, amongst the local people in their setting, rather than ours. Being there the past days has made me excited for what is to come!",
      { inlinePhoto: "images/shai-hills-reserve.jpg" },
      { inlinePhoto: "images/shai-hills-zebras.jpg" },
      { inlinePhoto: "images/shai-hills-baboon.jpg" },
      { inlinePhoto: "images/volta-river.jpg" },
      { inlinePhoto: "images/volta-river-2.jpg" },
      "I am settled in well here. I spend lots of time with my friends, I enjoy time alone on deck at night, I am fulfilled by my work, and I am finding time to rest amidst many days with long hours.",
      { inlinePhoto: "images/cinnamon-buns.jpg" }
    ],
    prayerRequests: [
      "For the containers to arrive with the HOPE Center supplies so that we don't have to cancel any surgeries.",
      "For the setup and finishing construction at the HOPE Center to go smoothly.",
      "For continued success of the surgeries.",
      "For strength and wisdom as I step into my new role."
    ],
    closing: [
      "Thank you for your continued support, for checking in, and for praying!",
      "If you are inclined to pray:"
    ],
    photos: [
      { src: "images/ride-to-work.jpg", caption: "Trying to find a ride to work." },
      { src: "images/hope-center-move.jpg", caption: "The HOPE Center, mid-move off the ship." },
      { src: "images/training-day-crew.jpg", caption: "Training our Day Crew at the HOPE Center." },
      { src: "images/aburi-botanical-gardens.jpg", caption: "Aburi Botanical Gardens." },
      { src: "images/botanical-gardens-friends.jpg", caption: "Some of my friends at the botanical gardens." },
      { src: "images/waterfall-rain.jpg", caption: "Caught in the rain at the waterfall with B." },
      { src: "images/shai-hills-reserve.jpg", caption: "Shai Hills Reserve." },
      { src: "images/shai-hills-zebras.jpg", caption: "Zebras at Shai Hills." },
      { src: "images/shai-hills-baboon.jpg", caption: "Wild Baboons on the side of the road." },
      { src: "images/volta-river.jpg", caption: "The Volta River." },
      { src: "images/volta-river-2.jpg", caption: "Locals on the Volta." },
      { src: "images/cinnamon-buns.jpg", caption: "Linda, (Line), and I enjoying cinnamon buns." }
    ]
  },
  {
    slug: "building-hope-part-2",
    title: "Building HOPE - Part 2",
    date: "2026-10-18",
    excerpt: "Life at the HOPE Center is fun, full, busy, stressful, and changing fast. A timeline of the last two weeks, and what it takes to turn chaos into order.",
    body: [
      "Life is fun, full, busy, stressful, and changing fast at the HOPE Center. Sometimes I try to write a little during the week about what's happening, and when I come back to post it, I can't believe that was just a week ago, and how irrelevant that information already feels compared to what's going on now. I hope to get into a weekly rhythm of posting, as there are many stories happening that deserve to be told, and that I think those still following along would like to hear. For that reason, I am going to try giving a timeline of events here, so I can get into some more specific stories in the next post.",
      { heading: "Recent Timeline" },
      "October 3rd – October 17th:",
      { list: [
        "Saturday, 3rd – Shortly after I posted, our bunk bed containers arrived at the port, promised to be delivered to HOPE Center before Friday the 9th.",
        "Sunday, 4th – Patients arrive at the HOPE Center for the first time.",
        "Monday and Tuesday, 5th & 6th – My last two shifts doing both facilitator & operations lead. Power outages all day Tuesday (15-hour workday).",
        "Wednesday, 7th – CityGate Entertainment arrives to film Season 3 of the Mercy Ships reality show on Angel Studios (always intruding on my quiet spaces on the ship).",
        "Thursday, 8th – Beds delayed until Friday.",
        "Friday, 9th – “Ship Holiday” (all non-shift workers get the day off, which now includes me!), beds delayed until Saturday.",
        "Saturday, 10th – Beds delayed until Monday.",
        "Sunday, 11th – Ghana registers all 32 of our Land Cruisers and we can finally use them!",
        "Monday, 12th – Beds “guaranteed” on Wednesday and Thursday.",
        "Wednesday, 13th – Container 1 of 2 (60 bunk beds) delivered at 7:30 p.m., 14-hour workday.",
        "Thursday, 14th – Container 2 of 2 (75 bunk beds) delivered at 7:30 p.m., another 14-hour day."
      ] },
      { heading: "Chaos and Order" },
      "Days at the HOPE Center are currently characterized by trying to put new systems in place while handling constant, unexpected issues. Moving an entire operation into a building that's still under construction, for a facility this large, is a very difficult task for such a small team. Sofia (former manager) gave us as much knowledge as she could before she left, but there are simply too many things to keep straight, more than she could have possibly led us through unless she had stayed. Moving this many people, things, and processes into a new environment produces necessary friction, and we just have to stay present and figure it out as we go. Our leadership team, Gerhard, JR, and myself, are all new, in case I haven't mentioned that. They are both Dutch, which contributes to our strong alignment on organization, process, and detail. We definitely have the firepower to turn this version of the HOPE Center into a well-oiled machine, but that isn't possible without the knowledge and experience of our facilitators. Of our returning facilitators, three are from West African countries and one is from the Netherlands. They have tons of understanding of how the day-to-day works, and we would be entirely lost without them. Our current struggle, which I imagine will continue for the foreseeable future, is that we are trying to organize, document, standardize, and apply what they know, despite drastic differences in communication style. We have access to task lists for day-to-day operations, but there are limited resources that paint a picture of the larger operational model. Because of this, we cannot possibly foresee all of the differences between how things must be done here in contrast to the previous HOPE Center in Sierra Leone.",
      "I believe that God's timing in bringing the three of us into leadership at this time and place, largely has to do with the necessity of documenting what needs to be passed on, so that future teams can continuously move this facility to new countries with more established resources and documentation. However, that will take us time, and much learning is required before then. Until then, everything we do is bumpy, and we will have to manage the daily chaos while having the foresight to create future order.",
      "From my understanding, the original vision for the HOPE Center was small compared to what it has become. It was supposed to be able to run inside the ship, as we have been operating for a little while. I'm not exactly sure how, but at some point in Sierra Leone they gained access to a building with space for 80 beds. They finished their time there, fitting upwards of 150 people on a regular basis. Sofia was doing this with six facilitators. As the vision has continued to expand, they have added the Operations and Hospitality Lead positions, and the manager role has become more of a director role on the senior management team. Therefore, Sofia's time was critical as it seemed to have been about being a great leader in an expanding operation and controlling an immense amount of chaos. And here, as it moves for the first time with additional responsibility, it seems that standardization and process documentation will be essential for success.",
      { heading: "Vocation and Calling" },
      "Uncoincidentally, but divinely ordered I believe, I was able to get some great experience helping with this at Gethsemane's Preschool alongside my friend Sandy during my wait to join the Global Mercy. At the intersection of my studies in Supply Chain, Systematic Theology, and Global Management is the desire to understand, both spiritually and operationally, how ideas relate, how people and places connect, how systems can guide us to truth, the essential components of what we do, and the beauty in excellence and optimization. So far, my time here is proving to be an immersive case study as I have the opportunity to document, adapt, and integrate what I have learned. Attempting to grasp and implement daily procedure in a foreign place, from people who explain how things work much differently than I do, in their non-native language with a heavy accent, is a task that convicts me to my core and yet tests my patience and focus at a level I have not yet experienced.",
      "When you mix this essential duty with the chaos of power outages, exploding coffee machines, saws and jackhammers outside your window, interruptions from patients, and wondering if the beds will arrive in time, you really have to simultaneously hold that you must do everything in your power each day, and that there is something much greater than you that will prevail above any futile effort to control outcomes. Some of the most beautiful moments here so far are when something absurd happens and we ask how we can fix it, and Yubi says, “Only God can sustain the HOPE Center.” Other times (such as accidentally incinerating all of an isolation patient's clothing, chickens walking into the office, trying to have a serious meeting while a worker saws a metal grate outside my window, removing the shower drain cover to reveal a patient's leftover rice, finding an exploding coffee machine first thing in the morning because someone poured coffee grounds into the water intake, etc.) we just look at each other and laugh about the ridiculousness of the situation."
    ],
    prayerRequests: [],
    photos: []
  },
  {
    slug: "building-hope-part-3",
    title: "Building HOPE - Part 3",
    date: "2026-10-18",
    excerpt: "Two stories from the last two weeks that deserved more than a passing mention: the night the crew built 30 bunks, and a testimony I won't forget.",
    body: [
      "As I mentioned in Part 2, here are two of the stories from these last two weeks that deserved more than a passing mention.",
      { heading: "Community" },
      "On Wednesday the 14th, I was packing my bag to leave the HOPE Center for the day at about 5:30 p.m. when we got a call letting us know that the first container with the bunk beds would arrive at 7:30 p.m. We immediately sent out a ship-wide message for help, and within 90 minutes we had 35 people on the dock, many still in uniform, just leaving their shift. I have been excited about the HOPE Center and its mission because of how it impacts my day-to-day. What I did not know until these past few weeks is how much the other crew members care about it. For those who work on the ship each day, I think it symbolizes and validates their work. When you are on the ship in the living quarters and in the sterile wards, it is very easy to forget that you are in Africa at times. Only some see the patients, so there is some dissonance. The HOPE Center seems to be the place where our crew can move into the locals' world. It's truly a place of hope for those who have not yet received surgery, and a place of celebration for those who have returned healed. Therefore, as it has been built, people are eagerly awaiting their opportunity to see it and be a part of it. I sensed this as people asked me many questions during the move, but it was fully realized when amazing passion and energy were conjured in a very short amount of time. It was simultaneously a worship party and a competition among the most helpful people you have ever met, to see who could carry and build the most beds.",
      "I remember seeing the head chef and an engineer sliding mattresses out of the truck, while nurses, officers, and the supply and maintenance guys carried them in groups of two and four. Upstairs, the counselor, the hairstylist, a barista, a dietician, teachers, a dentist, workers from People & Culture, and Reception were building beds. It was love in action as everyone worked as fast as they could to get the truck unloaded and the bunks built by 9:30pm, so our guests who had been sleeping on the floor could finally have a bed. We unloaded all the boxes into the upstairs dorms and built 30 bunks in under two hours. It was really something I have never seen before, and our team felt incredibly supported.",
      { inlinePhoto: "images/bunks-trio.jpg", alone: true },
      { inlinePhoto: "images/bunks-unloading.jpg" },
      { inlinePhoto: "images/bunks-upstairs.jpg" },
      { inlinePhoto: "images/bunks-crew.jpg" },
      "In the midst of all of that, a patient was walking down the stairs as I was quickly carrying a heavy box above my head. She had the most severe maxillofacial tumor I had seen yet. The only way I can describe that condition is the large mass on and in her face made it so that her mouth was not inside of her lips, but on the outside. I haven't learned how to process a situation like that yet. When you are working, especially when it's chaotic, fast, and high stress, you completely have to shut off your emotional side of things to stay focused, but every once in a while you make eye contact with a patient who has a condition you can't even imagine existing, like this one, and it completely pulls you out of focus.",
      "The following day, we had a redo of the unpacking party, and we were able to rally another group of the same size, but all different people, to come and finish the job. I think it would be safe to say that over 20% of the crew came on short notice to help us those nights. After we finished moving the rest of the bunk beds, sending the crew home in our ambulances, and locking up the facility, Gerhard and I walked to the car after our second 14-hour day in a row. We came out to an annoyed semi-truck driver who wanted his papers signed so he could leave. I realized I'd put them in the pocket of my scrub pants, which were drenched in sweat (thankfully, sweating through one's clothes was a common experience here, not just for me), and I pulled out a soggy piece of paper that ripped as I signed it. We watched as he got in his truck and tried to turn it on without success, because of a dead battery. Thankfully, we have 24/7 day crew and security, so we were able to have them take him to get a new battery and make sure he didn't cause any trouble. As we were leaving, shaking his head, Gerhard said, “That truck better not still be there when we get back in the morning.” To which I replied, “I'm expecting there will be two.” We laughed all the way home about that. With the amount of silly things that happen here, and how tired and helpless we can be at times, laughter is often the best medicine.",
      { heading: "Humility" },
      "Another story I would like to share is a testimony I heard on Thursday the 8th, at a community gathering on the ship. A shy, soft spoken young guy about my age got up in front of a lot of people to tell a story he said he had never told, only because his roommate encouraged him that it would be a blessing. He started by saying that the only parent he has ever known has been God, because he never met his own. The replacement he was granted was his aunt, whose favorite Friday night ritual was having him sit on his knees in the living room, while she recounted his sins to him while beating him with a stick from dusk until dawn. He escaped once he was old enough and lived in the streets, eating garbage and his own feces to survive. He would try to talk to anyone he could find, just to have friends and would never be acknowledged. He worked hard for his survival, and found ways to save some money. Things started to improve for him as he found ways to educate himself and enroll in college. His play was to study cybersecurity until he had learned enough to hack his aunt's digital assets and ruin her life. As he pursued that, he also started to train and learn how to kill her, so that he could avenge his childhood. By God's grace, he changed paths, got interested in film and photography, and began to try and document stories of people who are not seen. That's how he ended up here. Sofia's husband, Michael (who is incredibly talented in film production), mentored him and taught him things that will allow him to develop a career and a future in this line of work.",
      "He says that no one outside this ship knows where he is, and that he has no family except his roommate here. He says he hangs out with the kids on the ship because he never got to be one, and he wants to know what it's like to experience the love that their parents give them. He loves to be in the hallways because it reminds him of the streets. He asked us to never walk past someone without saying hello, because you never know how alone or low they could be. To see someone is to acknowledge their existence, and it's an act of love that everyone deserves to be shown. I am not doing his story any justice, as the detail and posture with which he shared it was overwhelming and something I cannot recreate. That is a humility I have never known or seen, someone brought as low as I can imagine to no fault of their own. It was truly the saddest thing I have ever heard. He finished his testimony by reading Psalm 34:19: “Many are the afflictions of the righteous, but the Lord delivers him out of them all,” and said he hopes none of us remember him for anything other than his faith in the redemptive power of Christ.",
      "I stepped outside and had a good cry after that. I've thought about that many times since he shared. An amazing part of being here is coming across these stories that are far from similar to mine. There are many lessons to be learned from these people, the most common being a deep humility that some people possess.",
      { heading: "Stretching" },
      "These past weeks, for the first time, I felt that I am growing and being stretched as a man. I am encountering a level of humility and gratitude that forces me to confront my lack of both. I am so immersed in my work that it is challenging me to learn balance and rest. I am leading lots of people older than me with different cultural standards, asking me to learn grace amongst assertiveness. I am involved in such a tight community, with so many people, that I will need to learn to love everyone, not just my friends. These stresses are not the type that feel like I'm being crushed by a weight coming down on me. Instead, I'm being stretched in multiple directions. From my experience enduring season-long physical stress, the answer to fatigue is not to tighten up and shy away, but to breathe slowly and dig deeper. Your range of motion, capacity, and endurance grow not by going through the motions and giving the illusion that you are completing tasks, but by fully giving yourself to them and letting them expand your limits. I am still in the midst of learning what that means here, and am grateful to have these stresses, though I imagine it will still be some time before I overcome them and start seeing the fruit. It has been evident since day one that the work will be worthwhile, but I am now beginning to see which ways this experience will be justified in the becoming of a godly man, if I can stay the course with grace and humility. Thankfully, there are many great men and women right in front of me leading the way."
    ],
    prayerRequests: [
      "Thank God for answering our prayers and allowing us to receive our bunk beds on time.",
      "Thank God for a supportive community who has come to our help in time of need.",
      "For strength and endurance for our team as we continue to face daily challenges.",
      "For continued wisdom in my new role as I learn to balance my new responsibilities."
    ],
    closing: [
      "If you are inclined to pray:"
    ],
    photos: [
      { src: "images/bunks-trio.jpg", caption: "Gerhard, JR, and me on bunk bed night." },
      { src: "images/bunks-unloading.jpg", caption: "Unloading the bunks from the container on the truck." },
      { src: "images/bunks-upstairs.jpg", caption: "One of hundreds of bunk boxes headed upstairs." },
      { src: "images/bunks-crew.jpg", caption: "Some of the crew who showed up to help that night." }
    ]
  },
  {
    slug: "a-second-season",
    title: "A Second Season",
    date: "2026-11-29",
    excerpt: "Since I last posted, the days have been long and full, but the weeks fly by. The HOPE Center Grand Opening, a water shortage, and settling into a new season of life on board.",
    body: [
      "Since I last posted, the days have been long and full, but the weeks fly by. There is never a dull moment at the HOPE Center, which makes things hard at times, but I really enjoy what I do and am excited to begin work each day.",
      "The day after my previous post, we had our HOPE Center Grand Opening. This was a nice event that included all of the patients and caregivers, our day crew, and about half of the ship. We gave tours, our chaplains sang and preached, and Gerhard and some local authorities dedicated the facility with a ribbon cutting.",
      { inlinePhoto: "images/grand-opening-ribbon.jpg" },
      { inlinePhoto: "images/grand-opening-officials.jpg" },
      { inlinePhoto: "images/grand-opening-team.jpg", alone: true },
      "Since then, there have still been many parts of what we do that were not fully operational, but that has made each week fulfilling and full of small wins. At times it is hard to notice the improvements, but if I look back at how far we have come, our current state looks pretty good. Six weeks removed from that day, we are finally just about settled. There are still countless things that we would like to improve and make better, but the initial setup phase is behind us.",
      "Our biggest issue so far has been water supply. The dry season has begun, so for the duration of our time here we will be dealing with a water shortage. We have tanks that hold about 70k liters of water, but we can rarely fill them because of how much we use and how unreliable the supply coming through the pipes is. A significant amount of my time has been spent trying to mitigate these issues and work with local suppliers to get water delivered in large quantities. In the last few weeks, we have made an agreement with the mayor of Tema and the local fire department for weekly deliveries of 40k liters, which will solve many of our issues.",
      "I just completed a six-week Management Development Course, which was a good opportunity to work alongside others to address our struggles as we step into leadership positions. I also completed performance reviews for 20 of our day crew, which was a first for me, and I have enjoyed the opportunity to grow as a leader and learn how to handle such tasks. The cultural differences are significant at times, which really allows me to work through what I am communicating and how to do so effectively. Another great opportunity I have had is meeting with the corporate side of Mercy Ships in Texas regarding developments they are making to the information systems that we use. A large portion of the HOPE Center's work is done through Excel, and I have been enjoying explaining the essential components of what we do and how we can reduce friction for our day-to-day operations. I am grateful for how much Mercy Ships is investing in my development as a professional, and I feel as if I have already grown a lot in my three months.",
      "A new season of life on board has begun as the initial short-term volunteers are leaving. The majority of people my age only come for two to three months, so unfortunately I have had to say goodbye to some really close friends. I have longer-term friends as well, but it has definitely been an adjustment period to settle into what life will be like here for another seven months. The good thing is that through this phase I have not questioned what I am doing, and I am fulfilled by the mission. I have plenty of community and still make new friends as others come and go. I have just been more wary of how much energy I can afford to give to people who come and go quickly.",
      "There are lots of fun things to do in the community. There was a fall festival where all the kids (around 25) got to show off their homemade Halloween costumes, a crew vs. day crew soccer match, a well-done theater performance of the story of Mordecai, and a nice Thanksgiving celebration. I have been slacking on working out, but sometimes after work I go to the top deck and shoot some hoops alone at night. One of the biggest challenges is finding these moments to be by yourself. There are something like 30+ weekly community events that you can be a part of. Saying no and finding time to rest alone is a coveted skill on the ship.",
      { inlinePhoto: "images/soccer-crew-vs-day-crew.jpg" },
      { inlinePhoto: "images/thanksgiving-glm.jpg" },
      { inlinePhoto: "images/basketball-deck.jpg", alone: true },
      { inlinePhoto: "images/glm-full-moon.jpg", alone: true },
      "This second season of sorts has brought a change in my conception of daily life and what I am doing here. The initial novelty of the situation has worn off, but I am settling into the grind nicely. The first two months were marked by adventure, life experience, travel, socializing, and helping where I can, and that is a beautiful thing. However, that mindset cannot be sustained for the year. The mission requires too much energy for that, so I have had to find some rhythm in work and rest. The thing I am grateful for is that my work is suited to me in a way that makes this change of pace not boring, frustrating, or disillusioning. It is hard and I am tired at times, but I stay close to my “why” and never feel resentment toward my calling here or the lack of salary. This is an incredible blessing, as I can imagine it could go much differently. So life is changing, but I am happy, healthy, and giving my best that I can each day."
    ],
    prayerRequests: [],
    photos: [
      { src: "images/grand-opening-ribbon.jpg", caption: "Gerhard and local authorities cutting the ribbon to dedicate the HOPE Center." },
      { src: "images/grand-opening-officials.jpg", caption: "Ghanaian officials and guests at the Grand Opening." },
      { src: "images/grand-opening-team.jpg", caption: "Gerhard, JR, and me at the Grand Opening." },
      { src: "images/soccer-crew-vs-day-crew.jpg", caption: "The crew vs. day crew soccer match." },
      { src: "images/thanksgiving-glm.jpg", caption: "Thanksgiving treats on the GLM." },
      { src: "images/basketball-deck.jpg", caption: "The basketball court on Deck 11." },
      { src: "images/glm-full-moon.jpg", caption: "The Global Mercy under a Full Moon." }
    ]
  },
  {
    slug: "salama",
    title: "Salama",
    date: "2026-11-29",
    excerpt: "Salama, from the M/V Africa Mercy in Toamasina, Madagascar. I will be here for three weeks before I return to the Global Mercy in Ghana.",
    body: [
      "Salama, from the M/V Africa Mercy (AFM) in Toamasina, Madagascar. I am just as surprised as you (not quite, but only because I had two weeks' notice) to be posting from here. I will be here for the coming three weeks before I return to the Global Mercy in Ghana.",
      { inlinePhoto: "images/afm-me.jpg", alone: true },
      { inlinePhoto: "images/afm.jpg", alone: true },
      "The AFM is 40 years older than the Global Mercy (GLM), and instead of being custom-made as a hospital ship, it was converted from a rail ferry in 2007. It has been a pivotal step in Mercy Ships history and is in the last year of its life before it is scrapped and replaced by the Africa Mercy 2, which will be an exact replica of the GLM. The ship is much humbler and smaller than its successor, and apparently has a much different community feel that reflects this. I see it as a great privilege to get to spend time here and get a taste of what life was like on the older ships that have made Mercy Ships what it is over the past 50 years.",
      { inlinePhoto: "images/afm-next-to-glm.jpg", alone: true },
      "The AFM is somewhat of a parallel universe to the GLM. It has the same mission and positions. It's just in a different location, on a different timeline. She is finishing her third and final field service in Madagascar this month, before some maintenance and heading to Togo (Ghana's neighbor). The final month of the field service is primarily packing things up and setting up the next group of people for success.",
      "I was asked to come here because someone at the HOPE Center had to leave suddenly for family health, so they could use an extra set of hands. In exchange, I will get to learn and take notes on packing up, as documentation is a major focus, as I have previously mentioned, as well as how to lead the Packup for the HOPE Center in Ghana in June 2027.",
      "Coming here is also special for me, because I was originally supposed to come here for the year when I first applied. There was a time in that process when I almost slipped through the cracks and was being asked to work in positions that were not within the realm of what I feel called to do. Hannah, the HOPE Center manager here, found my resume and quickly took action to expedite the process and find a way for me to be in a position that uses my skillset. It was nearly finalized when someone on the ship vetoed me coming for the year because of issues that pertain to the low ceilings of the ship and the plausibility of living in those conditions for a year. That was a bummer for Hannah and me, but ultimately led to me getting my foot in the door with the GLM. So to be here, to meet Hannah, and to help her is something I feel I owe her because of how she changed things for me. Another one of the many things that have happened that feel divinely orchestrated.",
      "It has been a difficult two weeks getting things set up in Ghana so that I could leave without hurting my team, it has been an exhausting 48 hours of travel to get here, and I will be very busy adapting to a new place and working hard to put this entire operation into containers to be shipped off. Therefore, I will need to prioritize rest, while trying my best to enjoy the immense privilege of seeing this beautiful country and the end of three incredible years of service to these people. All things being considered, I am very happy to be here and am inspired and grateful for the continued opportunity that God has provided since I came to Africa."
    ],
    prayerRequests: [
      "For my new team, and for my energy and health to be sustained in tiring conditions.",
      "For the AFM HOPE Center to finish its work well.",
      "For the learning process to be fruitful.",
      "For me to have time to enjoy Madagascar and a new community."
    ],
    closing: [
      "If you are inclined to pray:"
    ],
    photos: [
      { src: "images/afm-me.jpg", caption: "Upon arrival at the Africa Mercy." },
      { src: "images/afm.jpg", caption: "The Africa Mercy (AFM)." },
      { src: "images/afm-next-to-glm.jpg", caption: "The AFM next to the GLM." }
    ]
  }
];
