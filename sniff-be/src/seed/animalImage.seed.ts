import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnimalImage } from '../repository/AnimalImage.entity';
import { Animal } from '../repository/Animal.entity';

@Injectable()
export class AnimalImageSeeder {
  private readonly logger = new Logger(AnimalImageSeeder.name);

  constructor(
    @InjectRepository(Animal)
    private readonly animalRepository: Repository<Animal>,
    @InjectRepository(AnimalImage)
    private readonly animalImageRepository: Repository<AnimalImage>,
  ) {}

  async seed(): Promise<void> {
    this.logger.log('Starting AnimalImage seeding process...');

    const animals = await this.animalRepository.find();
    const images = [
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/ddkfbfpkdqmwx4esljcv.png',
        animalId: 1,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/uvzrsfk6pufhdrkdpnod.png',
        animalId: 2,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/bxoktqufbvqifw8zxwsl.png',
        animalId: 3,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/ojqy58pcyihtz1qzxubi.png',
        animalId: 4,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/ulqcvyux9idwuwlwijzz.png',
        animalId: 5,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/nwb1nnwmnm0njnltepvi.png',
        animalId: 6,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/bspkycriwthizsyym5or.png',
        animalId: 7,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/c7an9ksiy63yvmfnhsff.png',
        animalId: 8,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/ok1gbifzabtvlnk4h7la.png',
        animalId: 9,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/iaxuebxwjcuvhkoezhvh.png',
        animalId: 10,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/ojqy58pcyihtz1qzxubi.png',
        animalId: 11,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/idnqcpwdesurhlhp6jiw.png',
        animalId: 12,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/nwb1nnwmnm0njnltepvi.png',
        animalId: 13,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/wamxewuzadml0icclwo9.png',
        animalId: 14,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/c7svrqy1bvyd4rjw3f90.png',
        animalId: 15,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/Picture_qtkg5n.png',
        animalId: 16,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/Picture_g24gkb.png',
        animalId: 17,
      },
      {
        url: 'https://learnonstorageforimages.blob.core.windows.net/images/Picture_iokblb.png',
        animalId: 18,
      },
    ];

    if (animals.length === 0) {
      this.logger.warn(
        'No animals found in the database. Skipping image seeding.',
      );
      return;
    }

    for (const image of images) {
      const animal = animals.find((a) => a.id === image.animalId);

      if (!animal) {
        this.logger.warn(
          `Animal with ID ${image.animalId} not found. Skipping image.`,
        );
        continue;
      }

      const newImage = this.animalImageRepository.create({
        url: image.url,
        animal: animal,
      });

      try {
        await this.animalImageRepository.save(newImage);
        this.logger.log(`Image seeded for animal: ${animal.name}`);
      } catch (error) {
        this.logger.error(
          `Failed to seed image for animal ID: ${image.animalId}. Error: ${error.message}`,
          error.stack,
        );
      }
    }

    this.logger.log('AnimalImage seeding process completed.');
  }
}
