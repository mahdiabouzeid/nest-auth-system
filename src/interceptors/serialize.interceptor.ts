import{
 UseInterceptors,
 NestInterceptor,
ExecutionContext,
CallHandler
} from
'@nestjs/common'

import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'
import { plainToClass } from 'class-transformer'
export function serialize(dto:any){
return UseInterceptors(new SerializeInterceptor(dto))
}
export class SerializeInterceptor implements NestInterceptor{
    constructor(private dto:any){

    }
 intercept(context: ExecutionContext, handler: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
    
    //console.log('im running before hamdler',context)

     return handler.handle().pipe(
         map((data: any) => {
            //console.log('Im runnung before response is sent out',data)
            return plainToClass(this.dto,data,{excludeExtraneousValues:true})
            })
     )
 }
}