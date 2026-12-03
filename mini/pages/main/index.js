const workbook = require('./book')
const kaiPhrases = {"木":"/assets/kai-phrase-0.png","□":"/assets/kai-phrase-1.png","春风":"/assets/kai-phrase-2.png","□ □":"/assets/kai-phrase-3.png","我们一起｜去散步":"/assets/kai-phrase-4.png","我们一起　□ □ □":"/assets/kai-phrase-5.png","我们一起去散步":"/assets/kai-phrase-6.png","春风吹过山坡　小草轻轻摇动":"/assets/kai-phrase-7.png"}
const kaiBank = [{"word":"上","phrase":"上山","cue":"竖写好后，抬笔去写短横，最后用长横托住。","count":3,"src":"/assets/kai-19978.png","thumb":"/assets/kai-thumb-19978.png"},{"word":"下","phrase":"下雨","cue":"写完长横，回到横的中部写竖，再向右点一下。","count":3,"src":"/assets/kai-19979.png","thumb":"/assets/kai-thumb-19979.png"},{"word":"中","phrase":"中心","cue":"口写完，目光先找到口的中间，再写穿过它的竖。","count":4,"src":"/assets/kai-20013.png","thumb":"/assets/kai-thumb-20013.png"},{"word":"小","phrase":"小手","cue":"先写中间的竖钩，再分别写两侧的笔画，抬笔时看准落点。","count":3,"src":"/assets/kai-23567.png","thumb":"/assets/kai-thumb-23567.png"},{"word":"山","phrase":"山坡","cue":"中竖写好，笔尖移到左边写竖折，再移到右侧写竖。","count":3,"src":"/assets/kai-23665.png","thumb":"/assets/kai-thumb-23665.png"},{"word":"日","phrase":"日光","cue":"横折直接转向下方，框里的横与底横分开写。","count":4,"src":"/assets/kai-26085.png","thumb":"/assets/kai-thumb-26085.png"},{"word":"月","phrase":"月光","cue":"横折钩写完，抬笔回到框里，从上往下添两横。","count":4,"src":"/assets/kai-26376.png","thumb":"/assets/kai-thumb-26376.png"},{"word":"木","phrase":"木头","cue":"横写完先回到上方起竖，再从交叉处附近分出撇和捺。","count":4,"src":"/assets/kai-26408.png","thumb":"/assets/kai-thumb-26408.png"},{"word":"水","phrase":"流水","cue":"竖钩先定位，再看左右笔画分别从哪里起。","count":4,"src":"/assets/kai-27700.png","thumb":"/assets/kai-thumb-27700.png"},{"word":"生","phrase":"生活","cue":"短撇写完，顺着笔顺安排两横，最后的长横把字托稳。","count":5,"src":"/assets/kai-29983.png","thumb":"/assets/kai-thumb-29983.png"},{"word":"明","phrase":"明天","cue":"把日作为一组写完，抬笔去写月。比较两个部件的高度。","count":8,"src":"/assets/kai-26126.png","thumb":"/assets/kai-thumb-26126.png"},{"word":"林","phrase":"树林","cue":"左木末笔收成点，抬笔移到右木的第一横。","count":8,"src":"/assets/kai-26519.png","thumb":"/assets/kai-thumb-26519.png"},{"word":"和","phrase":"和平","cue":"先写完禾木旁，末笔用点，再移到右边写口。","count":8,"src":"/assets/kai-21644.png","thumb":"/assets/kai-thumb-21644.png"},{"word":"时","phrase":"时间","cue":"左日写窄。写右边寸时，先认准长横再落笔。","count":7,"src":"/assets/kai-26102.png","thumb":"/assets/kai-thumb-26102.png"},{"word":"地","phrase":"土地","cue":"提土旁的提写完就抬笔，让开右边也的起笔位置。","count":6,"src":"/assets/kai-22320.png","thumb":"/assets/kai-thumb-22320.png"},{"word":"字","phrase":"写字","cue":"先把宝盖头写完整，再找下方子的起笔处。","count":6,"src":"/assets/kai-23383.png","thumb":"/assets/kai-thumb-23383.png"},{"word":"花","phrase":"花草","cue":"草字头先占好宽度，再写下面的化，看看上下是否对齐。","count":7,"src":"/assets/kai-33457.png","thumb":"/assets/kai-thumb-33457.png"},{"word":"早","phrase":"早晨","cue":"先写扁日，下方十的竖对准日的中间。","count":6,"src":"/assets/kai-26089.png","thumb":"/assets/kai-thumb-26089.png"},{"word":"春","phrase":"春风","cue":"先看三横的间距，写完撇捺后再把日放进下面的空间。","count":9,"src":"/assets/kai-26149.png","thumb":"/assets/kai-thumb-26149.png"},{"word":"星","phrase":"星空","cue":"上日写紧凑，下生的底横放开，收笔后看上下中心。","count":9,"src":"/assets/kai-26143.png","thumb":"/assets/kai-thumb-26143.png"}]
function kaiView(page) {
  const letter = kaiBank[page.kaiIndex || 0];
  const frame = page.kaiFrame || 0;
  const items = kaiBank.map((item,i)=>({thumb:item.thumb,word:item.word,i}));
  const mode = page.kaiMode || 'watch';
  const bookSample=workbook.find(item=>item.word===letter.word);
  return {bookSample:bookSample?bookSample.src:'',kaiLesson:page.screen==='kaiLesson', kaiBasic:items.slice(0,10), kaiAdvanced:items.slice(10), letter,
    kaiShown:mode==='watch', kaiHidden:mode==='recall', kaiCheck:mode==='check',
    kaiStyle:`left:-${frame%9*100}%;top:-${Math.floor(frame/9)*100}%;`,
    kaiLabel:page.strokeTimer?'暂停':frame===letter.count*6?'再看连写':'看全字连写',
    kaiProgress:`第 ${Math.max(1,Math.ceil(frame/6))} / ${letter.count} 笔`};
}
const kaiMethods = {
  openKai(e) {
    this.kaiIndex=Number(e.currentTarget.dataset.i);this.kaiMode='watch';this.kaiFrame=0;this.navigate('kaiLesson');
  },
  kaiPlay(e) {
    const single=e.currentTarget.dataset.mode==='single';
    const running=!!this.strokeTimer;stopStroke(this);
    if(running && !single){this.setData(kaiView(this));return}
    const last=kaiBank[this.kaiIndex].count*6;
    if(this.kaiFrame>=last)this.kaiFrame=0;
    const end=single?(Math.floor(this.kaiFrame/6)+1)*6:last;
    this.strokeTimer=setInterval(()=>{
      this.kaiFrame++;if(this.kaiFrame>=end)stopStroke(this);
      this.setData(kaiView(this));
    },single?135:72);
    this.setData(kaiView(this));
  },
  kaiStage(e){stopStroke(this);this.kaiMode=e.currentTarget.dataset.mode;this.setData(kaiView(this))}
};

