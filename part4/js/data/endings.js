/* 结局注册表 —— @ending <id> 引用这里的条目
 * type: 'BE'（坏结局）| 'HE'（好结局）；trueEnd: true 表示真结局
 * no: 结局编号（结局一览中的顺序）；hint: 未达成时在结局一览中显示的提示
 */
(function (root) {
  var DM = root.DM = root.DM || {};
  DM.ENDINGS = {
    be_ch1: { no: 1, type: 'BE', title: '第十三级台阶',
      desc: '撒过一次谎的人，被判了有罪。早上，他的判决书被寄了出去。按钮室里，有一只手一直按在墙上。',
      hint: '第一章。撒过一次谎的人——这一次说的，也一定是谎话吗？' },
    be_ch2: { no: 2, type: 'BE', title: '杜鹃的判决书',
      desc: '律解释不了杜鹃是谁。九点三十三分，没有人拨钟，杜鹃照样叫了。被寄出的判决书上，写着她的名字。',
      hint: '第二章。「杜鹃是谁」和「谁杀了他」，是同一个问题吗？' },
    be_ch3: { no: 3, type: 'BE', title: '暗房的敲门声',
      desc: '法庭采信了专家的「二十分钟」。记者在独居房里一页一页撕她的剪报本，撕到 1994 年那一页，停住了。',
      hint: '第三章。1994 年，法庭也采信了专家。' },
    be_ch4: { no: 4, type: 'BE', title: '断了线的念珠',
      desc: '他自己认了罪。真凶第一个走出了隧道。九点三十三分，杜鹃叫了，没有人知道那年夏天的夜里发生了什么。',
      hint: '第四章。承认，不是证据。' },
    be_ch5: { no: 5, type: 'BE', title: '不如归去',
      desc: '律说不出那个人最后的话。她解开绳子，从搬出口走进了雨后的山谷。救援到来时，名单上少了一个人。',
      hint: '终章。最后为他念经的人，把那天早上的话记在了哪里？' },
    he_ch5: { no: 6, type: 'HE', title: '归途',
      desc: '「我没有杀千夏。」十四年后，那个人的最后的话，终于送到了它该去的地方。',
      hint: '通关终章。' },
    te_ch5: { no: 7, type: 'HE', trueEnd: true, title: '请回家吧',
      desc: '钟里刻着的一行字，和两座墓前的雏菊。「钟我修好了。它不慢了。」',
      hint: '真结局：和雏、小夜加深羁绊，并找到钟里留给一个人的话。' }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
