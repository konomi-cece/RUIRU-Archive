/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogPost, DiaryEntry, GuestbookMessage, BgmTrack } from './types';
import bgmCoverTent from '../assets/image/BGM PLAYER.png';
import bgmCoverAboutABoy from '../assets/image/BGM COVER.png';
import parasiteCover from '../assets/image/Parasite.jpg';
import poster1 from '../assets/image/poster1.jpg';
import nippon from '../assets/image/nippon.jpg';
import roro from '../assets/image/roro.jpg';
import kitchen from '../assets/image/kitchen.jpg';
import houshan from '../assets/image/houshan.jpg';
import luhu from '../assets/image/luhu.jpg';
import jinsuo from '../assets/image/jinsuo.jpg';

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'writing-1',
    category: 'Writing',
    title: 'Parasite: The Transparent Social Barrier《寄生虫：透明的社会阻隔》',
    date: '2026.06.15',
    description: '《寄生虫》说的是社会的阻隔。这种阻隔已经将人群自动分好类，如同《雪国列车》中的不同车厢，但不需要上层施加恶行以维持，它已固化，存在就是不容打破，污水里的人们看到点光想往上游，"咚"一声，是脑袋撞上透明屏障的声音。',
    coverImage: parasiteCover,
    tags: ['Parasite', 'Bong Joon-ho', 'Korean Cinema', 'Class Analysis', 'Film Review'],
    content: [
      '与《燃烧》不同，《寄生虫》中的上流人士并未对底层人民加以直接的压迫或伤害，相反，他们被描述成善良的、单纯的和天真的，让观众不由觉得"有钱无罪"，至少不应罹此惨祸；而身处底层的主角一家显然没有夕阳下起舞的美感，他们各怀生存的绝技，但赖以维生的是全凭"假装""气势"的"计划"，直到一场大雨将他们冲出半地下室，男主才意识到连处心积虑的"计划"也是无用的，他们无处安身、无所遁形。',
      '富人不坏、穷人不好，由此，《寄生虫》无意叙述一个矛盾尖锐的阶级斗争模板，但血腥的悲剧还是发生了，比起所谓革命的壮烈，它给人带来的是难以张口审判的无力感。这无力感来自底层与上层之间一道透明却厚实的屏障，它本应由中层填满——在影片中投聚在"敏赫"这一人物上，他联系起了社会两极——随着敏赫的消失，中层被抽空为真空地带，于是在导演构设的以两个家庭为代表的极简架构中，出现了一道能蒙蔽视觉、却泄露了"味道"的屏障。',
      '屏障的两端，影片的描法不同。朴社长一家是被"漫画化"了的富人，言行优雅夸张得带有戏剧性，他们也热衷于扮演，热衷于对讲机游戏、印第安游戏，让贵妇人穿廉价内裤的情趣游戏，他们被呈现的视角，实质是穷人看向他们的视角，在这视角中，富人最大的烦恼是下雨了无法露营，他们的家庭关系是松弛的，充裕的财富成为缓冲，即使父母溺爱小儿子令大女儿不满，她仍然可以沉浸在恋爱的浪漫中，即使妻子不会做饭家务，丈夫"依然很爱她"，他们对金司机一家展现出的最大优越不是"富裕"，而是"余裕"，不是箱子里的黄金，是草坪上的阳光。他们对底层的几笔窥视被点写得颇具趣味，朴社长说保姆唯一的不足是"一人吃两份饭"，他一句无心（但或许有不自觉的轻视之意）的调侃，已经从地下室寄生虫的头顶擦过；同夫人在沙发上调情，社长想让她穿上司机"女友"的廉价内裤，而地下室里插着一串避孕套包装，人在欲望前是平等的，但想象底层的性爱仿佛又给上流人士带来刻奇的性趣味与性快感。在那道透明的屏障前，富人的视线是模糊的——他们也不必去清晰细看，因而他们闻到了穷人身上与己不同的"味道"，却很难将它描述出来，说是"葡萄干放久了的味道"，而穷人自己清楚，那是住在半地下室的味道。',
      '在影片里，富人几乎被放置在无菌环境中，他们不必懂何为"穷生奸计"，凭着本能的对"不洁"的排斥，就能将穷人划出界，他们不必刻意做剥削者，屏障已经完成了一切，让富人能在另一端"富长良心"。太太看到了感应灯的明灭，但她不解其意，小儿子读出了"救命"的密码，但他并不在意，因为他们在一端安居，合理地安居。朴社长很介意"逾界"这个词，在他与金司机的关系中，"逾界"或许有两条界线：私人的界线与阶层的界线，金司机两次提及他爱他的太太，都让朴社长感到了双重的冒犯，他的处理方式是让金司机回到"工作"中（"你先看前方"和"你就当是加班"——但当让金司机陪同扮演时，是朴社长欣然越过了私人的界线，又悻悻收回，退到阶层的堡垒后），"工作"，是这道屏障中完全安全、完全道义的一部分，它自带的层属关系让一切在朴社长看来都顺理成章。',
      '与漫画化的富人家比，穷人是被纪实的。他们的生存方式是偷取与寄生，偷取网络信号、偷取消毒喷雾、偷取工作岗位，偷取豪宅生活，最后偷取了寄生的洞穴。他们用一块石头敲开了屏障，一块由中层递来的石头，它是一块做美梦的敲门砖也始终是一种压迫，可石头在水里浮起——它是假的，儿子只能让它成真，用它杀了地下室里的人，石头就真的能带来财运。最后的信里儿子放下石头，想要靠自己赚钱，石头沉进水中，导演在说：这还是假的。导演对穷人们很无情，他们被毫不手软地记录下贪婪与脆弱：在富人露营的那个夜晚，金司机一家肆意挥霍着卑劣，畅想着游入上层的美梦，但一切如履薄冰，危机在突然有人来访之前已经出现在他们之间：夫妻的争吵并非演戏，妻子是真心将丈夫看作蟑螂，丈夫因心知肚明而暴怒，只是他们被牢牢绑成生活的战友，毫无缓冲带，只有借着一刻的富人体验来相互发泄（同时摔酒比喝酒看起来更富）。',
      '当寄生虫浮出水面时，底层之间相互毫无同情的战争开始了，他们在争夺"寄生"的资源。与地下室的寄生虫比，金司机有着住在半地下室的地位自觉，通过厌弃更底层的人，他能保障自己的存在，金司机不是天生穷人，他多数时间能和自己的穷和睦相处，但外部的界定让他如坐针毡，这是一种畸形而顽强的自尊。他能忍受醉汉在窗前撒尿，但儿子朋友的到来使他慌乱，朴社长对"味道"的敏感刺破了他精心计划的上升错觉，直到大雨将所有虚妄都冲走，他仍然对此怀恨，当朴社长面对寄生虫捂住口鼻时，金司机失控了，尽管那"味道"是真实的臭味、是来自他都不能理解的"寄生虫"身上的，但他明白了其实他们是一样的，朴社长的动作已经不被看作是个人性的，而成为这个世界对他们发出的轻易而巨大的恶意。但当他杀死朴社长的那一刻，金司机也杀死了自己的自尊，愤怒暴露恐惧，他意识到自己惨烈地承认和坐实了他是"发臭的"，所以他知道了自己要去哪里：寄生虫的地下室。',
      '《牯岭街》中弱者刺向弱者，《我要复仇》中可怜人折磨可怜人，《寄生虫》里的穷人相杀却没有这种悲剧美，他们手脚干脆得没有犹豫，争夺是第一。但导演对他们是关怀和悲悯的，不是通过嘴巴而是通过眼睛，在"寄生虫"想救妻子而磕了满头血的镜头里，在金司机在淹没到胸口的污水迷茫回望的眼神里，导演在说他们被狭窄的生活深深困住的绝望窒息，也在说溢出了这些的作为一个"人"的爱与痛与悲。',
      '但抛去（我不喜欢的）结尾的信，这样的瞬间很短。《寄生虫》更像一个社会实验，抽取了样本放在培养皿中。它的残忍在于将一些原本无形的东西"资产化"了。例如善良，富人的善良被穷人太太剖作"因为有钱所以善良"，这善良仿佛也成了一种"余裕"，一种资源，而穷人无法享有——父亲想起尹司机的事，下套的女儿因而大怒；保姆想爬上楼梯，被母亲踹倒，死前喃喃"忠淑姐本来是善良的人，却踢了我一脚"，被无限挤压生存空间的他们信奉着"先管好自己吧"，并非无法善良，而是已认定善良是不必要的。又例如阳光，穷人对富人家庭的最美好渴求是享受他们的阳光。阳光是免费的，但原来并不是对所有人都免费，对于住在半地下室与地下室的家庭来说，它是金贵的奢侈品。再例如大雨，对于穷人，雨是将他们如蟑螂般赶尽杀绝的灾难，是不断喷出脏污的马桶——不仅是污水，还有被他们伤害的同为穷人的呕吐物；对于富人（包括盗取而来的富人生活），是"外面下着雨\'我们\'喝着威士忌"，是美国造的帐篷下对暴雨的无所顾忌。',
      '《寄生虫》说的是社会的阻隔。这种阻隔已经将人群自动分好类，如同《雪国列车》中的不同车厢，但不需要上层施加恶行以维持，它已固化，存在就是不容打破，污水里的人们看到点光想往上游，"咚"一声，是脑袋撞上透明屏障的声音。',
    ]
  },
  {
    id: 'writing-4',
    category: 'Writing',
    title: '"本我"被压抑下的致命反扑及心理固着的"再处理"——心理分析法剖析《金锁记》',
    date: '2026.07.19',
    description: '社会是七巧形成极端行为的根源，而七巧"本我"的潜意识在暗流涌动，在心理固着处理失败以后，她的阴暗面以及吸收的恶意最后被全部释放。',
    coverImage: jinsuo,
    tags: ['Zhang Ailing', 'Psychoanalysis', 'Freud', 'Golden Cangue', 'Literary Criticism'],
    content: [
      '在《金锁记》中，张爱玲以一抹清冷又阴翳的月色，带我们步入了一个无比悲凉的传奇。在苍凉笔调的娓娓道来之下，七巧的不幸人生也如一幅无声又沉哀的画作，在黄金枷锁和心锁的囚禁下，留下了最终的停格。七巧的故事是一代封建女性的缩影，也是女性在黯淡的社会环境中吸收恶、释放恶的过程表现。社会环境使个人心理潜移默化地发生改变，若立足于心理分析的方法，对七巧的心理本质进行剖析，不难发现，七巧的悲剧实则是"本我"遭受压抑所导致的对社会的疯狂反扑。而七巧对于所处环境所做出的一系列行为反应，也体现了她对自身心理固着的"再处理"。',
      '七巧的身世可以说是绝大多数封建门户女子的命运。作为麻油店铺子家的女孩，她身上本有着民间独有的开朗气息，豆蔻年华的她本该拥有美好的爱情，却被贪财的兄嫂卖入大户人家的姜宅，嫁给了不健全的、多年卧病在床的二爷；在姜家生活的她，不仅要常年照顾丈夫，也由于自己和姜家门户的差别，常被姜家人藐视，得不到尊重；不仅得不到关心，也不能靠近自己爱的人——丈夫的弟弟，自己的小叔子季泽。就这样，在生理需求、尊重需求、爱情需求得不到满足的三重压抑下，七巧的人生开始蒙上了凄惨的颜色。',
      '弗洛伊德曾提出，个人的意识分为三层，分别是意识，前意识，潜意识。人最深层的欲望，都深深烙印在潜意识中，潜意识反映了人最深的渴求。在七巧对季泽所陈述的一番话内，可以看出，生理需求是七巧潜意识的组成部分，也是本我的构成因素。而在她的潜意识之中，还埋藏着她自身的阴暗面——极端的自私和疯狂，这些都正在蠢蠢欲动。人又分为三个层面："本我"是由生存和生理因素所构成的，"自我"是人的社会性表现，即展出来的"我"，其中既有人的本能部分，也有人受道德约束的部分；"超我"是"神性"的我，即理想中的自己。在"本我"长期遭受压抑的过程中，七巧的"自我"部分在社会交往的过程中，又不断地吸收外界所带来的恶意，在种种消极因素的推动之下，"自我"吸收的恶也会无意间影响到"本我"，会加重"本我"对自身的压抑。当"本我"已经无力负荷所承受的痛苦时，她所吸收的一切不快，便会卷着她潜意识中的所有阴暗面，如山洪般倾涌而出，最后导致个人对外界的疯狂反扑——这是屏风绣鸟自我撕扯、毁灭式的反扑：对他人恶语相向不止，语言锋利如刀片；亲自破坏女儿的学业，亲手扼杀女儿的幸福，控制儿子，折磨儿媳等等一系列的行为，都是七巧的疯狂，是她对社会的报复。',
      '除了由"本我"处于长期被压抑下的疯狂反扑以外，七巧身上还体现了弗洛伊德所言的另一种心理现象，即"固置"。固置，又称心理固着，指人在少年时期因无力应付某种具有强烈情感体验所导致的心灵创伤，成年后尝试反复回忆受到创伤的情境，以企图重新弥补遗憾或者重新修复创伤的行为。而七巧的心理固着，分为两个部分，一是没有得到爱情的所导致的"爱情"固着，二是在季家渴望得到身边人尊重却又未得到过而导致的"尊重"固着。这两种类型的心理固着，在七巧身上展现出转化的关系。《金锁记》的文本中提到，七巧一开始就是"为了和季泽相爱"，然而最后却成了自己不想嫁的人的妻子，也没有得到爱和尊重。对于七巧而言，和季泽的遗憾，以及爱情的不圆满，生理需求的不满足，是她少年时期中带有强烈情感色彩的心理创伤，每一秒都惊心动魄。在小说开头的片段中，"未见其人，先闻其声"的七巧，以一种特别的出场方式，企图吸引所有人的注意力——没有得到爱和尊重的她，在心中也产生了关于尊重需求的心理固着，她希望得到别人的爱和关注。文中七巧蹲下与季泽的交谈的情节部分，以及分家后，七巧对名为"示爱"实则骗财的季泽的短暂"幻想"，都可以视为七巧尝试处理少年时期创伤做出的努力——七巧对爱情依然存有幻想，她仍希冀着季泽可以弥补她的遗憾，希望自己通过"再处理"的行为，修复自己的爱情固着创伤。然而，在大家族中博弈多年的她，始终怀有一种敏锐的知觉，当她识破了季泽的骗局以后，也意识到自己多么可笑，最后只剩下打翻的酸梅汤，一滴，两滴，十年，一百年，漫长地滴着，她对自己心理固着的尝试"再处理"也就此失败。她意识到，连她所爱之人也不尊重她，只是想夺走她的金钱。于是，不仅爱情的心理固着没有得到再处理，连尊重需求的固着部分也无意中被再次加深。在这样的情况下，我们不难理解七巧后期对他人愈演愈烈的施暴行为。在姜家时，七巧由于对于这两方面的固着都无力处理，因此把自己的聚焦视角全部转移到了金钱的盘剥行动上；分家以后，先前尝试"再处理"自身心理固着失败的七巧，自身的心理固着也在一次次更沉重的打击下产生变化——对于儿女的极端控制欲，可以视为她心理固着的转移和畸变。这种转移的方式既极端又激烈：她的情绪奔放如山洪，她的语言锋利如刀片，她的行为可怖如毒蛇。在姜家经历了一场大梦初醒的炼狱以后，她也开始在不知不觉间，用自己的所吸收的所有恶，铸成了一座心狱，狱中烈焰吞噬着自己，也灼烧着他人。',
      '张爱玲用她华丽而苍凉的笔调，以反传奇的方式，书写了七巧在"本我"被压抑下的疯狂反扑，以及对自身心理固置的"再处理"的传奇故事，剖白了人性在社会压抑下的异化。社会是七巧形成极端行为的根源，而七巧"本我"的潜意识在暗流涌动，在心理固着处理失败以后，她的阴暗面以及吸收的恶意最后被全部释放。以心理分析的方法对七巧进行剖析，挖掘出的既是人性的脆弱，也是人性的无奈。',
    ]
  },
  {
    id: 'film-2',
    category: 'Film & Video',
    title: "The Cinematic Texture of Hong Kong New Wave: Film Grain, Neon Lights, and Memory (香港新浪潮的银幕质感：胶片、霓虹与旧梦)",
    date: '2026.05.02',
    description: "Exploring the aesthetic imprint of the Hong Kong New Wave. How the physical texture of film captures the fleeting nature of time and destiny.",
    coverImage: poster1,
    tags: ['Hong Kong Cinema', 'Film Grain', 'Nostalgia', 'Wong Kar-wai'],
    content: [
      "The cinematic expression of 1980s and 1990s Hong Kong cinema is instantly recognizable: high-contrast lighting, saturated colors, step-printing action, and thick, tactile film grain. This grain acts as a physical reminder of time passing, preserving a golden era in a warm, amber haze.",
      "Directors like Wong Kar-wai, Ann Hui, and Stanley Kwan used physical film to document a rapidly changing metropolis. The neon lights on Nathan Road bleed into the wet streets, creating an abstract canvas where memories and yearnings collide.",
      "To watch these films today is to participate in an act of active nostalgia. The slightly imperfect, jittery frames carry the heartbeat of a specific time. In an era of clinical digital perfection, the raw grain reminds us of the beautiful friction of physical film stock and fleeting human stories."
    ]
  },
  {
    id: 'music-1',
    category: 'Music & Culture',
    title: "A Guide to Shibuya-kei and Tokyo's Vintage Vinyl Culture (涩谷系乐潮与东京中古唱片行巡礼)",
    date: '2026.07.12',
    description: "Retracing the roots of Shibuya-kei music—a playful blend of jazz, bossa nova, and synthpop—and listing the best dusty record stores in Tokyo.",
    coverImage: nippon,
    tags: ['Shibuya-kei', 'Vinyl Records', 'City Pop', 'Tokyo Culture'],
    content: [
      "Shibuya-kei is more than a music genre; it's a playful collage of global sounds, retro-futurism, and teenage romanticism. Emerging from Tokyo's trendiest ward in the early 1990s, artists like Pizzicato Five and Flipper's Guitar curated a chic, eclectic playlist out of vintage European film soundtracks, American sunshine pop, and French yé-yé.",
      "Visiting the record stores of Tokyo today feels like a archeological dig for these musical gems. In Shimokitazawa and Koenji, small shops are packed to the ceiling with analog gems. The smell of aged paper sleeves, the crackle of a turntable, and the detailed handwritten recommendation cards by store clerks represent a deep-seated respect for physical music curation.",
      "For those wandering through Tokyo, shops like Recofan, Disk Union, and smaller basements in Shibuya remain holy sites. They are living archives where music history is preserved, one dusty groove at a time."
    ]
  },
  {
    id: 'music-2',
    category: 'Music & Culture',
    title: "Korean Indie Music Scenes: From Hongdae Streets to Bedroom Pop (从弘大宿醉到卧室民谣：独立音浪的午后回响)",
    date: '2026.04.18',
    description: "An intimate look into Korea's vibrant independent music scene. How local artists trade flashy idol production for raw emotional songwriting.",
    coverImage: roro,
    tags: ['Korean Indie', 'Hongdae', 'Bedroom Pop', 'Acoustic Folk'],
    content: [
      "While K-pop commands global stadiums, a quieter, deeply introspective revolution thrives in the basement clubs of Hongdae. Here, guitars are slightly out of tune, and voices are whispered rather than belt-out.",
      "Artists like 10cm, Say Sue Me, and Car, the Garden create sonic sanctuaries for the urban youth. They sing of mundane heartbreaks, the warmth of a lukewarm coffee cup, or the quiet anxiety of riding the subway alone at night. This is 'bedroom pop' in its truest form: intimate, unpolished, and intensely relatable.",
      "There is a unique emotional texture to Korean indie folk—often referred to as 'Han' (a deep-seated longing or melancholy) combined with sweet, comforting melodies. It's like a woolen blanket in a drafty wooden room, keeping the chill away on a quiet Sunday afternoon."
    ]
  },
  {
    id: 'brand-1',
    category: 'Brand Projects',
    title: '我的巴蜀之地总是开满了向日葵｜余秀华新书分享会',
    date: '2026.06.28',
    description: 'A case study of Yu Xiuhua\'s book sharing event in Xunlu Library.',
    coverImage: houshan,
    tags: ['Yu Xiuhua', 'Poetry', 'Book Event', 'Literature', 'Xunlu Library'],
    content: [
      '我的巴蜀之地总是开满了向日葵，大雨也覆盖不了的灿烂。',
      '余秀华和她的诗歌曾在国内诗坛掀起浪潮，成名后，她并未停下脚步，继续在诗歌的世界里寻求更多的个人表达，继续用忠诚于自己的文字，抒发她对乡土、对世间的炽热的爱。',
      '暌违八年，余秀华出版了她的第四部诗集《后山开花》，收录了她近年新创作的诗歌150余首。在这本充盈着爱的新诗集里，有对故乡的深情，对亲情、爱情细腻的坦诚，对日复一日生活的敏锐感悟，也有她对生活本质更深层面的思考。',
      '近日，余秀华的首部散文集《无端欢喜》也已上市，在书中，余秀华谈人生、谈故乡、谈亲友："成名"后的生活、"面目全非"的故乡、亲友的温情……呈现出了一个诗歌之外的，有着脆弱与孤独，但同样坚定、炽烈的余秀华，她试图坦然接受这份孤独与痛苦，悉数写下自身灵魂中的震颤与对"爱与生"的思考。',
    ],
    videoLink: { text: '观看活动现场视频 (Watch Event Recap)', url: 'https://weixin.qq.com/sph/AcBVi9Lyre' },
  },
  {
    id: 'brand-2',
    category: 'Brand Projects',
    title: '麓湖，我们的故事 | 麓湖故事计划招募记录者',
    date: '2026.03.11',
    description: 'Luhu Story Project is a community-driven storytelling initiative that captures residents\' memories and local narratives through visual documentation and oral history, transforming personal stories into a shared documentary of place and belonging.',
    coverImage: luhu,
    tags: ['Luhu', 'Community', 'Documentary', 'Oral History', 'Storytelling'],
    content: [
      '故事，可以是一个人的生命经验，也可以是一群人的共同经历，我们通过共享故事，触达彼此。',
      '影像，是人类的通用语言，不同种族、不同语言、不同国家、不同社区的人，可以通过影像心意相通。',
      '麓湖是一个正在生长的社区，已经拥有并且正在发生各种故事。我们可以通过影像来分享故事，通过故事来沟通彼此，通过沟通来激发议题，通过议题聚合共识。',
      '"麓湖故事计划"开放招募麓之山湖居民以及麓湖内外的麓客，参与影像记录与口述历史，倾听邻里故事，留存家园记忆，以麓湖故事为素材，共创和共享关于我们的纪录片。',
      '"麓湖故事计划"第一季，以"麓湖：我们的故事"为主线，支持"麓湖拍客"走近麓湖，发现、记录和分享关于我们的邻居和社区的故事。',
      '如果你对影像记录有兴趣、或者希望研习口述历史，无论是否有相关基础，都欢迎加入我们，拿起摄影机，寻找我们身边的故事，记录我们共同的生活。',
    ]
  },
  {
    id: 'writing-2',
    category: 'Writing',
    title: "Reading Yoshimoto Banana: On the Healing Power of Kitchens, Greenery, and Sorrow (阅读吉本芭娜娜：在厨房、绿植与哀伤中筑起的避难所)",
    date: '2025.08.05',
    description: "An analysis of the gentle, healing literature of Yoshimoto Banana. How her writing serves as a cozy shelter for isolated urban youth.",
    coverImage: kitchen,
    tags: ['Literature Review', 'Yoshimoto Banana', 'Healing Prose', 'Japanese Literature'],
    content: [
      "In Yoshimoto Banana's stories, grief is never loud or dramatic. It is a quiet, heavy shadow that sits in the room, sharing space with fresh-brewed tea and potted ferns. In 'Kitchen', the protagonist Mikage finds comfort in the hum of the refrigerator, sleeping on the floor of a cozy kitchen because it is the only place that feels solid.",
      "As a Chinese Language and Literature graduate, I am constantly drawn to the delicate spaces Banana constructs. Her characters are often broken by loss, yet they rebuild their worlds through small, domestic rituals: washing vegetables, watering a tomato plant, or sharing a warm bowl of ramen under the starlight.",
      "This is not superficial toxic positivity. It is an honest acknowledgment of sorrow, coupled with a gentle reminder that the physical world—with its textures, smells, and quiet routines—is always ready to hold us and slowly piece us back together."
    ]
  }
];

