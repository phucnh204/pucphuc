import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Like, MoreThan, Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  //   async findAll() {
  //   const BASE_URL = process.env.BASE_URL || 'https://nhuttanstore.com';

  //   const products = await this.productRepo.find({
  //     relations: ['category', 'brand', 'details', 'images', 'imported_by'],
  //     where: { isActive: true },
  //     order: { imported_at: 'DESC' },
  //   });

  //   const filtered = products.filter((p) => (p.quantity ?? 0) > 0);

  //   return filtered.map((p) => {
  //     const allImages = [
  //       ...(p.image ? [{ url: `${BASE_URL}${p.image}`, is_main: true }] : []),
  //       ...(p.images?.map((img) => ({ url: `${BASE_URL}${img.image}`, is_main: img.is_main })) ?? []),
  //     ];

  //     return {
  //       id: p.id,
  //       name: p.name,
  //       price: Number(p.price),
  //       old_price: Number(p.old_price),
  //       discount: p.discount,
  //       gift: p.gift ?? null,
  //       gift_type: p.gift_type ?? null,
  //       quantity: p.quantity,
  //       imported_at: p.imported_at,
  //       imported_by: p.imported_by
  //         ? { id: p.imported_by.id, name: p.imported_by.username }
  //         : null,
  //       category: p.category ? { id: p.category.id, name: p.category.name } : null,
  //       brand: p.brand ? { id: p.brand.id, name: p.brand.name } : null,
  //       details:
  //         p.details?.map((d) => ({
  //           attribute_name: d.attribute_name,
  //           attribute_value: d.attribute_value,
  //         })) ?? [],
  //       images: allImages.length > 0 ? allImages : [{ url: `${BASE_URL}/uploads/products/default.png`, is_main: true }],
  //     };
  //   });
  // }

  async findByCategory(slug: string, page = 1, limit = 5) {
    if (limit < 1) return { total: 0, data: [] };

    // Lấy category theo slug
    const category = await this.categoryRepo.findOne({ where: { slug } });
    if (!category) throw new NotFoundException('Không tìm thấy danh mục');

    // Lấy products theo category
    const [products, total] = await this.productRepo.findAndCount({
      where: {
        category: { id: category.id },
        isActive: true,
        quantity: MoreThan(0),
      },
      relations: ['brand', 'details', 'images'],
      skip: (page - 1) * limit,
      take: limit,
      order: { imported_at: 'DESC' },
    });

    // Base URL backend
    const BASE_URL = process.env.API_URL || 'http://localhost:8000';

    const formattedProducts = products.map((p) => {
      // Tạo mảng allImages đầy đủ
      const allImages = [
        ...(p.image
          ? [
              {
                url: `${BASE_URL}${p.image.startsWith('/') ? '' : '/'}${p.image}`,
                is_main: true,
              },
            ]
          : []),
        ...(p.images
          ?.filter((img) => img.image) // loại bỏ các img.image = null
          .map((img) => ({
            url: `${BASE_URL}${img.image!.startsWith('/') ? '' : '/'}${img.image}`,
            is_main: img.is_main,
          })) ?? []),
      ];

      return {
        id: p.id,
        name: p.name,
        price: Number(p.price),
        old_price: Number(p.old_price),
        discount: p.discount,
        gift: p.gift ?? null,
        gift_type: p.gift_type ?? null,
        brand: p.brand ? { id: p.brand.id, name: p.brand.name } : null,
        details:
          p.details?.map((d) => ({
            attribute_name: d.attribute_name,
            attribute_value: d.attribute_value,
          })) ?? [],
        images:
          allImages.length > 0
            ? allImages
            : [
                {
                  url: `${BASE_URL}/uploads/products/default.png`,
                  is_main: true,
                },
              ],
      };
    });

    return { total, data: formattedProducts };
  }

  async findOne(id: number) {
    const BASE_URL = process.env.API_URL || 'http://localhost:8000';

    const product = await this.productRepo.findOne({
      where: { id, isActive: true },
      relations: ['category', 'brand', 'details', 'images', 'imported_by'],
    });

    if (!product) throw new NotFoundException('Không tìm thấy sản phẩm');

    // Xử lý image chính + mảng images phụ
    const allImages = [
      ...(product.image
        ? [
            {
              url: `${BASE_URL}${product.image.startsWith('/') ? '' : '/'}${
                product.image
              }`,
              is_main: true,
            },
          ]
        : []),

      ...(product.images
        ?.filter((img) => img.image)
        .map((img) => ({
          url: `${BASE_URL}${img.image?.startsWith('/') ? '' : '/'}${
            img.image
          }`,
          is_main: img.is_main,
        })) ?? []),
    ];

    return {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      // old_price: Number(product.old_price),
      // discount: product.discount,
      // gift: product.gift ?? null,
      // gift_type: product.gift_type ?? null,
      quantity: product.quantity,
      bransd: product.brand
        ? { id: product.brand.id, name: product.brand.name }
        : null,
      imported_at: product.imported_at,
      // imported_by: product.imported_by
      //   ? { id: product.imported_by.id, name: product.imported_by.username }
      //   : null,
      description: product.description ?? null,
      category: product.category
        ? { id: product.category.id, name: product.category.name }
        : null,

      brand: product.brand
        ? { id: product.brand.id, name: product.brand.name }
        : null,

      details:
        product.details?.map((d) => ({
          attribute_name: d.attribute_name,
          attribute_value: d.attribute_value,
        })) ?? [],

      images:
        allImages.length > 0
          ? allImages
          : [
              {
                url: `${BASE_URL}/uploads/products/default.png`,
                is_main: true,
              },
            ],
    };
  }

  // async findBySlug(slug: string) {
  //   const BASE_URL = process.env.API_URL || 'http://localhost:8000';

  //   const product = await this.productRepo.findOne({
  //     // where: { slug, isActive: true },
  //     relations: ['category', 'brand', 'details', 'images', 'imported_by'],
  //   });

  //   if (!product) throw new NotFoundException('Không tìm thấy sản phẩm');

  //   const allImages = [
  //     ...(product.image
  //       ? [
  //           {
  //             url: `${BASE_URL}${product.image.startsWith('/') ? '' : '/'}${product.image}`,
  //             is_main: true,
  //           },
  //         ]
  //       : []),

  //     ...(product.images
  //       ?.filter((img) => img.image)
  //       .map((img) => ({
  //         url: `${BASE_URL}${img.image?.startsWith('/') ? '' : '/'}${img.image}`,
  //         is_main: img.is_main,
  //       })) ?? []),
  //   ];

  //   return {
  //     id: product.id,
  //     name: product.name,
  //     slug: product.slug,
  //     price: Number(product.price),
  //     old_price: Number(product.old_price),
  //     discount: product.discount,
  //     gift: product.gift ?? null,
  //     gift_type: product.gift_type ?? null,
  //     quantity: product.quantity,
  //     imported_at: product.imported_at,

  //     category: product.category
  //       ? { id: product.category.id, name: product.category.name }
  //       : null,

  //     brand: product.brand
  //       ? { id: product.brand.id, name: product.brand.name }
  //       : null,

  //     details:
  //       product.details?.map((d) => ({
  //         attribute_name: d.attribute_name,
  //         attribute_value: d.attribute_value,
  //       })) ?? [],

  //     images:
  //       allImages.length > 0
  //         ? allImages
  //         : [
  //             {
  //               url: `${BASE_URL}/uploads/products/default.png`,
  //               is_main: true,
  //             },
  //           ],
  //   };
  // }

  async search(keyword: string, page = 1, limit = 10) {
    if (!keyword || keyword.trim() === '') {
      return { total: 0, data: [] };
    }

    const BASE_URL = process.env.API_URL || 'http://localhost:8001';

    const [products, total] = await this.productRepo.findAndCount({
      where: [
        { name: ILike(`%${keyword}%`), isActive: true, quantity: MoreThan(0) },
        {
          description: ILike(`%${keyword}%`),
          isActive: true,
          quantity: MoreThan(0),
        },
      ],
      relations: ['brand', 'category', 'images'],
      skip: (page - 1) * limit,
      take: limit,
      order: { imported_at: 'DESC' },
    });

    const formatted = products.map((p) => ({
      id: p.id,
      name: p.name,
      price: Number(p.price),
      brand: p.brand ? { id: p.brand.id, name: p.brand.name } : null,
      category: p.category
        ? { id: p.category.id, name: p.category.name }
        : null,

      images:
        p.images && p.images.length > 0
          ? p.images.map((img) => ({
              url: `${BASE_URL}${(img.image || '').startsWith('/') ? '' : '/'}${img.image || ''}`,

              is_main: img.is_main,
            }))
          : [
              {
                url: `${BASE_URL}/uploads/products/default.png`,
                is_main: true,
              },
            ],
    }));

    return { total, data: formatted };
  }
}
