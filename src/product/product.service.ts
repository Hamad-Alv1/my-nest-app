import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    private product =[{ id: 1, name: 'Mobile' }, { id: 2, name: 'Tablet' }, { id: 3, name: 'Laptop' }];
    getAllProducts(){
        return this.product; 
    }
    getProductbyId(id: number){
        return this.product.find(product => product.id === id);
    }
}
 