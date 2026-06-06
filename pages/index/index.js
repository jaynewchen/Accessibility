Page({
  data: {
    // 用户信息
    userInfo: {
      avatar: '',
      nickName: '点亮者',
      checkinDays: 0,
      continuousDays: 0
    },
    // 每日打卡
    checkedInToday: false,
    // 四类积分
    scoreCards: [
      { type: '点灯达人', icon: '💡', score: 0, color: '#FF9800' },
      { type: '借力而行', icon: '🤝', score: 0, color: '#2196F3' },
      { type: '打卡达人', icon: '📅', score: 0, color: '#4CAF50' },
      { type: '一呼百应', icon: '📣', score: 0, color: '#E91E63' }
    ],
    // 最新勋章
    latestMedals: [],
    // 平台活动
    activities: [
      { id: 1, title: '「暖途行动」上线啦', desc: '发布你的第一个求助任务，帮助残障朋友出行', tag: '新活动', tagColor: '#f3514f' },
      { id: 2, title: '打卡挑战赛火热进行中', desc: '连续打卡7天即可获得限定头像框', tag: '进行中', tagColor: '#66CDAA' },
      { id: 3, title: '勋章系统正式上线', desc: '四大系列勋章等你来收集，快来点亮你的勋章墙', tag: '公告', tagColor: '#FF9800' }
    ],
    // 统计数据
    stats: {
      totalLights: 0,
      totalHelps: 0,
      totalPosts: 0
    }
  },

  onLoad() {
    this.loadUserData()
  },

  onShow() {
    this.checkTodayCheckin()
  },

  loadUserData() {
    // In future: load from server
    const checkinDays = wx.getStorageSync('checkinDays') || 0
    const continuousDays = wx.getStorageSync('continuousDays') || 0
    this.setData({
      'userInfo.checkinDays': checkinDays,
      'userInfo.continuousDays': continuousDays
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

  goToMap() {
    wx.switchTab({ url: '/pages/map/map' })
  },

  goToMedals() {
    wx.switchTab({ url: '/pages/medals/medals' })
  },

  goToForum() {
    wx.switchTab({ url: '/pages/bbs/bbs' })
  },

  goToProfile() {
    wx.switchTab({ url: '/pages/profile/profile' })
  }
})
