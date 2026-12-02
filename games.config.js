/* ============================================================================
 * 摸鱼游戏厅 · 游戏配置表
 * ----------------------------------------------------------------------------
 * 【最重要】所有游戏文件都放在 games/ 目录，index.html 会自动读取
 *           games/manifest.js（由 node scan.js 扫描生成），无需在这里登记。
 *
 * 所以你只需要：
 *   1) 把新游戏 .html 放进 games/ 目录
 *   2) 双击「刷新游戏列表.bat」或运行 node scan.js  → 自动出现在大厅
 *   3) 想给它专属图标/配色/简介/最高分，再在下面加一条配置（可选）
 *
 * 字段说明：
 *   file     必填，游戏 html 文件名（放在 games/ 目录）
 *   title    中文标题（不填则用游戏 html 里的 <title>）
 *   en       英文副标题（显示在标题下方的小字）
 *   icon     卡片图标（emoji）
 *   desc     卡片简介（一两句）
 *   tags     玩法标签数组，如 ['塔防','回合制']
 *   tone     配色主题：amber / cyan / magenta / green / blue / purple
 *   scoreKey 游戏内使用的 localStorage 最高分键名（不填则不显示最高分）
 *            想让新游戏显示最高分：在游戏代码里写
 *            localStorage.setItem('your_game_key', 分数) 即可
 * ==========================================================================*/

