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
    selectedHelpTypes: [],
    showHelpModal: false,
    showLightModal: false,
    showSearchModal: false,
    selectedPoint: null,
    searchKeyword: ''
  },

  onLoad() {
    this.getCurrentLocation()
  },

  getCurrentLocation() {
    const that = this
    wx.getLocation({
      type: 'gcj02',
      success(res) {
        that.setData({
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
        that.updateSelectedPoint()
      }
    })
  },

  // 搜索
  onSearchTap() {
    this.setData({ showSearchModal: true, searchKeyword: '' })
  },

  closeSearchModal() {
    this.setData({ showSearchModal: false })
  },

  onSearchInput(e) {
    this.setData({ searchKeyword: e.detail.value })
  },

  doSearch() {
    const keyword = this.data.searchKeyword.trim()
    if (!keyword) {
      wx.showToast({ title: '请输入搜索关键词', icon: 'none' })
      return
    }
    // 简易地理编码
    const that = this
    wx.showLoading({ title: '搜索中...' })
    wx.request({
      url: 'https://apis.map.qq.com/ws/geocoder/v1/',
      data: {
        address: keyword,
        key: 'TO4BZ-G43LD-G6744-PKIFV-VZYKV-WOBRW'
      },
      success(res) {
        wx.hideLoading()
        if (res.data.status === 0 && res.data.result) {
          const loc = res.data.result.location
          that.setData({
            latitude: loc.lat,
            longitude: loc.lng,
            scale: 16,
            showSearchModal: false,
            selectedPoint: { latitude: loc.lat, longitude: loc.lng }
          })
          that.updateSelectedPoint()
        } else {
          wx.showToast({ title: '未找到该地点', icon: 'none' })
        }
      },
      fail() {
        wx.hideLoading()
        wx.showToast({ title: '搜索失败，请检查网络', icon: 'none' })
      }
    })
  },

  // 通过拖动地图中心选点
  onRegionChange(e) {
    if (e.type === 'end' && e.causedBy === 'drag') {
      this.updateSelectedPoint()
    }
  },

  updateSelectedPoint() {
    const mapCtx = wx.createMapContext('mainMap')
    const that = this
    mapCtx.getCenterLocation({
      success(res) {
        that.setData({
          selectedPoint: { latitude: res.latitude, longitude: res.longitude }
        })
      }
    })
  },

  onMapTap(e) {
    this.setData({
      selectedPoint: { latitude: e.detail.latitude, longitude: e.detail.longitude }
    })
  },

  // 求助类型标签切换
  toggleHelpType(e) {
    const idx = e.currentTarget.dataset.index
    const type = this.data.helpTypes[idx]
    let selected = [...this.data.selectedHelpTypes]
    const pos = selected.indexOf(type)
    if (pos > -1) {
      selected.splice(pos, 1)
    } else {
      selected.push(type)
    }
    this.setData({ selectedHelpTypes: selected })
  },

  showLightTasks() {
    this.setData({ showLightModal: true })
  },

  showHelpForm() {
    this.updateSelectedPoint()
    this.setData({ showHelpModal: true })
  },

  closeLightModal() {
    this.setData({ showLightModal: false })
  },

  closeHelpModal() {
    this.setData({ showHelpModal: false, selectedHelpTypes: [] })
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
