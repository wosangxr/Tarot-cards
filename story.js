// เรื่องราวของไพ่ 3 ใบ: แต่ละใบอ่านต่างกันตามตำแหน่ง แล้วร้อยเป็นเรื่องเดียว
// น้ำหนักของไพ่แต่ละใบ เรียงตามลำดับใน meanings.js เขียนเป็นคู่ หัวตั้งแล้วตามด้วยกลับหัว
//   + หนุน   o กลาง ๆ   - หนัก     (ไพ่บางใบกลับหัวแล้วดีขึ้น เช่น ปีศาจ หรือ เก้าดาบ)
window.STORY={
tone:{
  m:'+- +- o- +- +- oo +- +- +- o- +- o- o- o- +- -+ -o +- -+ +o +- +o',
  w:'+- o- +- +o -o +- o- +- o- -o +- o- +- +-',
  c:'+- +- +- -+ -+ +o o+ o- +- +- +- +- +- +-',
  s:'+- -o -+ oo -o +- -o -+ -+ -+ o- o- +- +-',
  p:'+- o- +- oo -+ +- o- +- +- +- +- +- +- +-'},
th:{
  topic:{all:'ภาพรวมชีวิต',love:'เรื่องความรัก',work:'เรื่องการงาน',money:'เรื่องการเงิน'},
  label:'เรื่องราวของไพ่ทั้งสามใบ',flames:'เปลวเทียนยิ่งสูง ไพ่ยิ่งหนุน',
  tone:{'+':'หนุน',o:'กลาง ๆ','-':'หนัก'},
  // ประโยคแรกของแต่ละตำแหน่ง ตามชุดไพ่
  suit:[
    {m:'เรื่องนี้เริ่มจากเหตุการณ์ใหญ่ที่เปลี่ยนทิศทางของคุณ',w:'เรื่องนี้เริ่มจากสิ่งที่คุณลงมือทำหรืออยากทำ',c:'เรื่องนี้เริ่มจากความรู้สึกและความผูกพัน',s:'เรื่องนี้เริ่มจากความคิดหรือการตัดสินใจที่ค้างอยู่',p:'เรื่องนี้เริ่มจากเรื่องเงินหรือความมั่นคง'},
    {m:'ตอนนี้คุณยืนอยู่ตรงจุดเปลี่ยนสำคัญ',w:'ตอนนี้แรงและความตั้งใจของคุณเป็นตัวแปรหลัก',c:'ตอนนี้ความรู้สึกกำลังขับเคลื่อนเรื่องนี้',s:'ตอนนี้ศึกใหญ่อยู่ในความคิดและการตัดสินใจ',p:'ตอนนี้เรื่องที่จับต้องได้อย่างเงินและความมั่นคงกำลังนำอยู่'},
    {m:'ทางนี้พาไปสู่บทใหม่ที่ใหญ่กว่าเรื่องวันต่อวัน',w:'ทางนี้พาไปสู่การลงมือทำ',c:'ทางนี้พาไปสู่เรื่องของหัวใจ',s:'ทางนี้พาไปสู่การตัดสินใจที่ต้องคิดให้ชัด',p:'ทางนี้พาไปสู่ผลที่จับต้องได้'}],
  // ประโยคที่สอง ตามน้ำหนักของไพ่
  weight:[
    {'+':'สิ่งที่ผ่านมาเป็นทุนที่ดีให้คุณใช้ต่อ',o:'สิ่งที่ผ่านมายังส่งผลอยู่เงียบ ๆ','-':'สิ่งที่ผ่านมายังถ่วงอยู่ และควรยอมรับก่อนเดินต่อ'},
    {'+':'จังหวะนี้เปิดทางให้คุณ',o:'จังหวะนี้ขึ้นอยู่กับว่าคุณเลือกวางตัวอย่างไร','-':'จังหวะนี้หนักอยู่ ไม่จำเป็นต้องแก้ทุกอย่างพร้อมกัน'},
    {'+':'แนวโน้มเปิดกว้าง ถ้ายังดูแลสิ่งที่ทำอยู่',o:'ปลายทางยังไม่ตายตัว และคุณยังปรับได้','-':'ไพ่เตือนไว้เพื่อให้เตรียมตัว ไม่ใช่คำตัดสิน'}],
  // จากอดีตมาถึงปัจจุบัน
  from:{
    up:(t,a,b)=>`ใน${t} คุณเริ่มจาก “${a}” แล้วมาถึง “${b}” ซึ่งเบากว่าเดิม ส่วนที่หนักกว่าอยู่ข้างหลังแล้ว`,
    down:(t,a,b)=>`ใน${t} คุณเริ่มจาก “${a}” แล้วมาเจอ “${b}” ซึ่งหนักกว่าเดิม วิธีที่เคยใช้ได้อาจไม่พอสำหรับตอนนี้`,
    '+':(t,a,b)=>`ใน${t} คุณเริ่มจาก “${a}” แล้วต่อด้วย “${b}” แรงหนุนส่งต่อกันมาไม่ขาดตอน`,
    o:(t,a,b)=>`ใน${t} คุณเริ่มจาก “${a}” แล้วมาถึง “${b}” เรื่องยังไม่เอียงไปทางไหนชัด และกำลังรอให้คุณเลือก`,
    '-':(t,a,b)=>`ใน${t} คุณเริ่มจาก “${a}” แล้วมาถึง “${b}” ความหนักลากยาวมาพักหนึ่งแล้ว ถ้าเหนื่อยก็เป็นเรื่องที่เข้าใจได้`},
  // บทสรุป: [ปัจจุบัน + อนาคต] = [หัวข้อ, เนื้อความ]
  end:{
    '++':['ทางกำลังเปิด',f=>`ข้างหน้าคือ “${f}” ซึ่งยังหนุนต่อเนื่อง ทำสิ่งที่ทำอยู่ให้สม่ำเสมอ แล้วใช้ช่วงดีนี้เริ่มเรื่องที่ผัดไว้`],
    '+o':['ดีอยู่ และยังเลือกทางต่อได้',f=>`ข้างหน้าคือ “${f}” ซึ่งยังเปิดไว้ ช่วงนี้มีแรงหนุน จึงเหมาะจะคิดให้รอบแล้วค่อยเลือกทางต่อไป`],
    '+-':['ดีอยู่ แต่ควรเตรียมตัว',f=>`ข้างหน้าคือ “${f}” ซึ่งมีน้ำหนักกว่าตอนนี้ ใช้ช่วงที่ยังสบายอุดรอยรั่วไว้ก่อน เรื่องนี้จะเบาลงมาก`],
    'o+':['กำลังจะไปได้ดี',f=>`ข้างหน้าคือ “${f}” ซึ่งหนุนคุณมากกว่าตอนนี้ สิ่งที่ขาดคือการขยับก้าวแรก ไม่ใช่การรอให้พร้อมทุกอย่าง`],
    oo:['เรื่องนี้อยู่ในมือคุณ',f=>`ข้างหน้าคือ “${f}” ซึ่งยังไม่ชี้ขาด ไพ่ไม่ได้ผลักไปทางไหน ผลจึงขึ้นกับสิ่งที่คุณเลือกทำมากกว่าโชค`],
    'o-':['เลือกให้ชัดก่อนเรื่องจะหนัก',f=>`ข้างหน้าคือ “${f}” ซึ่งหนักกว่าตอนนี้ การปล่อยไว้เฉย ๆ มักพาไปทางนั้น ปรับตั้งแต่ตอนนี้ยังทัน`],
    '-+':['กำลังจะคลี่คลาย',f=>`ข้างหน้าคือ “${f}” ซึ่งเบากว่าตอนนี้ชัดเจน ช่วงนี้แค่ประคองตัวให้ผ่าน แล้วอย่าเพิ่งตัดสินทั้งเรื่องจากวันที่หนักที่สุด`],
    '-o':['ค่อย ๆ เบาลง',f=>`ข้างหน้าคือ “${f}” ซึ่งพอให้หายใจได้ เรื่องอาจไม่จบในทันที แต่จะมีที่ว่างให้คุณคิดและเลือกมากขึ้น`],
    '--':['ยังต้องใช้แรงอีกพัก',f=>`ข้างหน้าคือ “${f}” ซึ่งยังมีน้ำหนักอยู่ ถ้าเดินแบบเดิมก็จะเจอเรื่องเดิม ลองเปลี่ยนวิธีสักอย่าง หรือให้ใครสักคนช่วยแบ่ง`]},
  // เส้นเรื่องตามชุดไพ่
  theme:{m:'จุดเปลี่ยนของชีวิต',w:'การลงมือทำ',c:'ความรู้สึก',s:'ความคิดและการตัดสินใจ',p:'ความมั่นคง'},
  thread:l=>l.length===1?`ทั้งสามใบพูดเรื่องเดียวกันคือ${l[0]} นี่คือหัวใจของคำถามจริง ๆ`:l.length===2?`เส้นเรื่องย้ายจาก${l[0]}ไปสู่${l[1]}`:l[0]===l[2]?`เส้นเรื่องออกจาก${l[0]} แวะที่${l[1]} แล้ววนกลับมาที่เดิม เรื่องตรงกลางจึงเป็นกุญแจ`:`เส้นเรื่องเริ่มที่${l[0]} ผ่าน${l[1]} แล้วไปลงที่${l[2]}`},
en:{
  topic:{all:'your life overall',love:'love',work:'work',money:'money'},
  label:'The story of your three cards',flames:'The taller the flame, the more the card supports you',
  tone:{'+':'supportive',o:'neutral','-':'heavy'},
  suit:[
    {m:'This began with a big event that changed your direction.',w:'This began with something you did or wanted to do.',c:'This began with feelings and a bond.',s:'This began with a thought or decision left unsettled.',p:'This began with money or security.'},
    {m:'You are standing at an important turning point.',w:'Right now your energy and will matter most.',c:'Right now feelings are driving this.',s:'Right now the real struggle is in your thoughts and decisions.',p:'Right now practical matters such as money and security are leading.'},
    {m:'This path leads to a new chapter, bigger than day-to-day life.',w:'This path leads to action.',c:'This path leads to a matter of the heart.',s:'This path leads to a decision that needs clear thinking.',p:'This path leads to a result you can touch.'}],
  weight:[
    {'+':'What came before is a good base to build on.',o:'What came before still has a quiet influence.','-':'What came before still weighs on you, and needs accepting before you move on.'},
    {'+':'The moment is opening a way for you.',o:'How it goes depends on where you choose to stand.','-':'It is heavy now. You do not have to fix everything at once.'},
    {'+':'The outlook is open if you keep tending what you are doing.',o:'The ending is not fixed, and you can still adjust.','-':'The card is a warning to prepare, not a verdict.'}],
  from:{
    up:(t,a,b)=>`When it comes to ${t}, you started from ${a} and have come to ${b}, which is lighter than before. The heavier part is behind you.`,
    down:(t,a,b)=>`When it comes to ${t}, you started from ${a} and have met ${b}, which is heavier than before. What used to work may not be enough now.`,
    '+':(t,a,b)=>`When it comes to ${t}, you started from ${a} and went on to ${b}. The support has carried through without a break.`,
    o:(t,a,b)=>`When it comes to ${t}, you started from ${a} and have come to ${b}. Nothing leans clearly either way yet, and it is waiting for you to choose.`,
    '-':(t,a,b)=>`When it comes to ${t}, you started from ${a} and have come to ${b}. It has been heavy for a while, and it makes sense if you are tired.`},
  end:{
    '++':['The way is opening',f=>`Ahead is ${f}, which keeps supporting you. Stay steady in what you do, and use this good stretch to start what you have put off.`],
    '+o':['Going well, with the next turn still yours',f=>`Ahead is ${f}, which leaves things open. You have support now, so it is a good time to think it through and choose your next turn.`],
    '+-':['Going well, but prepare',f=>`Ahead is ${f}, which weighs more than today. Use the easy time to fix the leaks first, and it will be much lighter.`],
    'o+':['About to go well',f=>`Ahead is ${f}, which supports you more than today does. What is missing is a first step, not perfect readiness.`],
    oo:['This one is in your hands',f=>`Ahead is ${f}, which settles nothing yet. The cards do not push either way, so the result depends on your choice more than luck.`],
    'o-':['Choose clearly before it gets heavy',f=>`Ahead is ${f}, which is heavier than today. Leaving things alone tends to lead there. There is still time to adjust.`],
    '-+':['It is about to ease',f=>`Ahead is ${f}, which is clearly lighter than today. For now, just carry yourself through, and do not judge the whole story by its hardest day.`],
    '-o':['Slowly getting lighter',f=>`Ahead is ${f}, which gives you room to breathe. It may not end at once, but you will have more space to think and choose.`],
    '--':['It will take some more effort',f=>`Ahead is ${f}, which still carries weight. Walking the same way meets the same trouble. Change one thing, or let someone share the load.`]},
  theme:{m:'a turning point in life',w:'action',c:'feelings',s:'thoughts and decisions',p:'security'},
  thread:l=>l.length===1?`All three cards speak of the same thing: ${l[0]}. That is the real heart of your question.`:l.length===2?`The thread moves from ${l[0]} to ${l[1]}.`:l[0]===l[2]?`The thread leaves ${l[0]}, stops at ${l[1]}, then circles back. The middle is the key.`:`The thread starts with ${l[0]}, passes through ${l[1]} and lands on ${l[2]}.`}
};