const letterBank = [["人","大人","撇 捺","129,48 121,80 110,109 94,136 73,158 43,177|118,90 130,113 147,138 165,158 186,172 195,174","看撇和捺向两边打开。"],["大","大山","横 撇 捺","54,96 180,90|124,44 120,83 110,118 94,145 72,166 43,182|120,98 133,120 149,143 169,164 194,178","撇穿过横画，捺向右下伸展。"],["木","木头","横 竖 撇 捺","48,92 181,86|117,44 117,192|116,92 103,114 85,137 64,156 41,170|119,93 133,114 152,137 174,157 197,168","先写稳中竖，再比较撇和捺的伸展。"],["日","日子","竖 横折 横 横","74,61 75,179|74,61 157,57 157,176|75,119 151,115|75,177 157,174","横折转弯时连着写，框内上下留白相近。"],["山","山上","竖 竖折 竖","118,48 118,161|58,93 58,168 179,163|180,84 179,176","先看中间的竖，再看两边的高低。"],["田","田地","竖 横折 横 竖 横","55,55 57,184|55,55 181,49 180,182|59,114 174,111|117,56 118,178|58,182 179,178","找一找四块留白，哪两块看起来最接近？"],["林","树林","横 竖 撇 点 横 竖 撇 捺","34,90 91,84|69,49 68,190|67,89 59,105 48,123 29,143|71,103 78,109 87,120|105,87 177,80|143,44 142,191|140,88 132,107 119,129 104,148 89,163|146,90 154,109 164,127 177,144 193,158 207,163","左木末笔是点，给右木留出位置。"],["休","休息","撇 竖 横 竖 撇 捺","83,43 70,69 54,92 32,115|64,81 64,190|85,92 190,85|134,47 134,191|132,92 120,116 103,139 80,160|137,94 150,116 169,139 194,158","单人旁写窄，右木的撇向左下伸，捺向右下展开。"],["明","明天","竖 横折 横 横 撇 横折钩 横 横","40,74 41,166|40,74 93,69 93,160|42,116 89,113|42,158 93,155|118,55 118,112 114,150 103,173 91,192|118,55 182,50 181,182 178,190 162,177|120,96 178,92|119,133 177,129","左日较短，右月较长。先比两个部件底端的高低。"],["杏","杏花","横 竖 撇 捺 竖 横折 横","54,74 177,69|117,42 117,124|113,75 93,96 71,112 39,128|122,74 143,93 167,109 197,120|78,141 80,192|78,141 157,137 155,190|81,188 156,185","让上面的木舒展，下面的口对准木的竖画。"],["好","好人","撇点 撇 横 横撇 竖钩 横","75,46 61,82 44,117 62,128 84,148 99,164|96,79 85,112 72,145 56,166 36,182|28,109 98,101|111,63 179,57 165,74 143,95|143,95 144,174 142,187 126,175|97,119 199,111","女字旁末横略向上提，右边子的长横向右舒展。"],["星","星星","竖 横折 横 横 撇 横 横 竖 横","75,47 76,107|75,47 163,44 162,105|78,75 157,73|77,102 161,100|80,113 69,129 56,141|76,126 173,120|72,151 168,147|121,110 121,177|42,184 194,178","日写紧凑，生的底横放长。看看上下两部分的中心是否对齐。"]]
const breakdowns = {
 人:[[1,'撇','从上方起笔，沿左下方伸开。'],[2,'捺','看捺从撇的上段接出，再往右下舒展。']],
 大:[[1,'横','先写横，给中间穿过的撇留位置。'],[3,'撇和捺','撇从横上方起笔。捺在横下方分开，向右伸展。']],
 木:[[2,'横和竖','先横后竖，看看长竖在哪里穿过横画。'],[4,'撇和捺','两笔从交叉处附近分开，一笔向左，一笔向右。']],
 日:[[2,'外框','先竖，再横折。看看左右两竖之间有多宽。'],[4,'内横和封口','中间添短横，最后封口。比一比上下两块留白。']],
 山:[[1,'中竖','先把最高的一竖立在中间。'],[3,'左右两侧','左边一笔竖折连到底，右边写竖。看中竖从两侧之间露出来多少。']],
 田:[[2,'外框','先写左竖和横折，底部留着。'],[4,'框里的十','先横后竖，看看四个小空间各有多大。'],[5,'封口','最后一横合上底边。用手指依次点出四块留白。']],
 林:[[4,'左木','先写窄一些的木，最后一笔短短地点下，给右边腾位置。'],[8,'右木','再写右木。对照左边的点，看右边的捺能向外伸多远。']],
 休:[[2,'单人旁','先撇后竖。竖从撇的中段附近接下，左边写窄。'],[6,'右边的木','先横竖，再撇捺。留意木的左撇与单人旁之间的空白。']],
 明:[[4,'左边的日','把日写得窄一点，里面的一横分开上下两块空白。'],[8,'右边的月','撇和横折钩先搭出轮廓，再添两横。看看月比日高出、低出多少。']],
 杏:[[4,'上面的木','撇捺向两侧展开。记住木的竖画所在的位置。'],[7,'下面的口','把口写在木的下方，让口的中间对着上面的竖。']],
 好:[[3,'女字旁','先撇点，再撇。末笔向右上略提，给子留出位置。'],[6,'右边的子','先横撇，再竖钩。最后把横向右伸开，对照左右两边的宽窄。']],
 星:[[4,'上面的日','把日写得扁一些，给下方留出足够空间。'],[9,'下面的生','先撇、横、横，再竖，最后放长底横。看生的竖是否对准日的中间。']]
}

