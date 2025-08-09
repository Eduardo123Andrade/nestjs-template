import { ImageDTO, ImageResponse } from '@/interfaces/image.interface'

const formatImage = (image: ImageDTO): ImageResponse => ({
  id: image.id,
  url: image.url,
})

const formatImages = (images: ImageDTO[]): ImageResponse[] => 
  images.map(formatImage)

export const ImageView = {
  formatImage,
  formatImages,
}