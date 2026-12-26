// サブのタグを付けたいときだけ tag: "温泉" のように書きます
const GROUPS = {

  // ===== 食事 =====
  "食事": [
    { name: "くるくる 柏陽店", lat: 43.8218097, lng: 143.9121142, date: "", memo: "寿司", url: "https://www.google.co.jp/maps/place/%E3%81%8F%E3%82%8B%E3%81%8F%E3%82%8B+%E6%9F%8F%E9%99%BD%E5%BA%97/@43.7644439,143.7213549,11.42z/data=!4m6!3m5!1s0x5f6d56d38062688d:0x21742cd66a128d1c!8m2!3d43.8218097!4d143.9121142!16s%2Fg%2F1tg4wn69?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "とんかつ丸七 門前仲町本店", lat: 35.6735036, lng: 139.794844, date: "", memo: "とんかつ", url: "https://www.google.co.jp/maps/place/%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4%E4%B8%B8%E4%B8%83+%E9%96%80%E5%89%8D%E4%BB%B2%E7%94%BA%E6%9C%AC%E5%BA%97/@35.7809654,139.5341921,10.25z/data=!4m6!3m5!1s0x6018894430277991:0xa4687055351b8b16!8m2!3d35.6735036!4d139.794844!16s%2Fg%2F11qg5939r9?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "小川商店", lat: 34.8503103, lng: 138.2518143, date: "", memo: "ハンバーグ", url: "https://www.google.co.jp/maps/place/%E5%B0%8F%E5%B7%9D%E5%95%86%E5%BA%97/@34.8517649,138.253101,16.25z/data=!3m1!5s0x601a4ff6d56ab201:0x80b4c1bef28c1a83!4m6!3m5!1s0x601a4556f99e6547:0x563a7d57816c690b!8m2!3d34.8503103!4d138.2518143!16s%2Fg%2F11c0pz77qf?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "山梨屋", lat: 34.7431897, lng: 137.9259381, date: "", memo: "寿司", url: "https://www.google.co.jp/maps/place/%E5%B1%B1%E6%A2%A8%E5%B1%8B/@34.7431897,137.9257772,21z/data=!4m6!3m5!1s0x601afad5cc24b977:0x35c4e8c458ef7360!8m2!3d34.7431897!4d137.9259381!16s%2Fg%2F1vcl3v2p?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "北京本店", lat: 34.967766, lng: 137.059191, date: "", memo: "北京飯", url: "https://www.google.co.jp/maps/place/%E5%8C%97%E4%BA%AC%E6%9C%AC%E5%BA%97/@34.9325915,137.5402174,9.92z/data=!4m6!3m5!1s0x60049961c40fb163:0x517f8b0393da8386!8m2!3d34.967766!4d137.059191!16s%2Fg%2F1td9_mx2?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "トミーズ", lat: 34.6779928, lng: 135.0948121, date: "", memo: "フライドポテト", url: "https://www.google.co.jp/maps/place/%E3%83%88%E3%83%9F%E3%83%BC%E3%82%BA/@34.7252137,135.0481302,10.79z/data=!4m6!3m5!1s0x6000877e0b6aabe5:0x889bdaad3e442f65!8m2!3d34.6779928!4d135.0948121!16s%2Fg%2F11g0hlyprj?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "おぐらチェーン レストラン つの", lat: 32.2825497, lng: 131.5695718, date: "", memo: "チキン南蛮", url: "https://www.google.co.jp/maps/place/%E3%81%8A%E3%81%90%E3%82%89%E3%83%81%E3%82%A7%E3%83%BC%E3%83%B3+%E3%83%AC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%B3+%E3%81%A4%E3%81%AE/@32.2768777,131.5609697,15.75z/data=!4m6!3m5!1s0x354742faf6c8f0dd:0xb058fa8a265ef159!8m2!3d32.2825497!4d131.5695718!16s%2Fg%2F1tkv7kr9?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "おぐら 本店", lat: 31.9158801, lng: 131.423694, date: "", memo: "チキン南蛮", url: "https://www.google.co.jp/maps/place/%E3%81%8A%E3%81%90%E3%82%89+%E6%9C%AC%E5%BA%97/@31.9843808,131.1465386,11.08z/data=!4m6!3m5!1s0x3538b76a8017a36b:0xfa891ac222318933!8m2!3d31.9158801!4d131.423694!16s%2Fg%2F1tfjc9b3?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
  ],

  // ===== 景色 =====
  "景色": [
    { name: "四季彩の丘", lat: 43.5291728, lng: 142.4650824, date: "", memo: "花畑", url: "https://www.google.co.jp/maps/place/%E5%9B%9B%E5%AD%A3%E5%BD%A9%E3%81%AE%E4%B8%98/@43.1804916,142.5103187,8z/data=!4m14!1m7!3m6!1s0x5f0cc5f3eeebd377:0xdb20495a42f8ed1c!2z44OR44OD44OB44Ov44O844Kv44Gu6Lev!8m2!3d43.6306405!4d142.4283172!16s%2Fg%2F11mpc297kx!3m5!1s0x5f0cc855b90fe20d:0xa8fd370f4781183e!8m2!3d43.5291728!4d142.4650824!16s%2Fg%2F1231g570?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "白金青い池", lat: 43.4934738, lng: 142.6142144, date: "", memo: "青池と白樺", url: "https://www.google.co.jp/maps/place/%E7%99%BD%E9%87%91%E9%9D%92%E3%81%84%E6%B1%A0/@43.1804916,142.5103187,8z/data=!4m14!1m7!3m6!1s0x5f0cc5f3eeebd377:0xdb20495a42f8ed1c!2z44OR44OD44OB44Ov44O844Kv44Gu6Lev!8m2!3d43.6306405!4d142.4283172!16s%2Fg%2F11mpc297kx!3m5!1s0x5f0ccc62de222a6f:0x4cd181f9f4b779e!8m2!3d43.4934738!4d142.6142144!16s%2Fg%2F112yg4fmk?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "青池", lat: 40.5604686, lng: 139.9847863, date: "", memo: "青池", url: "https://www.google.co.jp/maps/place/%E9%9D%92%E6%B1%A0/@40.7950199,140.2700426,9.33z/data=!4m6!3m5!1s0x5f9a5dcd2c67a431:0xf7acbb7b48bd1007!8m2!3d40.5604686!4d139.9847863!16s%2Fg%2F11hdqwj0sq?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "恐山菩提寺", lat: 41.3282428, lng: 141.0898174, tag: "温泉", date: "", memo: "", url: "https://www.google.co.jp/maps/place/%E6%81%90%E5%B1%B1%E8%8F%A9%E6%8F%90%E5%AF%BA/@41.3254142,141.0881394,16.46z/data=!4m6!3m5!1s0x5f9c3dc695d43c7f:0xedc78897a361e9ab!8m2!3d41.3282428!4d141.0898174!16s%2Fg%2F121yhcbq?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "小杉の大杉", lat: 38.8154878, lng: 140.1819795, date: "", memo: "トトロの木", url: "https://www.google.co.jp/maps/place/%E5%B0%8F%E6%9D%89%E3%81%AE%E5%A4%A7%E6%9D%89/@38.8156408,140.1828303,18.38z/data=!4m6!3m5!1s0x5f8eaf933645ab0f:0xc77447d55cc99774!8m2!3d38.8154878!4d140.1819795!16s%2Fg%2F11b81x53j1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "気晴らしの池", lat: 38.2468991, lng: 140.1244431, date: "", memo: "蓮と菖蒲", url: "https://www.google.co.jp/maps/place/%E6%B0%97%E6%99%B4%E3%82%89%E3%81%97%E3%81%AE%E6%B1%A0/@38.2464688,140.1227188,18.08z/data=!4m6!3m5!1s0x5f8bbbcc4ded617b:0xec3ca9f88527fa6d!8m2!3d38.2468991!4d140.1244431!16s%2Fg%2F11f65gqpzs?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "加茂湖展望の丘（原黒）", lat: 38.0675492, lng: 138.4384696, date: "", memo: "牡蠣養殖", url: "https://www.google.co.jp/maps/place/%E5%8A%A0%E8%8C%82%E6%B9%96%E5%B1%95%E6%9C%9B%E3%81%AE%E4%B8%98%EF%BC%88%E5%8E%9F%E9%BB%92%EF%BC%89/@38.0681046,138.4396314,18z/data=!4m6!3m5!1s0x5ff35c4ad78dc851:0x6c905749dbe6078f!8m2!3d38.0675492!4d138.4384696!16s%2Fg%2F11fz9y30d6?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "称名滝見台園地", lat: 36.5751234, lng: 137.5195536, date: "", memo: "", url: "https://www.google.co.jp/maps/place/%E7%A7%B0%E5%90%8D%E6%BB%9D%E8%A6%8B%E5%8F%B0%E5%9C%92%E5%9C%B0/@36.57519,137.5210593,17.92z/data=!4m6!3m5!1s0x5ff7e8cf26c38309:0xc9fedac5762c73!8m2!3d36.5751234!4d137.5195536!16s%2Fg%2F11c30_txz8?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "天地魔闘の構えの地", lat: 35.2640436, lng: 135.5529115, tag: "景色", date: "", memo: "", url: "https://www.google.co.jp/maps/place/%E3%80%92601-0751+%E4%BA%AC%E9%83%BD%E5%BA%9C%E5%8D%97%E4%B8%B9%E5%B8%82%E7%BE%8E%E5%B1%B1%E7%94%BA%E5%B3%B6%E4%B8%8A%E5%B0%8F%E6%A0%97%E6%A0%96/@35.2639239,135.5517156,18z/data=!3m1!4b1!4m6!3m5!1s0x600035bb38287857:0x2ea1b31623ccd5e3!8m2!3d35.2640436!4d135.5529115!16s%2Fg%2F1pxxxtk_1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "まぢトンネル", lat: 35.3570213, lng: 134.2394222, date: "", memo: "", url: "https://www.google.co.jp/maps/place/%E3%81%BE%E3%81%A2%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB/@35.3568264,134.2390385,18.96z/data=!4m6!3m5!1s0x355597f346a92f5b:0x80bb742228588a2e!8m2!3d35.3570213!4d134.2394222!16s%2Fg%2F11p20rgjx5?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
  ],

  // ===== 温泉 =====
  "温泉": [
    { name: "吹上露天の湯", lat: 43.4296558, lng: 142.6373048, date: "", memo: "野湯", url: "https://www.google.co.jp/maps/place/%E5%90%B9%E4%B8%8A%E9%9C%B2%E5%A4%A9%E3%81%AE%E6%B9%AF/@43.4300609,142.6368843,17.04z/data=!4m6!3m5!1s0x5f7334f9f144f417:0xeee09ab0527fb793!8m2!3d43.4296558!4d142.6373048!16s%2Fg%2F1tmpvsls?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "リブマックスリゾート函館 鹿部温泉", lat: 42.0722658, lng: 140.7719262, date: "", memo: "リゾートホテル", url: "https://www.google.co.jp/maps/place/%E3%83%AA%E3%83%96%E3%83%9E%E3%83%83%E3%82%AF%E3%82%B9%E3%83%AA%E3%82%BE%E3%83%BC%E3%83%88%E5%87%BD%E9%A4%A8+%E9%B9%BF%E9%83%A8%E6%B8%A9%E6%B3%89/@42.0736062,140.7684096,16.04z/data=!4m9!3m8!1s0x5f9fb3da7933d8ed:0xb64c0fdfb5940c43!5m2!4m1!1i2!8m2!3d42.0722658!4d140.7719262!16s%2Fg%2F11z59l8l6b?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "柏温泉", lat: 40.8061488, lng: 140.4202655, date: "", memo: "※56.2℃", url: "https://www.google.co.jp/maps/place/%E6%9F%8F%E6%B8%A9%E6%B3%89/@40.8057822,140.4181179,18.67z/data=!4m6!3m5!1s0x5f9bbaade05963a1:0x81012b99c2e44fab!8m2!3d40.8061488!4d140.4202655!16s%2Fg%2F1tfy_z0m?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
    { name: "りんご温泉", lat: 38.307552, lng: 140.1620498, date: "", memo: "", url: "https://www.google.co.jp/maps/place/%E3%82%8A%E3%82%93%E3%81%94%E6%B8%A9%E6%B3%89/@38.3192385,140.2806665,9.92z/data=!4m6!3m5!1s0x5f8bb93cad6ec4cf:0xaa66ec2cd1b4a66b!8m2!3d38.307552!4d140.1620498!16s%2Fg%2F11fll9_vky?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
  ],

  // ===== 鑑賞 =====
  "鑑賞": [
  ],

  // ===== 物産 =====
  "物産": [
    { name: "ストックバスターズ 燕店", lat: 37.6489605, lng: 138.9002424, date: "", memo: "", url: "https://www.google.co.jp/maps/place/%E3%82%B9%E3%83%88%E3%83%83%E3%82%AF%E3%83%90%E3%82%B9%E3%82%BF%E3%83%BC%E3%82%BA+%E7%87%95%E5%BA%97/@37.7653528,138.5554257,9.54z/data=!4m6!3m5!1s0x5ff4e37ec4856975:0xbf8bc8429364bc81!8m2!3d37.6489605!4d138.9002424!16s%2Fg%2F1thl0pvg?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" },
  ],
};

// リスト整理
const PLACES = Object.entries(GROUPS).flatMap(([main, list]) =>
  list.map(p => ({ ...p, tag: [...new Set([main, ...[].concat(p.tag || [])])] }))
);
