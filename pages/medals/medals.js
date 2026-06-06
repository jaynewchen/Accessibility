Page({
  data: {
    medalSeries: [
      {
        name: '点灯达人',
        icon: '💡',
        desc: '完成点灯任务获得积分',
        points: 0,
        levels: [
          { level: 1, name: '雪中送炭', score: 50, earned: false, img: '/asserts/medal/点灯达人系列勋章/级别1雪中送炭.png' },
          { level: 2, name: '仁人志士', score: 200, earned: false, img: '/asserts/medal/点灯达人系列勋章/级别2仁人志士.png' },
          { level: 3, name: '侠肝义胆', score: 500, earned: false, img: '/asserts/medal/点灯达人系列勋章/级别3侠肝义胆.png' },
          { level: 4, name: '为民请命', score: 1000, earned: false, img: '/asserts/medal/点灯达人系列勋章/级别4为民请命.png' },
          { level: 5, name: '一盏明灯', score: 2000, earned: false, img: '/asserts/medal/点灯达人系列勋章/级别5一盏明灯.png' }
        ]
      },
      {
        name: '借力而行',
        icon: '🤝',
        desc: '发布求助任务获得积分',
        points: 0,
        levels: [
          { level: 1, name: '求师问友', score: 50, earned: false, img: '/asserts/medal/借力而行系列勋章/级别1求师问友.png' },
          { level: 2, name: '刨根问底', score: 200, earned: false, img: '/asserts/medal/借力而行系列勋章/级别2刨根问底.png' },
          { level: 3, name: '同心协力', score: 500, earned: false, img: '/asserts/medal/借力而行系列勋章/级别3同心协力.png' },
          { level: 4, name: '群策群力', score: 1000, earned: false, img: '/asserts/medal/借力而行系列勋章/级别4群策群力.png' },
          { level: 5, name: '众志成城', score: 2000, earned: false, img: '/asserts/medal/借力而行系列勋章/级别5众志成城.png' }
        ]
      },
      {
        name: '打卡达人',
        icon: '📅',
        desc: '每日打卡获得积分',
        points: 0,
        levels: [
          { level: 1, name: '孜孜不倦', score: 50, earned: false, img: '/asserts/medal/打卡达人系列勋章/级别1孜孜不倦.png' },
          { level: 2, name: '锲而不舍', score: 200, earned: false, img: '/asserts/medal/打卡达人系列勋章/级别2锲而不舍.png' },
          { level: 3, name: '矢志不渝', score: 500, earned: false, img: '/asserts/medal/打卡达人系列勋章/级别3矢志不渝.png' },
          { level: 4, name: '愚公移山', score: 1000, earned: false, img: '/asserts/medal/打卡达人系列勋章/级别4愚公移山.png' },
          { level: 5, name: '精卫填海', score: 2000, earned: false, img: '/asserts/medal/打卡达人系列勋章/级别5精卫填海.png' }
        ]
      },
      {
        name: '一呼百应',
        icon: '📣',
        desc: '论坛发帖回帖获得积分',
        points: 0,
        levels: [
          { level: 1, name: '抛砖引玉', score: 50, earned: false, img: '/asserts/medal/一呼百应系列勋章/级别1抛砖引玉.png' },
          { level: 2, name: '言之有物', score: 200, earned: false, img: '/asserts/medal/一呼百应系列勋章/级别2言之有物.png' },
          { level: 3, name: '妙语连珠', score: 500, earned: false, img: '/asserts/medal/一呼百应系列勋章/级别3妙语连珠.png' },
          { level: 4, name: '旁征博引', score: 1000, earned: false, img: '/asserts/medal/一呼百应系列勋章/级别4旁征博引.png' },
          { level: 5, name: '如沐春风', score: 2000, earned: false, img: '/asserts/medal/一呼百应系列勋章/级别5如沐春风.png' }
        ]
      }
    ],
    activeSeries: 0
  },

  onLoad() {
    // In future: load user's actual medal data from server
  },

  switchSeries(e) {
    const idx = e.currentTarget.dataset.index
    this.setData({ activeSeries: idx })
  }
})