window.FISH_ARCADE_GAMES = [
    {
        file: 'code_artifact.html',
        title: '夜市大排档：美食合成',
        en: 'Night Market Merge',
        icon: '🏮',
        desc: '把相同的夜宵丢进大竹碗里，两两合成升级，从毛豆一路拼到「豪华海鲜大咖」。手感治愈，越玩越上头。',
        tags: ['合成', '物理', '治愈'],
        tone: 'amber',
        scoreKey: 'night_market_merge_best'
    },
    {
        file: 'neon_pulse_orbit.html',
        title: '霓虹脉冲：轨道',
        en: 'Neon Pulse Orbit',
        icon: '🛸',
        desc: '在赛博轨道上点击生成脉冲节点，串联同色节点得分，连击不断、超载爆发，考验手速与眼力。',
        tags: ['节奏', '连击', '赛博'],
        tone: 'cyan',
        scoreKey: 'neon_pulse_orbit_best'
    },
    {
        file: 'starport_tactical_defense.html',
        title: '星际港湾：战术防御',
        en: 'Starport Tactical Defense',
        icon: '🛰️',
        desc: '回合制塔防：在港湾周围布置炮塔、路障与路标，抵御 10 波外星来犯，每波还有随机词条强化战场。',
        tags: ['塔防', '回合制', '策略'],
        tone: 'magenta',
        scoreKey: null
    },
    {
        file: 'super_mario.html',
        title: '超级玛丽',
        en: 'Super Mario · Six Worlds',
        icon: '🍄',
        desc: '经典横版卷轴平台跳跃：顶砖块、吃蘑菇变大、踩敌人，一路冲向旗杆。六关连闯，三条命，限时通关。',
        tags: ['平台跳跃', '怀旧', '横版'],
        tone: 'green',
        scoreKey: null
    },
    {
        file: 'toon_delta_extract.html',
        title: '卡通三角洲：搜打撤',
        en: 'Toon Delta · Extract',
        icon: '🚁',
        desc: 'Q 版小人潜入玩具城：搜刮战利品、击退巡逻小怪，在 3 分钟内赶到绿色撤离区，按住 E 完成撤离。屏幕边缘有撤离箭头指引，搜得越多越值钱，也越危险。',
        tags: ['俯视角', '射击', '搜刮撤离'],
        tone: 'purple',
        scoreKey: 'toon_delta_best'
    },
    {
        file: 'lingshe.html',
        title: '灵蛇渡劫 · 修仙贪吃蛇',
        en: 'Spirit Snake · Snake xianxia',
        icon: '🐍',
        desc: '一条初开灵智的小蛇闯荡仙途：吞灵石淬炼灵体，每得五枚便提升一境。境界越高身形越快，天雷劫雷也随之落下 —— 撞上结界、劫雷或自己，身死道消。',
        tags: ['贪吃蛇', '修仙', '躲避'],
        tone: 'cyan',
        scoreKey: 'lingshe_best'
    },
    {
        file: 'xiuxian.html',
        title: '修仙人生模拟器',
        en: 'Xianxia Life Simulator',
        icon: '🧘',
        desc: '一命一世的人生模拟器：开局抽天赋选种族，从凡人一路修到大乘再渡天劫。天赋、属性、法宝、道侣、宗门抉择轮番登场，寿元耗尽后转动命轮继承前世机缘 —— 活得久、境界高，未必就是最好的一世。',
        tags: ['文字', '养成', '轮回'],
        tone: 'amber',
        scoreKey: null
    },
    {
        file: 'number_phantom_2048.html',
        title: '数字幻方 · 2048',
        en: 'Number Phantom · 2048',
        icon: '🔢',
        desc: '经典数字合成：滑动合并相同数字，两两相加一路向上冲击 2048。每走一步都会随机冒出新数字，格子越挤越考验规划与取舍。',
        tags: ['益智', '数字', '经典'],
        tone: 'amber',
        scoreKey: 'g2048_best'
    },
    {
        file: 'minefield_maze.html',
        title: '雷区迷阵 · 扫雷',
        en: 'Minefield Maze · Minesweeper',
        icon: '💣',
        desc: '经典扫雷推理：在雷区里翻格子，用数字提示推算周围雷数，右键插旗标记。简单到困难三档随机切换，首点必安全，考的是逻辑不是运气。',
        tags: ['推理', '逻辑', '经典'],
        tone: 'blue',
        scoreKey: null
    },
    {
        file: 'saolei-3-v2.html',
        title: '扫雷 · 经典3难度',
        en: 'Minesweeper · Classic 3 Difficulty',
        icon: '💣',
        desc: '经典扫雷推理：在雷区里翻格子，用数字提示推算周围雷数，右键插旗标记。简单到困难三档随机切换，首点必安全，考的是逻辑不是运气。',
        tags: ['推理', '逻辑', '经典'],
        tone: 'blue',
        scoreKey: null
    },
    {
        file: 'neon_bounce_breakout.html',
        title: '霓虹弹跳 · 打砖块',
        en: 'Neon Bounce · Breakout',
        icon: '🧱',
        desc: '霓虹风打砖块：挡板接球撞碎砖块，每清空一层就升一关，球速越来越快。踩准反弹角度才能一路打到最高分，掉球三次即结束。',
        tags: ['街机', '弹球', '反应'],
        tone: 'magenta',
        scoreKey: 'breakout_best'
    },
    {
        file: 'pixel_devourer_snake.html',
        title: '像素吞噬者 · 贪吃蛇',
        en: 'Pixel Devourer · Snake',
        icon: '🐍',
        desc: '复古像素贪吃蛇：吃掉光点让身体越变越长，别撞墙也别咬自己。每得 50 分就加速一档，越到后期越考验走位规划。',
        tags: ['街机', '像素', '经典'],
        tone: 'green',
        scoreKey: 'snake_best'
    },
    {
        file: 'rainbow_island_adventure.html',
        title: '彩虹岛冒险 · 横版平台',
        en: 'Rainbow Island Adventure',
        icon: '🏝️',
        desc: '经典横版闯关：跳跃、踩怪、收集金币，一路向右冲向终点旗杆。移动平台、尖刺陷阱、爱心与星星道具、四种怪物轮番登场，120 秒限时、三关地图各有不同。',
        tags: ['横版平台', '跑跳', '怀旧'],
        tone: 'amber',
        scoreKey: 'island_best'
    },
    {
        file: 'steel_assault_run_gun.html',
        title: '钢铁突击 · 跑轰射击',
        en: 'Steel Assault · Run & Gun',
        icon: '🔫',
        desc: '魂斗罗式跑轰：横向推进一路向右，八方向瞄准射击，弹药打光得靠捡地上的补给箱。散弹/激光/步枪三种强力武器任选，步兵、射手、重甲、炮台、跳跳怪五类敌兵，BOSS 铁血巨炮镇守终点。',
        tags: ['跑轰', '射击', '魂斗罗'],
        tone: 'magenta',
        scoreKey: 'contra_best'
    },
    {
        file: 'thunder_fighter_shmup.html',
        title: '雷霆战机 · 纵版空战',
        en: 'Thunder Fighter · Vertical Shooter',
        icon: '✈️',
        desc: '雷电式纵版空战：鼠标或 WASD 操控战机自动开火，密集弹幕中穿梭躲弹。拾取星星升级火力至六级，空格放炸弹清屏，C 键切换追踪导弹/集束激光副武器，BOSS 三阶段弹幕决战。',
        tags: ['纵版射击', '弹幕', '雷电'],
        tone: 'cyan',
        scoreKey: 'thunder_best'
    },
    {
        file: '找牛挑战.html',
        title: '找牛 · 100 关逻辑解谜',
        en: 'Find The Cow · 100 Levels',
        icon: '🐮',
        desc: '每种颜色一头牛、每行每列各一头，牛与牛还不能相邻（含斜角）。像数独一样靠排除法推理，100 关从简到难，还有限次提示帮你卡壳时指条路。',
        tags: ['推理', '解谜', '逻辑'],
        tone: 'green',
        scoreKey: null
    },
    {
        file: '死考·场景互动版.html',
        title: '死考 · 三千万考生',
        en: 'Death Exam · Interactive Scene',
        icon: '📜',
        desc: '考场里的怪事越来越多：点场景中的亮点搜集环境线索，在真相未明时做出选择。每一次试探都消耗理智，违规两次直接交卷 —— 分数越高，说明你越接近真相。',
        tags: ['文字冒险', '推理', '暗黑'],
        tone: 'magenta',
        scoreKey: null
    },
    {
        file: 'lava_guardian_td.html',
        title: '熔渣守卫 · 塔防',
        en: 'Lava Guardian · Tower Defense',
        icon: '🌋',
        desc: '在熔岩裂口筑起防线，挡住一波波涌来的熔渣怪。五种炮塔自由搭配：熔焰塔单体高伤、冰霜塔减速、雷弧塔连锁闪电、迫击炮范围溅射、冰墙路障。塔可升到三级，撑过 20 波就算守住。',
        tags: ['塔防', '策略', '建造'],
        tone: 'amber',
        scoreKey: 'lava_guardian_best'
    },
    {
        file: 'prism_duel_pong.html',
        title: '光盾对撞 · 双人乒乓',
        en: 'Prism Duel · Two-Player Pong',
        icon: '🏓',
        desc: '一块键盘两个人玩的霓虹乒乓：蓝方按住 W/S、红方按住 ↑/↓ 控制光盾，把球打回去。击球时带着方向搓一下能打出旋转球，球速一轮轮加快，先得 7 分者获胜；街机模式拼手感，经典模式更适合新手。',
        tags: ['双人', '竞技', '街机'],
        tone: 'cyan',
        scoreKey: null
    },
    {
        file: 'puppy_run.html',
        title: '小狗快跑',
        en: 'Puppy Run',
        icon: '🐶',
        desc: '小狗快跑，躲避障碍物，收集道具，升级小狗，挑战高分。',
        tags: ['跑酷', '休闲', '宠物'],
        tone: 'amber',
        scoreKey: null
    },
    {
        file: 'star_grid_tactics.html',
        title: '星际领地战',
        en: 'Star Grid Tactics',
        icon: '🛰️',
        desc: '',
        tags: ['双人', '联机', '棋盘'],
        tone: 'green',
        scoreKey: null
    },
    {
        file: 'spot_diff.html',
        title: '眼力极限 · 找茬挑战',
        en: 'Spot The Difference · Vision Test',
        icon: '👁️',
        desc: '在限时内从密集色块与几何图形中找出唯一略有不同的那一格：色差越来越细微，后期还会叠加旋转角度干扰，点错直接扣时。看看你的眼力能撑到第几关。',
        tags: ['眼力', '反应', '限时'],
        tone: 'cyan',
        scoreKey: null
    },
	{
    file: '海龟汤·汤馆.html',
    title: '汤馆 · 海龟汤主持台',
    en: 'Soup House · Lateral Thinking Puzzles',
    icon: '🔍',
    desc: '拿到一碗「汤面」，只能用是 / 不是 / 无关的封闭问题反复追问，靠线索拼凑出完整汤底：清汤日常平和，红汤惊悚悲情，提示分方向、范围、事实三层逐级给。一局 20 分钟倒计时，按推理表现评出 S/A/B/C，看你能啃下多少道题。',
    tags: ['推理', '悬疑', '聚会'],
    tone: 'amber',
    scoreKey: 'haiguitang_v03_records'
},
{
    file: '狂扁小朋友.html',
    title: '狂扁小朋友',
    en: "Dad 'n Me · Brawler Remake",
    icon: '👊',
    desc: '横版清关格斗复刻：沙滩、游乐场、弄堂、汽修厂一路打到底，拳打脚踢、抓人投掷、连招击飞，连击越狠得分越高，最后直面 Boss。没有存档，一口气通关看看你能撑到第几关。',
    tags: ['动作', '格斗', '闯关'],
    tone: 'red',
    scoreKey: null
}，

];
