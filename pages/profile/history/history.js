Page({
  data: {
    type: '',
    title: '',
    items: [],
    emptyIcon: '',
    emptyText: ''
  },

  onLoad(options) {
    const type = options.type || 'posts'
    const config = {
      lights: { title: '我的点灯', icon: '💡', text: '还没有完成点灯任务' },
      helps: { title: '我的求助', icon: '🙏', text: '还没有发布求助任务' },
      posts: { title: '我的帖子', icon: '📝', text: '还没有发布帖子' }
    }

    const cfg = config[type] || config.posts
    this.setData({
      type,
      title: cfg.title,
      emptyIcon: cfg.icon,
      emptyText: cfg.text
    })

    wx.setNavigationBarTitle({ title: cfg.title })
    this.loadItems()
  },

  loadItems() {
    const type = this.data.type
    let items = []

    if (type === 'posts') {
      items = wx.getStorageSync('myPosts') || []
    } else if (type === 'helps') {
      items = wx.getStorageSync('myHelps') || []
    } else if (type === 'lights') {
      items = wx.getStorageSync('myLights') || []
    }

    this.setData({ items })
  }
})