export const INITIAL_DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: 'diary-1',
    date: '2026.07.18 (Sun)',
    time: '23:15',
    weather: 'sunny',
    mood: 'peaceful',
    title: 'Rain in the evening, tea, and records.',
    content: "A sudden heavy shower swept across the street at dusk, turning the concrete roads into dark obsidian mirrors. The air suddenly cooled. I opened the window slightly to let the damp breeze in, and put on an old indie jazz record. Brewed a cup of roasted tieguanyin. Watching the steam dissolve into the warm lamplight, I felt a deep, slow peace. It's in these moments that I feel the archive of my days is complete."
  },
  {
    id: 'diary-2',
    date: '2026.07.15 (Thu)',
    time: '16:40',
    weather: 'cloudy',
    mood: 'inspired',
    title: 'Visiting the neighborhood bookstore.',
    content: "Spent my entire afternoon at the second-hand bookstore down the lane. Found a beautiful 1993 edition of Edward Yang's film essays and some old lifestyle magazines from Tokyo. The paper has turned that lovely custard-yellow color, and the ink smells of old timber. Copied some sentences into my notebook. I hope my brand curation can carry this exact level of patience and temporal density."
  },
  {
    id: 'diary-3',
    date: '2026.07.10 (Sat)',
    time: '09:30',
    weather: 'sunny',
    mood: 'cozy',
    title: 'Wandering in the morning market.',
    content: "Woke up early to catch the morning market. Bought a bunch of fresh eucalyptus and chamomile for the dining table, and some sweet peaches with fuzzy skins. The morning light was so clear, slicing through the canopy. Met an old cat sleeping on a pile of wooden boxes. These simple, tactile connections with life are the roots of all creative writing."
  },
  {
    id: 'diary-4',
    date: '2026.07.02 (Fri)',
    time: '19:15',
    weather: 'windy',
    mood: 'thoughtful',
    title: 'Sunset reflections on the footbridge.',
    content: "The sunset today was a bruised-purple and apricot gradient. Stood on the highway footbridge for twenty minutes, watching the taillights of cars bleed into the evening mist. Everyone is heading somewhere, carrying their own silent bundles of stories. I feel so grateful to be an archivist of these feelings, writing them down so they don't evaporate into the city sky."
  }
];