function currentWord(page) { return letterBank[page.letterIndex || 0] }
function strokeState(page) {
 const [word, , names, , tip] = currentWord(page)
 const strokes = names.split(' ')
 const frame = page.strokeFrame || 0
 const last = strokes.length * 10
 const position = Math.min(strokes.length - 1, Math.floor(frame / 10))
 const choices=letterBank.map((row,i)=>({word:row[0],i}));
 const parts = breakdowns[word].map(([end,label,cue],i)=>({label,cue,i,end}));
 const part = parts[page.partIndex || 0];
 return {word, parts, partCue:part.cue, partTitle:part.label, level:(page.letterIndex||0)<6?'入门':'进阶', basicChoices:choices.slice(0,6), advancedChoices:choices.slice(6), picker:!!page.picker, choicesForWriting:letterBank.map(row=>row[0]), showStrokeHint:!page.gridOnly, gridOnly:!!page.gridOnly, gridToggle:page.gridOnly?'回到笔顺':'只看格线',strokeImage:'/assets/lesson-'+word.charCodeAt(0)+'.png',sheetStyle:'left:-'+(frame%9)*100+'%;top:-'+Math.floor(frame/9)*100+'%;', strokeHint:frame===last?tip:'第 '+(position+1)+' / '+strokes.length+' 笔　'+strokes[position],playLabel:page.strokeTimer?'暂停跟写':frame===last?'再看一遍':frame?'继续播放':'播放笔顺'}
}
function stopStroke(page) { clearInterval(page.strokeTimer);page.strokeTimer=null }
const strokeMethods = {
 chooseWriting(){stopStroke(this);this.picker=!this.picker;this.setData(strokeState(this))},
 enterWriting(e){this.selectWriting(e);this.navigate('teachStructure')},
 partDemo(e){
   stopStroke(this);this.partIndex=Number(e.currentTarget.dataset.i);const parts=breakdowns[currentWord(this)[0]];
   this.strokeFrame=this.partIndex?parts[this.partIndex-1][0]*10:0;this.runStroke(false,parts[this.partIndex][0]*10)
 },
 selectWriting(e){this.partIndex=0;stopStroke(this);this.letterIndex=Number(e.currentTarget.dataset.i);this.picker=false;this.gridOnly=false;this.strokeFrame=0;this.setData(strokeState(this))},
 toggleGrid(){stopStroke(this);this.gridOnly=!this.gridOnly;this.setData(strokeState(this))},
 runStroke(single, segmentEnd){
   stopStroke(this);this.gridOnly=false;this.picker=false
   const last=currentWord(this)[2].split(' ').length*10
   if(this.strokeFrame>=last)this.strokeFrame=0
   const end=segmentEnd || (single?(Math.floor(this.strokeFrame/10)+1)*10:last)
   this.strokeTimer=setInterval(()=>{this.strokeFrame++;if(!segmentEnd){this.partIndex=breakdowns[currentWord(this)[0]].findIndex(part=>this.strokeFrame<=part[0]*10)}if(this.strokeFrame>=end)stopStroke(this);this.setData(strokeState(this))},110)
   this.setData(strokeState(this))
 },
 playStroke(){if(this.strokeTimer){stopStroke(this);this.setData(strokeState(this))}else this.runStroke(false)},
 oneStroke(){this.runStroke(true)},
 paperPractice(){resetPractice(this);this.structureIndex=structureLessons.findIndex(l=>l.word===currentWord(this)[0]);this.stage=1;this.navigate('structure')}
}



