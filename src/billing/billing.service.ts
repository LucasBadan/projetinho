import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateBillingDto } from './dto/create-billing.dto';
import { UpdateBillingDto } from './dto/update-billing.dto';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class BillingService {
  constructor(private configService: ConfigService) {}
  async create(createBillingDto: CreateBillingDto): Promise<unknown> {
    try {
      const apiKey = this.configService.get<string>('ASAAS_API_KEY');
      const baseUrl = this.configService.get<string>('ASAAS_BASE_URL');

      if (!apiKey || !baseUrl) {
        throw new InternalServerErrorException('Missing API configuration');
      }

      const headers = {
        'access-token': apiKey,
        'content-type': 'application/json',
      };

      const response = await axios.post(
        `${baseUrl}/payments`,
        createBillingDto,
        { headers },
      );
      return response.data as unknown;
    } catch (error: unknown) {
      const axiosError = error as any;
      console.error(
        'Error creating billing:',
        axiosError.response?.data || axiosError.message,
      );
      if (axiosError.response) {
        throw new InternalServerErrorException(
          `API Error: ${axiosError.response.status as string} - ${JSON.stringify(axiosError.response.data)}`,
        );
      }
      throw new InternalServerErrorException('Failed to create billing');
    }
  }

  findAll() {
    return `This action returns all billing`;
  }

  findOne(id: number) {
    return `This action returns a #${id} billing`;
  }

  update(id: number, _updateBillingDto: UpdateBillingDto) {
    return `This action updates a #${id} billing`;
  }

  remove(id: number) {
    return `This action removes a #${id} billing`;
  }
}
