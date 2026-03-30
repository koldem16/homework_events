import { Inject, Injectable, } from "@nestjs/common";
import { ProductCreateDTO, } from "./product.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "./product.entity";
import { Repository } from "typeorm";

@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>
    ){}

    createProduct(ProductCreateDTO: ProductCreateDTO) {
        return this.productRepository.save(ProductCreateDTO)
    }

    getAllProducts(){
        return this.productRepository.find()
    }
}


