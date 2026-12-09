/* Gallery photos. To add a picture: upload it to /assets/ (or a subfolder such as /assets/gallery/)
   and add one line below.  Format:  ['file name', 'category', 'caption in English', 'caption in Arabic', true]
   - category = album id: receptions | forums | iftar | gala | community | visits   (albums are listed at the bottom of this file)
   - captions are optional ('' is fine); the last value true puts the photo in the top slideshow (optional). */
window.EGY_GALLERY=[
  ['reception-garden-group.jpg','receptions','Community reception: group photo at sunset','حفل استقبال للجالية: صورة جماعية عند الغروب',true],
  ['reception-hall.jpg','receptions','Community reception','حفل استقبال للجالية',true],
  ['reception-patio.jpg','receptions','Community members at the reception','أبناء الجالية خلال حفل الاستقبال'],
  ['reception-flags.jpg','receptions','Under the Egyptian and American flags','تحت العلمين المصري والأمريكي'],
  ['guests-wide.jpg','community','Community members and guests together','أبناء الجالية وضيوفها معًا',true],
  ['gala-group.jpg','gala','Annual gala: group photo','الحفل السنوي: صورة جماعية',true],
  ['table.jpg','iftar','Annual Community Iftar','الإفطار الجماعي السنوي',true],
  ['festival.jpg','community','Community festival','مهرجان الجالية',true],
  ['gala-award.jpg','gala','Award presentation at the gala','تسليم جائزة خلال الحفل',true],
  ['iftar-friends.jpg','iftar','Friends together at the Annual Community Iftar','أصدقاء معًا في الإفطار الجماعي السنوي',true],
  ['gathering.jpg','community','Community gathering','لقاء الجالية',true],
  ['greeting.jpg','community','Warm greetings between community members','تحيات دافئة بين أبناء الجالية',true],
  ['delegation.jpg','visits','Delegation visit','زيارة وفد'],
  ['flags-group.jpg','community','Together under the Egyptian and American flags','معًا تحت العلمين المصري والأمريكي'],
  ['gala-honor.jpg','gala','Honoring guests at the gala','تكريم الضيوف خلال الحفل'],
  ['gala-speech.jpg','gala','Speech at the annual gala','كلمة خلال الحفل السنوي'],
  ['honors.jpg','gala','Honors and recognition','تكريم وتقدير'],
  ['iftar-couple.jpg','iftar','Annual Community Iftar','الإفطار الجماعي السنوي'],
  ['iftar-guests.jpg','iftar','Guests at the Annual Community Iftar','ضيوف الإفطار الجماعي السنوي'],
  ['iftar-pair.jpg','iftar','Annual Community Iftar','الإفطار الجماعي السنوي'],
  ['iftar-speaker.jpg','iftar','Remarks at the Annual Community Iftar','كلمة خلال الإفطار الجماعي السنوي'],
  ['iftar-two.jpg','iftar','Annual Community Iftar','الإفطار الجماعي السنوي'],
  ['podium.jpg','gala','On stage at the annual gala','على المنصة خلال الحفل السنوي'],
  ['visit.jpg','visits','Community representatives at an official visit','ممثلو الجالية في زيارة رسمية'],
  ['hall.jpg','community','Community hall','قاعة اللقاء'],
  ['dialogue-forum-1.jpg','forums','Egypt’s First Government–Citizen Dialogue Forum','أول منتدى للحوار بين الحكومة والمواطنين'],
  ['dialogue-forum-2.jpg','forums','Egypt’s First Government–Citizen Dialogue Forum','أول منتدى للحوار بين الحكومة والمواطنين'],
  ['dialogue-forum-3.jpg','forums','Egypt’s First Government–Citizen Dialogue Forum','أول منتدى للحوار بين الحكومة والمواطنين'],
  ['dialogue-forum-4.jpg','forums','Egypt’s First Government–Citizen Dialogue Forum','أول منتدى للحوار بين الحكومة والمواطنين'],
  ['dialogue-forum-5.jpg','forums','Egypt’s First Government–Citizen Dialogue Forum','أول منتدى للحوار بين الحكومة والمواطنين']
];

/* Albums, newest first. The order here is the order on the page. To add an event: add one line at the TOP,
   then give its photos the same id in the list above.  date / news are optional ('' is fine). */
window.EGY_ALBUMS=[
  {id:'receptions',en:'Community Reception',ar:'حفل استقبال للجالية',date:'',dateAr:'',news:''},
  {id:'forums',en:'Government–Citizen Dialogue Forum',ar:'منتدى الحوار بين الحكومة والمواطنين',date:'',dateAr:'',news:'n/dialogue-forum.html'},
  {id:'iftar',en:'Annual Community Iftar',ar:'الإفطار الجماعي السنوي',date:'',dateAr:'',news:''},
  {id:'gala',en:'Annual Gala & Awards',ar:'الحفل السنوي والتكريم',date:'',dateAr:'',news:''},
  {id:'community',en:'Community Gatherings',ar:'لقاءات الجالية',date:'',dateAr:'',news:''},
  {id:'visits',en:'Official Visits',ar:'الزيارات الرسمية',date:'',dateAr:'',news:''}
];
