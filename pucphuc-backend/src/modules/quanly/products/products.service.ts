import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository, DataSource } from 'typeorm';
import { Category } from 'src/modules/categories/entities/category.entity';
import { Product } from 'src/modules/products/entities/product.entity';
import { User } from 'src/modules/users/entities/user.entity';
import { ProductImage } from 'src/modules/products/entities/product-image.entity';
import { ProductDetail } from 'src/modules/products/entities/product-detail.entity';
import { Brand } from 'src/modules/brands/entities/brand.entity';
import slugify from 'slugify';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
    @InjectRepository(ProductImage)
    private readonly productImageRepo: Repository<ProductImage>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(ProductDetail)
    private readonly productDetailRepo: Repository<ProductDetail>,
    @InjectRepository(Brand)
    private readonly brandRepo: Repository<Brand>,
    private readonly dataSource: DataSource,
  ) {}

  // async findAllForAdmin() {
  //   const products = await this.productRepo.find({
  //     relations: ['category', 'brand', 'details', 'images', 'imported_by'],
  //     order: { imported_at: 'DESC' },
  //   });

  //   return products.map((p) => {
  //     const mainImageObj = p.images.find((img) => img.is_main);
  //     const mainImage =
  //       mainImageObj?.image ?? p.image ?? '/uploads/products/default.png';

  //     return {
  //       id: p.id,
  //       name: p.name,
  //       price: Number(p.price),
  //       old_price: Number(p.old_price ?? 0),
  //       discount: p.discount ?? 0,
  //       description: p.description ?? '',
  //       image: p.image ?? '/uploads/products/default.png',
  //       mainImage,
  //       quantity: p.quantity ?? 0,
  //       imei: p.imei ?? null,
  //       serial_number: p.serial_number ?? null,
  //       category: p.category
  //         ? { id: p.category.id, name: p.category.name }
  //         : null,
  //       brand: p.brand ? { id: p.brand.id, name: p.brand.name } : null,
  //       details:
  //         p.details?.map((d) => ({
  //           attribute_name: d.attribute_name,
  //           attribute_value: d.attribute_value,
  //         })) ?? [],
  //       totalDetails: p.details?.length ?? 0,
  //       isActive: p.isActive ?? true,
  //       imported_at: p.imported_at,
  //       imported_by: p.imported_by
  //         ? { id: p.imported_by.id, fullname: p.imported_by.fullname }
  //         : { id: null, fullname: 'Unknown' },
  //     };
  //   });
  // }

  async findAllForAdmin() {
    const products = await this.productRepo.find({
      relations: ['category', 'brand', 'details', 'images', 'imported_by'],
      order: { imported_at: 'DESC' },
    });

    return products.map((p) => {
      // Chọn ảnh chính nếu có
      const mainImageObj = p.images.find((img) => img.is_main);
      const mainImage =
        mainImageObj?.image ?? p.image ?? '/uploads/products/default.png';

      return {
        id: p.id,
        name: p.name,
        price: Number(p.price),
        old_price: Number(p.old_price ?? 0),
        discount: p.discount ?? 0,
        description: p.description ?? '',
        image: p.image ?? '/uploads/products/default.png', // cũ
        images: p.images?.map((img) => img.image) ?? [
          p.image ?? '/uploads/products/default.png',
        ], // <-- trả về mảng tất cả ảnh
        mainImage,
        quantity: p.quantity ?? 0,
        imei: p.imei ?? null,
        serial_number: p.serial_number ?? null,
        category: p.category
          ? { id: p.category.id, name: p.category.name }
          : null,
        brand: p.brand ? { id: p.brand.id, name: p.brand.name } : null,
        details:
          p.details?.map((d) => ({
            attribute_name: d.attribute_name,
            attribute_value: d.attribute_value,
          })) ?? [],
        totalDetails: p.details?.length ?? 0,
        isActive: p.isActive ?? true,
        imported_at: p.imported_at,
        imported_by: p.imported_by
          ? { id: p.imported_by.id, fullname: p.imported_by.fullname }
          : { id: null, fullname: 'Unknown' },
      };
    });
  }

  async create(
    data: {
      name: string;
      slug?: string;
      price: number;
      old_price?: number;
      discount?: number;
      category_id: number;
      brand_id?: number;
      description?: string;
      imei?: string | null;
      serial_number?: string | null;
      images?: string[];
      details?: {
        attribute_name: string;
        attribute_value: string;
        is_warranty?: boolean;
      }[];
    },
    user?: User,
  ) {
    const category = await this.categoryRepo.findOne({
      where: { id: data.category_id },
    });
    if (!category) throw new NotFoundException('Không tìm thấy danh mục');

    let brand: Brand | null = null;
    if (data.brand_id) {
      brand = await this.brandRepo.findOne({ where: { id: data.brand_id } });
      if (!brand) throw new NotFoundException('Không tìm thấy thương hiệu');
    }

    // Tạo product trước
    const product = this.productRepo.create({
      name: data.name,
      price: data.price,
      old_price: data.old_price ?? 0,
      discount: data.discount ?? 0,
      category,
      brand,
      description: data.description ?? '',
      isActive: true,
      quantity: (data as any).quantity ?? 1,
      image:
        data.images && data.images.length > 0
          ? data.images[0]
          : '/uploads/products/default.png',
      imei: data.imei ?? null,
      serial_number: data.serial_number ?? null,
      imported_by: user ?? null,
    });

    // Save lần 1 để có ID
    await this.productRepo.save(product);

    // Tạo slug: ten-san-pham-id
    // product.slug = `${slugify(product.name, { lower: true })}-${product.id}`;

    // Save lần 2 để lưu slug
    await this.productRepo.save(product);

    // Lấy sản phẩm đầy đủ
    const savedProduct = await this.productRepo.findOne({
      where: { id: product.id },
      relations: ['imported_by', 'category', 'brand', 'details', 'images'],
    });

    // Thêm ảnh
    if (data.images && Array.isArray(data.images)) {
      for (let i = 0; i < data.images.length; i++) {
        const productImage = this.productImageRepo.create({
          image: data.images[i],
          is_main: i === 0,
          product,
        });
        await this.productImageRepo.save(productImage);
      }
    }

    // Thêm chi tiết
    if (data.details?.length) {
      for (const d of data.details) {
        const value = Array.isArray(d.attribute_value)
          ? d.attribute_value.join(', ')
          : d.attribute_value;
        const detail = this.productDetailRepo.create({
          attribute_name: d.attribute_name,
          attribute_value: value,
          product,
        });
        await this.productDetailRepo.save(detail);
      }
    }

    if (!savedProduct) {
      throw new NotFoundException('Không tìm thấy sản phẩm sau khi lưu');
    }

    return {
      status: 'success',
      message: 'Thêm sản phẩm thành công',
      product: {
        ...savedProduct,
        imported_by: savedProduct.imported_by
          ? {
              id: savedProduct.imported_by.id,
              fullname: savedProduct.imported_by.fullname,
            }
          : { id: null, fullname: 'Unknown' },
      },
    };
  }

  //
  async update(id: number, updateData: any) {
    // console.log('=== START UPDATE ===');
    // console.log('Product ID:', id);
    // console.log('Update Data:', JSON.stringify(updateData, null, 2));

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      if (updateData.imei === '') {
        updateData.imei = null;
      }

      if (updateData.serial_number === '') {
        updateData.serial_number = null;
      }
      // Tìm product
      const product = await queryRunner.manager.findOne(Product, {
        where: { id },
        relations: ['category', 'brand', 'details', 'images'],
      });

      if (!product) {
        throw new NotFoundException('Không tìm thấy sản phẩm');
      }

      // console.log('Found product:', product.name);

      // Cập nhật category
      if ('category_id' in updateData) {
        if (updateData.category_id === null) {
          product.category = null;
        } else {
          const category = await queryRunner.manager.findOne(Category, {
            where: { id: updateData.category_id },
          });
          if (!category) throw new NotFoundException('Danh mục không hợp lệ');
          product.category = category;
        }
      }

      // Cập nhật brand
      if ('brand_id' in updateData) {
        if (updateData.brand_id === null) {
          product.brand = null;
        } else {
          const brand = await queryRunner.manager.findOne(Brand, {
            where: { id: updateData.brand_id },
          });
          if (!brand) throw new NotFoundException('Thương hiệu không hợp lệ');
          product.brand = brand;
        }
      }

      if ('imported_by_id' in updateData) {
        if (updateData.imported_by_id === null) {
          product.imported_by = null;
        } else {
          const user = await queryRunner.manager.findOne(User, {
            where: { id: updateData.imported_by_id },
          });
          if (!user) throw new NotFoundException('Người dùng không hợp lệ');
          product.imported_by = user;
        }
      }

      // Cập nhật các trường cơ bản
      const allowedFields = [
        'name',
        'price',
        'old_price',
        'discount',
        'quantity',
        'description',
        'isActive',
        'image',
        'imei',
        'serial_number',
      ];

      for (const key of allowedFields) {
        if (updateData[key] !== undefined) {
          product[key] = updateData[key];
        }
      }

      // Lưu product trước
      await queryRunner.manager.save(Product, product);
      // console.log(' Product basic info saved');

      //  XỬ LÝ DETAILS
      if ('details' in updateData) {
        // console.log('🔄 Processing details...');
        // console.log('New details:', updateData.details);

        // Xóa tất cả details cũ
        const oldDetails = await queryRunner.manager.find(ProductDetail, {
          where: { product: { id: product.id } },
        });

        // console.log(`Found ${oldDetails.length} old details, deleting...`);

        if (oldDetails.length > 0) {
          await queryRunner.manager.remove(ProductDetail, oldDetails);
          // console.log(' Old details deleted');
        }

        // Thêm details mới
        if (
          Array.isArray(updateData.details) &&
          updateData.details.length > 0
        ) {
          // console.log(`Adding ${updateData.details.length} new details...`);

          for (const d of updateData.details) {
            // Đảm bảo attribute_value là string
            const value = Array.isArray(d.attribute_value)
              ? d.attribute_value.join(', ')
              : String(d.attribute_value);

            // console.log(`Creating detail: ${d.attribute_name} = ${value}`);

            const newDetail = queryRunner.manager.create(ProductDetail, {
              attribute_name: d.attribute_name,
              attribute_value: value,

              product: product,
            });

            await queryRunner.manager.save(ProductDetail, newDetail);
          }

          // console.log(' New details added');
        } else {
          // console.log('ℹ️ No new details to add');
        }
      }

      //  CẬP NHẬT PRODUCT IMAGE
      if (updateData.images && Array.isArray(updateData.images)) {
        // 🔥 XÓA TẤT CẢ ẢNH CŨ TRƯỚC
        const oldImages = await queryRunner.manager.find(ProductImage, {
          where: { product: { id: product.id } },
        });

        if (oldImages.length > 0) {
          await queryRunner.manager.remove(ProductImage, oldImages);
          // console.log(` Đã xóa ${oldImages.length} ảnh cũ`);
        }

        //  THÊM ẢNH MỚI
        for (let i = 0; i < updateData.images.length; i++) {
          const img = updateData.images[i];
          const finalUrl = typeof img === 'object' ? img.url : img;

          const productImage = queryRunner.manager.create(ProductImage, {
            image: finalUrl,
            is_main: i === 0,
            product,
          });
          await queryRunner.manager.save(ProductImage, productImage);
        }

        // console.log(` Đã thêm ${updateData.images.length} ảnh mới`);
      }

      // Commit transaction
      await queryRunner.commitTransaction();
      // console.log(' Transaction committed');

      // Lấy lại product với đầy đủ relations
      const updatedProduct = await this.productRepo.findOne({
        where: { id },
        relations: ['category', 'brand', 'details', 'images', 'imported_by'],
      });

      // console.log('=== UPDATE COMPLETE ===');
      // console.log(
      //   'Updated product details count:',
      //   updatedProduct.details.length,
      // );

      return {
        status: 'success',
        message: 'Cập nhật sản phẩm thành công',
        product: updatedProduct,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      // console.error('❌ UPDATE ERROR:', error);
      // console.error('Error details:', error.message);
      throw new InternalServerErrorException(
        `Có lỗi xảy ra khi cập nhật sản phẩm: ${error.message}`,
      );
    } finally {
      await queryRunner.release();
    }
  }

  async updateStatus(id: number, isActive: boolean) {
    const product = await this.productRepo.findOne({ where: { id } });
    if (!product) throw new NotFoundException('Không tìm thấy sản phẩm');

    product.isActive = isActive;
    await this.productRepo.save(product);

    return {
      status: 'success',
      message: 'Cập nhật trạng thái sản phẩm thành công',
      isActive,
    };
  }

  async getAttributes() {
    const details = await this.productDetailRepo.find();
    const attrMap = new Map<string, Set<string>>();

    details.forEach((d) => {
      if (!attrMap.has(d.attribute_name)) {
        attrMap.set(d.attribute_name, new Set());
      }
      const values = d.attribute_value.split(',').map((v) => v.trim());
      values.forEach((v) => {
        if (v) attrMap.get(d.attribute_name)?.add(v);
      });
    });

    const result = Array.from(attrMap.entries()).map(
      ([attribute_name, values]) => ({
        attribute_name,
        values: Array.from(values),
      }),
    );

    return result;
  }

  async remove(id: number) {
    const product = await this.productRepo.findOne({
      where: { id },
      relations: ['details', 'images', 'contracts'],
    });

    if (!product) throw new NotFoundException('Không tìm thấy sản phẩm');

    if (product.contracts && product.contracts.length > 0) {
      throw new BadRequestException(
        `Không thể xóa sản phẩm này vì đang được sử dụng trong ${product.contracts.length} hợp đồng. Vui lòng xóa hoặc cập nhật các hợp đồng trước.`,
      );
    }

    try {
      if (product.details.length > 0)
        await this.productDetailRepo.remove(product.details);
      if (product.images.length > 0)
        await this.productImageRepo.remove(product.images);

      await this.productRepo.remove(product);

      return {
        status: 'success',
        message: 'Xóa sản phẩm thành công',
      };
    } catch (err) {
      // console.error(err);

      if (err.code === 'ER_ROW_IS_REFERENCED_2') {
        throw new BadRequestException(
          'Không thể xóa sản phẩm này vì đang được tham chiếu trong hệ thống (hợp đồng, đơn hàng, v.v.)',
        );
      }

      throw new InternalServerErrorException('Có lỗi xảy ra khi xóa sản phẩm');
    }
  }
}
