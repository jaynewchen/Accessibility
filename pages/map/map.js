Page({
  data: {
    latitude: 39.9042,
    longitude: 116.4074,
    scale: 14,
    markers: [],
    helpTypes: [
      '无障碍电梯',
      '无障碍卫生间',
      '轮椅坡道',
      '盲道设施',
      '坡道过陡',
      '盲道被占',
      '无坡道',
      '无扶手'
    ],
    showHelpModal: false,
    showLightModal: false,
    selectedPoint: null
  },

  onLoad() {
    this.getCurrentLocation()
  },

  getCurrentLocation() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        this.setData({
          latitude: res.latitude,
          longitude: res.longitude,
          markers: [{
            id: 0,
            latitude: res.latitude,
            longitude: res.longitude,
            iconPath: '/asserts/tabbar/map-active.png',
            width: 30,
            height: 30,
            callout: { content: '我的位置', display: 'ALWAYS' }
          }]
        })
      }
    })
  },

  onMapTap(e) {
    this.setData({
      selectedPoint: { latitude: e.detail.latitude, longitude: e.detail.longitude }
    })
  },

  showLightTasks() {
    this.setData({ showLightModal: true })
  },

  showHelpForm() {
    this.setData({ showHelpModal: true })
  },

  closeLightModal() {
    this.setData({ showLightModal: false })
  },

  closeHelpModal() {
    this.setData({ showHelpModal: false })
  },

  startNavigation() {
    wx.showModal({
      title: '温馨提示',
      content: '本小程序仅提供简易的导航功能，需要全面的导航能力，请移步至专业的地图APP进行导航。',
      showCancel: false,
      confirmText: '我知道了'
    })
  }
})
