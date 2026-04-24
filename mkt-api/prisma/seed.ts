import {prisma } from '../src/lib/prisma';
import bcrypt from "bcrypt";

const pswMake = ( password : string  ) => {
    return bcrypt.hash(password, 10)
}

const main = async () => {

    const userList = [
        {
            name:'marimuthu',
            email:'marimuthu.m@oclocksolutions.com',
            phone:'9787010358',
            username:'muthu',
            password: await pswMake('12345678')
        },
        {
            name:'marimuthu1',
            email:'marimuthu.m+2@oclocksolutions.com',
            phone:'9787010359',
            username:'muthu2',
            password: await pswMake('12345678')
        },
        {
            name:'marimuthu2',
            email:'marimuthu.m+3@oclocksolutions.com',
            phone:'9787010360',
            username:'muthu3',
            password: await pswMake('12345678')
        }
    ];
    console.info('Admin seeding');
    for(const user of  userList) {
         const isExistUserByEmail = await prisma.admin.findFirst({where: {
            OR: [{ email: user.email }, { username: user.username }, {phone:user.phone}]}
        });
        let data : any = isExistUserByEmail;
        if(isExistUserByEmail) {
            await prisma.admin.update({
                where:{id:isExistUserByEmail.id},
                data:{
                    name:data.name,
                    email:data.email,
                    phone:data.phone,
                    username:data.username,
                    password:data.password
                }
            });
        } else {
            await prisma.admin.create({
                data:{
                    name:user.name,
                    email:user.email,
                    phone:user.phone,
                    username:user.username,
                    password:user.password
                }
            });
        }
    }
    console.info('Admin Seeding complete\n');
}

main().then((response) => {
    console.log(response);
}, (error) =>{
    console.error(error)
    process.exit(1);
}).finally(() => prisma.$disconnect());