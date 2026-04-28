// @ts-ignore
import Mock from 'mockjs'

Mock.mock('/api/login', 'post', (options: any) => {
  const { username, password } = JSON.parse(options.body);
  const users = [
    { username: 'user1', password: 'password123' },
    { username: 'user2', password: 'mypassword' }
  ];

  const user = users.find(u => u.username === username);
  if (user && user.password === password) {
    return { success: true, message: '登录成功', token: '123456' };
  } else {
    return { success: false, message: '用户名或密码错误' };
  }
});

Mock.mock('/api/register', 'post', (options: any) => {
  const { username, password } = JSON.parse(options.body);
  const users = [
    { username: 'user1', password: 'password123' },
    { username: 'user2', password: 'mypassword' }
  ];

  if (users.some(u => u.username === username)) {
    return { success: false, message: '用户名已存在' };
  } else {
    users.push({ username, password });
    return { success: true, message: '注册成功', token: '123456' };
  }
});
Mock.mock('/api/ques', 'get', {
  code: 200,
  msg: 'success',
  data: [
    {
      id: 1,
      title: '下列哪项不属于祭孔礼仪中的“三献”礼？',
      options: [
        { id: 'A', text: '初献' },
        { id: 'B', text: '亚献' },
        { id: 'C', text: '终献' },
        { id: 'D', text: '复献' }
      ],
      answerId: 'D'
    },
    {
      id: 2,
      title: '祭孔礼仪中，通常首先进行的是哪一步？',
      options: [
        { id: 'A', text: '上香' },
        { id: 'B', text: '行礼' },
        { id: 'C', text: '献爵' },
        { id: 'D', text: '献花' }
      ],
      answerId: 'A'
    },
    {
      id: 3,
      title: '祭孔活动体现的核心文化精神更接近以下哪项？',
      options: [
        { id: 'A', text: '尊师重道' },
        { id: 'B', text: '及时行乐' },
        { id: 'C', text: '崇尚武力' },
        { id: 'D', text: '避世隐居' }
      ],
      answerId: 'A'
    },
    {
      id: 4,
      title: '在庄重场景中，礼仪动作应以哪种状态为宜？',
      options: [
        { id: 'A', text: '随意自然即可' },
        { id: 'B', text: '夸张快速' },
        { id: 'C', text: '端正缓和' },
        { id: 'D', text: '轻松嬉笑' }
      ],
      answerId: 'C'
    },
    {
      id: 5,
      title: '祭祀场合的着装更应强调什么？',
      options: [
        { id: 'A', text: '鲜艳夸张' },
        { id: 'B', text: '整洁庄重' },
        { id: 'C', text: '个性张扬' },
        { id: 'D', text: '运动便捷' }
      ],
      answerId: 'B'
    },
    {
      id: 6,
      title: '以下哪项更符合礼仪中的队列秩序要求？',
      options: [
        { id: 'A', text: '随意站位' },
        { id: 'B', text: '抢先移动' },
        { id: 'C', text: '依次就位' },
        { id: 'D', text: '边走边聊' }
      ],
      answerId: 'C'
    },
    {
      id: 7,
      title: '行礼时目光和神态应如何把握？',
      options: [
        { id: 'A', text: '东张西望' },
        { id: 'B', text: '专注肃穆' },
        { id: 'C', text: '神情夸张' },
        { id: 'D', text: '低头玩手机' }
      ],
      answerId: 'B'
    },
    {
      id: 8,
      title: '礼仪流程中，完成当前动作后应如何衔接？',
      options: [
        { id: 'A', text: '等待引导再进行下一步' },
        { id: 'B', text: '立刻离场' },
        { id: 'C', text: '随意插队' },
        { id: 'D', text: '与他人交谈' }
      ],
      answerId: 'A'
    },
    {
      id: 9,
      title: '祭孔礼仪教育的现实意义不包括以下哪项？',
      options: [
        { id: 'A', text: '传承优秀文化' },
        { id: 'B', text: '提升礼仪素养' },
        { id: 'C', text: '弱化价值认同' },
        { id: 'D', text: '增强文化自信' }
      ],
      answerId: 'C'
    },
    {
      id: 10,
      title: '当全部题目完成后，最合理的操作是？',
      options: [
        { id: 'A', text: '查看答题结果' },
        { id: 'B', text: '关闭页面不保存' },
        { id: 'C', text: '随机修改答案' },
        { id: 'D', text: '重复乱点' }
      ],
      answerId: 'A'
    }
  ]
})