const speedCourses = [
 {title:'笔在空中犹豫？练「木」的落笔', steps:[
 ['木','用手指在范字上走一遍横、竖、撇、捺。写完横，笔尖要移到上方，才能写竖。','盖住范字，试写'],
 ['□','在纸上写一个木。每写完一笔，想一想下一笔落在哪里，再移笔。','打开范字核对'],
 ['木','再写一个木。这次留意横和竖的交叉处，两笔是否清楚？圈出自己移笔最顺的一处。','练完这节课']]},
 {title:'抄词总抬头？练「春风」', steps:[
 ['春风','轻声读出整个词，看清第二个字里面的两笔。记住两个字再动笔。','盖住范词，试写'],
 ['□ □','在纸上写出刚才的两个字。想不起来时，可以点“上一步”再看。','揭开两个字'],
 ['春风','逐字读回自己写的词。对照“风”，里面的撇和点都在吗？再从课本选一个熟词试一次。','练完这节课']]},
 {title:'句子写到行尾挤？练预留位置', steps:[
 ['我们一起｜去散步','在横线本上选一行当作练习区，先指一下行尾。读两组词，竖线表示停一下的位置。','开始写前四字'],
 ['我们一起　□ □ □','写完“我们一起”停笔，用前一个字的宽度估一估，后面还能放下几个字？位置不够就换行。','写完末尾三个字'],
 ['我们一起去散步','读一读“去散步”。比较“步”和前面的“一起”，看看行尾有没有突然变小，再挑一行作业试一次。','练完这节课']]}
]

