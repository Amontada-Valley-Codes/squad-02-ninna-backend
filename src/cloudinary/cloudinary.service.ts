import { Injectable, Logger } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { ImageObject } from './types/image_object';
import { Readable } from 'node:stream';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name);



  async uploadImage(buffer: Buffer): Promise<ImageObject> {
    try {
      return await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'places' },
          (error, result) => {
            if (error || !result) {
              this.logger.error(`Erro no upload da imagem: ${error?.message}`);
              return reject(error || new Error('Upload falhou!'));
            }

            const image: ImageObject = {
              url: result.secure_url,
              public_id: result.public_id,
            };

            this.logger.log(`Upload concluído: ${result.public_id}`);
            resolve(image);
          },
        );

        const readable = new Readable();
        readable.push(buffer);
        readable.push(null);
        readable.pipe(stream);
      });
    } catch (error) {
      this.logger.error(`Erro inesperado ao fazer upload: ${error.message}`, error.stack);
      throw error;
    }
  }



  async deleteImage(public_id: string): Promise<void> {
    try {
      const result = await cloudinary.uploader.destroy(public_id);

      if (result.result !== 'ok' && result.result !== 'not found') {
        this.logger.warn(`Imagem não pôde ser excluída: ${result.result}`);
        throw new Error(`Falha ao excluir imagem: ${result.result}`);
      }

      this.logger.log(`Imagem excluída: ${public_id}`);
    } catch (error) {
      this.logger.error(`Erro ao excluir imagem ${public_id}: ${error.message}`, error.stack);
      throw error;
    }
  }
}
