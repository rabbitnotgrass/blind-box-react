export interface StarCard {
  id: string
  name: string
  description: string
  image: string
  rarity: 'SSR' | 'SR' | 'R'
}

const asset = (name: string) =>
  `https://raw.githubusercontent.com/rabbitnotgrass/blind-box-web/main/astra-demo/assets/${name}`

export const BOX_IMAGE = asset('astra-box.webp')
export const CARD_BACK_IMAGE = asset('card-back.webp')

export const STAR_CARDS: StarCard[] = [
  { id: 'snow-kitten', name: '薄荷熊', description: '把冬日的温柔送给你', image: asset('snow-kitten.jpg'), rarity: 'SSR' },
  { id: 'crystal-dragon', name: '星晶龙', description: '愿每个梦想都闪闪发光', image: asset('crystal-dragon.jpg'), rarity: 'SR' },
  { id: 'sun-fox', name: '鎏金狐', description: '幸运会循着光找到你', image: asset('sun-fox.jpg'), rarity: 'SSR' },
  { id: 'moon-bunny', name: '月兔兔', description: '月光替你收藏小小心愿', image: asset('moon-bunny.jpg'), rarity: 'R' },
  { id: 'ocean-turtle', name: '海蓝龟', description: '慢一点，也会抵达星辰', image: asset('ocean-turtle.jpg'), rarity: 'SR' },
  { id: 'blossom-fawn', name: '樱花鹿', description: '愿你永远拥有柔软春天', image: asset('blossom-fawn.jpg'), rarity: 'R' },
]
