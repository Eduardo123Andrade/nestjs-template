import { NotFoundException } from '@/exceptions'
import { AuctionItemDTO, CreateAuctionItem, UpdateAuctionItem, UpdateItemsOrder } from '@/interfaces'
import prisma from '@/lib/prisma'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library'

const create = async (auctionItem: CreateAuctionItem, position: number, imagePaths: string[] = []): Promise<AuctionItemDTO> => {
  const data = {
    ...auctionItem,
    position: position,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  const result = await prisma.item.create({
    data: {
      ...data,
      images: {
        create: imagePaths.map((path) => ({
          url: path,
        })),
      },
    },
    include: {
      category: {
        include: {
          subcategories: true,
        },
      },
      subcategory: true,
      images: true,
    },
  })

  return result
}

const getItemById = async (itemId: string): Promise<AuctionItemDTO> => {
  const result = await prisma.item.findUnique({
    where: { id: itemId },
    include: {
      auction: {
        include: {
          status: true,
          user: true,
          items: {
            include: {
              category: {
                include: {
                  subcategories: true,
                },
              },
              subcategory: true,
            },
          },
        },
      },
      category: {
        include: {
          subcategories: true,
        },
      },
      subcategory: true,
    },
  })

  if (!result) {
    throw new NotFoundException('Not found auction for this item')
  }

  return result
}

const unActive = async (itemId: string) => {
  try {
    const result = await prisma.item.update({
      where: { id: itemId },
      data: {
        isActive: false,
        updatedAt: new Date(),
      },
    })
    return !!result
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Item not found')
      }
    }

    throw new Error(error)
  }
}

const update = async (data: UpdateAuctionItem, imagesPath: string[] = []): Promise<AuctionItemDTO> => {
  try {
    const idsToInactive = data.imagesToDelete?.length ? { in: data.imagesToDelete } : undefined

    const result = await prisma.item.update({
      where: { id: data.id },
      data: {
        name: data.name,
        categoryId: data.categoryId,
        subcategoryId: data.subcategoryId,
        description: data.description,
        initialValue: data.initialValue,
        updatedAt: new Date(),

        images: {
          updateMany: {
            where: {
              id: idsToInactive,
            },
            data: { isActive: false },
          },
          createMany: {
            data: imagesPath.map((path) => ({
              url: path,
              active: true,
            })),
          },
        },
      },
      include: {
        images: {
          where: {
            isActive: true,
          },
        },
        category: {
          include: {
            subcategories: true,
          },
        },
        subcategory: true,
      },
    })

    return result
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Item not found')
      }
    }
    throw new Error(error)
  }
}

const updateItemsOrder = async (items: UpdateItemsOrder) => {
  const { auctionId, items: itemsOrder } = items

  const updatePromises = itemsOrder.map(async (item) => {
    const { id, position } = item
    await prisma.item.update({
      where: { id, isActive: true, auctionId },
      data: { position },
    })
  })

  await Promise.all(updatePromises)

  return true
}

export const AuctionItemRepository = {
  create,
  getItemById,
  unActive,
  update,
  updateItemsOrder,
}
