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
  LESSONS.push({id:'irregular', part:'第4部分 动词进阶', title:'30. 不规则动词表（必背）', body:`
<p>最常用的动词偏偏不规则。点格子里的英文就能听。read 的过去式拼写仍是 read，读音像 red。</p>
<div class="note">
<p>① 三个一样：put，cut，let，set，shut，cost，hurt。<br>
② 后两个一样：buy bought bought，think thought，make made。<br>
③ 头尾一样：come came come，run ran run。<br>
④ 三个都不同：go went gone，eat ate eaten，see saw seen。</p>
<p>lie 躺，lay，lain，lying。lay 放置，laid，laid，laying。不要和 lie 撒谎（lied，lied）混在一起。</p>
<p>否定和疑问里，这些过去式都回到原形：didn't go，didn't see。完成时用第三列：have gone，have seen。</p>
</div>
<h3>慢慢讲</h3>
<p>不规则动词是不能靠加 ed 变成过去式的动词。过去式用来说明昨天或以前。过去分词用在 have / has 后面，也用在被动里。被动是「被做」。</p>
<p>表上有三列。第一列是原形，字典里的样子。第二列是过去式。第三列是过去分词。点格子里的英文就能听。read 三列拼写一样，过去式的读音像 red。</p>
<p>否定和疑问不把第二列留在句子里。didn't 或 did 一出来，动词回到第一列。I went home. 我回家了。I didn't go home. 我没回家。go 是原形，不是 went。</p>
<p>完成时用第三列。I have gone. 不要写成 I have went. have 是助手，助手后面跟的是过去分词。</p>
<p>有的三列都一样：put，cut，let。有的后两列一样：buy，bought，bought。有的头尾一样：come，came，come。有的三列都不同：go，went，gone。</p>
<p>lie 有三个，不要混。躺下：lie，lay，lain。放置：lay，laid，laid。撒谎：lie，lied，lied。黄框里这三行要抄。</p>
<h3>跟着做一遍</h3>
<p>拿 go。昨天：I went. 用第二列 went。</p>
<p>没去：I didn't go. didn't 后面回到第一列 go。</p>
<p>已经去了：I have gone. have 后面用第三列 gone。</p>
<p>疑问：Did you go? did 后面也是 go，不说 Did you went.</p>
<ex en="I have gone home." zh="我已经回家了。" tip="have 后面用 gone，不用 went"/>
<div class="warn"><p>❌ I have went home. went 是过去式，不能放在 have 后面。<br>✅ I have gone home. 第三列才是 gone。</p></div>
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

LESSONS.push({id:'todo', part:'第4部分 动词进阶', title:'31. 动词不定式：to + 动词原形', body:`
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

<h3>慢慢讲</h3>
<p>一个简单句里，真正当队长的动词通常只有一个。这个队长叫限定动词，它会变时态，也会跟着人称变。后面再要一个动作，常常变成 to do。to do 叫不定式。不定就是它不再自己变时态，前面加一个 to，动词用原形。</p>
<p>to do 常站在这些地方。某些动词后面：I want to go. 我想去。表示目的，也就是「为了」：I came to see you. 我来是为了见你。名词后面：I have work to do. 我有工作要做。疑问词后面：I don't know what to do. 我不知道做什么。</p>
<p>还有一种叫形式主语。真正的主语 to do 太长，就先用 It 占着位子。It is easy to learn. 学起来很容易。真正要说的是 to learn 这件事。It 只是占位。</p>
<p>这些动词后面习惯接 to do：want，would like，hope，plan，decide，need，learn，agree，promise，refuse，offer，afford，expect，choose。hope 是希望，后面是 to do，不是 hope doing。</p>
<p>有的地方不加 to。情态动词后面直接用原形：can go，不说 can to go。let、make、have 是「让某人做」，人后面也是原形：Let me think. Make me laugh. 看见或听见全过程，see、hear、watch 后面也用原形：I saw him leave. 我看见他离开了，从头到尾都看见了。</p>
<p>make 有一个考试要单独记的变化。主动句里没有 to：They made me wait. 他们让我等。变成被动，人变成主语，make 就要加 to：I was made to wait. 我被迫等着。主动没有 to，被动是 be made to。</p>
<p>let 的被动很少说 be let to。要说「被允许」，常用 be allowed to。I was allowed to leave. 我被允许离开。</p>
<p>否定是 not to do。not 放在 to 前面。He told me not to worry. 他叫我别担心。不要说 to not worry，也不要说 don't to worry。</p>
<h3>跟着做一遍</h3>
<p>我们做一句：他叫我别等。叫某人做，是 tell somebody to do。别，把 not 放在 to 前面。等是 wait。</p>
<ex en="He told me not to wait." zh="他叫我别等。" tip="not 在 to 的前面"/>
<div class="warn">❌ They made me to wait.<br>✅ They made me wait. 被动则说 I was made to wait.<br>主动的 make 后面没有 to。变成被动，才要 be made to。</div>
<quiz q="我被迫早起。被动。" opts="I was made to get up early.|I was made get up early.|I was made getting up early." ans="0" why="主动 make me get up，没有 to。被动要加 to：was made to get up。" en="I was made to get up early."/>
<quiz q="我来是为了见你。表示目的。" opts="I came to see you.|I came for see you.|I came seeing you." ans="0" why="为了做某事，用 to do。" en="I came to see you."/>
<quiz q="叫他别迟到。" opts="Tell him not to be late.|Tell him to not be late.|Tell him don't be late." ans="0" why="not 放在 to 前面：not to be late。" en="Tell him not to be late."/>
<quiz q="I hope ___ you again." opts="see|to see|seeing" ans="1" why="hope 接 to do。" en="I hope to see you again."/>
<quiz q="Let him ___." opts="to come|come|comes" ans="1" why="let 后面原形。" en="Let him come."/>
<quiz q="叫我别去？" opts="tell me not to go|tell me to not go|tell me don't go" ans="0" why="not 放在 to 前面。" en="Tell me not to go."/>
<h3>疑问词加上 to do</h3>
<div class="note">
<p>what / how / where / when / which / who + to do，等于「疑问词 + 主语 + should + 动词原形」的短说法。</p>
<p>I don’t know what to do. = I don’t know what I should do.</p>
<p>why 一般不说 why to do。说 why I should do it，或 why do it。</p>
<p>to 后面是动词原形，不是 doing，也不是过去式。</p>
</div>
<h3>慢慢讲</h3>
<p>不定式是 to 加上动词原形。原形是字典里的样子。疑问词是 what、how、where 这种问消息的词。两个接在一起，可以变成名词一样的一块，放在动词后面。</p>
<p>I don’t know what to do. 我不知道做什么。它的完整说法是 I don’t know what I should do. should 是「应该」。短说法把 I should 收进 to do 里。to do 就是「要做的那件事」。</p>
<p>how to 是怎么做。where to 是去哪里。when to 是什么时候做。which to 是做哪一个。who to 是问谁。She taught me how to swim. 她教我怎么游泳。</p>
<p>为什么可以缩短？因为听的人已经知道是谁该做。I don’t know what to do 里，做事的人就是 I。如果做事的人换了，就不能省。I don’t know what he should do. 他和我不是同一个人，要写出 he should。</p>
<p>why 很少说 why to do。问为什么，说 I don’t know why I should go. 或者 Why go? 为什么要去？why 后面直接加原形，是另一句口头说法，不是 why to。</p>
<h3>跟着做一遍</h3>
<p>我们拆 I don’t know what to do.</p>
<p>I don’t know：我不知道。</p>
<p>what：什么事。</p>
<p>to do：要做。do 是原形。</p>
<p>整句就是 I don’t know what I should do. 不要写成 what to doing，也不要写成 what doing。</p>
<ex en="I do not know what to do." zh="我不知道该做什么。" tip="等于 what I should do"/>
<div class="warn"><p>❌ She taught me how to swimming. to 后面要用原形 swim。<br>✅ She taught me how to swim.</p></div>
<quiz q="我不知道问谁。" opts="I do not know who to ask.|I do not know who to asking.|I do not know who ask." ans="0" why="疑问词加 to，再加原形。" en="I do not know who to ask."/>
<quiz q="why 的常见写法？" opts="I do not know why to go.|I do not know why I should go." ans="1" why="why 一般不接 to do，把人和 should 写出来。" en="I do not know why I should go."/>
<quiz q="what to do 的完整意思？" opts="what I did|what I should do|what doing" ans="1" why="to do 里含着「应该做」。" en="what I should do"/>

<h3>too…to 和 enough to</h3>
<div class="note">
<p>too + 形容词或副词 + to do：太……以至于不能做。The box is too heavy to carry. 箱子太重，搬不动。</p>
<p>它等于 so...that...can’t。The box is so heavy that I can’t carry it.</p>
<p>形容词 + enough + to do：足够……可以做。enough 放在形容词后面。old enough。放在名词前面：enough time。</p>
<p>to 后面是原形。不要写成 to carrying。</p>
</div>
<h3>慢慢讲</h3>
<p>too 是太。enough 是足够。它们后面接 to do，就把结果说出来了。to do 是不定式，to 加原形，表示「去做某事」。</p>
<p>too...to 的结果是「不能」。The boy is too young to go to school. 男孩太小，还不能上学。too young 是太小。to go 是去上学这件事，做不到。</p>
<p>为什么是否定的结果，句子里却没有 not？因为 too...to 这套结构自己带「不能」。不要再写 can’t，也不要把 to 写成 not to。学校语法里 too young to go 已经是不能去。</p>
<p>它和 so...that 是同一件事的两种说法。so heavy that I can’t carry it 把「不能」写出来了。too heavy to carry 把「不能」藏在 too...to 里。that 那一课讲 so...that。这里先会互相改。</p>
<p>enough 是够了，结果是「能够」。enough 的位置要记。形容词后面：tall enough 够高。名词前面：enough money 够多的钱。不说 enough tall，也不说 money enough（考试里形容词的 enough 必须在后）。</p>
<p>She is old enough to go to school. 她年纪够大，可以上学。和 too young to go 正好相反。</p>
<h3>跟着做一遍</h3>
<p>我们拆 The box is too heavy to carry.</p>
<p>The box is heavy：箱子重。这是本来的样子。</p>
<p>too：太。放在 heavy 前面。</p>
<p>to carry：去搬。carry 是原形。没有写出谁搬，常常就是说话的人搬不了。</p>
<p>整句：箱子太重，搬不动。等于 The box is so heavy that I can’t carry it.</p>
<ex en="The box is too heavy to carry." zh="这箱子太重，搬不动。" tip="too...to 里已经有不能"/>
<div class="warn"><p>❌ He is enough old to drive. enough 不能放在形容词 old 前面。<br>✅ He is old enough to drive. 他够大了，可以开车。</p></div>
<quiz q="水太烫，不能喝。" opts="The water is too hot to drink.|The water is too hot to drinking.|The water is hot enough to drink." ans="0" why="不能喝，用 too...to，to 后面是原形 drink。hot enough 是够热、可以喝。" en="The water is too hot to drink."/>
<quiz q="够高，能够到。" opts="tall enough to reach|enough tall to reach|too tall to reach" ans="0" why="enough 在形容词后面。too...to 是不能。" en="tall enough to reach"/>
<quiz q="too heavy to carry 等于哪句？" opts="so heavy that I can carry it|so heavy that I cannot carry it" ans="1" why="too...to 等于 so...that 加上不能。" en="so heavy that I cannot carry it"/>

<h3>更早的事：to have done</h3>
<div class="note">
<p>to have + 过去分词：不定式里的动作，比句子里的主要动词更早。She seems to have left. 她似乎已经走了。走，发生在「似乎」之前。</p>
<p>高兴、后悔、声称，也常用它。I am glad to have met you. 见到你我真高兴，见面已经发生了。He claimed to have finished. 他声称已经做完了。</p>
<p>to have done 不是 have to do。have to do 是不得不。to have done 是「已经做了」放进 to 里面。</p>
</div>
<p>不定式是 to 加动词。普通的 to do，两件事时间差不多。I hope to see you. 希望和见面都在将来，或还没发生。如果见面已经过去，to 里面要用完成的样子：to have seen。</p>
<p>过去分词是动词的完成样子。leave 的过去分词是 left。She seems to have left. seem 是现在看来。left 是已经离开。所以是：现在看起来，她已经走了。</p>
<p>抱歉和高兴也一样。I am sorry to have kept you waiting. 对不起，让你久等了。久等发生在道歉之前。</p>
<ex en="She seems to have left." zh="她似乎已经离开了。" tip="离开比 seem 更早"/>
<ex en="I am glad to have met you." zh="见到你我真高兴。"/>
<div class="warn"><p>❌ She seems to left. to 后面不能直接贴过去式。<br>✅ She seems to have left. 更早的动作用 to have 加过去分词。</p></div>
<quiz q="他好像已经吃过了。" opts="He seems to have eaten.|He seems to ate.|He seems to eaten." ans="0" why="更早的事：to have 加过去分词 eaten。" en="He seems to have eaten."/>
<quiz q="to have done 是什么意思？" opts="不得不做|已经做了，比主要动词更早|正要做" ans="1" why="have to do 才是不得不。to have done 是已经发生的不定式。" en="She seems to have left."/>

<h3>被做：to be done</h3>
<div class="note">
<p>to be + 过去分词：不定式是被动的。主语是被做的一方。She hopes to be invited. 她希望被邀请。邀请的人不是她自己。</p>
<p>to do 是自己做。to be done 是被别人做。I want to tell the story. 我想讲这个故事。I want to be told the story. 我想听别人讲。</p>
<p>to 后面先是 be，再是过去分词。不说 to invited，也不说 to be invite。</p>
</div>
<p>希望、想、期待，后面常接 to。如果这件事落在自己身上，是别人做给你的，就用 to be done。invite 的过去分词是 invited。She hopes to be invited. 她希望得到邀请。</p>
<p>和 to have done 可以叠在一起，表示更早并且是被做的。He is said to have been hurt. 据说他受伤了。受伤在「据说」之前，而且他是被伤到的。这一句先认识。日常先把 to be done 说熟。</p>
<ex en="She hopes to be invited." zh="她希望被邀请。"/>
<ex en="The work needs to be finished today." zh="这工作需要今天做完。" tip="工作是被做完的"/>
<div class="warn"><p>❌ She hopes to invite. 这句是她去邀请别人。<br>✅ She hopes to be invited. 她希望别人邀请她。</p></div>
<quiz q="他想被选上。" opts="He wants to choose.|He wants to be chosen.|He wants to be choose." ans="1" why="被选上，用 to be 加过去分词 chosen。" en="He wants to be chosen."/>
<quiz q="to be done 里，done 是什么？" opts="原形|过去分词|ing" ans="1" why="be 后面是过去分词，表示被做。" en="to be invited"/>
`});

LESSONS.push({id:'doing', part:'第4部分 动词进阶', title:'32. 动名词：动词-ing 当名词用', body:`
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

<h3>慢慢讲</h3>
<p>动词加 ing，有时不当「正在做」，而当一件事的名字。这就叫动名词。动名词还是 ing 的样子，可是用法像名词。Swimming is fun. 游泳很好玩。swimming 是这件事，当主语。</p>
<p>介词后面如果还要接动词，就用 ing。介词是 at、for、before、to 这种小词。good at cooking 擅长做饭。thank you for coming 谢谢你来。before leaving 离开之前。</p>
<p>look forward to 里面的 to 是介词，不是不定式的 to。所以后面用 hearing，不说 look forward to hear。I'm looking forward to hearing from you. 我期待你的回信。</p>
<p>这些动词后面习惯接 doing：enjoy 享受，finish 做完，mind 介意，keep 继续，practice 练习，suggest 建议，avoid 避开，miss 想念，imagine 想象，consider 考虑，can't help 忍不住。Do you mind opening the window? 你介意开窗吗？</p>
<p>有几对意思会变，要问：事情做了没有？</p>
<p>stop to rest：停下来，为了去休息。to rest 是目的。stop smoking：把抽烟这件事停掉，也就是戒烟。smoking 是被停掉的那件事。</p>
<p>remember to lock：记得要去锁，还没锁。remember locking：记得已经锁过了。forget 也一样。forget to lock 忘了去锁。forget locking 忘了自己锁过。日常里「忘了做过」不如 remember doing 常见，可是考试会放在一起考。</p>
<p>try to do：努力把事情做成。try doing：试着做做看，换个办法试试。I tried to open the door. 我努力开门。I tried knocking. 我试着敲了敲。</p>
<p>regret to say：遗憾地要告诉你，话还没说完，正要说。regret doing：后悔做过的事。I regret saying that. 我后悔说了那句话。</p>
<p>like、love、start、begin 后面，to do 或 doing 常常都可以。I like reading. I like to read. 这两句日常都能用。</p>
<h3>跟着做一遍</h3>
<p>我们做一句：谢谢你来帮我。谢谢你，是 thank you。for 是介词。后面的动词用 ing。来是 coming。帮我可以先不加大句子，就说谢谢你来。</p>
<ex en="Thank you for coming." zh="谢谢你来。" tip="for 是介词，后面用 coming"/>
<div class="warn">❌ I look forward to see you.<br>✅ I look forward to seeing you.<br>这里的 to 是介词。介词后面的动词用 ing。</div>
<quiz q="戒烟，把抽烟停掉。" opts="stop smoking|stop to smoke|stop smoke" ans="0" why="停掉正在做的事，用 stop doing。stop to do 是停下来去做另一件事。" en="stop smoking"/>
<quiz q="记得要锁门，还没锁。" opts="Remember to lock the door.|Remember locking the door.|Remember lock the door." ans="0" why="还没做，用 remember to do。" en="Remember to lock the door."/>
<quiz q="你介意等一下吗？" opts="Do you mind waiting?|Do you mind to wait?|Do you mind wait?" ans="0" why="mind 后面接 doing。" en="Do you mind waiting?"/>
<quiz q="Do you mind ___ the window?" opts="open|to open|opening" ans="2" why="mind 接 doing。" en="Do you mind opening the window?"/>
<quiz q="戒烟？" opts="stop to smoke|stop smoking" ans="1" why="停止正在做的事，stop doing。" en="stop smoking"/>
<quiz q="look forward to 后面？" opts="hear|hearing|to hear" ans="1" why="这个 to 是介词。" en="look forward to hearing"/>
<h3>to do 还是 doing</h3>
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

<h3>慢慢讲</h3>
<p>没有一条公式能管住所有动词。看到一个新动词，先按它自己的习惯记。这一课把最常见的分成两列，是为了少猜。</p>
<p>接 to do 的，多半是你对以后的打算：want 想要，hope 希望，plan 计划，decide 决定，agree 同意，promise 答应，refuse 拒绝，offer 主动提出，expect 预计，afford 负担得起，learn 学习，choose 选择。She decided to leave. 她决定离开。</p>
<p>接 doing 的，多半是把这件事当成一个整体：enjoy 喜欢做，finish 做完，mind 介意，keep 继续，avoid 避开，suggest 建议，practice 练习，miss 怀念，consider 考虑，imagine 想象，risk 冒险，deny 否认。He finished writing. 他写完了。</p>
<p>介词后面一律 doing。介词是 in、on、at、for、about、without 这类小词。without saying a word 一句话也没说。She left without saying goodbye.</p>
<p>to do 还可以表示目的，就是「为了去做」。动名词更像这件事的名字。Swimming is good exercise. 游泳是好运动。</p>
<p>看到 stop、remember、forget、try、regret，先问一句：事情做了没有？还没做，多半用 to do。已经做了，或者正在做，多半用 doing。</p>
<p>try 的方向要单独记。try to do 是努力做成，常常还没做成。try doing 是试一试这个办法。不要看到 try 就一律写 to。做题时把动词和它后面的 to 或 ing 当成一组来记。</p>
<p>记的时候可以配一句自己的生活。I want to sleep. 我想睡。I enjoy sleeping. 我喜欢睡觉这件事。want 走 to，enjoy 走 ing。</p>
<h3>跟着做一遍</h3>
<p>我们做一句：她拒绝帮忙。拒绝是 refuse。refuse 在 to do 那一列。帮忙是 help。中间加 to。</p>
<ex en="She refused to help." zh="她拒绝帮忙。" tip="refuse 后面是 to do"/>
<div class="warn">❌ He enjoys to play football.<br>✅ He enjoys playing football.<br>enjoy 后面接 doing，不接 to do。</div>
<quiz q="我们决定早点离开。" opts="We decided to leave early.|We decided leaving early.|We decided leave early." ans="0" why="decide 后面接 to do。" en="We decided to leave early."/>
<quiz q="继续试。keep 后面？" opts="Keep trying.|Keep to try.|Keep try." ans="0" why="keep doing 是继续做。" en="Keep trying."/>
<quiz q="努力赶上同学。" opts="try to catch up|try catching up|try catch up" ans="0" why="努力做成，用 try to do。try doing 是试着做做看。" en="Try to catch up."/>
<quiz q="She refused ___." opts="to help|helping|help" ans="0" why="refuse 接 to do。" en="She refused to help."/>
<quiz q="Keep ___." opts="to try|trying|try" ans="1" why="keep doing 继续做。" en="Keep trying."/>
<quiz q="努力赶上？" opts="try to catch up|try catching" ans="0" why="努力做成用 try to do。" en="try to catch up"/>

<h3>动词后面接人</h3>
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

<h3>慢慢讲</h3>
<p>有些动词要先说人，再说那个人做的动作。人是宾语，动作说明要这个人怎样。这种动作有的带 to，有的不带。</p>
<p>人加 to do，常见这些词：ask 请，tell 叫，want 希望，expect 指望，invite 邀请，encourage 鼓励，allow 允许，warn 警告，teach 教，advise 建议，remind 提醒。She asked me to wait. 她请我等一等。I want you to be honest. 我希望你诚实。</p>
<p>否定仍是 not to。not 在 to 前面。She told me not to be late. 她叫我别迟到。Warn him not to touch it. 警告他别碰。</p>
<p>人加原形，中间没有 to。let 让，允许。make 使，迫使，或致使。have 安排某人做。Let me try. 让我试试。The news made her cry. 这消息使她哭了。I'll have my assistant call you. 我让助手给你打电话。</p>
<p>make 变成被动时要加回 to。主动：The story made me laugh. 被动：I was made to laugh. 我被逗笑了。主动没有 to，被动是 be made to。let 不常说成被动。要说被允许，用 be allowed to。</p>
<p>感官动词是 see 看见，hear 听见，watch 看，notice 注意到。看见或听见全过程，人后面用原形。I saw her cross the street. 我看见她过了马路，从这边走到那边。</p>
<p>只看见正在进行的一段，用 ing。I saw him leaving. 我看见他正离开。原形强调整个过程。ing 强调当时正在做。</p>
<p>help 两种都常见。help me do，help me to do。帮我搬这个：Can you help me carry this? 也可以说 help me to carry this。</p>
<h3>跟着做一遍</h3>
<p>我们做一句：我想要你现在回家。want 的习惯是人加 to do。你是 you。回家是 go home。中间要有 to。</p>
<ex en="I want you to go home now." zh="我想要你现在回家。" tip="want somebody to do"/>
<div class="warn">❌ The joke made me to laugh.<br>✅ The joke made me laugh.<br>make 加人，再加动词原形，主动句不要 to。被动才说 I was made to laugh。</div>
<quiz q="老板让我打电话。ask 的句型。" opts="My boss asked me to call.|My boss asked me call.|My boss asked me calling." ans="0" why="ask somebody to do。" en="My boss asked me to call."/>
<quiz q="我看见他正在离开，只是一段。" opts="I saw him leaving.|I saw him to leave.|I saw him left." ans="0" why="看见正在进行的一段，用 ing。全过程才用原形 leave。" en="I saw him leaving."/>
<quiz q="被动：孩子们被迫等待。" opts="The children were made to wait.|The children were made wait.|The children were made waiting." ans="0" why="被动里 make 要加 to：be made to do。" en="The children were made to wait."/>
<quiz q="want 的句型？" opts="want me go|want me to go|want that I go" ans="1" why="want somebody to do。" en="I want you to go."/>
<quiz q="make 的句型？" opts="make me to laugh|make me laugh" ans="1" why="make somebody do，没有 to。" en="It made me laugh."/>
<quiz q="警告他别碰？" opts="warn him not to touch it|warn him to not touch it" ans="0" why="not to do。" en="Warn him not to touch it."/>

<h3>使役：make、let、have、get</h3>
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

<h3>慢慢讲</h3>
<p>使役就是让别人去做，或者让某件事发生。这一课的四个词是 make、let、have、get。差别在语气，也在有没有 to。</p>
<p>make somebody do：迫使，或者致使。后面没有 to。The news made her cry. 消息使她哭了。妈妈说 Make your bed. 把床铺好。这里的 make 不是「制作」那么简单，是「使得」。</p>
<p>let somebody do：允许。也没有 to。Let me try. 让我试试。Don't let him go. 别让他走。Don't 已经是否定，let 后面仍是原形 go。</p>
<p>主动句里 make 和 let 都没有 to。可是 make 变成被动，就要加 to。他们让我等：They made me wait. 我被迫等：I was made to wait. 考试就盯这一处。主动 make somebody do。被动 be made to do。</p>
<p>let 很少变成 be let to。要说被允许，用 be allowed to。I was allowed to go home. 我被允许回家。</p>
<p>have somebody do：安排某人做，语气比 make 轻，像派一个任务。也没有 to。I'll have my assistant call you. 我让助手给你打个电话。</p>
<p>get somebody to do：说服，设法让某人答应。这个有 to。I got him to apologize. 我让他道歉了，是我劝成的。get 和 have 不要记反。get 有 to，have 没有。</p>
<p>还有一种是让某事被做，自己不一定动手。have something done，或 get something done。something 是东西，done 是过去分词，表示这件事被完成。I had my hair cut. 我理发了，是别人剪的。I got my phone repaired. 我把手机拿去修了。</p>
<p>否定：I didn't have my hair cut. 我没去理发。Don't let him go. 别让他走。didn't 后面 have 用原形，cut 仍是过去分词。</p>
<h3>跟着做一遍</h3>
<p>我们做一句被动：老师让我重写，我是被迫的。主动是 The teacher made me rewrite it. 被动把我放到前面，make 变成 was made，后面加 to。</p>
<ex en="I was made to rewrite it." zh="我被迫把它重写了一遍。" tip="被动里 make 要加 to"/>
<div class="warn">❌ I was made rewrite it.<br>✅ I was made to rewrite it.<br>主动是 made me rewrite，没有 to。被动必须说 be made to。</div>
<quiz q="主动：这笑话把我逗笑了。" opts="The joke made me laugh.|The joke made me to laugh.|The joke made me laughing." ans="0" why="主动的 make somebody do，没有 to。" en="The joke made me laugh."/>
<quiz q="我劝哥哥来帮忙。get 的句型。" opts="I got my brother to help.|I got my brother help.|I got my brother helping." ans="0" why="get somebody to do，这里有 to。" en="I got my brother to help."/>
<quiz q="请人把车修好了。" opts="I had my car repaired.|I had my car repair.|I had my car to repair." ans="0" why="have something done。车是被修的，用过去分词 repaired。" en="I had my car repaired."/>
<quiz q="let 的被动，学校里更常怎么说被允许离开？" opts="I was allowed to leave.|I was let to leave.|I was let leave." ans="0" why="let 不常用于被动。被允许用 be allowed to。" en="I was allowed to leave."/>
<quiz q="get 某人做某事？" opts="get him do it|get him to do it" ans="1" why="get somebody to do。" en="get him to do it"/>
<quiz q="have 某人做某事？" opts="have him to do it|have him do it" ans="1" why="have somebody do，没有 to。" en="have him do it"/>
<quiz q="请人修好了车？" opts="I had my car repair.|I had my car repaired." ans="1" why="have something done，用过去分词。" en="I had my car repaired."/>

<h3>看见、听见别人做事</h3>
<div class="note">
<p>see、hear、watch、notice、feel 后面：人 + 动词原形，表示看见或听见整个过程。I saw him leave. 我看见他离开了，从开始到走完。</p>
<p>人 + doing，表示只看见正在进行的一段。I saw him leaving. 我看见他正离开。</p>
<p>主动句里不要加 to：不说 saw him to leave。</p>
<p>变成被动，to 要回来：He was seen to leave. 就像 make 的被动是 be made to。</p>
</div>
<h3>慢慢讲</h3>
<p>感官动词是看见、听见、感觉到的动词。see 看见，hear 听见，watch 看着，notice 注意到，feel 感觉到。它们后面可以再接一个人和一个动作。</p>
<p>人后面用动词原形，是全过程。原形是字典里的样子，没有 to。I saw him cross the road. 我看见他过了马路，从这边走到那边，我都看见了。</p>
<p>人后面用 doing，是正在做的一段。doing 是动词加 ing。I saw him crossing the road. 我看见他正在过马路，也许我只看了一眼，他还在路中间。</p>
<p>为什么主动不加 to？因为 see、hear 这几个词把后面的动作直接接上，to 会把动作隔开。I saw him to leave 是错的。使役那一课的 let 和 make，主动也没有 to。</p>
<p>变成被动，人跑到句首，to 要加回来。He was seen to leave. 有人看见他离开了。was seen 是被看见。to leave 把原形留住。hear 也一样：He was heard to sing. 不说 was heard sing。这和 I was made to wait 是同一条：主动没有 to，被动把 to 请回来。</p>
<h3>跟着做一遍</h3>
<p>我们改两句。主动：I saw him leave.</p>
<p>saw：看见。him：他，宾格。leave：原形，整个离开的过程。没有 to。</p>
<p>被动：He was seen to leave.</p>
<p>He：原来的 him 变成主语。was seen：被看见。to leave：to 回来了，leave 仍是原形。</p>
<p>如果只看见他正走：I saw him leaving. 被动可以说 He was seen leaving.</p>
<ex en="I saw him leave." zh="我看见他离开了。" tip="全过程，原形，没有 to"/>
<ex en="He was seen to leave." zh="有人看见他离开了。" tip="被动加 to"/>
<div class="warn"><p>❌ He was seen leave. 被动里少了 to。<br>✅ He was seen to leave.</p></div>
<quiz q="我听见她唱完了整首歌。" opts="I heard her to sing.|I heard her sing.|I heard her sang." ans="1" why="全过程用原形，主动不加 to，也不用过去式 sang。" en="I heard her sing."/>
<quiz q="我看见他正在跑。" opts="I saw him running.|I saw him to run.|I saw him ran." ans="0" why="正在进行的一段用 ing。" en="I saw him running."/>
<quiz q="被动：有人听见他唱歌。" opts="He was heard sing.|He was heard to sing.|He was heard sang." ans="1" why="被动要把 to 请回来。" en="He was heard to sing."/>

<h3>已经做过：having done</h3>
<div class="note">
<p>having + 过去分词，当动名词用：这件事已经做完，再拿去当宾语或当介词后面的名词。I regret having said that. 我后悔说了那句话。说，发生在后悔之前。</p>
<p>常接它的动词：regret 后悔，admit 承认，deny 否认，remember 记得做过。He admitted having taken the money. 他承认拿了钱。</p>
<p>having done 不是 having to do。having to do 是不得不。having done 是已经做了。</p>
</div>
<p>动名词是动词加 ing，在句子里当名词用。普通的 doing，时间和主要动词差不多。I enjoy reading. 喜欢和读在一起。如果做的事更早，用 having 加过去分词。said 是 say 的过去分词。I regret having said that. 话已经出口，现在后悔。</p>
<p>介词后面也一样。after 是在……之后，后面本来就要接名词或 ing。After having finished, she went home. 做完以后她回家了。口语里 After finishing 也常见。考试里 having finished 把「先做完」写得更清楚。</p>
<p>分词放在句首的 Having finished, she went home. 在分词那一课。这里记的是它当宾语：regret having done，admit having done。</p>
<ex en="I regret having said that." zh="我后悔说了那句话。" tip="说在后悔之前"/>
<ex en="He admitted having taken the money." zh="他承认拿了钱。"/>
<div class="warn"><p>❌ I regret to have said that. 后悔已经说出口，学校语法用 having said。<br>✅ I regret having said that. regret to do 是遗憾地要去通知一件还没说完的事，比如 I regret to tell you。</p></div>
<quiz q="她承认打破了杯子。" opts="She admitted having broken the cup.|She admitted to broken the cup.|She admitted having break the cup." ans="0" why="承认已经做了：having 加过去分词 broken。" en="She admitted having broken the cup."/>
<quiz q="having done 表示？" opts="正要做|已经做了|不得不做" ans="1" why="having 加过去分词，是更早已经完成的动名词。" en="I regret having said that."/>

<h3>被做：being done</h3>
<div class="note">
<p>being + 过去分词：动名词是被动的。主语是被做的一方。I enjoy being praised. 我喜欢被表扬。表扬我的人不是我自己。</p>
<p>它常放在动词后面当宾语，也放在介词后面。She is afraid of being laughed at. 她怕被笑话。without being told 没有被告诉。</p>
<p>doing 是自己做。being done 是被做。He likes telling stories. 他喜欢讲故事。He likes being told stories. 他喜欢听别人讲。</p>
</div>
<p>being 在这里不是「正在」那一个 be 的 ing。I enjoy being praised. 整块是「被表扬」这件事，拿来当 enjoy 的宾语。宾语是动词后面的东西。这里的东西是一件事：被表扬。</p>
<p>介词后面不能放一个光杆的过去分词。不说 without told。要说 without being told. without 是介词，后面用 being done。</p>
<p>和 to be done 的差别：want、hope 后面常用 to be done。enjoy、介词后面常用 being done。She hopes to be invited. 她希望被邀请。She enjoys being invited. 她喜欢被邀请这件事。</p>
<ex en="I enjoy being praised." zh="我喜欢被表扬。"/>
<ex en="She left without being told." zh="没人告诉她，她就走了。" tip="介词 without 后面用 being done"/>
<div class="warn"><p>❌ I enjoy to be praised. enjoy 后面不接 to。<br>✅ I enjoy being praised. 被表扬用 being 加过去分词。</p></div>
<quiz q="他怕被看见。" opts="He is afraid of being seen.|He is afraid of seen.|He is afraid of to be seen." ans="0" why="介词 of 后面，被动的动名词是 being 加过去分词。" en="He is afraid of being seen."/>
<quiz q="喜欢被邀请，enjoy 后面用？" opts="to be invited|being invited|invited" ans="1" why="enjoy 接 doing。被邀请是 being invited。" en="She enjoys being invited."/>

<h3>更喜欢：prefer</h3>
<div class="note">
<p>prefer 是更喜欢。两件东西：prefer A to B。I prefer tea to coffee. 茶和咖啡比，我更喜欢茶。to 在这里是「比起」，不是 to do 的 to。</p>
<p>更喜欢做某事，两件都还没做，或说一般习惯：prefer to do，也可以 prefer doing。I prefer to walk. I prefer walking. 两句都是我更喜欢走路。</p>
<p>两件事放在一起比：prefer to do rather than do。rather than 后面用原形。I prefer to walk rather than wait. 我宁愿走路，也不等。</p>
<p>prefer doing to doing：两件都用 ing。I prefer walking to waiting.</p>
<p>would prefer 是这一次更想要，比 prefer 更具体。I would prefer to stay home tonight. 今晚我更想待在家里。缩写 I'd prefer。后面常用 to do，不说 I'd prefer staying 当作这一次的选择。</p>
</div>
<p>prefer 的意思是两个里面更偏向一个。妈妈问喝茶还是喝咖啡。你说 I prefer tea to coffee. tea 在前，是你要的。coffee 在 to 后面，是被比下去的那个。</p>
<p>说「更喜欢做」，to do 和 doing 都可以，表示习惯。I prefer to get up early. 和 I prefer getting up early. 都对。</p>
<p>这一次、今晚、现在，用 would prefer，后面接 to do。I'd prefer to eat at home. 我这回更想在家吃。would rather 是宁愿，后面直接加原形，没有 to。prefer 这一家要留神 to 的位置。</p>
<ex en="I prefer tea to coffee." zh="茶和咖啡比，我更喜欢茶。"/>
<ex en="I prefer to walk rather than wait." zh="我宁愿走路，也不等。" tip="rather than 后面是原形 wait"/>
<ex en="I would prefer to stay home tonight." zh="今晚我更想待在家里。"/>
<div class="warn"><p>❌ I prefer tea than coffee. prefer 不跟 than。<br>✅ I prefer tea to coffee. 比东西，用 to。</p></div>
<quiz q="苹果和梨，我更喜欢苹果。" opts="I prefer apples to pears.|I prefer apples than pears.|I prefer apples from pears." ans="0" why="prefer A to B。to 是比起。" en="I prefer apples to pears."/>
<quiz q="今晚更想早睡。这一次。" opts="I would prefer to sleep early tonight.|I would prefer sleeping early tonight.|I prefer sleep early tonight." ans="0" why="这一次用 would prefer to do。" en="I would prefer to sleep early tonight."/>

<h3>打算，和意味着：mean</h3>
<div class="note">
<p>mean to do：打算、有意去做，还没做成，或没做成。I meant to call you. 我本来打算打给你。</p>
<p>mean doing：意味着，意思是这件事。This means waiting. 这意味着要等。Missing the bus means walking home. 错过公交，就意味着走路回家。</p>
<p>mean 的过去式是 meant。I didn't mean to hurt you. 我不是有意伤害你。to 后面是原形 hurt。</p>
</div>
<p>mean 有两个工作。一个是你心里打算。I mean to finish it today. 我打算今天做完。还没做完，用 to do。</p>
<p>另一个是「这么做会带来什么」。红灯 means stopping. 红灯意味着要停。stopping 是这件事本身，用 doing。不要说 The red light means to stop 来表示「意味着停车」。那一句会听成「红灯打算去停」。</p>
<p>道歉时常用 I didn't mean to。我不是故意的。后面仍是 to do。</p>
<ex en="I meant to call you." zh="我本来打算打给你。"/>
<ex en="Missing the bus means walking home." zh="错过公交就得走路回家。" tip="意味着，用 doing"/>
<div class="warn"><p>❌ I meant calling you, but I forgot. 忘了没打成，是打算，不是意味着。<br>✅ I meant to call you, but I forgot.</p></div>
<quiz q="我不是有意迟到。" opts="I didn't mean to be late.|I didn't mean being late.|I didn't mean be late." ans="0" why="有意去做，用 mean to do。" en="I didn't mean to be late."/>
<quiz q="成功意味着每天练习。" opts="Success means practicing every day.|Success means to practice every day.|Success means practice every day." ans="0" why="意味着一件事，用 mean doing。" en="Success means practicing every day."/>

<h3>继续做，和接着去做另一件：go on</h3>
<div class="note">
<p>go on doing：同一件事继续做下去，没有换。Go on reading. 继续读下去。</p>
<p>go on to do：一件事停了，接着做下一件不同的事。After the song, she went on to tell a story. 唱完歌，她接着讲故事。</p>
<p>on 在这里是「继续」，不是「在上面」。doing 是手头这件事。to do 是下一件。</p>
</div>
<p>go on 是接着。后面接 doing，是不要停，同一件事。老师说 Go on reading. 你正在读的那页继续读。</p>
<p>后面接 to do，是换一件。作业写完了，He went on to wash the dishes. 他接着去洗碗。写作业和洗碗不是同一件。</p>
<p>怎么选？先问：还是刚才那件事吗？是，用 doing。不是，换了，用 to do。</p>
<ex en="Go on reading." zh="继续读。" tip="同一件事"/>
<ex en="She went on to tell a story." zh="她接着讲了一个故事。" tip="换了一件新的事"/>
<div class="warn"><p>❌ After finishing the book, he went on reading a new one. 书已经读完，下一本是另一件，不该只用 reading 表示换书。若是同一本继续，才用 reading。<br>✅ After finishing one book, he went on to read another. 一本读完，接着读另一本。</p></div>
<quiz q="不要停，把这封信读完。" opts="Go on reading the letter.|Go on to read the letter.|Go on read the letter." ans="0" why="同一封信继续读，用 go on doing。" en="Go on reading the letter."/>
<quiz q="讲完语法，老师接着发卷子。发卷子是下一件。" opts="The teacher went on to hand out the papers.|The teacher went on handing out the same sentence.|The teacher went on hand out the papers." ans="0" why="换一件事，用 go on to do。hand 用原形。" en="The teacher went on to hand out the papers."/>
`});
