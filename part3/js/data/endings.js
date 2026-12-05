/* 结局注册表 —— @ending <id> 引用这里的条目
 * type: 'BE'（坏结局）| 'HE'（好结局）；trueEnd: true 表示真结局
 * no: 结局编号（结局一览中的顺序）；hint: 未达成时在结局一览中显示的提示
 */
(function (root) {
  var DM = root.DM = root.DM || {};
  DM.ENDINGS = {
    be_ch1: { no: 1, type: 'BE', title: '站长的敬礼',
      desc: '律相信了录像。大泽被关进保线车，黎明，他的车票被钉在了几十万人面前。',
      hint: '第一章。录像不会说谎——可是，你看清楚它拍到的是什么了吗？' },
    be_ch2: { no: 2, type: 'BE', title: '苦涩的蛋糕',
      desc: '「先把她关起来。」铃在铁窗后面哼着发车旋律。黎明六点，发车铃照样响了。',
      hint: '第二章。把一个人关起来，和投票指认她，有什么区别？' },
    be_ch3: { no: 3, type: 'BE', title: '第二个恶魔',
      desc: '律为一通电话作了证。桐生被关押，他笑着说：「这回轮到我当恶魔了。」',
      hint: '第三章。你亲耳听见的东西，真的只有一遍吗？' },
    be_ch4: { no: 4, type: 'BE', title: '屏幕里的判官',
      desc: '律接受了交易，小夜认了罪。可是夜枭从来没有答应过任何交易。',
      hint: '第四章。能救她的，只有你在检票里的推理。' },
    be_ch5: { no: 5, type: 'BE', title: '末班车',
      desc: '律没能证明那一夜的真相。月台的尽头，除雪车的灯越来越近。',
      hint: '终章。辻说过，最珍贵的东西藏在最大的火车里。' },
    he_ch5: { no: 6, type: 'HE', title: '终点站',
      desc: '「父亲救了你。」八年来第一次，律说出了那一夜的真相。',
      hint: '通关终章。' },
    te_ch5: { no: 7, type: 'HE', trueEnd: true, title: '明年，一起吃吧',
      desc: '晚了八年的卡片，和一条分成三份的雾笛卷。',
      hint: '真结局：和铃、小夜加深羁绊，并找到那张藏起来的卡片。' }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
