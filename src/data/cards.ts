import snowKitten from '../assets/snow-kitten.jpg'
import crystalDragon from '../assets/crystal-dragon.jpg'
import sunFox from '../assets/sun-fox.jpg'
import moonBunny from '../assets/moon-bunny.jpg'
import oceanTurtle from '../assets/ocean-turtle.jpg'
import blossomFawn from '../assets/blossom-fawn.jpg'

export interface StarCard {
  id: string
  name: string
  description: string
  image: string
  rarity: 'SSR' | 'SR' | 'R'
}

export const starCards: StarCard[] = [
  { id: 'mint-bear', name: '薄荷熊', description: '把冬日的温柔送给你', image: snowKitten, rarity: 'SSR' },
  { id: 'crystal-dragon', name: '星晶龙', description: '愿每个梦想都闪闪发光', image: crystalDragon, rarity: 'SR' },
  { id: 'golden-fox', name: '鎏金狐', description: '幸运会循着光找到你', image: sunFox, rarity: 'SSR' },
  { id: 'moon-bunny', name: '月兔兔', description: '月光替你收藏小小心愿', image: moonBunny, rarity: 'R' },
  { id: 'ocean-turtle', name: '海蓝龟', description: '慢一点，也会抵达星辰', image: oceanTurtle, rarity: 'SR' },
  { id: 'blossom-fawn', name: '樱花鹿', description: '愿你永远拥有柔软春天', image: blossomFawn, rarity: 'R' },
]

export const PACK_COUNT = 6
