import { Controller, Session,Post,Body, Get , Patch,Param,Query,Delete,UseGuards} from '@nestjs/common';
import { UsersService } from './users.service';
import {CreateUserDto} from'./dtos/create-user.dto'
import { UpdateUserDto } from './dtos/update-user.dto';
import { SerializeInterceptor } from 'src/interceptors/serialize.interceptor';
import { NotFoundException , UseInterceptors,ClassSerializerInterceptor} from '@nestjs/common';
import { UserDto } from './dtos/user.dto';
import {serialize} from'../interceptors/serialize.interceptor';
import { AuthService } from './auth.service';
import { CurrentUser } from './decorators/current-user.decorator';
import { CurrentUserInterceptor } from './interceptors/current-user.interceptor';
import { User } from './user.entity';
import { AuthGuard } from 'src/guards/auth.guards';
@Controller('auth')
//@UseInterceptors(CurrentUserInterceptor)
export class UsersController {
constructor(private usersService: UsersService,private authService:AuthService) {}
@Get('/colors/:color')
setColor(@Param('color') color:string,@Session() session:any){
    session.color=color
}

@Get('/colors')
getColor(@Session() session:any){
    return session.color
}
//@Get('/whoami')
//WhoAmI(@Session() session:any){
  //  return this.usersService.findOne(session.userId)
//}
@UseGuards(AuthGuard)
@Get('/whoami')
WhoAmI(@CurrentUser() user :User){
    return user;
}
@Post('/signout')
signOut(@Session() session:any){
    session.userId=null
}

@Post('/signup') 
async createUser(@Body() body:CreateUserDto,@Session() session:any) {
    //this.usersService.create(body.email,body.password)
    const user= await this.authService.signup(body.email,body.password)
    session.userId=user.id
    return user
}
@Post('/signin')
async signin(@Body() body:CreateUserDto,@Session() session:any){
 const user=await this.authService.signin(body.email,body.password)
 session.userId=user.id
 return user;
}
@serialize(UserDto)
@Get('/:id')
async findUser(@Param('id') id :string){
    const user= await this.usersService.findOne(parseInt(id))
    if(!user){
        throw new NotFoundException('user not found')
    }
    return user
}
@Get()
finallusers(@Query('email') email :string){
    return this.usersService.find(email)
}
@Delete('/:id')
removeUser(@Param('id') id :string){
    return this.usersService.remove(parseInt(id))
}
@Patch('/:id')
updateUser(@Param('id') id :string,@Body() body:UpdateUserDto){
    return this.usersService.update(parseInt(id),body)
}
}