import { Column, Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity("products")
export class Product {
    @PrimaryGeneratedColumn('uuid')
    id: string
    
    @Column({
        nullable: false,
        unique: true
    })
    title: string

    @Column({
        nullable: false
    })
    price: number
    
}