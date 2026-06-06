Page({
  data: {
    categories: [
      { id: 1, name: '全部', active: true },
      { id: 2, name: '无障碍设施', active: false },
      { id: 3, name: '出行经验', active: false },
      { id: 4, name: '求助问答', active: false },
      { id: 5, name: '活动公告', active: false }
    ],
    posts: [
      {
        id: 1,
        title: '北京故宫无障碍设施探访报告',
        content: '上周末去了故宫，详细记录了一下里面的无障碍设施情况...',
        author: '旅行达人小王',
        time: '2小时前',
        views: 1280,
        likes: 86,
        comments: 32,
        tag: '无障碍设施',
        pinned: true
      },
      {
        id: 2,
        title: '求问：上海外滩附近有没有无障碍卫生间？',
        content: '计划下周带家人去外滩，轮椅出行，想提前了解下卫生间情况...',
        author: '上海小张',
        time: '3小时前',
        views: 560,
        likes: 24,
        comments: 18,
        tag: '求助问答',
        pinned: false
      },
      {
        id: 3,
        title: '分享一个轮椅出行的路线规划技巧',
        content: '用了三年轮椅了，总结了几个规划出行路线的小技巧...',
        author: '轮椅上的风景',
        time: '5小时前',
        views: 2340,
        likes: 156,
        comments: 45,
        tag: '出行经验',
        pinned: false
      },
      {
        id: 4,
        title: '「暖途行动」第一期获奖名单公布',
        content: '感谢大家积极参与暖途行动，以下是第一期获奖名单...',
        author: '点亮灯途官方',
        time: '1天前',
        views: 3450,
        likes: 230,
        comments: 67,
        tag: '活动公告',
        pinned: true
      },
      {
        id: 5,
        title: '深圳地铁各线路无障碍设施汇总（持续更新）',
        content: '整理了深圳地铁各线路的无障碍设施信息，方便大家出行参考...',
        author: '深圳志愿者',
        time: '1天前',
        views: 1890,
        likes: 128,
        comments: 23,
        tag: '无障碍设施',
        pinned: false
      }
    ]
  },

  switchCategory(e) {
    const id = e.currentTarget.dataset.id
    const categories = this.data.categories.map(c => ({
      ...c,
      active: c.id === id
    }))
    this.setData({ categories })
  },

  goToPost() {
    wx.showToast({ title: '帖子详情开发中', icon: 'none' })
  },

  createPost() {
    wx.navigateTo({ url: '/pages/bbs/create/create' })
  },

  onShow() {
    // 加载用户自己发的帖子
    const myPosts = wx.getStorageSync('myPosts') || []
    if (myPosts.length > 0) {
      const allPosts = [...myPosts, ...this.data.posts]
      this.setData({ posts: allPosts })
    }
  }
})
