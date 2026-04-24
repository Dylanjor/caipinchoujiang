/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Dish {
  id: number;
  name: string;
  description: string;
  category: string;
  searchUrl: string;
}

export const DISHES: Dish[] = [
  { id: 1, name: "宫保鸡丁", description: "经典川菜，酸辣鲜香，鸡肉软嫩。", category: "川菜", searchUrl: "https://www.baidu.com/s?wd=附近宫保鸡丁" },
  { id: 2, name: "麻婆豆腐", description: "麻、辣、烫、香、酥、嫩、鲜、活。", category: "川菜", searchUrl: "https://www.baidu.com/s?wd=附近麻婆豆腐" },
  { id: 3, name: "回锅肉", description: "川菜之王，肥而不腻，口味浓郁。", category: "川菜", searchUrl: "https://www.baidu.com/s?wd=附近回锅肉" },
  { id: 4, name: "鱼香肉丝", description: "咸甜酸辣，具有浓郁的葱姜蒜香味。", category: "川菜", searchUrl: "https://www.baidu.com/s?wd=附近鱼香肉丝" },
  { id: 5, name: "地三鲜", description: "东北家常菜，土豆、茄子、青椒的完美融合。", category: "东北菜", searchUrl: "https://www.baidu.com/s?wd=附近地三鲜" },
  { id: 6, name: "红烧肉", description: "色彩诱人，肥肉酥烂，瘦肉鲜香。", category: "通用", searchUrl: "https://www.baidu.com/s?wd=附近红烧肉" },
  { id: 7, name: "水煮鱼", description: "鱼肉滑嫩，油而不腻，麻辣感十足。", category: "川菜", searchUrl: "https://www.baidu.com/s?wd=附近水煮鱼" },
  { id: 8, name: "酸汤肥牛", description: "酸爽开胃，肥牛细嫩，汤汁醇厚。", category: "川菜", searchUrl: "https://www.baidu.com/s?wd=附近酸汤肥牛" },
  { id: 9, name: "糖醋里脊", description: "外酥里嫩，酸甜可口，老少皆宜。", category: "通用", searchUrl: "https://www.baidu.com/s?wd=附近糖醋里脊" },
  { id: 10, name: "蒜香排骨", description: "浓郁蒜香，排骨焦脆，肉质紧实。", category: "通用", searchUrl: "https://www.baidu.com/s?wd=附近蒜香排骨" },
  { id: 11, name: "腊肉炒饭", description: "腊味十足，颗粒分明，咸香扑鼻。", category: "湘菜/粤菜", searchUrl: "https://www.baidu.com/s?wd=附近腊肉炒饭" },
  { id: 12, name: "兰州拉面", description: "汤清者醇，肉烂者香，面细者筋。", category: "面点", searchUrl: "https://www.baidu.com/s?wd=附近兰州拉面" },
  { id: 13, name: "重庆火锅", description: "麻辣烫脆，滚烫翻滚，热闹非凡。", category: "火锅", searchUrl: "https://www.baidu.com/s?wd=附近重庆火锅" },
  { id: 14, name: "北京烤鸭", description: "皮酥肉嫩，肥而不腻，传统京味。", category: "京菜", searchUrl: "https://www.baidu.com/s?wd=附近北京烤鸭" },
  { id: 15, name: "广式早茶", description: "点心精致，品类繁多，叹茶人生。", category: "粤菜", searchUrl: "https://www.baidu.com/s?wd=附近广式点心" },
  { id: 16, name: "扬州炒饭", description: "色彩丰富，配料讲究，清淡鲜美。", category: "淮扬菜", searchUrl: "https://www.baidu.com/s?wd=附近扬州炒饭" },
  { id: 17, name: "上海小笼包", description: "皮薄汁多，馅料鲜美，一口一个。", category: "面点", searchUrl: "https://www.baidu.com/s?wd=附近小笼包" },
  { id: 18, name: "干炒牛河", description: "粤菜经典，镬气十足，牛肉滑溜。", category: "粤菜", searchUrl: "https://www.baidu.com/s?wd=附近干炒牛河" },
  { id: 19, name: "长沙臭豆腐", description: "黑如墨，香如肉，闻着臭，吃着香。", category: "小吃", searchUrl: "https://www.baidu.com/s?wd=附近长沙臭豆腐" },
  { id: 20, name: "四川冒菜", description: "一个人的火锅，热气腾腾，香辣自选。", category: "川菜", searchUrl: "https://www.baidu.com/s?wd=附近冒菜" }
];
