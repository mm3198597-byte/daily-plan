(function () {
  var V = [
    ['be','was / were','been','是'],['have','had','had','有'],['do','did','done','做'],['go','went','gone','去'],
    ['come','came','come','来'],['get','got','got / gotten','得到'],['make','made','made','做、使'],['take','took','taken','拿'],
    ['give','gave','given','给'],['see','saw','seen','看见'],['know','knew','known','知道'],['think','thought','thought','想'],
    ['say','said','said','说'],['tell','told','told','告诉'],['speak','spoke','spoken','说'],['eat','ate','eaten','吃'],
    ['drink','drank','drunk','喝'],['buy','bought','bought','买'],['bring','brought','brought','带来'],['teach','taught','taught','教'],
    ['catch','caught','caught','抓住'],['find','found','found','找到'],['feel','felt','felt','感觉'],['keep','kept','kept','保持'],
    ['sleep','slept','slept','睡觉'],['leave','left','left','离开'],['meet','met','met','遇见'],['send','sent','sent','发送'],
    ['spend','spent','spent','花费'],['build','built','built','建造'],['lose','lost','lost','丢失'],['pay','paid','paid','付钱'],
    ['sell','sold','sold','卖'],['sit','sat','sat','坐'],['stand','stood','stood','站'],['understand','understood','understood','理解'],
    ['hear','heard','heard','听见'],['hold','held','held','握住'],['read','read','read','读'],['put','put','put','放'],
    ['cut','cut','cut','切'],['let','let','let','让'],['hit','hit','hit','打'],['cost','cost','cost','价钱是'],
    ['set','set','set','设置'],['shut','shut','shut','关闭'],['hurt','hurt','hurt','伤害'],['mean','meant','meant','意思是'],
    ['lend','lent','lent','借出'],['begin','began','begun','开始'],['swim','swam','swum','游泳'],['sing','sang','sung','唱'],
    ['ring','rang','rung','响'],['run','ran','run','跑'],['become','became','become','变成'],['write','wrote','written','写'],
    ['drive','drove','driven','开车'],['ride','rode','ridden','骑'],['break','broke','broken','打破'],['choose','chose','chosen','选择'],
    ['forget','forgot','forgotten','忘记'],['fly','flew','flown','飞'],['draw','drew','drawn','画'],['grow','grew','grown','生长'],
    ['throw','threw','thrown','扔'],['wear','wore','worn','穿'],['fall','fell','fallen','落下'],['show','showed','shown','给看'],
    ['win','won','won','赢'],['lie','lay','lain','躺'],['lay','laid','laid','放置']
  ];
  function cell(shown, spoken) {
    return '<td class="say" data-say="' + spoken.replace(/"/g, '') + '">' + shown + '</td>';
  }
  var rows = V.map(function (v) {
    var past = v[1].replace(' / ', ' or ');
    var pp = v[2].replace(' / ', ' or ');
    return '<tr>' + cell('<b>' + v[0] + '</b>', v[0]) + cell(v[1], past) + cell(v[2], pp) + '<td>' + v[3] + '</td></tr>';
  }).join('');
  LESSONS.push({id:'irregular', part:'第7部分 动词形式与句型', title:'53. 不规则动词表', body:`
<p>最常用的动词偏偏不规则。点格子里的英文就能听。read 的过去式拼写仍是 read，读音像 red。</p>
<div class="note">
<p>① 三个一样：put，cut，let，set，shut，cost，hurt。<br>
② 后两个一样：buy bought bought，think thought，make made。<br>
③ 头尾一样：come came come，run ran run。<br>
④ 三个都不同：go went gone，eat ate eaten，see saw seen。</p>
<p>lie 躺，lay，lain，lying。lay 放置，laid，laid，laying。不要和 lie 撒谎（lied，lied）混在一起。</p>
<p>否定和疑问里，这些过去式都回到原形：didn't go，didn't see。完成时用第三列：have gone，have seen。</p>
</div>
<table data-speak="words">
<tr><th>原形</th><th>过去式</th><th>过去分词</th><th>中文</th></tr>
` + rows + `
</table>
<quiz q="go 的过去分词？" opts="went|gone|goed" ans="1" why="go，went，gone。" en="gone"/>
<quiz q="I ___ a phone last week." opts="buy|bought|boughted" ans="1" why="last week 用过去式 bought。" en="I bought a phone last week."/>
<quiz q="Have you ___ it?" opts="saw|seen|see" ans="1" why="have + seen。" en="Have you seen it?"/>
<quiz q="躺在床上的过去式？" opts="laid|lay|lied" ans="1" why="lie 躺的过去式是 lay。放置才是 laid。" en="lay"/>
`});
})();

LESSONS.push({id:'todo', part:'第7部分 动词形式与句型', title:'54. 不定式 to do', body:`
<p>一个简单句只有一个限定动词。再出现的动词往往变成 to do 或 doing。</p>
<div class="note">
<p>to do 常见位置：<br>
① 某些动词后：I want to go.<br>
② 目的，「为了」：I came to see you.<br>
③ it 作形式主语：It is easy to learn.<br>
④ 名词后面：I have work to do.<br>
⑤ 疑问词后面：I don't know what to do.</p>
<p>常接 to do 的动词：want，would like，hope，plan，decide，need，learn，agree，promise，refuse，offer，afford，expect，choose。</p>
<p>不加 to 的情况：情态动词后 can go；let / make / have + 人 + 原形；see / hear / watch + 人 + 原形（看见或听见全过程）。</p>
<p>否定是 not to do：He told me not to worry.</p>
</div>
<ex en="I want to learn English." zh="我想学英语。"/>
<ex en="She went out to buy milk." zh="她出去买牛奶。" tip="to buy 表示目的"/>
<ex en="It is important to drink water." zh="喝水很重要。"/>
<ex en="Let me think." zh="让我想想。" tip="let 后面不加 to"/>
<ex en="He told me not to wait." zh="他叫我别等。"/>
<quiz q="I hope ___ you again." opts="see|to see|seeing" ans="1" why="hope 接 to do。" en="I hope to see you again."/>
<quiz q="Let him ___." opts="to come|come|comes" ans="1" why="let 后面原形。" en="Let him come."/>
<quiz q="叫我别去？" opts="tell me not to go|tell me to not go|tell me don't go" ans="0" why="not 放在 to 前面。" en="Tell me not to go."/>
`});

LESSONS.push({id:'doing', part:'第7部分 动词形式与句型', title:'55. 动名词 doing', body:`
<div class="note">
<p>动词加 ing，可以当名词：Swimming is fun. I like reading.</p>
<p>介词后面的动词用 ing：good at cooking，thank you for coming，before leaving，look forward to hearing from you。这里的 to 是介词。</p>
<p>常接 doing 的动词：enjoy，finish，mind，keep，practice，suggest，avoid，miss，imagine，consider，deny，risk，can't help。</p>
<p>意思会变的几对：<br>
stop to rest 停下来去休息。stop smoking 把烟戒了。<br>
remember to lock 记得要锁（还没锁）。remember locking 记得锁过。<br>
forget 同样：to do 还没做，doing 做过。<br>
try to do 努力做成。try doing 试着做做看。<br>
regret to say 遗憾地要说。regret doing 后悔做过。</p>
<p>like，love，start，begin 后面 to do 或 doing 常常都可以。</p>
</div>
<ex en="I enjoy listening to music." zh="我喜欢听音乐。"/>
<ex en="Have you finished writing?" zh="你写完了吗？"/>
<ex en="Thank you for coming." zh="谢谢你来。"/>
<ex en="I'm looking forward to hearing from you." zh="期待你的回复。" tip="to 是介词"/>
<ex en="Remember to lock the door." zh="记得锁门。"/>
<quiz q="Do you mind ___ the window?" opts="open|to open|opening" ans="2" why="mind 接 doing。" en="Do you mind opening the window?"/>
<quiz q="戒烟？" opts="stop to smoke|stop smoking" ans="1" why="停止正在做的事，stop doing。" en="stop smoking"/>
<quiz q="look forward to 后面？" opts="hear|hearing|to hear" ans="1" why="这个 to 是介词。" en="look forward to hearing"/>
`});

LESSONS.push({id:'verbpat', part:'第7部分 动词形式与句型', title:'56. to do 还是 doing', body:`
<p>没有一条万能公式。按动词记，比临时猜快。这一课把最常见的分成两列。</p>
<div class="note">
<table>
<tr><th>接 to do</th><th>接 doing</th></tr>
<tr><td>want，hope，plan，decide</td><td>enjoy，finish，mind，keep</td></tr>
<tr><td>agree，promise，refuse，offer</td><td>avoid，suggest，practice，miss</td></tr>
<tr><td>expect，afford，learn，choose</td><td>consider，imagine，risk，deny</td></tr>
</table>
<p>介词后一律 doing。不定式可以表示目的，动名词更像一件事的名字。</p>
<p>看到 stop，remember，forget，try，regret，先问：事情做了没有？还没做，多半 to do；已经做了或正在做，多半 doing。try 是例外方向：try to do 是努力，try doing 是试验。</p>
</div>
<ex en="We decided to leave early." zh="我们决定早点走。"/>
<ex en="She avoided answering the question." zh="她避开了那个问题。"/>
<ex en="He stopped to drink some water." zh="他停下来喝了点水。" tip="停下手头的事，去喝水"/>
<ex en="I regret saying that." zh="我后悔说了那句话。"/>
<quiz q="She refused ___." opts="to help|helping|help" ans="0" why="refuse 接 to do。" en="She refused to help."/>
<quiz q="Keep ___." opts="to try|trying|try" ans="1" why="keep doing 继续做。" en="Keep trying."/>
<quiz q="努力赶上？" opts="try to catch up|try catching" ans="0" why="努力做成用 try to do。" en="try to catch up"/>
`});

LESSONS.push({id:'verbpat2', part:'第7部分 动词形式与句型', title:'57. 动词后面接人和动作', body:`
<div class="note">
<p>有些动词要先说人，再说那个人做的事。</p>
<p>人 + to do：ask，tell，want，expect，invite，encourage，allow，warn，teach，advise，remind。<br>
She asked me to wait. I want you to be honest. They allowed us to leave.</p>
<p>否定：ask me not to go. not 在 to 前。</p>
<p>人 + 原形（没有 to）：let，make，have（让某人做）。感官动词 see，hear，watch，notice 看见全过程时也用原形：I saw him leave.<br>
看见正在进行的一段，用 ing：I saw him leaving.</p>
<p>help 两种都常见：help me do，help me to do。</p>
</div>
<ex en="My boss asked me to call the client." zh="老板让我给客户打电话。"/>
<ex en="She told me not to be late." zh="她叫我别迟到。"/>
<ex en="I saw her cross the street." zh="我看见她过了马路。" tip="全过程，用原形"/>
<ex en="Can you help me carry this?" zh="你能帮我搬这个吗？"/>
<quiz q="want 的句型？" opts="want me go|want me to go|want that I go" ans="1" why="want somebody to do。" en="I want you to go."/>
<quiz q="make 的句型？" opts="make me to laugh|make me laugh" ans="1" why="make somebody do，没有 to。" en="It made me laugh."/>
<quiz q="警告他别碰？" opts="warn him not to touch it|warn him to not touch it" ans="0" why="not to do。" en="Warn him not to touch it."/>
`});

LESSONS.push({id:'causative', part:'第7部分 动词形式与句型', title:'58. 使役：make、let、have、get', body:`
<div class="note">
<p>让某人做某事：</p>
<p>make somebody do 迫使，或致使。The news made her cry.<br>
let somebody do 允许。Let me try.<br>
have somebody do 安排某人做。I'll have my assistant call you.<br>
get somebody to do 说服、设法让某人做。注意有 to。I got him to apologize.</p>
<p>让某事被做（自己不一定动手）：have / get something done。<br>
I had my hair cut. 我理发了。<br>
I got my phone repaired. 我把手机拿去修了。<br>
否定：I didn't have my hair cut. Don't let him go.</p>
</div>
<pair y="Let him go." n="Don't let him go." zh="让他走。"/>
<ex en="She made me laugh." zh="她把我逗笑了。"/>
<ex en="I got my brother to help me." zh="我让哥哥来帮我了。" tip="get 后面有 to"/>
<ex en="We had the windows cleaned." zh="我们请人擦了窗。"/>
<ex en="Where did you get your hair cut?" zh="你在哪儿理的发？"/>
<quiz q="get 某人做某事？" opts="get him do it|get him to do it" ans="1" why="get somebody to do。" en="get him to do it"/>
<quiz q="have 某人做某事？" opts="have him to do it|have him do it" ans="1" why="have somebody do，没有 to。" en="have him do it"/>
<quiz q="请人修好了车？" opts="I had my car repair.|I had my car repaired." ans="1" why="have something done，用过去分词。" en="I had my car repaired."/>
`});

LESSONS.push({id:'participle', part:'第7部分 动词形式与句型', title:'59. 分词当形容词', body:`
<div class="note">
<p>ing 常表示「令人…」或主动、正在。ed（或不规则过去分词）常表示「感到…」或被动、完成。</p>
<table>
<tr><th>令人…</th><th>人感到…</th></tr>
<tr><td>interesting</td><td>interested</td></tr>
<tr><td>boring</td><td>bored</td></tr>
<tr><td>exciting</td><td>excited</td></tr>
<tr><td>tiring</td><td>tired</td></tr>
<tr><td>surprising</td><td>surprised</td></tr>
</table>
<p>The movie is boring. I am bored.<br>
I am boring 的意思是「我这个人很无聊」，不是「我觉得无聊」。</p>
<p>修饰名词：a sleeping baby 正在睡的宝宝。a broken window 破了的窗。<br>
the girl wearing red 穿红衣服的女孩。the book written by Lu Xun 鲁迅写的书。</p>
</div>
<ex en="This book is interesting." zh="这本书有趣。"/>
<ex en="I'm interested in history." zh="我对历史感兴趣。"/>
<ex en="I am tired after work." zh="下班后我很累。"/>
<ex en="Do you know the girl standing over there?" zh="你认识站在那边的女孩吗？"/>
<quiz q="消息令人兴奋？" opts="The news is exciting.|The news is excited." ans="0" why="事物用 ing。" en="The news is exciting."/>
<quiz q="我对音乐感兴趣。" opts="I'm interesting in music.|I'm interested in music." ans="1" why="人感到用 ed。be interested in。" en="I'm interested in music."/>
<quiz q="一扇破窗？" opts="a breaking window|a broken window" ans="1" why="被打破，用过去分词。" en="a broken window"/>
`});
