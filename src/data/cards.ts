import boxImage from '../assets/astra-box.webp'
import cardBackImage from '../assets/card-back.webp'
import snowKittenImage from '../assets/snow-kitten.jpg'
import crystalDragonImage from '../assets/crystal-dragon.jpg'
import sunFoxImage from '../assets/sun-fox.jpg'
import moonBunnyImage from '../assets/moon-bunny.jpg'
import oceanTurtleImage from '../assets/ocean-turtle.jpg'
import blossomFawnImage from '../assets/blossom-fawn.jpg'
import sssTestImage from '../assets/sss-test.png'



export interface StarCard {
  id: string
  name: string
  description: string
  image: string
  rarity: 'SSR' | 'SR' | 'R' | 'SSS'
}

export const BOX_IMAGE = boxImage
export const CARD_BACK_IMAGE = cardBackImage

export const STAR_CARDS: StarCard[] = [
  { id: 'snow-kitten', name: '薄荷熊', description: '把冬日的温柔送给你', image: snowKittenImage, rarity: 'SSR' },
  { id: 'crystal-dragon', name: '星晶龙', description: '愿每个梦想都闪闪发光', image: crystalDragonImage, rarity: 'SR' },
  { id: 'sun-fox', name: '鎏金狐', description: '幸运会循着光找到你', image: sunFoxImage, rarity: 'SSR' },
  { id: 'moon-bunny', name: '月兔兔', description: '月光替你收藏小小心愿', image: moonBunnyImage, rarity: 'R' },
  { id: 'ocean-turtle', name: '海蓝龟', description: '慢一点，也会抵达星辰', image: oceanTurtleImage, rarity: 'SR' },
  { id: 'blossom-fawn', name: '樱花鹿', description: '愿你永远拥有柔软春天', image: blossomFawnImage, rarity: 'R' },
  { id: 'sss-test', name: '星羽灵雀', description: '以星辉羽翼，守护每一个闪耀的愿望', image: sssTestImage, rarity: 'SSS' },
]
