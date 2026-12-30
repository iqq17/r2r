// Revert 2 Reality: everything the charity may need to change, in one place.
// CHECK BEFORE LAUNCH: these come from the draft designs. Confirm each one with the R2R team.
export const COMMUNITY={
 whatsapp:'447976807268',                 // the app's existing R2R mobile number, in international form
 place:'Leyton',charity:'1168971',years:'30 years of service',
 postage:'£4.95',
 /* day: 0 Sunday … 6 Saturday. until: the hour after which the next week's date is shown. */
 socials:{title:'Friday Socials',day:5,time:'7–9pm',until:21,cost:'Free'},
 cafe:{title:'Wellbeing Café',day:3,line:'Wednesdays at the centre · open to everyone'},
};
export const waLink=text=>`https://wa.me/${COMMUNITY.whatsapp}?text=${encodeURIComponent(text)}`;
export const nextEvent=(e,now)=>{const d=new Date(now);let add=(e.day-d.getDay()+7)%7;if(add===0&&d.getHours()>=e.until)add=7;d.setDate(d.getDate()+add);return d};

// First day and length of Ramadan (Umm al-Qura calendar). Local moon sighting can move these by a day: edit the date to match your mosque.
export const RAMADANS=[
 {start:'2027-02-08',days:29},
 {start:'2028-01-28',days:29},
 {start:'2029-01-16',days:29},
 {start:'2030-01-05',days:30},
 {start:'2030-12-26',days:29},
 {start:'2031-12-16',days:29},
 {start:'2032-12-04',days:30},
 {start:'2033-11-23',days:30},
 {start:'2034-11-12',days:30},
 {start:'2035-11-01',days:30},
];
export const ramadanDay=now=>{const d=new Date(now),t=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());
 for(const r of RAMADANS){const n=Math.round((t-Date.parse(r.start+'T00:00Z'))/864e5)+1;if(n>=1&&n<=r.days)return n}return null};
