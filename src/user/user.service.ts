import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';
import { ImageObject } from 'src/cloudinary/types/image_object';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
  ) { }

  async findAll() {
    const users = await this.prisma.user.findMany({
      select: { name: true, email: true, role: true, phone: true }
    });
    return users;
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        name: true,
        email: true,
        role: true,
        phone: true,
        pictures: true,
        company: {
          select: {
            name: true
          }
        }
      }
    });
    if (!user) throw new NotFoundException('Usuário não encontrado!');
    return user;
  }

  async findAllByCompany(companyId: string) {
    const company = await this.prisma.company.findUnique({
      where: { id: companyId },
      select: {
        id: true,
        name: true,
        users: {
          select: {
            name: true,
            email: true,
            role: true,
            phone: true
          }
        }
      },
    });


    if (!company) throw new NotFoundException('Companhia não encontrada!');

    return company.users;
  }


  async update(id: string, updateUserDto: UpdateUserDto, newImage?: Express.Multer.File) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Usuário não encontrado!');

    let hashedPassword: string | undefined;
    if (updateUserDto.password) {
      hashedPassword = await bcrypt.hash(updateUserDto.password, 10);
    }

    let newImageData: ImageObject | undefined;

    const picture = user.pictures as ImageObject | undefined;

    // Se já existir imagem anterior e for enviado novo arquivo, deletar
    if (picture?.public_id && newImage) {
      await this.cloudinaryService.deleteImage(picture.public_id);
    }

    // Se foi enviada uma nova imagem, faz upload
    if (newImage) {
      const uploadResult = await this.cloudinaryService.uploadImage(newImage.buffer);

      newImageData = {
        url: (uploadResult as any).url,
        public_id: (uploadResult as any).public_id,
      };
    }

    // Atualiza o usuário no banco
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        ...updateUserDto,
        password: hashedPassword ?? user.password, // mantém a senha antiga se não alterar
        pictures: newImageData ?? picture, // usa undefined se picture for null
      },
    });

    return updatedUser;
  }



  async remove(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!user) throw new NotFoundException('Usuário não encontrado!');

    await this.prisma.user.update({
      where: { id },
      data: { status: 'INACTIVE' },
    });
    return user;
  }
}