export const INITIAL_GUESTBOOK_MESSAGES: GuestbookMessage[] = [
  {
    id: 'guest-1',
    nickname: 'Minji',
    avatarId: 'avatar-bunny',
    date: '2026.07.18 14:32',
    content: "Ruiru-ya! Your blog is so beautiful and warm. Visiting here always feels like walking into a cozy, quiet tea room in the middle of a noisy city. Let's get coffee next week and chat about the new indie film festival! ☕🍀"
  },
  {
    id: 'guest-2',
    nickname: 'Sora',
    avatarId: 'avatar-camera',
    date: '2026.07.16 18:20',
    content: "Your latest brand curation project was so inspiring! The way you integrated old zines and micro-roaster coffee felt extremely natural and human. Keep sharing your observations on East Asian culture—I love reading your words."
  },
  {
    id: 'guest-3',
    nickname: 'Chen',
    avatarId: 'avatar-book',
    date: '2026.07.14 09:15',
    content: "The essay on Edward Yang's 'Yi Yi' is brilliant. As a fellow literature major, your reading of spatial isolation resonated with me deeply. Looking forward to your next writing on Yoshimoto Banana!"
  },
  {
    id: 'guest-4',
    nickname: 'Haru (ハル)',
    avatarId: 'avatar-cat',
    date: '2026.07.11 22:45',
    content: "Greetings from Tokyo! Found your blog through your vintage vinyl record guide. Your recommendations are absolutely spot-on! I love the cozy, retro home-page layout. It feels like Cyworld and Naver blogs of my teenage years. 🎧🌸"
  }
];

export const BGM_PLAYLIST: BgmTrack[] = [
  {
    id: 'bgm-1',
    title: 'Tent (帐篷)',
    artist: 'AKMU',
    url: 'tent',
    duration: '—',
    cover: bgmCoverTent,
  },
  {
    id: 'bgm-2',
    title: 'about a boy',
    artist: 'JANNABI',
    url: 'about-a-boy',
    duration: '—',
    cover: bgmCoverAboutABoy,
  }
];
