import { ImageUrl, LongText, RootDTO, ShortText } from "@dev/lib-core";

export interface ProductDTO extends RootDTO {
  title: ShortText
  description: LongText
  category: ShortText
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: ShortText[]
  brand: ShortText
  sku: ShortText
  weight: number
  dimensions: Dimensions
  warrantyInformation: LongText
  shippingInformation: LongText
  availabilityStatus: ShortText
  reviews: Review[]
  returnPolicy: LongText
  minimumOrderQuantity: number
  meta: Meta
  images: ImageUrl[]
  thumbnail: ImageUrl
}

export interface Dimensions {
  width: number
  height: number
  depth: number
}

export interface Review {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

export interface Meta {
  createdAt: string
  updatedAt: string
  barcode: string
  qrCode: string
}


export type CreationProductDTO = Omit<ProductDTO, 'id'>