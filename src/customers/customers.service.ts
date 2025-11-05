import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class CustomersService {
  constructor(private configService: ConfigService) {}

  async create(createCustomerDto: CreateCustomerDto): Promise<unknown> {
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
        `${baseUrl}/customers`,
        createCustomerDto,
        { headers },
      );
      return response.data as unknown;
    } catch (error: unknown) {
      const axiosError = error as any;
      console.error(
        'Error creating customer:',
        axiosError.response?.data || axiosError.message,
      );
      if (axiosError.response) {
        throw new InternalServerErrorException(
          `API Error: ${axiosError.response.status as string} - ${JSON.stringify(axiosError.response.data)}`,
        );
      }
      throw new InternalServerErrorException('Failed to create customer');
    }
  }

  findAll() {
    return `This action returns all customers`;
  }

  findOne(id: number) {
    return `This action returns a #${id} customer`;
  }

  update(id: number, _updateCustomerDto: UpdateCustomerDto) {
    return `This action updates a #${id} customer`;
  }

  remove(id: number) {
    return `This action removes a #${id} customer`;
  }
}
