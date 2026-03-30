import { Controller, Get, Param, Post, Query, Delete, Body } from "@nestjs/common";
import { ProductService } from "./product.service";
import { ProductCreateDTO } from "./product.dto";


@Controller('product')
export class ProductController {

    constructor(
        private readonly productService: ProductService
    ) {}
    @Post()
    createProduct(@Body() ProductCreateDTO: ProductCreateDTO){
        return this.productService.createProduct(ProductCreateDTO)
    }

    @Get()
    findAllProducts(){
        return this.productService.getAllProducts()
    }
}