const speedPhrase = '春风吹过山坡小草轻轻摇动'
const structureLessons = [
 {word:'明', phrase:'明天', cue:'在纸格里看看“日”的左上角、“月”的右下角分别靠近哪条参考线，再比较两个部件的宽窄。', check:'请孩子指一指日和月之间的空白。两个部件能一眼分开吗？'},
 {word:'河', phrase:'河水', cue:'对照格上的横向参考线，找出三点水最后一提的收笔位置，再看右边“可”的第一横从哪里起笔。', check:'看横线本上的“河”，左边三笔还能分清吗？左右两部分之间有没有挤在一起？'},
 {word:'林', phrase:'树林', cue:'看看左右两个木的竖画各在格子的什么位置。再比较左木最后一点与右木长捺的长度。', check:'离开格子后，左木的点和右木的撇还能分开吗？'}
]
structureLessons.push(...letterBank.filter(row=>!structureLessons.some(l=>l.word===row[0])).map(([word,phrase,,,cue])=>({word,phrase,cue,check:cue})))
function resetPractice(page) {
 page.round = 0
 page.started = null
 page.times = []
 page.clearWords = []
 page.demoStep = 0
 page.structureIndex = 2
 page.stage = 0
 page.observation = ''
}
function practiceView(page) {
 const lesson = structureLessons[page.structureIndex]
 const finished = page.round === 2
 const grading = !finished && page.times.length > page.round
 let comparison = ''
 if (finished) {
   const difference = page.times[0] - page.times[1]
   comparison = difference === 0 ? '两遍用时相同。' : '第二遍'+(difference>0?'少用':'多用')+Math.abs(difference/1000).toFixed(1)+' 秒。'
   comparison += page.clearWords[1] < page.clearWords[0] ? '这次清楚的字少了。圈出最难认的一个，放慢写一次。' : '请从第二行圈出一个写得清楚的字，看看哪一笔保留得好。'
 }
 const course = speedCourses[page.speedCourseIndex || 0]
 const step = course.steps[page.demoStep || 0]
 return {structureDemo:page.screen==='teachStructure',speedMenu:page.screen==='teachSpeed',speedCourse:page.screen==='speedCourse',speedDone:page.screen==='speedDone',
 speedCourseNames:speedCourses.map(item=>item.title),courseName:course.title,demoTitle:course.title,speedModel:kaiPhrases[speedPhrase.slice(0,6)+'　'+speedPhrase.slice(6)],demoModel:kaiPhrases[step[0]],demoWord:step[0],demoNote:step[1],demoButton:step[2],demoBack:page.demoStep>0,
 landing:page.screen==='landing',speed:page.screen==='speed',structure:page.screen==='structure',
 speedLine:speedPhrase.slice(0,6)+'　'+speedPhrase.slice(6), speedHeading:finished?'看看这两行字':page.round?'再写同一句':'先按平常速度写一遍',
 speedCue:page.round?'落笔前先读一小段，记住后再写。两遍都写同样的字。':'适合已能熟练写正楷的孩子。拿出横线本，抄下这十二个字。',
 running:page.started!==null, speedButton:page.started===null?'开始写':'写完了，停表',canTime:!grading&&!finished, grading,finished,
 counts:Array.from({length:13},(_,i)=>String(i)),comparison,results:page.clearWords.map((v,i)=>'第'+(i+1)+'遍　'+(page.times[i]/1000).toFixed(1)+' 秒　清楚 '+v+' / 12 字'),
 lesson, lessonWord:page.stage===2?lesson.phrase:lesson.word,lessonNames:structureLessons.map(l=>l.word),chooseWord:page.stage===0,
 structureCue:[lesson.cue,'在门店梯形格纸上临写一遍。遮住范字，再写一个，把两字的位置对一对。','换到普通横线本，写出这个词。'+lesson.check][page.stage],
 stageName:['看范字的位置','在梯形格里试写','回到作业本'][page.stage],stepButton:page.stage===0?'找到位置，开始写':'写好了，换横线本',stepAhead:page.stage<2,reviewStage:page.stage===2,observation:page.observation}
}
const practiceMethods = {
 startDemo(e){this.picker=false;this.gridOnly=false;this.strokeFrame=0;this.demoStep=0;this.navigate(e.currentTarget.dataset.page)},
 demoPrevious(){this.demoStep=Math.max(0,this.demoStep-1);this.render()},
 openSpeedCourse(e){this.speedCourseIndex=Number(e.currentTarget.dataset.i);this.demoStep=0;this.navigate('speedCourse')},
 demoNext(){
   if(this.demoStep+1<speedCourses[this.speedCourseIndex].steps.length){this.demoStep++;this.render();return}
   this.navigate('speedDone')
 },
 compareWriting(){resetPractice(this);this.navigate('speed')},
 timing(){
   if(this.round>=2 || this.times.length>this.round)return
   if(this.started===null)this.started=Date.now()
   else {this.times.push(Math.max(0,Date.now()-this.started)); this.started=null}
   this.render()
 },
 grade(e){
   if(this.times.length!==this.round+1||this.round>=2)return
   this.clearWords.push(Number(e.currentTarget.dataset.i));this.round++;this.render()
 },
 again(){resetPractice(this);this.render()},
 wordLesson(e){this.structureIndex=Number(e.currentTarget.dataset.i);this.observation='';this.render()},
 forward(){this.stage=Math.min(2,this.stage+1);this.render()},
 observeWork(e){this.observation=Number(e.currentTarget.dataset.i)?'把这一行夹上书签，下次带去请老师示范。':'圈出这个词，下次写作业时再找一次同样的偏旁。';this.render()}
}






