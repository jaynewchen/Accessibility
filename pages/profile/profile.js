Page({
  data: {
    userInfo: {
      avatar: '',
      nickName: '点亮者',
      level: 1,
      checkinDays: 0
    },
    checkedInToday: false,
    checkinStreak: 0,
    menuItems: [
      { icon: '🏅', title: '勋章收藏夹', desc: '查看你获得的所有勋章', url: '/pages/medals/medals' },
      { icon: '💡', title: '我的点灯', desc: '你帮助完成的点灯任务', url: '/pages/profile/history/history?type=lights' },
      { icon: '🙏', title: '我的求助', desc: '你发布的求助任务', url: '/pages/profile/history/history?type=helps' },
      { icon: '📝', title: '我的帖子', desc: '论坛发帖与回帖记录', url: '/pages/profile/history/history?type=posts' }
    ],
    // 积分概览
    scoreSummary: [
      { type: '点灯达人', icon: '💡', score: 0 },
      { type: '借力而行', icon: '🤝', score: 0 },
      { type: '打卡达人', icon: '📅', score: 0 },
      { type: '一呼百应', icon: '📣', score: 0 }
    ]
  },

  onLoad() {
    this.loadUserData()
  },

  onShow() {
    this.checkTodayCheckin()
    this.loadUserData()
  },

  loadUserData() {
    const checkinDays = wx.getStorageSync('checkinDays') || 0
    const checkinStreak = wx.getStorageSync('continuousDays') || 0
    const avatar = wx.getStorageSync('userAvatar') || ''
    this.setData({
      'userInfo.checkinDays': checkinDays,
      'userInfo.avatar': avatar,
      checkinStreak
    })
  },

  checkTodayCheckin() {
    const lastCheckin = wx.getStorageSync('lastCheckinDate')
    const today = this.getTodayStr()
    this.setData({ checkedInToday: lastCheckin === today })
  },

  getTodayStr() {
    const d = new Date()
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
  },

  onCheckin() {
    if (this.data.checkedInToday) return

    const today = this.getTodayStr()
    const lastDate = wx.getStorageSync('lastCheckinDate')
    const yesterday = this.getYesterdayStr()

    let streak = this.data.checkinStreak
    if (lastDate === yesterday) {
      streak += 1
    } else {
      streak = 1
    }

    const totalDays = (wx.getStorageSync('checkinDays') || 0) + 1
    const bonusScore = Math.min(streak, 5)

    wx.setStorageSync('lastCheckinDate', today)
    wx.setStorageSync('continuousDays', streak)
    wx.setStorageSync('checkinDays', totalDays)

    this.setData({
      checkedInToday: true,
      checkinStreak: streak,
      'userInfo.checkinDays': totalDays
    })

    wx.showToast({
      title: `打卡成功！+${bonusScore}积分`,
      icon: 'success'
    })
  },

  getYesterdayStr() {
    const d = new Date()
    d.setDate(d.getDate() - 1)
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
  },

  onMenuItemTap(e) {
    const url = e.currentTarget.dataset.url
    if (!url) {
      wx.showToast({ title: '功能开发中', icon: 'none' })
      return
    }
    if (url.startsWith('/pages/medals')) {
      wx.switchTab({ url })
    } else {
      wx.navigateTo({ url })
    }
  },

  onAvatarTap() {
    const that = this
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success(res) {
        const tempPath = res.tempFiles[0].tempFilePath
        wx.setStorageSync('userAvatar', tempPath)
        that.setData({ 'userInfo.avatar': tempPath })
        wx.showToast({ title: '头像已更新', icon: 'success' })
      }
    })
  },

  goToMedals() {
    wx.switchTab({ url: '/pages/medals/medals' })
  }
})
