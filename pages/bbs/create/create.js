Page({
  data: {
    title: '',
    content: '',
    category: '',
    categories: ['无障碍设施', '出行经验', '求助问答', '其他分享']
  },

  onTitleInput(e) {
    this.setData({ title: e.detail.value })
  },

  onContentInput(e) {
    this.setData({ content: e.detail.value })
  },

  selectCategory(e) {
    this.setData({ category: e.currentTarget.dataset.cat })
  },

  submitPost() {
    const { title, content, category } = this.data
    if (!title.trim()) {
      wx.showToast({ title: '请输入标题', icon: 'none' })
      return
    }
    if (!category) {
      wx.showToast({ title: '请选择分类', icon: 'none' })
      return
    }
    if (!content.trim()) {
      wx.showToast({ title: '请输入内容', icon: 'none' })
      return
    }

    // 保存到本地存储
    const posts = wx.getStorageSync('myPosts') || []
    posts.unshift({
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      category,
      time: '刚刚',
      author: '我',
      likes: 0,
      comments: 0,
      views: 0
    })
    wx.setStorageSync('myPosts', posts)

    wx.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => {
      wx.navigateBack()
    }, 1200)
  }
})