const groups = [
 ['看字形','格线切换','放大看字','淡墨指读','遮字默写','挑选范字'],
 ['眼力挑战','辨字距','找形近字','行尾排字','比横画','找偏旁'],
 ['纸上练习','分时练习计划','一分钟练习钟','练习计数','抽作业任务','动笔准备清单'],
 ['家庭记录','练后感受','我的难字本','独立完成度','练习日历','七天小结']
]
const words = Array.from('明林校春土士木日河天王十')
const quizzes = [
 [['哪组字离得最近？','山 河　花开　白 云',['山河','花开','白云'],1],['再找一次','日出　花 开　小 草',['日出','花开','小草'],0]],
 [['找出与另外两个不同的字','未　末　未',['左','中','右'],1],['再找一次','人　人　入',['左','中','右'],2]],
 [['余下两格，放得下“去散步”吗？','□ □',['放得下','要换行'],1],['余下三格，放得下“春天”吗？','□ □ □',['放得下','要换行'],0]],
 [['哪一横较长？','土',['上横','下横'],1],['再看这个字','士',['上横','下横'],0]],
 [['哪个字带木字旁？','河　校　明',['河','校','明'],1],['哪个字带三点水？','海　林　灯',['海','林','灯'],0]]
]
const tasks=['在作业里圈出最好读的一组字。','指一指从哪个字开始行尾变挤。','写一次山河，用纸边比较两个字的下沿。','找一个左右结构的字，看看两边谁宽。']
function dates(n){return Array.from({length:n},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')})}
function familyData(){try{return api.getStorageSync('hz-family-v1')||{}}catch(e){return {}}}
function toolsView(p){
 const state=p.family, today=dates(1)[0], day=(state.days||{})[today]||{}, g=p.group||0, t=p.tool||0, n=p.step||0, word=state.word||'明';
 const v={hub:p.screen==='tools',groupPage:p.screen==='group',toolPage:p.screen==='tool',groups:groups.map(x=>x[0]),groupName:groups[g][0],titles:groups[g].slice(1),toolName:groups[g][t+1],hint:'',sample:'',style:'',opts:[],rows:[],feedback:'',next:false};if(!v.toolPage)return v;
 if(g===0){v.sample=word;v.hint=['对照格子，找字的中心。','放大看看笔画交接的位置。','选一个墨色，用指尖沿范字走一遍。','记住字形，盖住后在纸上写一次。','选一个字供本组练习使用。'][t];v.opts=[['方格','田字格','米字格'],['原大','放大','特大'],['浓墨','淡墨','浅灰'],[n%2?'揭开核对':'盖住范字'],words][t];v.style=[['box','box cross','box rice'],['s','m','l'],['m','m light','m pale']].slice(t,t+1).map(styles=>styles[n%3])[0]||'m';if(t===3&&n%2)v.sample='□'}
 if(g===1){const q=quizzes[t][n%2];[v.hint,v.sample,v.opts]=q;v.style='quiz';v.feedback=p.feedback;v.next=p.correct}
 if(g===2){switch(t){case 0:v.hint='今天留几分钟练字？';v.opts=['2 分钟','5 分钟','8 分钟'];v.rows=[['观察范字 1 分钟','临写对照 1 分钟'],['观察 1 分钟','临写 2 分钟','回作业试 2 分钟'],['观察 2 分钟','临写 3 分钟','抄短句 2 分钟','回看 1 分钟']][day.plan||0];break;
 case 1:v.hint='备好纸笔后开始，离开工具会暂停。';v.sample=p.seconds+' 秒';v.opts=[p.clock?'暂停':'开始','重置'];break;
 case 2:v.hint='每在纸上写完一遍，就记一次。';v.sample=(day.count||0)+' 遍';v.opts=['记一遍','撤销一遍'];break;
 case 3:v.hint=tasks[n];v.opts=['换个任务'];break;
 case 4:v.hint='点一下勾选，再点取消。';v.opts=['纸摆顺手','双脚放稳','握笔舒服'].map((s,i)=>((day.checks||[]).includes(i)?'✓ ':'○ ')+s);break}}
 if(g===3){switch(t){case 0:v.hint='让孩子选今天的感受。';v.opts=['轻松','一般','有点累'];v.feedback=day.mood||'';break;
 case 1:v.hint='点字加入难字本，再点可移出。';v.opts=words.map(s=>((state.hard||[]).includes(s)?'✓ ':'')+s);v.feedback='已收录 '+(state.hard||[]).length+' 字';break;
 case 2:v.hint='今天的练习，孩子能自己做到哪一步？';v.opts=['需要示范','提醒后做到','独立完成'];v.feedback=day.progress||'';break;
 case 3:v.opts=[day.signed?'撤销今日打卡':'今日打卡'];v.rows=dates(14).map(d=>d.slice(5)+'　'+(((state.days||{})[d] || {}).signed?'已打卡':'—'));break;
 case 4:{const week=dates(7).map(d=>(state.days||{})[d]||{});v.hint='最近七天的本机记录';v.rows=['打卡 '+week.filter(d=>d.signed).length+' 天','纸上练习 '+week.reduce((s,d)=>s+(d.count||0),0)+' 遍','独立完成 '+week.filter(d=>d.progress==='独立完成').length+' 天','最近感受　'+((week.find(d=>d.mood) || {}).mood||'尚未记录')];break}}}
 return v
}
function toggle(arr,x){return arr.includes(x)?arr.filter(y=>y!==x):arr.concat(x)}
const toolsMethods={
 openGroup(e){this.group=Number(e.currentTarget.dataset.i);this.tool=0;this.navigate('group')},
 openTool(e){this.tool=Number(e.currentTarget.dataset.i);this.step=0;this.feedback='';this.correct=false;this.seconds=60;this.navigate('tool')},
 stopClock(){clearInterval(this.clock);this.clock=null},onHide(){stopStroke(this);this.stopClock();this.render()},onUnload(){stopStroke(this);this.stopClock()},
 nextQuiz(){this.step++;this.correct=false;this.feedback='';this.render()},
 act(e){const i=Number(e.currentTarget.dataset.i),g=this.group,t=this.tool,n=this.step;
 if(g===1){this.correct=i===quizzes[t][n%2][3];this.feedback=this.correct?'找到了！':'再看一眼，换个答案试试。';this.render();return}
 if(g===0&&t<4){this.step=t===3?n+1:i;this.render();return}
 if(g===2&&t===3){this.step=(n+1+Math.floor(Math.random()*(tasks.length-1)))%tasks.length;this.render();return}
 if(g===2&&t===1){if(i===1){this.stopClock();this.seconds=60}else if(this.clock)this.stopClock();else{if(!this.seconds)this.seconds=60;const end=Date.now()+1000*this.seconds;this.clock=setInterval(()=>{this.seconds=Math.max(0,Math.ceil((end-Date.now())/1000));if(!this.seconds)this.stopClock();this.render()},500)}this.render();return}
 const next=JSON.parse(JSON.stringify(this.family)),days=next.days||(next.days={}),date=dates(1)[0],day=days[date]||(days[date]={});
 if(g===0)next.word=words[i];if(g===2){if(t===0)day.plan=i;if(t===2)day.count=Math.max(0,(day.count||0)+(i? -1:1));if(t===4)day.checks=toggle(day.checks||[],i)}
 if(g===3){if(t===0)day.mood=this.data.opts[i];if(t===1)next.hard=toggle(next.hard||[],words[i]);if(t===2)day.progress=this.data.opts[i];if(t===3)day.signed=!day.signed}
 try{api.setStorageSync('hz-family-v1',next);this.family=next}catch(e){api.showToast({title:'本机保存失败，请重试',icon:'none'})}this.render()
 }}


const cards = require('./cards')
const store = require('./store')
const api = typeof wx !== 'undefined' ? wx : tt
const key = 'hz-card-favorites-v2'
Page(Object.assign({},kaiMethods,toolsMethods,strokeMethods,practiceMethods,{
 data: {},
 teacher(e){api.navigateTo({url:'/teacher/watch?course='+e.currentTarget.dataset.course})},
 bookPage(e){this.bookPageIndex=Number(e.currentTarget.dataset.i);this.render()},
 bookPick(e){this.bookIndex=this.bookPageIndex*25+Number(e.currentTarget.dataset.i);this.bookStage=0;this.navigate('tianWord')},
 bookNext(){if(this.bookStage===2){this.navigate('tian');return}this.bookStage++;this.render()},
 onLoad(query = {}) {
   this.bookIndex=0;this.bookStage=0;this.bookPageIndex=0;this.strokeFrame=0;resetPractice(this); this.family=familyData(); this.ids = []
   try {const saved = api.getStorageSync(key); if (Array.isArray(saved)) this.ids = saved} catch (_) {}
   this.id = query.card === 'spacing' && query.choice === '1' ? 'tail' : query.card
   this.screen = cards.some(c => c.id === this.id) ? 'card' : 'home'
   this.id = this.screen === 'card' ? this.id : 'tail'
   if(this.screen==='home')this.screen=['speed','structure'].includes(query.lesson)?(query.lesson==='speed'?'teachSpeed':'teachStructure'):(query.lesson==='tian'?'tian':'landing')
   this.revealed = false
   this.render()
 },
 render() {
   const c = cards.find(item => item.id === this.id)
   const detail = ['card','home'].includes(this.screen)
   this.setData({trapMenu:this.screen==='trap',tianMenu:this.screen==='tian',tianWord:this.screen==='tianWord',bookPages:[23,24,25],pageNo:23+this.bookPageIndex,bookWords:workbook.slice(this.bookPageIndex*25,this.bookPageIndex*25+25),bookItem:workbook[this.bookIndex],bookShow:this.bookStage!==1,bookBlank:this.bookStage===1,bookStep:['读帖 · '+workbook[this.bookIndex].word,'合上范字，试写一次','对照教材再看一眼'][this.bookStage],bookCue:['沿上面的笔顺小字看一遍，在纸上找到第一笔的位置。','在自己的田字格本上写，看看哪一笔穿过中心线。','比较起笔位置、最长的一笔和四周留白。'][this.bookStage],bookButton:['盖住范字，自己写','揭开教材核对','回写字表选下一个'][this.bookStage],...kaiView(this),...strokeState(this),...practiceView(this),...toolsView(this),detail, menu:this.screen === 'menu', topics:this.screen === 'topics', away:!detail && this.screen!=='landing', home:this.screen === 'home', shelf:this.screen === 'shelf', storePage:this.screen === 'store', card:c, revealed:this.revealed, picture:'/assets/'+c.id+(this.revealed?'-after':'-before')+'.png', alternatives:cards.filter(item => item.id !== c.id), saved:cards.filter(item=>this.ids.includes(item.id)), empty:!this.ids.length, saveText:this.ids.includes(c.id)?'已收藏 · 取消收藏':'收藏这张卡', revealText:this.revealed?'再看原样':'看看怎么改', caption:this.revealed?c.result:c.hint, storeInfo:store, hasContact:Boolean(store.phone || store.address || store.hours), ask:'“'+c.ask+'”'})
 },
 navigate(screen){stopStroke(this);this.stopClock();this.screen=screen; this.render(); api.pageScrollTo({scrollTop:0,duration:0})},
 pick(e){this.id=e.currentTarget.dataset.id; this.revealed=false; this.navigate('card')},
 tab(e){const target=e.currentTarget.dataset.page; if(target==='home'){this.id='tail';this.revealed=false}this.navigate(target)},
 reveal(){this.revealed=!this.revealed;this.render()},
 save(){const next=this.ids.includes(this.id)?this.ids.filter(id=>id!==this.id):this.ids.concat(this.id);try{api.setStorageSync(key,next);this.ids=next;this.render();api.showToast({title:next.includes(this.id)?'已存入本机卡夹':'已取消收藏',icon:'none'})}catch(_){api.showToast({title:'未能保存，可截图留存',icon:'none'})}},
 call(){if(store.phone)api.makePhoneCall({phoneNumber:store.phone})},
 onShareAppMessage(){const path='pages/main/index',query='card='+this.id;return {title:this.data.card.title,path:typeof wx!=='undefined'?'/'+path+'?'+query:path,query,imageUrl:this.data.picture}}
}))





